import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const OfficeHoursTimeIntervalSchema = z
  .object({
    start_minute: z
      .int()
      .meta({
        description:
          'Minute the interval starts. For schedules, offset from the start of the week (Monday 00:00 = 0); for exceptions, offset from midnight on `exception_date`.',
        examples: [540],
      })
      .exactOptional(),
    end_minute: z
      .int()
      .meta({
        description:
          'Minute the interval ends. For schedules, offset from the start of the week (Monday 00:00 = 0); for exceptions, offset from midnight on `exception_date`.',
        examples: [1020],
      })
      .exactOptional(),
    day_of_week: z
      .int()
      .meta({
        description:
          'Derived day of the week the interval falls on (0 = Monday … 6 = Sunday). For exceptions, this is derived from `exception_date`. It is returned in responses only; a request that includes it is rejected with a 400 error.',
        examples: [0],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      "A single open interval. For schedules, `start_minute` and `end_minute` are minute offsets from the start of the week (Monday 00:00 = 0), in the range 0 to 10080. For exceptions, they are minute offsets from midnight on `exception_date`, in the range 0 to 1440.\n\nIn requests, `start_minute` and `end_minute` must be multiples of 15. The one exception is a schedule's whole-week interval, `0` to `10079`, which makes the schedule open 24/7. A request interval can contain only `start_minute` and `end_minute`; any other field, including the read-only `day_of_week`, is rejected with a 400 error.\n",
  })

export type OfficeHoursTimeInterval = z.infer<typeof OfficeHoursTimeIntervalSchema>

export const OfficeHoursScheduleSchema = z
  .object({
    type: z
      .string()
      .meta({
        description: 'The type of the object - always `office_hours_schedule`.',
        examples: ['office_hours_schedule'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the office hours schedule.',
        examples: ['123'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'The name of the office hours schedule.',
        examples: ['Standard Support Hours'],
      })
      .exactOptional(),
    time_zone_name: z
      .string()
      .meta({
        description: "The IANA time zone the schedule's hours are evaluated in.",
        examples: ['America/New_York'],
      })
      .exactOptional(),
    time_intervals: z
      .array(OfficeHoursTimeIntervalSchema)
      .meta({ description: 'The open intervals that make up the weekly schedule.' })
      .exactOptional(),
    twenty_four_seven: z
      .boolean()
      .meta({ description: 'Whether the schedule is open 24/7.', examples: [false] })
      .exactOptional(),
    created_at: z
      .int()
      .meta({
        description: 'The time the schedule was created as a Unix timestamp.',
        examples: [1717200000],
      })
      .exactOptional(),
    updated_at: z
      .int()
      .meta({
        description: 'The time the schedule was last updated as a Unix timestamp.',
        examples: [1717200000],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An office hours schedule defines the recurring weekly hours during which the workspace is open.',
  })

export type OfficeHoursSchedule = z.infer<typeof OfficeHoursScheduleSchema>

export const OfficeHoursScheduleListSchema = z
  .object({
    type: z
      .string()
      .meta({
        description: 'The type of the object - always `office_hours_schedule.list`.',
        examples: ['office_hours_schedule.list'],
      })
      .exactOptional(),
    data: z
      .array(OfficeHoursScheduleSchema)
      .meta({ description: 'An array of office hours schedules.' })
      .exactOptional(),
  })
  .meta({ description: 'A list of office hours schedules.' })

export type OfficeHoursScheduleList = z.infer<typeof OfficeHoursScheduleListSchema>

export const CreateOfficeHoursScheduleRequestSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          "The name of the office hours schedule. It must be unique among the workspace's schedules; a duplicate name returns a 422 error.",
        examples: ['Standard Support Hours'],
      }),
    time_zone_name: z
      .string()
      .meta({
        description:
          "The IANA time zone the schedule's hours are evaluated in. Optional; defaults to the workspace's time zone.",
        examples: ['America/New_York'],
      })
      .exactOptional(),
    time_intervals: z
      .array(OfficeHoursTimeIntervalSchema)
      .meta({
        description:
          "The open intervals for the schedule. `start_minute` and `end_minute` must be on a 15-minute boundary, except for the whole-week interval `0` to `10079`. Don't send `day_of_week`; it is read-only and a request that includes it is rejected with a 400 error.",
      }),
  })
  .meta({
    description:
      'The request payload for creating an office hours schedule. Any other field, apart from `id`, is rejected with a 400 error.',
  })

export type CreateOfficeHoursScheduleRequest = z.infer<
  typeof CreateOfficeHoursScheduleRequestSchema
>

export const UpdateOfficeHoursScheduleRequestSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          "The name of the office hours schedule. It must be unique among the workspace's schedules; a duplicate name returns a 422 error.",
        examples: ['Extended Support Hours'],
      })
      .exactOptional(),
    time_zone_name: z
      .string()
      .meta({
        description: "The IANA time zone the schedule's hours are evaluated in.",
        examples: ['America/New_York'],
      })
      .exactOptional(),
    time_intervals: z
      .array(OfficeHoursTimeIntervalSchema)
      .meta({
        description:
          "The open intervals for the schedule. `start_minute` and `end_minute` must be on a 15-minute boundary, except for the whole-week interval `0` to `10079`. Don't send `day_of_week`; it is read-only and a request that includes it is rejected with a 400 error. When provided, the intervals replace all of the schedule's existing intervals.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The request payload for updating an office hours schedule. Only the provided fields are updated. Any other field, apart from `id`, is rejected with a 400 error.',
  })

export type UpdateOfficeHoursScheduleRequest = z.infer<
  typeof UpdateOfficeHoursScheduleRequestSchema
>

export const OfficeHoursExceptionSchema = z
  .object({
    type: z
      .string()
      .meta({
        description: 'The type of the object - always `office_hours_exception`.',
        examples: ['office_hours_exception'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the office hours exception.',
        examples: ['456'],
      })
      .exactOptional(),
    office_hours_schedule_id: z
      .string()
      .meta({
        description: 'The unique identifier for the schedule this exception belongs to.',
        examples: ['123'],
      })
      .exactOptional(),
    exception_date: z.iso
      .date()
      .meta({
        description: 'The date the exception applies to, in `YYYY-MM-DD` format.',
        examples: ['2026-12-25'],
      })
      .exactOptional(),
    exception_type: z
      .enum(['closed', 'custom_hours'])
      .meta({
        description:
          '`closed` means the workspace is closed all day; `custom_hours` replaces the regular hours with `time_intervals`.',
        examples: ['closed'],
      })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({ description: 'An optional name for the exception.', examples: ['Christmas Day'] })
      .exactOptional(),
    time_intervals: z
      .array(OfficeHoursTimeIntervalSchema)
      .nullable()
      .meta({
        description:
          'The open intervals for the exception date. `null` when `exception_type` is `closed`.',
      })
      .exactOptional(),
    recurring_annually: z
      .boolean()
      .meta({
        description: 'Whether the exception repeats every year on the same date.',
        examples: [true],
      })
      .exactOptional(),
    created_at: z
      .int()
      .meta({
        description: 'The time the exception was created as a Unix timestamp.',
        examples: [1717200000],
      })
      .exactOptional(),
    updated_at: z
      .int()
      .meta({
        description: 'The time the exception was last updated as a Unix timestamp.',
        examples: [1717200000],
      })
      .exactOptional(),
  })
  .meta({
    description:
      "An exception overrides a schedule's regular hours on a specific date, such as a public holiday.",
  })

export type OfficeHoursException = z.infer<typeof OfficeHoursExceptionSchema>

export const OfficeHoursExceptionListSchema = z
  .object({
    type: z
      .string()
      .meta({
        description: 'The type of the object - always `office_hours_exception.list`.',
        examples: ['office_hours_exception.list'],
      })
      .exactOptional(),
    data: z
      .array(OfficeHoursExceptionSchema)
      .meta({ description: 'An array of office hours exceptions.' })
      .exactOptional(),
  })
  .meta({ description: 'A list of office hours exceptions.' })

export type OfficeHoursExceptionList = z.infer<typeof OfficeHoursExceptionListSchema>

export const CreateOfficeHoursExceptionRequestSchema = z
  .object({
    exception_date: z.iso
      .date()
      .meta({
        description:
          'The date the exception applies to, in `YYYY-MM-DD` format. A schedule can have only one exception for each date; a second one returns a 422 error.',
        examples: ['2026-12-25'],
      }),
    exception_type: z
      .enum(['closed', 'custom_hours'])
      .meta({ description: 'The type of exception.', examples: ['closed'] }),
    name: z
      .string()
      .meta({ description: 'An optional name for the exception.', examples: ['Christmas Day'] })
      .exactOptional(),
    time_intervals: z
      .array(OfficeHoursTimeIntervalSchema)
      .nullable()
      .meta({
        description:
          "The open intervals for the exception date. Required for `custom_hours`; omit for `closed`, which returns a 422 error if intervals are sent. `start_minute` and `end_minute` must be on a 15-minute boundary. Don't send `day_of_week`; it is read-only and a request that includes it is rejected with a 400 error.",
      })
      .exactOptional(),
    recurring_annually: z
      .boolean()
      .meta({
        description: 'Whether the exception repeats every year on the same date.',
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The request payload for creating an office hours exception. Omit `time_intervals` when `exception_type` is `closed`. Any other field, apart from `id` and `office_hours_schedule_id`, is rejected with a 400 error.',
  })

export type CreateOfficeHoursExceptionRequest = z.infer<
  typeof CreateOfficeHoursExceptionRequestSchema
>

export const UpdateOfficeHoursExceptionRequestSchema = z
  .object({
    exception_date: z.iso
      .date()
      .meta({
        description:
          'The date the exception applies to, in `YYYY-MM-DD` format. A schedule can have only one exception for each date.',
        examples: ['2026-12-25'],
      })
      .exactOptional(),
    exception_type: z
      .enum(['closed', 'custom_hours'])
      .meta({ description: 'The type of exception.', examples: ['custom_hours'] })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'An optional name for the exception.',
        examples: ['Christmas Day (reduced hours)'],
      })
      .exactOptional(),
    time_intervals: z
      .array(OfficeHoursTimeIntervalSchema)
      .nullable()
      .meta({
        description:
          "The open intervals for the exception date. Required for `custom_hours`; omit for `closed`, which returns a 422 error if intervals are sent. `start_minute` and `end_minute` must be on a 15-minute boundary. Don't send `day_of_week`; it is read-only and a request that includes it is rejected with a 400 error.",
      })
      .exactOptional(),
    recurring_annually: z
      .boolean()
      .meta({
        description: 'Whether the exception repeats every year on the same date.',
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The request payload for updating an office hours exception. Only the provided fields are updated. Any other field, apart from `id` and `office_hours_schedule_id`, is rejected with a 400 error.',
  })

export type UpdateOfficeHoursExceptionRequest = z.infer<
  typeof UpdateOfficeHoursExceptionRequestSchema
>

export const DatetimeSchema = z.xor([
  z.iso
    .datetime({ offset: true })
    .meta({ description: 'A date and time following the ISO8601 notation.' }),
  z.int().meta({ description: 'A date and time as UNIX timestamp notation.' }),
])

export type Datetime = z.infer<typeof DatetimeSchema>

export const ActivityLogMetadataSchema = z
  .object({
    sign_in_method: z
      .string()
      .nullable()
      .meta({ description: 'The way the admin signed in.', examples: ['email_password'] })
      .exactOptional(),
    external_id: z
      .string()
      .nullable()
      .meta({
        description: 'The unique identifier for the contact which is provided by the Client.',
        examples: ['f3b87a2e09d514c6c2e79b9a'],
      })
      .exactOptional(),
    away_mode: z
      .boolean()
      .nullable()
      .meta({
        description: 'The away mode status which is set to true when away and false when returned.',
        examples: [true],
      })
      .exactOptional(),
    away_status_reason: z
      .string()
      .nullable()
      .meta({ description: 'The reason the Admin is away.', examples: ['😌 On a break'] })
      .exactOptional(),
    reassign_conversations: z
      .boolean()
      .nullable()
      .meta({
        description: 'Indicates if conversations should be reassigned while an Admin is away.',
        examples: [false],
      })
      .exactOptional(),
    source: z
      .string()
      .nullable()
      .meta({
        description: 'The action that initiated the status change.',
        examples: ['admin update from web - Admin id: 93'],
      })
      .exactOptional(),
    auto_changed: z
      .string()
      .nullable()
      .meta({
        description: 'Indicates if the status was changed automatically or manually.',
        examples: [false],
      })
      .exactOptional(),
    update_by: z
      .int()
      .nullable()
      .meta({ description: 'The ID of the Admin who initiated the activity.', examples: [93] })
      .exactOptional(),
    update_by_name: z
      .string()
      .nullable()
      .meta({
        description: 'The name of the Admin who initiated the activity.',
        examples: ['Joe Example'],
      })
      .exactOptional(),
    previous_state: z
      .string()
      .nullable()
      .meta({
        description:
          'The state before the change. `idle` or `occupied` for an occupancy change, and null when the Admin had not been classified yet; `enabled` or `disabled` for an IP allowlist change.',
        examples: ['idle'],
      })
      .exactOptional(),
    new_state: z
      .string()
      .nullable()
      .meta({
        description:
          'The state after the change. `idle` or `occupied` for an occupancy change; `enabled` or `disabled` for an IP allowlist change.',
        examples: ['occupied'],
      })
      .exactOptional(),
    threshold_minutes: z
      .int()
      .nullable()
      .meta({
        description: 'The inactivity window, in minutes, used to classify the Admin.',
        examples: [15],
      })
      .exactOptional(),
    last_activity_at: z
      .int()
      .nullable()
      .meta({
        description: "The time of the Admin's last recorded activity.",
        examples: [1671028894],
      })
      .exactOptional(),
    auto: z
      .boolean()
      .nullable()
      .meta({
        description: 'Indicates the state was derived automatically rather than set by an Admin.',
        examples: [true],
      })
      .exactOptional(),
    setting_type: z
      .string()
      .nullable()
      .meta({
        description:
          'The group of workspace settings the change belongs to, for example `teammate_occupancy` or `automatic_away_mode`.',
        examples: ['teammate_occupancy'],
      })
      .exactOptional(),
    changes: z
      .record(
        z.string(),
        z.object({
          before: z.any().meta({ description: 'The value before the change.' }).exactOptional(),
          after: z.any().meta({ description: 'The value after the change.' }).exactOptional(),
        }),
      )
      .nullable()
      .meta({
        description:
          'The settings altered by the change, keyed by setting name. Only settings whose value actually moved are included, so an unchanged setting is absent rather than present with equal values.',
        examples: [{ occupancy_window_minutes: { before: 15, after: 30 } }],
      })
      .exactOptional(),
    conversation_assignment_limit: z
      .int()
      .nullable()
      .meta({
        description: 'The conversation assignment limit value for an admin.',
        examples: [15],
      })
      .exactOptional(),
    ticket_assignment_limit: z
      .int()
      .nullable()
      .meta({ description: 'The ticket assignment limit value for an admin.', examples: [20] })
      .exactOptional(),
    team: z
      .object({
        id: z
          .int()
          .meta({ description: 'The ID of the team.', examples: [123] })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name of the team.', examples: ['Support Team'] })
          .exactOptional(),
      })
      .nullable()
      .meta({ description: 'Details about the team whose assignment limit was changed.' })
      .exactOptional(),
    team_assignment_limit: z
      .int()
      .nullable()
      .meta({
        description: 'The team assignment limit value (null if limit was removed).',
        examples: [50],
      })
      .exactOptional(),
    enabled: z
      .boolean()
      .nullable()
      .meta({ description: 'Indicates if the setting is enabled or disabled.', examples: [true] })
      .exactOptional(),
    mode: z
      .string()
      .nullable()
      .meta({
        description: 'The mode of the setting (e.g., when_away_only, when_away_and_reassign).',
        examples: ['when_away_only'],
      })
      .exactOptional(),
    consent_id: z
      .int()
      .nullable()
      .meta({ description: 'The ID of the impersonation consent.', examples: [149673] })
      .exactOptional(),
    expired_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The timestamp when the impersonation consent expires.',
        examples: ['2025-12-04T09:31:57.000Z'],
      })
      .exactOptional(),
    before: z
      .object({})
      .nullable()
      .meta({
        description:
          'The state of settings or values before the change. Structure varies by activity type.',
      })
      .exactOptional(),
    after: z
      .object({})
      .nullable()
      .meta({
        description:
          'The state of settings or values after the change. Structure varies by activity type.',
      })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'Additional data provided about Admin activity.' })

export type ActivityLogMetadata = z.infer<typeof ActivityLogMetadataSchema>

export const ActivityLogSchema = z
  .object({
    type: z
      .string()
      .meta({
        description:
          "String representing the object's type. Always has the value `admin_activity_log_event`.",
        examples: ['admin_activity_log_event'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The id representing the activity.', examples: ['6'] })
      .exactOptional(),
    performed_by: z
      .object({
        type: z
          .string()
          .meta({
            description: "String representing the object's type. Always has the value `admin`.",
            examples: ['admin'],
          })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'The id representing the admin.', examples: ['1295'] })
          .exactOptional(),
        email: z
          .string()
          .meta({ description: 'The email of the admin.', examples: ['john@example.com'] })
          .exactOptional(),
        ip: z
          .string()
          .meta({ description: 'The IP address of the admin.', examples: ['198.51.100.255'] })
          .exactOptional(),
      })
      .nullable()
      .meta({
        description:
          "Details about the Admin involved in the activity. `null` when the admin who performed the activity isn't available.",
      })
      .exactOptional(),
    metadata: ActivityLogMetadataSchema.exactOptional(),
    created_at: z
      .int()
      .meta({ description: 'The time the activity was created.', examples: [1671028894] })
      .exactOptional(),
    activity_type: z
      .enum([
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
      ])
      .meta({ examples: ['app_name_change'] })
      .exactOptional(),
    activity_description: z
      .string()
      .nullable()
      .meta({
        description:
          "A sentence or two describing the activity. `null` when the admin who performed the activity isn't available.",
        examples: ['Admin updated the app\'s name to "My App".'],
      })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'Activities performed by Admins.' })

export type ActivityLog = z.infer<typeof ActivityLogSchema>

export const ActivityLogEventTypeListSchema = z
  .object({
    type: z
      .string()
      .meta({
        description:
          "String representing the object's type. Always has the value `activity_log_event_type.list`.",
        examples: ['activity_log_event_type.list'],
      })
      .exactOptional(),
    event_types: z
      .array(z.string())
      .meta({
        description: 'An array of activity log event type strings.',
        examples: [['admin_login_success', 'admin_logout', 'app_name_change']],
      })
      .exactOptional(),
  })
  .meta({ description: 'A list of all activity log event types.' })

export type ActivityLogEventTypeList = z.infer<typeof ActivityLogEventTypeListSchema>

export const PagesLinkSchema = z
  .object({
    type: z
      .literal('pages')
      .meta({ examples: ['pages'] })
      .exactOptional(),
    page: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    next: z
      .url()
      .nullable()
      .meta({
        description:
          'A link to the next page of results. Omitted or `null` on the last page, depending on the list. Some lists never include `next` or `prev`, so compare `page` with `total_pages` to tell whether more pages remain.',
      })
      .exactOptional(),
    prev: z
      .url()
      .nullable()
      .meta({ description: 'A link to the previous page of results. Omitted on the first page.' })
      .exactOptional(),
    per_page: z
      .int()
      .meta({ examples: [50] })
      .exactOptional(),
    total_pages: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
  })
  .meta({
    description:
      'The majority of list resources in the API are paginated to allow clients to traverse data over multiple requests.\n\nTheir responses are likely to contain a pages object that hosts pagination links which a client can use to paginate through the data without having to construct a query. The link relations for the pages field are as follows.\n',
  })

export type PagesLink = z.infer<typeof PagesLinkSchema>

export const ActivityLogListSchema = z
  .object({
    type: z
      .string()
      .meta({
        description:
          "String representing the object's type. Always has the value `activity_log.list`.",
        examples: ['activity_log.list'],
      })
      .exactOptional(),
    pages: PagesLinkSchema.exactOptional(),
    activity_logs: z
      .array(ActivityLogSchema)
      .meta({ description: 'An array of activity logs' })
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of activity logs.' })

export type ActivityLogList = z.infer<typeof ActivityLogListSchema>

export const AddressableListSchema = z
  .object({
    type: z
      .url()
      .meta({ description: 'The addressable object type', examples: ['note'] })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The id of the addressable object', examples: ['123'] })
      .exactOptional(),
    url: z
      .url()
      .meta({
        description: 'Url to get more company resources for this contact',
        examples: ['/contacts/5ba682d23d7cf92bef87bfd4/notes'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A list used to access other resources from a parent model.' })

export type AddressableList = z.infer<typeof AddressableListSchema>

export const TeamPriorityLevelSchema = z
  .object({
    primary_team_ids: z
      .array(z.int())
      .nullable()
      .meta({ description: 'The primary team ids for the team', examples: [[814865]] })
      .exactOptional(),
    secondary_team_ids: z
      .array(z.int())
      .nullable()
      .meta({ description: 'The secondary team ids for the team', examples: [[493881]] })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'Admin priority levels for teams' })

export type TeamPriorityLevel = z.infer<typeof TeamPriorityLevelSchema>

export const AdminSchema = z
  .object({
    type: z
      .string()
      .meta({
        description: "String representing the object's type. Always has the value `admin`.",
        examples: ['admin'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The id representing the admin.', examples: ['1295'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the admin.', examples: ['Joe Example'] })
      .exactOptional(),
    email: z
      .string()
      .meta({ description: 'The email of the admin.', examples: ['jdoe@example.com'] })
      .exactOptional(),
    job_title: z
      .string()
      .meta({ description: 'The job title of the admin.', examples: ['Associate'] })
      .exactOptional(),
    away_mode_enabled: z
      .boolean()
      .meta({
        description: 'Identifies if this admin is currently set in away mode.',
        examples: [false],
      })
      .exactOptional(),
    away_mode_reassign: z
      .boolean()
      .meta({
        description:
          'Identifies if this admin is set to automatically reassign new conversations to the apps default inbox.',
        examples: [false],
      })
      .exactOptional(),
    away_status_reason_id: z
      .int()
      .nullable()
      .meta({
        description:
          'The unique identifier of the away status reason. Not returned by List all admins.',
        examples: [12345],
      })
      .exactOptional(),
    has_inbox_seat: z
      .boolean()
      .meta({
        description:
          'Identifies if this admin has a paid inbox seat to restrict/allow features that require them.',
        examples: [true],
      })
      .exactOptional(),
    team_ids: z
      .array(z.int())
      .meta({
        description:
          'The ids of the teams the admin belongs to. When the workspace has a default team, its id is the last item.',
        examples: [[814865]],
      })
      .exactOptional(),
    avatar: z
      .object({
        type: z
          .string()
          .meta({
            description: 'Value is `avatar`. Returned by List all admins only.',
            examples: ['avatar'],
          })
          .exactOptional(),
        image_url: z
          .url()
          .nullable()
          .meta({
            description: 'The URL of the avatar image.',
            examples: ['https://picsum.photos/200/300'],
          })
          .exactOptional(),
      })
      .nullable()
      .meta({
        description:
          "The teammate's avatar image. On List all admins it is only included when `display_avatar` is `true`. Elsewhere it is left out when the teammate has neither an uploaded avatar nor a gravatar.",
      })
      .exactOptional(),
    team_priority_level: TeamPriorityLevelSchema.exactOptional(),
    role: z
      .object({
        type: z
          .string()
          .meta({
            description: "String representing the object's type. Always has the value `role`.",
            examples: ['role'],
          })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'The id of the role.', examples: ['1'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name of the role.', examples: ['Support Agent'] })
          .exactOptional(),
      })
      .nullable()
      .meta({
        description:
          'The role assigned to this admin. Only present if the admin has a role assigned.',
      })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'Admins are teammate accounts that have access to a workspace.' })

export type Admin = z.infer<typeof AdminSchema>

export const AdminListSchema = z
  .object({
    type: z
      .string()
      .meta({
        description: "String representing the object's type. Always has the value `admin.list`.",
        examples: ['admin.list'],
      })
      .exactOptional(),
    admins: z
      .array(AdminSchema)
      .meta({ description: 'A list of admins associated with a given workspace.' })
      .exactOptional(),
  })
  .meta({ description: 'A list of admins associated with a given workspace.' })

export type AdminList = z.infer<typeof AdminListSchema>

export const AdminPriorityLevelSchema = z
  .object({
    primary_admin_ids: z
      .array(z.int())
      .nullable()
      .meta({ description: 'The primary admin ids for the team', examples: [[493881]] })
      .exactOptional(),
    secondary_admin_ids: z
      .array(z.int())
      .nullable()
      .meta({ description: 'The secondary admin ids for the team', examples: [[814865]] })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'Admin priority levels for the team' })

export type AdminPriorityLevel = z.infer<typeof AdminPriorityLevelSchema>

export const QuickReplyOptionSchema = z.object({
  text: z.string().meta({ description: 'The text to display in this quick reply option.' }),
  uuid: z
    .uuid()
    .meta({
      description:
        'A unique identifier for this quick reply option. This value will be available within the metadata of the comment conversation part that is created when a user clicks on this reply option.',
    }),
})

export type QuickReplyOption = z.infer<typeof QuickReplyOptionSchema>

export const ConversationAttachmentFilesSchema = z
  .object({
    content_type: z
      .string()
      .meta({ description: 'The content type of the file', examples: ['application/json'] })
      .exactOptional(),
    data: z
      .string()
      .meta({ description: 'The base64 encoded file data.', examples: ['ewogICJ0ZXN0IjogMQp9'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the file.', examples: ['test.json'] })
      .exactOptional(),
  })
  .meta({ description: 'Properties of the attachment files in a conversation part' })

export type ConversationAttachmentFiles = z.infer<typeof ConversationAttachmentFilesSchema>

export const AdminReplyConversationRequestSchema = z
  .object({
    message_type: z.enum(['comment', 'note', 'quick_reply']).meta({ examples: ['comment'] }),
    type: z.literal('admin').meta({ examples: ['admin'] }),
    body: z
      .string()
      .meta({
        description:
          'The text body of the reply. Notes accept some HTML formatting. Must be present for comment and note message types.',
        examples: ['Hello there!'],
      })
      .exactOptional(),
    admin_id: z
      .string()
      .meta({
        description: 'The id of the admin who is authoring the comment.',
        examples: ['3156780'],
      }),
    created_at: z
      .int()
      .meta({
        description:
          'The time the reply was created. If not provided, the current time will be used.',
        examples: [1590000000],
      })
      .exactOptional(),
    reply_options: z
      .array(QuickReplyOptionSchema)
      .meta({
        description:
          'The quick reply options to display to the end user. Must be present for quick_reply message types.',
      })
      .exactOptional(),
    attachment_urls: z
      .array(z.url())
      .max(10)
      .meta({
        description:
          'A list of image URLs that will be added as attachments. You can include up to 10 URLs.',
      })
      .exactOptional(),
    attachment_files: z
      .array(ConversationAttachmentFilesSchema)
      .max(10)
      .meta({
        description:
          'A list of files that will be added as attachments. You can include up to 10 files',
      })
      .exactOptional(),
    skip_notifications: z
      .boolean()
      .meta({
        description: 'Option to disable notifications when replying to a conversation.',
        examples: [true],
      })
      .exactOptional(),
    assignee_id: z
      .string()
      .meta({
        description: 'The `id` of the admin or team to assign the conversation to with this reply.',
        examples: ['4324241'],
      })
      .exactOptional(),
    skip_reopen: z
      .boolean()
      .default(false)
      .meta({
        description:
          "When true, a reply that assigns the conversation (a `comment` with `assignee_id`) doesn't reopen or unsnooze it. A plain `comment` still reopens a closed conversation. Available from API version 2.17.",
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({ description: 'Payload of the request to reply on behalf of an admin' })

export type AdminReplyConversationRequest = z.infer<typeof AdminReplyConversationRequestSchema>

export const BotReplyConversationRequestSchema = z
  .object({
    message_type: z.enum(['comment', 'note', 'quick_reply']).meta({ examples: ['comment'] }),
    type: z.literal('bot').meta({ examples: ['bot'] }),
    bot_id: z
      .string()
      .meta({
        description:
          "The id of the bot that is authoring the reply. A bot that doesn't exist returns a `404` error.",
        examples: ['3156780'],
      }),
    body: z
      .string()
      .meta({
        description:
          'The text body of the reply. Must be present for comment and note message types.',
        examples: ['Hello there!'],
      })
      .exactOptional(),
    created_at: z
      .int()
      .meta({
        description:
          'The time the reply was created. If not provided, the current time will be used.',
        examples: [1590000000],
      })
      .exactOptional(),
    reply_options: z
      .array(QuickReplyOptionSchema)
      .meta({
        description:
          'The quick reply options to display to the end user. Must be present for quick_reply message types.',
      })
      .exactOptional(),
    attachment_urls: z
      .array(z.url())
      .max(10)
      .meta({
        description:
          'A list of image URLs that will be added as attachments. You can include up to 10 URLs.',
      })
      .exactOptional(),
    skip_notifications: z
      .boolean()
      .meta({
        description:
          'Option to disable notifications when replying to a conversation. Available from API version 2.15.',
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({ description: 'Payload of the request to reply on behalf of a bot' })

export type BotReplyConversationRequest = z.infer<typeof BotReplyConversationRequestSchema>

export const AdminReplyTicketRequestSchema = z
  .object({
    message_type: z
      .enum(['comment', 'note', 'quick_reply'])
      .meta({
        description:
          'The type of reply. Tracker tickets and back-office tickets that are not shared with the customer do not support `comment`; use `note` instead.',
        examples: ['comment'],
      }),
    type: z.literal('admin').meta({ examples: ['admin'] }),
    body: z
      .string()
      .meta({
        description:
          'The text body of the reply. Notes accept some HTML formatting. Must be present for comment and note message types.',
        examples: ['Hello there!'],
      })
      .exactOptional(),
    admin_id: z
      .string()
      .meta({
        description: 'The id of the admin who is authoring the comment.',
        examples: ['3156780'],
      }),
    created_at: z
      .int()
      .meta({
        description:
          'The time the reply was created. If not provided, the current time will be used.',
        examples: [1590000000],
      })
      .exactOptional(),
    reply_options: z
      .array(
        z.object({
          text: z.string().meta({ description: 'The text to display in this quick reply option.' }),
          uuid: z
            .uuid()
            .meta({
              description:
                'A unique identifier for this quick reply option. This value will be available within the metadata of the comment ticket part that is created when a user clicks on this reply option.',
            }),
        }),
      )
      .meta({
        description:
          'The quick reply options to display. Must be present for quick_reply message types.',
      })
      .exactOptional(),
    attachment_urls: z
      .array(z.url())
      .max(10)
      .meta({
        description:
          'A list of image URLs that will be added as attachments. You can include up to 10 URLs.',
      })
      .exactOptional(),
    attachment_files: z
      .array(ConversationAttachmentFilesSchema)
      .max(10)
      .meta({
        description:
          'A list of files that will be added as attachments. You can include up to 10 files. If both attachment_files and attachment_urls are provided, attachment_files takes precedence.',
      })
      .exactOptional(),
    cross_post: z
      .boolean()
      .meta({
        description:
          'If set to true, the note will be cross-posted to all linked conversations. Only applicable to note message types on back-office tickets.',
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({ description: 'Payload of the request to reply on behalf of an admin' })

export type AdminReplyTicketRequest = z.infer<typeof AdminReplyTicketRequestSchema>

export const AppSchema = z
  .object({
    type: z
      .string()
      .default('app')
      .meta({ description: '', examples: ['app'] })
      .exactOptional(),
    id_code: z
      .string()
      .meta({ description: 'The id of the app.', examples: ['xyz789'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the app.', examples: ['ACME'] })
      .exactOptional(),
    region: z
      .string()
      .meta({ description: 'The Intercom region the app is located in.', examples: ['US'] })
      .exactOptional(),
    timezone: z
      .string()
      .meta({
        description: 'The timezone of the region where the app is located.',
        examples: ['America/Los_Angeles'],
      })
      .exactOptional(),
    created_at: z
      .int()
      .meta({ description: 'When the app was created.', examples: [1671465577] })
      .exactOptional(),
    identity_verification: z
      .boolean()
      .meta({
        description: 'Whether or not the app uses identity verification.',
        examples: [false],
      })
      .exactOptional(),
    secure: z
      .boolean()
      .meta({
        description:
          'Whether or not the app uses identity verification. Same value as `identity_verification`.',
        examples: [false],
      })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'App is a workspace on Intercom' })

export type App = z.infer<typeof AppSchema>

export const AdminWithAppSchema = z
  .object({
    type: z
      .string()
      .meta({
        description: "String representing the object's type. Always has the value `admin`.",
        examples: ['admin'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The id representing the admin.', examples: ['1295'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the admin.', examples: ['Joe Example'] })
      .exactOptional(),
    email: z
      .string()
      .meta({ description: 'The email of the admin.', examples: ['jdoe@example.com'] })
      .exactOptional(),
    job_title: z
      .string()
      .meta({ description: 'The job title of the admin.', examples: ['Associate'] })
      .exactOptional(),
    away_mode_enabled: z
      .boolean()
      .meta({
        description: 'Identifies if this admin is currently set in away mode.',
        examples: [false],
      })
      .exactOptional(),
    away_mode_reassign: z
      .boolean()
      .meta({
        description:
          'Identifies if this admin is set to automatically reassign new conversations to the apps default inbox.',
        examples: [false],
      })
      .exactOptional(),
    has_inbox_seat: z
      .boolean()
      .meta({
        description:
          'Identifies if this admin has a paid inbox seat to restrict/allow features that require them.',
        examples: [true],
      })
      .exactOptional(),
    team_ids: z
      .array(z.int())
      .meta({
        description: 'This is a list of ids of the teams that this admin is part of.',
        examples: [[814865]],
      })
      .exactOptional(),
    avatar: z
      .object({
        type: z
          .string()
          .default('avatar')
          .meta({
            description:
              'This is a string that identifies the type of the object. It will always have the value `avatar`.',
            examples: ['avatar'],
          })
          .exactOptional(),
        image_url: z
          .url()
          .nullable()
          .meta({
            description: 'This object represents the avatar associated with the admin.',
            examples: ['https://example.com/avatar.png'],
          })
          .exactOptional(),
      })
      .meta({ description: 'This object represents the avatar associated with the admin.' })
      .exactOptional(),
    email_verified: z
      .boolean()
      .nullable()
      .meta({ description: "Identifies if this admin's email is verified.", examples: [true] })
      .exactOptional(),
    role: z
      .object({
        type: z
          .string()
          .meta({
            description: "String representing the object's type. Always has the value `role`.",
            examples: ['role'],
          })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'The id of the role.', examples: ['1'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name of the role.', examples: ['Support Agent'] })
          .exactOptional(),
      })
      .nullable()
      .meta({
        description:
          'The role assigned to this admin. Only present if the admin has a role assigned.',
      })
      .exactOptional(),
    app: AppSchema.nullable()
      .meta({ description: 'App that the admin belongs to.' })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'Admins are the teammate accounts that have access to a workspace' })

export type AdminWithApp = z.infer<typeof AdminWithAppSchema>

export const ContentSourceSchema = z
  .object({
    content_type: z
      .enum([
        'file',
        'article',
        'external_content',
        'content_snippet',
        'workflow_connector_action',
        'internal_article',
      ])
      .meta({ description: 'The type of the content source.', examples: ['content_snippet'] })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description: 'The internal URL linking to the content source for teammates.',
        examples: ['/fin-ai-agent/content?content=content_snippet&id=3234924'],
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description: 'The title of the content source.',
        examples: ['My internal content snippet'],
      })
      .exactOptional(),
    locale: z
      .string()
      .meta({ description: 'The ISO 639 language code of the content source.', examples: ['en'] })
      .exactOptional(),
  })
  .meta({ description: 'The content source used by AI Agent in the conversation.' })

export type ContentSource = z.infer<typeof ContentSourceSchema>

export const ContentSourcesListSchema = z.object({
  type: z
    .literal('content_source.list')
    .meta({ examples: ['content_source.list'] })
    .exactOptional(),
  total_count: z
    .int()
    .meta({
      description: 'The total number of content sources used by AI Agent in the conversation.',
      examples: [1],
    })
    .exactOptional(),
  content_sources: z
    .array(ContentSourceSchema)
    .meta({ description: 'The content sources used by AI Agent in the conversation.' })
    .exactOptional(),
})

export type ContentSourcesList = z.infer<typeof ContentSourcesListSchema>

export const AiAgentSchema = z
  .object({
    source_type: z
      .enum(['essentials_plan_setup', 'profile', 'workflow', 'workflow_preview', 'fin_preview'])
      .nullable()
      .meta({
        description:
          'The type of the source that triggered AI Agent involvement in the conversation.',
        examples: ['workflow'],
      })
      .exactOptional(),
    source_title: z
      .string()
      .nullable()
      .meta({
        description:
          'The title of the source that triggered AI Agent involvement in the conversation. If this is `essentials_plan_setup` then it will return `null`.',
        examples: ['My AI Workflow'],
      })
      .exactOptional(),
    last_answer_type: z
      .enum(['ai_answer', 'custom_answer'])
      .nullable()
      .meta({
        description:
          'The type of the last answer delivered by AI Agent. If no answer was delivered then this will return `null`',
        examples: ['ai_answer'],
      })
      .exactOptional(),
    resolution_state: z
      .enum([
        'assumed_resolution',
        'confirmed_resolution',
        'escalated',
        'negative_feedback',
        'procedure_handoff',
      ])
      .nullable()
      .meta({
        description:
          'The resolution state of AI Agent. If no AI or custom answer has been delivered then this will return `null`.',
        examples: ['assumed_resolution'],
      })
      .exactOptional(),
    rating: z
      .int()
      .nullable()
      .meta({
        description: 'The customer satisfaction rating given to AI Agent, from 1-5.',
        examples: [4],
      })
      .exactOptional(),
    rating_remark: z
      .string()
      .nullable()
      .meta({
        description: 'The customer satisfaction rating remark given to AI Agent.',
        examples: ['Very helpful!'],
      })
      .exactOptional(),
    created_at: z
      .int()
      .nullable()
      .meta({
        description: 'The time when the AI agent rating was created.',
        examples: [1663597260],
      })
      .exactOptional(),
    updated_at: z
      .int()
      .nullable()
      .meta({
        description: 'The time when the AI agent rating was last updated.',
        examples: [1663597260],
      })
      .exactOptional(),
    content_sources: ContentSourcesListSchema.exactOptional(),
  })
  .meta({ description: 'Data related to AI Agent involvement in the conversation.' })

export type AiAgent = z.infer<typeof AiAgentSchema>

export const SalesAgentSchema = z
  .object({
    outcome: z
      .enum(['qualified', 'disqualified', 'product_discovery', 'escalated_to_support', 'spam'])
      .nullable()
      .meta({
        description:
          'The fixed outcome of the sales agent interaction, used for billing and tracking.',
        examples: ['qualified'],
      })
      .exactOptional(),
    routing_outcome: z
      .string()
      .nullable()
      .meta({
        description:
          'The identifier of the user-defined routing outcome selected by the sales agent.',
        examples: ['enterprise_sales'],
      })
      .exactOptional(),
    collected_data: z
      .record(z.string(), z.string())
      .nullable()
      .meta({
        description:
          'A flat key-value map of memory fields collected by the sales agent during the conversation.',
        examples: [{ email: 'user@example.com', 'company.name': 'Acme Inc' }],
      })
      .exactOptional(),
  })
  .meta({ description: 'Data related to Sales Agent involvement in the conversation.' })

export type SalesAgent = z.infer<typeof SalesAgentSchema>

export const AiCallResponseSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The unique identifier for the external reference', examples: [12345] })
      .exactOptional(),
    app_id: z
      .int()
      .meta({ description: 'The workspace identifier', examples: [12345] })
      .exactOptional(),
    user_phone_number: z
      .string()
      .meta({ description: 'Phone number in E.164 format for the call', examples: ['+1234567890'] })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'Status of the call. Can be "registered", "in-progress", or a resolution state',
        examples: ['registered'],
      })
      .exactOptional(),
    intercom_call_id: z
      .string()
      .nullable()
      .meta({
        description: 'The Intercom call identifier, if the call has been matched',
        examples: ['1234'],
      })
      .exactOptional(),
    external_call_id: z
      .string()
      .meta({
        description: 'The external call identifier from the call provider',
        examples: ['call-123-abc'],
      })
      .exactOptional(),
    vendor_internal_id: z
      .string()
      .nullable()
      .meta({
        description:
          "Vendor-supplied identifier provided at registration time, for linking the Fin Voice session to records in the vendor's own systems. Null when the vendor did not supply one.",
        examples: ['vendor-internal-abc-123'],
      })
      .exactOptional(),
    intercom_conversation_id: z
      .int()
      .nullable()
      .meta({
        description: 'The Intercom conversation identifier, if a conversation has been created',
        examples: [5678],
      })
      .exactOptional(),
    call_transcript: z
      .array(z.object({}))
      .meta({ description: 'Array of transcript entries for the call', examples: [[]] })
      .exactOptional(),
    call_summary: z
      .string()
      .meta({
        description:
          'Summary of the call conversation, truncated to 256 characters. Empty string if no summary available.',
        examples: ['Customer called about billing issue...'],
      })
      .exactOptional(),
    intent: z
      .array(z.object({}))
      .meta({ description: 'Array of intent classifications for the call', examples: [[]] })
      .exactOptional(),
    fin_call_duration: z
      .string()
      .nullable()
      .meta({
        description:
          'How long the most recent AI Agent (Fin) part of the call lasted, in seconds, returned as a string. Null until the call is matched and that part has ended, or when the call has no AI Agent part.',
        examples: ['45'],
      })
      .exactOptional(),
    data: z
      .xor([z.object({}), z.string().meta({ examples: ['abc123'] })])
      .meta({
        description:
          'The customer-defined data supplied when the call was registered, returned unchanged as an object or a string. Empty object when none was supplied.',
        examples: [{ masterContactID: 'abc123', DNIS: '+18005551212' }],
      })
      .exactOptional(),
    language: z
      .string()
      .nullable()
      .meta({
        description:
          "The language of the call's conversation, as a locale code. Null until the call is matched to a conversation or while no language has been set.",
        examples: ['fr'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Response containing information about a Fin Voice call' })

export type AiCallResponse = z.infer<typeof AiCallResponseSchema>

type PredicateType = {
  attribute?: string
  type?: string
  comparison?: string
  value?: { [key: string]: unknown }
  predicates?: PredicateType[]
}

export const PredicateSchema: z.ZodType<PredicateType> = z
  .object({
    attribute: z
      .string()
      .meta({
        description: 'The attribute to filter on. Required on an attribute predicate.',
        examples: ['company.name'],
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description: 'The type of the attribute, or `and`, `or` or `not` on a logical predicate.',
        examples: ['string'],
      })
      .exactOptional(),
    comparison: z
      .string()
      .meta({
        description: 'The comparison operator. Required on an attribute predicate.',
        examples: ['contains'],
      })
      .exactOptional(),
    value: z
      .any()
      .meta({
        description:
          'The value to compare against. The accepted value depends on the attribute and the comparison, and can be a string, a number, a boolean, an array or `null`.',
        examples: ['Acme'],
      })
      .exactOptional(),
    predicates: z
      .array(z.lazy(() => PredicateSchema))
      .meta({
        description:
          'The predicates grouped by a logical predicate. Only used when `type` is `and`, `or` or `not`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A condition used to filter contacts in an audience. An attribute predicate compares one attribute. A logical predicate has a `type` of `and`, `or` or `not` and groups other predicates instead.',
  })

export type Predicate = z.infer<typeof PredicateSchema>

export const AudienceSchema = z
  .object({
    type: z
      .literal('audience')
      .meta({ description: 'The type of object.', examples: ['audience'], readOnly: true })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'The unique identifier representing the audience.',
        examples: ['123'],
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'The name of the audience. Returned HTML-escaped, for example `&` as `&amp;`.',
        examples: ['VIP Customers'],
      })
      .exactOptional(),
    predicates: z
      .array(PredicateSchema)
      .meta({
        description: 'The predicates that define which contacts belong to the audience.',
        examples: [
          [{ attribute: 'company.name', type: 'string', comparison: 'contains', value: 'Acme' }],
        ],
      })
      .exactOptional(),
    role_predicates: z
      .array(PredicateSchema)
      .meta({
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
      })
      .exactOptional(),
    created_at: z
      .int()
      .meta({
        description: 'The time the audience was created as a Unix timestamp.',
        examples: [1717200000],
        readOnly: true,
      })
      .exactOptional(),
    updated_at: z
      .int()
      .meta({
        description: 'The time the audience was last updated as a Unix timestamp.',
        examples: [1717200000],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'An audience represents a group of contacts that can be targeted by Fin.' })

export type Audience = z.infer<typeof AudienceSchema>

export const AudienceListSchema = z
  .object({
    type: z
      .literal('list')
      .meta({ description: 'The type of the object.', examples: ['list'] })
      .exactOptional(),
    data: z
      .array(AudienceSchema)
      .meta({ description: 'A list of audience objects.' })
      .exactOptional(),
    total_count: z
      .int()
      .meta({ description: 'The total number of audiences.', examples: [2] })
      .exactOptional(),
    page: z
      .int()
      .meta({ description: 'The current page number.', examples: [1] })
      .exactOptional(),
    per_page: z
      .int()
      .meta({ description: 'The number of results per page.', examples: [50] })
      .exactOptional(),
    total_pages: z
      .int()
      .meta({ description: 'The total number of pages.', examples: [1] })
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of audience objects.' })

export type AudienceList = z.infer<typeof AudienceListSchema>

export const ArticleStatisticsSchema = z
  .object({
    type: z
      .literal('article_statistics')
      .default('article_statistics')
      .meta({
        description: 'The type of object - `article_statistics`.',
        examples: ['article_statistics'],
      })
      .exactOptional(),
    views: z
      .int()
      .meta({ description: 'The number of total views the article has received.', examples: [10] })
      .exactOptional(),
    conversations: z
      .int()
      .meta({ description: 'The number of conversations started from the article.', examples: [0] })
      .exactOptional(),
    reactions: z
      .int()
      .meta({
        description: 'The number of total reactions the article has received.',
        examples: [10],
      })
      .exactOptional(),
    happy_reaction_percentage: z
      .float32()
      .meta({
        description:
          'The percentage of happy reactions the article has received against other types of reaction.',
        examples: [40],
      })
      .exactOptional(),
    neutral_reaction_percentage: z
      .float32()
      .meta({
        description:
          'The percentage of neutral reactions the article has received against other types of reaction.',
        examples: [40],
      })
      .exactOptional(),
    sad_reaction_percentage: z
      .float32()
      .meta({ description: 'The percentage of sad reactions the article has received against' })
      .exactOptional(),
    fin_involvements: z
      .int()
      .meta({
        description:
          "The number of conversations in which Fin AI Agent used this article, summed across all of the article's locales.",
        examples: [10],
        readOnly: true,
      })
      .exactOptional(),
    fin_resolutions: z
      .int()
      .meta({
        description:
          "The number of conversations Fin AI Agent resolved using this article, summed across all of the article's locales.",
        examples: [8],
        readOnly: true,
      })
      .exactOptional(),
    fin_resolution_rate: z
      .float32()
      .meta({
        description:
          'The percentage of Fin AI Agent involvements that resulted in a resolution (fin_resolutions / fin_involvements * 100).',
        examples: [80],
        readOnly: true,
      })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'The statistics of an article.' })

export type ArticleStatistics = z.infer<typeof ArticleStatisticsSchema>

export const ArticleContentSchema = z
  .object({
    type: z
      .literal('article_content')
      .nullable()
      .meta({
        description: 'The type of object - `article_content` .',
        examples: ['article_content'],
      })
      .exactOptional(),
    content_id: z
      .string()
      .meta({
        description: "The unique identifier for the article's content in this locale.",
        examples: ['6871120'],
        readOnly: true,
      })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'The title of the article.', examples: ['How to create a new article'] })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'The description of the article.',
        examples: ['This article will show you how to create a new article.'],
      })
      .exactOptional(),
    body: z
      .string()
      .meta({
        description: 'The body of the article in HTML.',
        examples: ['This is the body of the article.'],
      })
      .exactOptional(),
    body_markdown: z
      .string()
      .nullable()
      .meta({
        description: 'The body of the article in markdown.',
        examples: ['# How to create a new article\n\nThis is the body of the article.\n'],
      })
      .exactOptional(),
    author_id: z
      .int()
      .meta({ description: 'The ID of the author of the article.', examples: ['5017691'] })
      .exactOptional(),
    state: z
      .enum(['published', 'draft'])
      .meta({
        description: 'Whether the article is `published` or is a `draft` .',
        examples: ['draft'],
      })
      .exactOptional(),
    created_at: z
      .int()
      .meta({
        description: 'The time when the article was created (seconds).',
        examples: [1663597223],
      })
      .exactOptional(),
    updated_at: z
      .int()
      .meta({
        description: 'The time when the article was last updated (seconds).',
        examples: [1663597260],
      })
      .exactOptional(),
    has_unpublished_changes: z
      .boolean()
      .meta({
        description:
          "Whether this locale's published content has unpublished changes staged as a draft on top of its live content.",
        examples: [false],
      })
      .exactOptional(),
    draft_updated_at: z
      .int()
      .nullable()
      .meta({
        description:
          "The time, in seconds, when this locale's staged draft was last edited, or `null` when there is no staged draft.",
        examples: [1663597260],
      })
      .exactOptional(),
    url: z.string().meta({ description: 'The URL of the article.' }).exactOptional(),
    audience_ids: z
      .array(z.int())
      .nullable()
      .meta({
        description:
          'The list of audience IDs this article content is targeted to for Fin AI Agent. On multilingual help centers this field appears per-locale inside `translated_content`. On single-language help centers it appears at the article root level. Empty array means no audience targeting is set.',
        examples: [[1, 2]],
      })
      .exactOptional(),
    ai_chatbot_availability: z
      .boolean()
      .meta({ description: 'Whether the article is available for AI Chatbot.', examples: [true] })
      .exactOptional(),
    ai_copilot_availability: z
      .boolean()
      .meta({ description: 'Whether the article is available for AI Copilot.', examples: [true] })
      .exactOptional(),
    ai_sales_agent_availability: z
      .boolean()
      .meta({
        description: 'Whether the article is available for AI Sales Agent.',
        examples: [true],
      })
      .exactOptional(),
    created_by_id: z
      .int()
      .nullable()
      .meta({
        description: 'The ID of the teammate who created this content version.',
        examples: [5017691],
        readOnly: true,
      })
      .exactOptional(),
    updated_by_id: z
      .int()
      .nullable()
      .meta({
        description: 'The ID of the teammate who last updated this content version.',
        examples: [5017691],
        readOnly: true,
      })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'The Content of an Article.' })

export type ArticleContent = z.infer<typeof ArticleContentSchema>

export const ArticleTranslatedContentSchema = z
  .object({
    type: z
      .literal('article_translated_content')
      .nullable()
      .meta({
        description: 'The type of object - article_translated_content.',
        examples: ['article_translated_content'],
      })
      .exactOptional(),
    ar: ArticleContentSchema.meta({
      description: 'The content of the article in Arabic',
    }).exactOptional(),
    bg: ArticleContentSchema.meta({
      description: 'The content of the article in Bulgarian',
    }).exactOptional(),
    bs: ArticleContentSchema.meta({
      description: 'The content of the article in Bosnian',
    }).exactOptional(),
    ca: ArticleContentSchema.meta({
      description: 'The content of the article in Catalan',
    }).exactOptional(),
    cs: ArticleContentSchema.meta({
      description: 'The content of the article in Czech',
    }).exactOptional(),
    da: ArticleContentSchema.meta({
      description: 'The content of the article in Danish',
    }).exactOptional(),
    de: ArticleContentSchema.meta({
      description: 'The content of the article in German',
    }).exactOptional(),
    el: ArticleContentSchema.meta({
      description: 'The content of the article in Greek',
    }).exactOptional(),
    en: ArticleContentSchema.meta({
      description: 'The content of the article in English',
    }).exactOptional(),
    es: ArticleContentSchema.meta({
      description: 'The content of the article in Spanish',
    }).exactOptional(),
    et: ArticleContentSchema.meta({
      description: 'The content of the article in Estonian',
    }).exactOptional(),
    fi: ArticleContentSchema.meta({
      description: 'The content of the article in Finnish',
    }).exactOptional(),
    fr: ArticleContentSchema.meta({
      description: 'The content of the article in French',
    }).exactOptional(),
    he: ArticleContentSchema.meta({
      description: 'The content of the article in Hebrew',
    }).exactOptional(),
    hr: ArticleContentSchema.meta({
      description: 'The content of the article in Croatian',
    }).exactOptional(),
    hu: ArticleContentSchema.meta({
      description: 'The content of the article in Hungarian',
    }).exactOptional(),
    id: ArticleContentSchema.meta({
      description: 'The content of the article in Indonesian',
    }).exactOptional(),
    it: ArticleContentSchema.meta({
      description: 'The content of the article in Italian',
    }).exactOptional(),
    ja: ArticleContentSchema.meta({
      description: 'The content of the article in Japanese',
    }).exactOptional(),
    ko: ArticleContentSchema.meta({
      description: 'The content of the article in Korean',
    }).exactOptional(),
    lt: ArticleContentSchema.meta({
      description: 'The content of the article in Lithuanian',
    }).exactOptional(),
    lv: ArticleContentSchema.meta({
      description: 'The content of the article in Latvian',
    }).exactOptional(),
    mn: ArticleContentSchema.meta({
      description: 'The content of the article in Mongolian',
    }).exactOptional(),
    nb: ArticleContentSchema.meta({
      description: 'The content of the article in Norwegian',
    }).exactOptional(),
    nl: ArticleContentSchema.meta({
      description: 'The content of the article in Dutch',
    }).exactOptional(),
    pl: ArticleContentSchema.meta({
      description: 'The content of the article in Polish',
    }).exactOptional(),
    pt: ArticleContentSchema.meta({
      description: 'The content of the article in Portuguese (Portugal)',
    }).exactOptional(),
    ro: ArticleContentSchema.meta({
      description: 'The content of the article in Romanian',
    }).exactOptional(),
    ru: ArticleContentSchema.meta({
      description: 'The content of the article in Russian',
    }).exactOptional(),
    sl: ArticleContentSchema.meta({
      description: 'The content of the article in Slovenian',
    }).exactOptional(),
    sr: ArticleContentSchema.meta({
      description: 'The content of the article in Serbian',
    }).exactOptional(),
    sv: ArticleContentSchema.meta({
      description: 'The content of the article in Swedish',
    }).exactOptional(),
    tr: ArticleContentSchema.meta({
      description: 'The content of the article in Turkish',
    }).exactOptional(),
    vi: ArticleContentSchema.meta({
      description: 'The content of the article in Vietnamese',
    }).exactOptional(),
    'pt-BR': ArticleContentSchema.meta({
      description: 'The content of the article in Portuguese (Brazil)',
    }).exactOptional(),
    'zh-CN': ArticleContentSchema.meta({
      description: 'The content of the article in Chinese (China)',
    }).exactOptional(),
    'zh-TW': ArticleContentSchema.meta({
      description: 'The content of the article in Chinese (Taiwan)',
    }).exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'The Translated Content of an Article. The keys are the locale codes and the values are the translated content of the article.',
  })

export type ArticleTranslatedContent = z.infer<typeof ArticleTranslatedContentSchema>

export const ReferenceSchema = z
  .object({
    type: z
      .string()
      .meta({ description: '', examples: ['contact'] })
      .exactOptional(),
    id: z
      .string()
      .nullable()
      .meta({ description: '', examples: ['1a2b3c'] })
      .exactOptional(),
  })
  .meta({ description: 'reference to another object' })

export type Reference = z.infer<typeof ReferenceSchema>

export const TagSchema = z
  .object({
    type: z
      .string()
      .meta({ description: 'value is "tag"', examples: ['tag'] })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The id of the tag', examples: ['123456'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the tag', examples: ['Test tag'] })
      .exactOptional(),
    applied_at: z
      .int()
      .nullable()
      .meta({
        description:
          'The time when the tag was applied to the object. Only present when the tag is returned as part of a tagging operation on a contact, conversation, ticket, article, internal article, content snippet, or external page, when listing the tags on a contact, or when it is returned as part of an external page. `null` when the tag has just been removed from an article, internal article, content snippet or external page. Removing a tag from a contact, conversation or ticket returns the original value.',
        examples: [1663597223],
      })
      .exactOptional(),
    applied_by: ReferenceSchema.nullable()
      .meta({
        description:
          'The admin who applied the tag. Only present when the tag is returned as part of a tagging operation on a contact, conversation, ticket, article, internal article, content snippet, or external page, when listing the tags on a contact, or when it is returned as part of an external page. `null` when the tag has just been removed from an article, internal article, content snippet or external page. Removing a tag from a contact, conversation or ticket returns the original value. When no admin is recorded, `type` is `nobody_admin` and `id` is `null`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A tag allows you to label your contacts, companies, conversations, tickets, articles, internal articles, content snippets and external pages, and list them using that tag.',
  })

export type Tag = z.infer<typeof TagSchema>

export const TagsSchema = z
  .object({
    type: z
      .literal('tag.list')
      .meta({ description: 'The type of the object', examples: ['tag.list'] })
      .exactOptional(),
    tags: z
      .array(TagSchema)
      .meta({ description: 'A list of tags objects associated with the object.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A list of tags objects associated with a conversation, article or internal article',
  })

export type Tags = z.infer<typeof TagsSchema>

export const ArticleListItemSchema = z
  .object({
    type: z
      .literal('article')
      .default('article')
      .meta({ description: 'The type of object - `article`.', examples: ['article'] })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the article which is given by Intercom.',
        examples: ['6871119'],
      })
      .exactOptional(),
    workspace_id: z
      .string()
      .meta({
        description: 'The id of the workspace which the article belongs to.',
        examples: ['hfi1bx4l'],
      })
      .exactOptional(),
    content_id: z
      .string()
      .meta({
        description:
          "The unique identifier for the article's content. For multilingual articles, this will be the identifier of the default language's content.",
        examples: ['6871120'],
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description:
          "The title of the article. For multilingual articles, this will be the title of the default language's content.",
        examples: ['Default language title'],
      })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({
        description:
          "The description of the article. For multilingual articles, this will be the description of the default language's content.",
        examples: ['Default language description'],
      })
      .exactOptional(),
    body: z
      .string()
      .nullable()
      .meta({
        description:
          "The body of the article in HTML. For multilingual articles, this will be the body of the default language's content.",
        examples: ['Default language body in html'],
      })
      .exactOptional(),
    body_markdown: z
      .string()
      .nullable()
      .meta({
        description:
          "The body of the article in markdown. For multilingual articles, this will be the body of the default language's content.",
        examples: ['# Default language title\n\nDefault language body in markdown\n'],
      })
      .exactOptional(),
    author_id: z
      .int()
      .meta({
        description:
          "The id of the author of the article. For multilingual articles, this will be the id of the author of the default language's content. Must be a teammate on the help center's workspace.",
        examples: ['5017691'],
      })
      .exactOptional(),
    state: z
      .enum(['published', 'draft'])
      .default('draft')
      .meta({
        description:
          "Whether the article is `published` or is a `draft`. For multilingual articles, this will be the state of the default language's content.",
        examples: ['published'],
      })
      .exactOptional(),
    created_at: z
      .int()
      .meta({
        description:
          "The time when the article was created. For multilingual articles, this will be the timestamp of creation of the default language's content in seconds.",
        examples: [1672928359],
      })
      .exactOptional(),
    updated_at: z
      .int()
      .meta({
        description:
          "The time when the article was last updated. For multilingual articles, this will be the timestamp of last update of the default language's content in seconds.",
        examples: [1672928610],
      })
      .exactOptional(),
    has_unpublished_changes: z
      .boolean()
      .meta({
        description:
          "Whether the published article has unpublished changes staged as a draft on top of its live content. For multilingual articles this reflects the default language's content; a pure draft (never published) reports `false`.",
        examples: [false],
      })
      .exactOptional(),
    draft_updated_at: z
      .int()
      .nullable()
      .meta({
        description:
          'The time, in seconds, when the staged draft was last edited, or `null` when there is no staged draft.',
        examples: [1672928610],
      })
      .exactOptional(),
    url: z
      .string()
      .nullable()
      .meta({
        description:
          "The URL of the article. For multilingual articles, this will be the URL of the default language's content.",
        examples: ['http://intercom.test/help/en/articles/3-default-language'],
      })
      .exactOptional(),
    parent_ids: z
      .array(z.int())
      .meta({
        description:
          "The ids of the article's parent collections or sections. An article without this field stands alone.",
        examples: [[18, 19]],
      })
      .exactOptional(),
    audience_ids: z
      .array(z.int())
      .nullable()
      .meta({
        description:
          'The list of audience IDs this article is targeted to for Fin AI Agent. This field is only returned for single-language help centers. For multilingual help centers it appears per locale inside `translated_content`. Empty array means no audience targeting is set.',
        examples: [[1, 2]],
      })
      .exactOptional(),
    ai_chatbot_availability: z
      .boolean()
      .meta({
        description:
          "Whether the article is available for AI Chatbot. For multilingual articles, this will be the value of the default language's content.",
        examples: [true],
      })
      .exactOptional(),
    ai_copilot_availability: z
      .boolean()
      .meta({
        description:
          "Whether the article is available for AI Copilot. For multilingual articles, this will be the value of the default language's content.",
        examples: [true],
      })
      .exactOptional(),
    ai_sales_agent_availability: z
      .boolean()
      .meta({
        description:
          "Whether the article is available for AI Sales Agent. For multilingual articles, this will be the value of the default language's content.",
        examples: [true],
      })
      .exactOptional(),
    created_by_id: z
      .int()
      .nullable()
      .meta({
        description:
          "The ID of the teammate who created the article. For multilingual articles, this will be the creator of the default language's content.",
        examples: [5017691],
        readOnly: true,
      })
      .exactOptional(),
    updated_by_id: z
      .int()
      .nullable()
      .meta({
        description:
          "The ID of the teammate who last updated the article. For multilingual articles, this will be the last editor of the default language's content.",
        examples: [5017691],
        readOnly: true,
      })
      .exactOptional(),
    exclude_from_article_suggestions: z
      .boolean()
      .meta({
        description: 'Whether the article is excluded from Fin AI Agent article suggestions.',
        examples: [false],
        readOnly: true,
      })
      .exactOptional(),
    help_center_audience: z
      .enum([
        'everyone',
        'all_users',
        'all_visitors',
        'all_leads',
        'all_visitors_and_leads',
        'restricted',
      ])
      .nullable()
      .meta({
        description:
          'The audience that can view this article in the Help Center. `everyone` means all users and visitors can view it; `restricted` indicates a custom audience ruleset. For multilingual articles, this is the article-level audience.',
        examples: ['everyone'],
        readOnly: true,
      })
      .exactOptional(),
    scheduled_publish_at: z
      .int()
      .nullable()
      .meta({
        description:
          'The Unix timestamp (in seconds) at which the article is scheduled to be published. `null` when no publish is scheduled. Mutually exclusive with `scheduled_unpublish_at` — at most one pending schedule exists per article.',
        examples: [1769443200],
        readOnly: true,
      })
      .exactOptional(),
    scheduled_unpublish_at: z
      .int()
      .nullable()
      .meta({
        description:
          'The Unix timestamp (in seconds) at which the article is scheduled to be unpublished. `null` when no unpublish is scheduled. Mutually exclusive with `scheduled_publish_at` — at most one pending schedule exists per article.',
        examples: [1769443200],
        readOnly: true,
      })
      .exactOptional(),
    default_locale: z
      .string()
      .meta({
        description:
          'The default locale of the help center. This field is only returned for multilingual help centers.',
        examples: ['en'],
      })
      .exactOptional(),
    translated_content: ArticleTranslatedContentSchema.nullable().exactOptional(),
    tags: TagsSchema.exactOptional(),
    folder_id: z
      .int()
      .nullable()
      .meta({
        description: 'The ID of the folder this article belongs to, or null if not in a folder.',
        examples: [6],
      })
      .exactOptional(),
  })
  .meta({ description: 'The data returned about your articles when you list them.' })

export type ArticleListItem = z.infer<typeof ArticleListItemSchema>

export const ArticleSchema = ArticleListItemSchema.meta({
  description:
    'The Articles API is a central place to gather all information and take actions on your articles. Articles can live within collections and sections, or alternatively they can stand alone.',
})

export type Article = z.infer<typeof ArticleSchema>

export const InternalArticleListItemSchema = z
  .object({
    id: z
      .int()
      .meta({
        description: 'The unique identifier for the article which is given by Intercom.',
        examples: [6871119],
      })
      .exactOptional(),
    title: z.string().meta({ description: 'The title of the article.' }).exactOptional(),
    body: z
      .string()
      .nullable()
      .meta({
        description: 'The body of the article in HTML.',
        examples: ['Default language body in html'],
      })
      .exactOptional(),
    body_markdown: z
      .string()
      .nullable()
      .meta({
        description: 'The body of the article in markdown.',
        examples: ['# Internal Guide\n\nBody of the article in markdown\n'],
      })
      .exactOptional(),
    owner_id: z
      .int()
      .meta({ description: 'The id of the owner of the article.', examples: [5017691] })
      .exactOptional(),
    author_id: z
      .int()
      .meta({ description: 'The id of the author of the article.', examples: [5017691] })
      .exactOptional(),
    created_at: z
      .int()
      .meta({ description: 'The time when the article was created.', examples: [1672928359] })
      .exactOptional(),
    updated_at: z
      .int()
      .meta({ description: 'The time when the article was last updated.', examples: [1672928610] })
      .exactOptional(),
    locale: z.string().meta({ description: 'The default locale of the article.' }).exactOptional(),
    folder_id: z
      .int()
      .nullable()
      .meta({
        description: 'The ID of the folder this article belongs to, or null if not in a folder.',
        examples: [6],
      })
      .exactOptional(),
    audience_ids: z
      .array(z.int())
      .nullable()
      .meta({
        description:
          'The list of audience IDs this internal article is targeted to for Fin AI Agent. Empty array means no audience targeting is set.',
        examples: [[1, 2]],
      })
      .exactOptional(),
    ai_chatbot_availability: z
      .boolean()
      .meta({
        description: 'Whether the internal article is available for AI Chatbot (Fin).',
        examples: [true],
      })
      .exactOptional(),
    ai_copilot_availability: z
      .boolean()
      .meta({
        description: 'Whether the internal article is available for AI Copilot.',
        examples: [true],
      })
      .exactOptional(),
    ai_sales_agent_availability: z
      .boolean()
      .meta({
        description: 'Whether the internal article is available for AI Sales Agent.',
        examples: [true],
      })
      .exactOptional(),
    tags: TagsSchema.exactOptional(),
  })
  .meta({ description: 'The data returned about your internal articles when you list them.' })

export type InternalArticleListItem = z.infer<typeof InternalArticleListItemSchema>

export const InternalArticleSchema = InternalArticleListItemSchema.meta({
  description:
    'The Internal Articles API is a central place to gather all information and take actions on your internal articles.',
})

export type InternalArticle = z.infer<typeof InternalArticleSchema>

export const InternalArticleListSchema = z
  .object({
    type: z
      .literal('list')
      .meta({ description: 'The type of the object - `list`.', examples: ['list'] })
      .exactOptional(),
    pages: PagesLinkSchema.exactOptional(),
    total_count: z
      .int()
      .meta({ description: 'A count of the total number of internal articles.', examples: [1] })
      .exactOptional(),
    data: z
      .array(InternalArticleListItemSchema)
      .meta({ description: 'An array of Internal Article objects' })
      .exactOptional(),
  })
  .meta({ description: 'This will return a list of internal articles for the App.' })

export type InternalArticleList = z.infer<typeof InternalArticleListSchema>

export const FolderSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The unique identifier for the folder', examples: [6] })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'The name of the folder. Returned HTML-escaped, for example `&` as `&amp;`.',
        examples: ['Product Documentation'],
      })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({
        description: 'The description of the folder',
        examples: ['Internal product documentation'],
      })
      .exactOptional(),
    emoji: z
      .string()
      .nullable()
      .meta({ description: 'An emoji associated with the folder', examples: ['📚'] })
      .exactOptional(),
    parent_folder_id: z
      .int()
      .nullable()
      .meta({
        description: 'The ID of the parent folder, or null if this is a root folder',
        examples: [null],
      })
      .exactOptional(),
    content_count: z
      .int()
      .meta({ description: 'The number of content items in this folder', examples: [5] })
      .exactOptional(),
    created_at: z
      .int()
      .meta({
        description: 'The time when the folder was created (seconds)',
        examples: [1672928359],
      })
      .exactOptional(),
    updated_at: z
      .int()
      .meta({
        description: 'The time when the folder was last updated (seconds)',
        examples: [1672928610],
      })
      .exactOptional(),
  })
  .meta({ description: 'A folder for organizing content' })

export type Folder = z.infer<typeof FolderSchema>

export const DeletedFolderObjectSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'The unique identifier for the deleted folder', examples: ['6'] })
      .exactOptional(),
    object: z
      .literal('folder')
      .meta({ description: 'The type of object - `folder`.', examples: ['folder'] })
      .exactOptional(),
    deleted: z
      .boolean()
      .meta({ description: 'Whether the folder was successfully deleted.', examples: [true] })
      .exactOptional(),
  })
  .meta({ description: 'Response returned when a folder is deleted' })

export type DeletedFolderObject = z.infer<typeof DeletedFolderObjectSchema>

export const ArticleListSchema = z
  .object({
    type: z
      .literal('list')
      .meta({ description: 'The type of the object - `list`.', examples: ['list'] })
      .exactOptional(),
    pages: PagesLinkSchema.exactOptional(),
    total_count: z
      .int()
      .meta({ description: 'A count of the total number of articles.', examples: [1] })
      .exactOptional(),
    data: z
      .array(ArticleListItemSchema)
      .meta({ description: 'An array of Article objects' })
      .exactOptional(),
  })
  .meta({ description: 'This will return a list of articles for the App.' })

export type ArticleList = z.infer<typeof ArticleListSchema>

export const ArticleSearchHighlightsSchema = z
  .object({
    article_id: z
      .string()
      .meta({ description: 'The ID of the corresponding article.', examples: ['123'] })
      .exactOptional(),
    highlighted_title: z
      .array(
        z
          .object({
            type: z
              .enum(['highlight', 'plain'])
              .meta({
                description: 'The type of text - `highlight` or `plain`.',
                examples: ['The highlight is '],
              })
              .exactOptional(),
            text: z
              .string()
              .meta({ description: 'The text of the title.', examples: ['my query'] })
              .exactOptional(),
          })
          .meta({ description: 'A highlighted article title.' }),
      )
      .meta({ description: 'An Article title highlighted.' })
      .exactOptional(),
    highlighted_summary: z
      .array(
        z
          .array(
            z
              .object({
                type: z
                  .enum(['highlight', 'plain'])
                  .meta({
                    description: 'The type of text - `highlight` or `plain`.',
                    examples: ['How to highlight '],
                  })
                  .exactOptional(),
                text: z
                  .string()
                  .meta({ description: 'The text of the title.', examples: ['my query'] })
                  .exactOptional(),
              })
              .meta({ description: 'An instance of highlighted summary text.' }),
          )
          .meta({
            description:
              'An array containing the highlighted summary text split into chunks of plain and highlighted text.',
          }),
      )
      .meta({ description: 'An Article description and body text highlighted.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The highlighted results of an Article search. In the examples provided my search query is always "my query".',
  })

export type ArticleSearchHighlights = z.infer<typeof ArticleSearchHighlightsSchema>

export const ArticleSearchResponseSchema = z
  .object({
    type: z
      .literal('list')
      .meta({ description: 'The type of the object - `list`.', examples: ['list'] })
      .exactOptional(),
    total_count: z
      .int()
      .meta({
        description: 'The total number of Articles matching the search query',
        examples: [5],
      })
      .exactOptional(),
    data: z
      .object({
        articles: z
          .array(ArticleSchema)
          .meta({ description: 'An array of Article objects' })
          .exactOptional(),
        highlights: z
          .array(ArticleSearchHighlightsSchema)
          .meta({ description: 'A corresponding array of highlighted Article content' })
          .exactOptional(),
      })
      .meta({
        description:
          'An object containing the results of the search. When no articles match, this is an empty array instead.',
      })
      .exactOptional(),
    pages: PagesLinkSchema.exactOptional(),
  })
  .meta({ description: 'The results of an Article search' })

export type ArticleSearchResponse = z.infer<typeof ArticleSearchResponseSchema>

export const InternalArticleSearchResponseSchema = z
  .object({
    type: z
      .literal('list')
      .meta({ description: 'The type of the object - `list`.', examples: ['list'] })
      .exactOptional(),
    total_count: z
      .int()
      .meta({
        description: 'The total number of Internal Articles matching the search query',
        examples: [5],
      })
      .exactOptional(),
    internal_articles: z
      .array(InternalArticleSchema)
      .meta({ description: 'An array of Internal Article objects' })
      .exactOptional(),
    pages: PagesLinkSchema.exactOptional(),
  })
  .meta({ description: 'The results of an Internal Article search' })

export type InternalArticleSearchResponse = z.infer<typeof InternalArticleSearchResponseSchema>

export const ArticleVersionSchema = z
  .object({
    type: z
      .literal('article_version')
      .meta({
        description:
          "String representing the object's type. Always has the value `article_version`.",
        examples: ['article_version'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The unique identifier for the version.', examples: ['301'] })
      .exactOptional(),
    article_id: z
      .string()
      .meta({
        description: 'The unique identifier of the article this version belongs to.',
        examples: ['123'],
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description: 'The title of the article at this version.',
        examples: ['This is the article title'],
      })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({ description: 'The description of the article at this version.', examples: [''] })
      .exactOptional(),
    body: z
      .string()
      .nullable()
      .meta({
        description: 'The HTML body of the article at this version.',
        examples: ['<p class="no-margin">Body of this version</p>'],
      })
      .exactOptional(),
    body_markdown: z
      .string()
      .nullable()
      .meta({
        description: 'The Markdown body of the article at this version.',
        examples: ['Body of this version\n'],
      })
      .exactOptional(),
    author_id: z
      .string()
      .meta({
        description: "The id of the teammate listed as the article's author at this version.",
        examples: ['991267502'],
      })
      .exactOptional(),
    created_by_id: z
      .string()
      .nullable()
      .meta({
        description: 'The id of the teammate who created this version.',
        examples: ['5017691'],
      })
      .exactOptional(),
    created_via: z
      .string()
      .meta({
        description: 'How this version was created (for example `web`, `api`).',
        examples: ['web'],
      })
      .exactOptional(),
    from_version_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The id of the version this version was created from, or `null` if this is the first version.',
        examples: ['300'],
      })
      .exactOptional(),
    state: z
      .enum(['published', 'draft'])
      .meta({
        description:
          '`published` if this is the version that is currently live; `draft` for every other version, including earlier versions that are no longer live and staged changes that have not been published.',
        examples: ['published'],
      })
      .exactOptional(),
    created_at: z
      .int()
      .meta({
        description: 'The time the version was created, as a UTC Unix timestamp.',
        examples: [1734537292],
      })
      .exactOptional(),
    updated_at: z
      .int()
      .meta({
        description: 'The time the version was last updated, as a UTC Unix timestamp.',
        examples: [1734537292],
      })
      .exactOptional(),
  })
  .meta({ description: 'A historical version of an article, including its content.' })

export type ArticleVersion = z.infer<typeof ArticleVersionSchema>

export const ArticleVersionSummarySchema = z
  .object({
    type: z
      .literal('article_version')
      .meta({
        description:
          "String representing the object's type. Always has the value `article_version`.",
        examples: ['article_version'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The unique identifier for the version.', examples: ['301'] })
      .exactOptional(),
    article_id: z
      .string()
      .meta({
        description: 'The unique identifier of the article this version belongs to.',
        examples: ['123'],
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description: 'The title of the article at this version.',
        examples: ['This is the article title'],
      })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({ description: 'The description of the article at this version.', examples: [''] })
      .exactOptional(),
    author_id: z
      .string()
      .meta({
        description: "The id of the teammate listed as the article's author at this version.",
        examples: ['991267502'],
      })
      .exactOptional(),
    created_by_id: z
      .string()
      .nullable()
      .meta({
        description: 'The id of the teammate who created this version.',
        examples: ['5017691'],
      })
      .exactOptional(),
    created_via: z
      .string()
      .meta({
        description: 'How this version was created (for example `web`, `api`).',
        examples: ['web'],
      })
      .exactOptional(),
    from_version_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The id of the version this version was created from, or `null` if this is the first version.',
        examples: ['300'],
      })
      .exactOptional(),
    state: z
      .enum(['published', 'draft'])
      .meta({
        description:
          '`published` if this is the version that is currently live; `draft` for every other version, including earlier versions that are no longer live and staged changes that have not been published.',
        examples: ['published'],
      })
      .exactOptional(),
    created_at: z
      .int()
      .meta({
        description: 'The time the version was created, as a UTC Unix timestamp.',
        examples: [1734537292],
      })
      .exactOptional(),
  })
  .meta({
    description:
      "A metadata summary of an article version, as returned by the version-history list endpoint. Omits the version's body content - fetch a single version to retrieve its `body` and `body_markdown`.",
  })

export type ArticleVersionSummary = z.infer<typeof ArticleVersionSummarySchema>

export const ArticleVersionListSchema = z
  .object({
    type: z
      .literal('list')
      .meta({ description: 'The type of the object - `list`.', examples: ['list'] })
      .exactOptional(),
    pages: PagesLinkSchema.exactOptional(),
    total_count: z
      .int()
      .meta({ description: 'A count of the total number of versions.', examples: [2] })
      .exactOptional(),
    data: z
      .array(ArticleVersionSummarySchema)
      .meta({ description: 'An array of Article version summary objects.' })
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of versions of an article.' })

export type ArticleVersionList = z.infer<typeof ArticleVersionListSchema>

export const AssignConversationRequestSchema = z
  .object({
    message_type: z.literal('assignment').meta({ examples: ['assignment'] }),
    type: z.enum(['admin', 'team']).meta({ examples: ['admin'] }),
    admin_id: z
      .string()
      .meta({
        description: 'The id of the admin who is performing the action.',
        examples: ['12345'],
      }),
    assignee_id: z
      .string()
      .meta({
        description:
          'The `id` of the `admin` or `team` which will be assigned the conversation. A conversation can be assigned both an admin and a team.\\nSet `0` if you want this assign to no admin or team (ie. Unassigned).',
        examples: ['4324241'],
      }),
    body: z
      .string()
      .meta({
        description: 'Optionally you can send a response in the conversation when it is assigned.',
        examples: ['Let me pass you over to one of my colleagues.'],
      })
      .exactOptional(),
    skip_reopen: z
      .boolean()
      .default(false)
      .meta({
        description:
          'When true, assigning a closed conversation leaves it closed instead of reopening it. No reopen event is recorded, so the conversation keeps its original close timestamp and the assignment does not count as a new closure in reporting.',
        examples: [true],
      })
      .exactOptional(),
    skip_notifications: z
      .boolean()
      .meta({
        description:
          'Option to disable notifications when assigning a conversation. Available from API version 2.15.',
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({ description: 'Payload of the request to assign a conversation' })

export type AssignConversationRequest = z.infer<typeof AssignConversationRequestSchema>

export const CustomerRequestSchema = z
  .xor([
    z.object({
      intercom_user_id: z
        .string()
        .meta({
          description: 'The identifier for the contact as given by Intercom.',
          examples: ['6329bd9ffe4e2e91dac76188'],
        }),
    }),
    z.object({
      user_id: z
        .string()
        .meta({
          description:
            'The external_id you have defined for the contact who is being added as a participant.',
          examples: ['2e91dac761886329bd9ffe4e'],
        }),
    }),
    z.object({
      email: z
        .string()
        .meta({
          description:
            'The email you have defined for the contact who is being added as a participant.',
          examples: ['sam.sung@example.com'],
        }),
    }),
  ])
  .nullable()

export type CustomerRequest = z.infer<typeof CustomerRequestSchema>

export const AttachContactToConversationRequestSchema = z
  .object({
    admin_id: z
      .string()
      .meta({
        description:
          'The `id` of the admin who is adding the new participant. Send this to act as an admin.',
        examples: ['12345'],
      })
      .exactOptional(),
    intercom_user_id: z
      .string()
      .meta({
        description:
          'The identifier, as given by Intercom, of the contact who is adding the new participant. Send this, `user_id` or `email` to act as a contact.',
        examples: ['6329bd9ffe4e2e91dac76188'],
      })
      .exactOptional(),
    user_id: z
      .string()
      .meta({
        description:
          'The `external_id` you have defined for the contact who is adding the new participant.',
        examples: ['2e91dac761886329bd9ffe4e'],
      })
      .exactOptional(),
    email: z
      .string()
      .meta({
        description: 'The email of the contact who is adding the new participant.',
        examples: ['winstonsmith@truth.org'],
      })
      .exactOptional(),
    customer: CustomerRequestSchema.meta({
      description:
        'The contact to add as a participant. Identify them with exactly one of `intercom_user_id`, `user_id` or `email`.',
    }),
  })
  .meta({
    description:
      'Payload of the request to add a contact to a conversation. Say who is adding the contact in one of two ways: send `admin_id` to act as an admin, or send one of `intercom_user_id`, `user_id` or `email` to act as a contact. Sending both, or neither, returns a `422` error. Use `customer` to identify the contact to add.',
  })

export type AttachContactToConversationRequest = z.infer<
  typeof AttachContactToConversationRequestSchema
>

export const ConversationParticipantsResponseSchema = z
  .object({
    customers: z
      .array(
        z.object({
          type: z
            .string()
            .meta({
              description: 'The role of the participant. Can be "user" or "lead"',
              examples: ['user'],
            }),
          id: z
            .string()
            .meta({
              description: 'The unique identifier for the participant',
              examples: ['6762f1a61bb69f9f2193bbd8'],
            }),
        }),
      )
      .meta({
        description: 'The conversation participants after the change',
        examples: [[{ type: 'user', id: '6762f1a61bb69f9f2193bbd8' }]],
      }),
  })
  .meta({
    description:
      'The participants of the conversation, returned after attaching or detaching a contact',
  })

export type ConversationParticipantsResponse = z.infer<
  typeof ConversationParticipantsResponseSchema
>

export const BrandSchema = z
  .object({
    type: z
      .string()
      .meta({ description: 'The type of object', examples: ['brand'] })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'Unique brand identifier. For default brand, matches the workspace ID',
        examples: ['10'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Display name of the brand', examples: ['Default Brand'] })
      .exactOptional(),
    is_default: z
      .boolean()
      .meta({ description: "Whether this is the workspace's default brand", examples: [true] })
      .exactOptional(),
    created_at: z
      .int()
      .meta({ description: 'Unix timestamp of brand creation', examples: [1673778600] })
      .exactOptional(),
    updated_at: z
      .int()
      .meta({ description: 'Unix timestamp of last modification', examples: [1711031100] })
      .exactOptional(),
    help_center_id: z
      .string()
      .meta({ description: 'Associated help center identifier', examples: ['10'] })
      .exactOptional(),
    default_address_settings_id: z
      .string()
      .meta({ description: 'Default email settings ID for this brand', examples: ['15'] })
      .exactOptional(),
  })
  .meta({ description: 'Represents a branding configuration for the workspace' })

export type Brand = z.infer<typeof BrandSchema>

export const BrandListSchema = z
  .object({
    type: z
      .string()
      .meta({ description: 'The type of object', examples: ['list'] })
      .exactOptional(),
    data: z.array(BrandSchema).exactOptional(),
  })
  .meta({ description: 'A list of brands' })

export type BrandList = z.infer<typeof BrandListSchema>

export const TeamMetricSchema = z
  .object({
    type: z
      .string()
      .meta({ examples: ['team_metric'] })
      .exactOptional(),
    admin_id: z
      .string()
      .meta({ description: 'The unique identifier for the admin.', examples: ['123'] })
      .exactOptional(),
    open: z
      .int()
      .meta({
        description: 'The number of open conversations assigned to the admin.',
        examples: [5],
      })
      .exactOptional(),
    idle: z
      .int()
      .meta({
        description:
          'The number of idle conversations assigned to the admin. A conversation is idle when it has been open and waiting for an admin reply longer than the idle_threshold.',
        examples: [2],
      })
      .exactOptional(),
    snoozed: z
      .int()
      .meta({
        description: 'The number of snoozed conversations assigned to the admin.',
        examples: [1],
      })
      .exactOptional(),
  })
  .meta({ description: 'Per-admin activity metrics within a team.' })

export type TeamMetric = z.infer<typeof TeamMetricSchema>

export const TeamMetricListSchema = z
  .object({
    type: z
      .string()
      .meta({ examples: ['team_metric.list'] })
      .exactOptional(),
    data: z.array(TeamMetricSchema).exactOptional(),
  })
  .meta({ description: 'A list of team metrics.' })

export type TeamMetricList = z.infer<typeof TeamMetricListSchema>

export const AwayStatusReasonSchema = z.object({
  type: z
    .string()
    .meta({ examples: ['away_status_reason'] })
    .exactOptional(),
  id: z
    .string()
    .meta({ description: 'The unique identifier for the away status reason' })
    .exactOptional(),
  label: z
    .string()
    .meta({ description: 'The display text for the away status reason', examples: ['On a break'] })
    .exactOptional(),
  emoji: z
    .string()
    .meta({ description: 'The emoji associated with the status reason', examples: ['☕'] })
    .exactOptional(),
  order: z
    .int()
    .meta({ description: 'The display order of the status reason', examples: [1] })
    .exactOptional(),
  deleted: z
    .boolean()
    .meta({ description: 'Whether the status reason has been soft deleted', examples: [false] })
    .exactOptional(),
  associated_to_phone_status: z
    .enum(['wrap_up', 'on_a_call', 'coaching'])
    .nullable()
    .meta({
      description:
        'The phone status this away status reason is configured for, or null if it is not associated with one.',
      examples: ['wrap_up'],
    })
    .exactOptional(),
})

export type AwayStatusReason = z.infer<typeof AwayStatusReasonSchema>

export const AwayStatusReasonListSchema = z
  .object({
    type: z
      .literal('list')
      .meta({ description: 'The type of the object', examples: ['list'] })
      .exactOptional(),
    data: z
      .array(AwayStatusReasonSchema)
      .meta({ description: 'A list of away status reason objects.' })
      .exactOptional(),
  })
  .meta({ description: 'A list of away status reasons.' })

export type AwayStatusReasonList = z.infer<typeof AwayStatusReasonListSchema>

export const BannerSchema = z
  .object({
    type: z
      .string()
      .meta({
        description: "String representing the object's type. Always has the value `banner`.",
        examples: ['banner'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The id of the banner.', examples: ['486517'] })
      .exactOptional(),
    view_id: z
      .string()
      .meta({
        description:
          "The id of the contact's view of this banner. Pass this to the dismiss endpoint to record a dismissal.",
        examples: ['645719311'],
      })
      .exactOptional(),
    title: z
      .string()
      .nullable()
      .meta({
        description: "The banner's title. `null` when the banner has no title.",
        examples: ['Hi there'],
      })
      .exactOptional(),
    body: z
      .string()
      .nullable()
      .meta({
        description: "The banner's body content as HTML.",
        examples: ['<p class="no-margin">Hi there!</p>'],
      })
      .exactOptional(),
    style: z
      .string()
      .meta({ description: 'How the banner is displayed.', examples: ['inline'] })
      .exactOptional(),
    position: z
      .string()
      .meta({ description: 'Where the banner is positioned.', examples: ['top'] })
      .exactOptional(),
    show_dismiss_button: z
      .boolean()
      .meta({
        description: 'Whether the banner should display a dismiss control.',
        examples: [true],
      })
      .exactOptional(),
    action: z
      .object({
        type: z
          .string()
          .meta({
            description:
              'The kind of action. One of `url`, `reaction`, `email_collector`, or `product_tour`.',
            examples: ['url'],
          })
          .exactOptional(),
        label: z
          .string()
          .nullable()
          .meta({
            description: 'For `url` actions, the label shown on the action link or button.',
            examples: ['Learn more'],
          })
          .exactOptional(),
        target: z
          .string()
          .nullable()
          .meta({
            description: 'For `url` actions, the URL the contact is sent to.',
            examples: ['https://www.intercom.com/pricing'],
          })
          .exactOptional(),
        reaction_set: z
          .array(
            z.object({
              index: z
                .int()
                .meta({ description: "The reaction's position in the set.", examples: [0] })
                .exactOptional(),
              unicode_emoticon: z
                .string()
                .meta({ description: "The reaction's unicode emoji.", examples: ['👍'] })
                .exactOptional(),
            }),
          )
          .meta({ description: 'For `reaction` actions, the reactions a contact can choose from.' })
          .exactOptional(),
        tour_id: z
          .string()
          .nullable()
          .meta({
            description: 'For `product_tour` actions, the id of the product tour to launch.',
            examples: ['12345'],
          })
          .exactOptional(),
        tour_url: z
          .string()
          .nullable()
          .meta({
            description: 'For `product_tour` actions, the URL that launches the product tour.',
            examples: ['https://app.intercom.com/tours/12345'],
          })
          .exactOptional(),
      })
      .nullable()
      .meta({
        description:
          'The action a contact can take on the banner, or `null` when the banner has\nno action. The fields present depend on `type`:\n`url` (`label`, `target`), `reaction` (`reaction_set`),\n`email_collector`, or `product_tour` (`tour_id`, `tour_url`).\n',
      })
      .exactOptional(),
    client_targeting: z
      .array(z.object({}))
      .nullable()
      .meta({
        description:
          'Reserved for future use. Always `null` in the current version — banners\nthat depend on client-side targeting rules (such as page URL or time on\npage) are not returned by this endpoint.\n',
      })
      .exactOptional(),
    created_at: z
      .int()
      .meta({
        description: "The time the contact's view of this banner was created.",
        examples: [1780580493],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A banner the contact currently matches, with the content and view identifier needed to display and dismiss it.',
  })

export type Banner = z.infer<typeof BannerSchema>

export const BannerListSchema = z
  .object({
    type: z
      .string()
      .meta({
        description: "String representing the object's type. Always has the value `list`.",
        examples: ['list'],
      })
      .exactOptional(),
    data: z.array(BannerSchema).meta({ description: 'An array of banners.' }).exactOptional(),
  })
  .meta({ description: 'A list of banners a contact currently matches.' })

export type BannerList = z.infer<typeof BannerListSchema>

export const BannerDismissSchema = z
  .object({
    type: z
      .string()
      .meta({
        description:
          "String representing the object's type. Always has the value `banner_dismiss`.",
        examples: ['banner_dismiss'],
      })
      .exactOptional(),
    view_id: z
      .string()
      .meta({ description: 'The id of the dismissed banner view.', examples: ['645719311'] })
      .exactOptional(),
    dismissed: z
      .boolean()
      .meta({ description: 'Whether the banner view is dismissed.', examples: [true] })
      .exactOptional(),
  })
  .meta({ description: 'The result of dismissing a banner for a contact.' })

export type BannerDismiss = z.infer<typeof BannerDismissSchema>

export const ChangeTicketTypeRequestSchema = z
  .object({
    ticket_type_id: z
      .string()
      .meta({
        description:
          'The ID of the new ticket type. Must be in the same category as the current type.',
        examples: ['1234'],
      }),
    ticket_state_id: z
      .string()
      .meta({
        description: 'The ID of the ticket state for the new ticket type.',
        examples: ['5678'],
      }),
    ticket_attributes: z
      .object({})
      .meta({
        description:
          'The attributes to set on the ticket for the new type. Attributes matching by name and type are transferred automatically from the old type; values provided here override the transferred values.',
        examples: [{ _default_title_: 'example', _default_description_: 'having a problem' }],
      })
      .exactOptional(),
  })
  .meta({ description: 'You can change the type of a Ticket' })

export type ChangeTicketTypeRequest = z.infer<typeof ChangeTicketTypeRequestSchema>

export const CloseConversationRequestSchema = z
  .object({
    message_type: z.literal('close').meta({ examples: ['close'] }),
    type: z.literal('admin').meta({ examples: ['admin'] }),
    admin_id: z
      .string()
      .meta({
        description: 'The id of the admin who is performing the action.',
        examples: ['12345'],
      }),
    body: z
      .string()
      .meta({
        description:
          'Optionally you can leave a message in the conversation to provide additional context to the user and other teammates.',
        examples: [' This conversation is now closed!'],
      })
      .exactOptional(),
    assignee_id: z
      .string()
      .meta({
        description:
          'The `id` of the `admin` or `team` to assign the conversation to when it is closed. Set `0` to unassign it, which clears both the teammate and the team assignee.',
        examples: ['4324241'],
      })
      .exactOptional(),
    skip_notifications: z
      .boolean()
      .meta({
        description:
          'Option to disable notifications when closing a conversation. Available from API version 2.15.',
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({ description: 'Payload of the request to close a conversation' })

export type CloseConversationRequest = z.infer<typeof CloseConversationRequestSchema>

export const GroupContentSchema = z
  .object({
    type: z
      .literal('group_content')
      .nullable()
      .meta({ description: 'The type of object - `group_content` .', examples: ['group_content'] })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'The name of the collection or section.',
        examples: ['Collection name'],
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'The description of the collection. Only available for collections.',
        examples: [' Collection description'],
      })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'The Content of a Group.' })

export type GroupContent = z.infer<typeof GroupContentSchema>

export const GroupTranslatedContentSchema = z
  .object({
    type: z
      .literal('group_translated_content')
      .nullable()
      .meta({
        description: 'The type of object - group_translated_content.',
        examples: ['group_translated_content'],
      })
      .exactOptional(),
    ar: GroupContentSchema.meta({
      description: 'The content of the group in Arabic',
    }).exactOptional(),
    bg: GroupContentSchema.meta({
      description: 'The content of the group in Bulgarian',
    }).exactOptional(),
    bs: GroupContentSchema.meta({
      description: 'The content of the group in Bosnian',
    }).exactOptional(),
    ca: GroupContentSchema.meta({
      description: 'The content of the group in Catalan',
    }).exactOptional(),
    cs: GroupContentSchema.meta({
      description: 'The content of the group in Czech',
    }).exactOptional(),
    da: GroupContentSchema.meta({
      description: 'The content of the group in Danish',
    }).exactOptional(),
    de: GroupContentSchema.meta({
      description: 'The content of the group in German',
    }).exactOptional(),
    el: GroupContentSchema.meta({
      description: 'The content of the group in Greek',
    }).exactOptional(),
    en: GroupContentSchema.meta({
      description: 'The content of the group in English',
    }).exactOptional(),
    es: GroupContentSchema.meta({
      description: 'The content of the group in Spanish',
    }).exactOptional(),
    et: GroupContentSchema.meta({
      description: 'The content of the group in Estonian',
    }).exactOptional(),
    fi: GroupContentSchema.meta({
      description: 'The content of the group in Finnish',
    }).exactOptional(),
    fr: GroupContentSchema.meta({
      description: 'The content of the group in French',
    }).exactOptional(),
    he: GroupContentSchema.meta({
      description: 'The content of the group in Hebrew',
    }).exactOptional(),
    hr: GroupContentSchema.meta({
      description: 'The content of the group in Croatian',
    }).exactOptional(),
    hu: GroupContentSchema.meta({
      description: 'The content of the group in Hungarian',
    }).exactOptional(),
    id: GroupContentSchema.meta({
      description: 'The content of the group in Indonesian',
    }).exactOptional(),
    it: GroupContentSchema.meta({
      description: 'The content of the group in Italian',
    }).exactOptional(),
    ja: GroupContentSchema.meta({
      description: 'The content of the group in Japanese',
    }).exactOptional(),
    ko: GroupContentSchema.meta({
      description: 'The content of the group in Korean',
    }).exactOptional(),
    lt: GroupContentSchema.meta({
      description: 'The content of the group in Lithuanian',
    }).exactOptional(),
    lv: GroupContentSchema.meta({
      description: 'The content of the group in Latvian',
    }).exactOptional(),
    mn: GroupContentSchema.meta({
      description: 'The content of the group in Mongolian',
    }).exactOptional(),
    nb: GroupContentSchema.meta({
      description: 'The content of the group in Norwegian',
    }).exactOptional(),
    nl: GroupContentSchema.meta({
      description: 'The content of the group in Dutch',
    }).exactOptional(),
    pl: GroupContentSchema.meta({
      description: 'The content of the group in Polish',
    }).exactOptional(),
    pt: GroupContentSchema.meta({
      description: 'The content of the group in Portuguese (Portugal)',
    }).exactOptional(),
    ro: GroupContentSchema.meta({
      description: 'The content of the group in Romanian',
    }).exactOptional(),
    ru: GroupContentSchema.meta({
      description: 'The content of the group in Russian',
    }).exactOptional(),
    sl: GroupContentSchema.meta({
      description: 'The content of the group in Slovenian',
    }).exactOptional(),
    sr: GroupContentSchema.meta({
      description: 'The content of the group in Serbian',
    }).exactOptional(),
    sv: GroupContentSchema.meta({
      description: 'The content of the group in Swedish',
    }).exactOptional(),
    tr: GroupContentSchema.meta({
      description: 'The content of the group in Turkish',
    }).exactOptional(),
    vi: GroupContentSchema.meta({
      description: 'The content of the group in Vietnamese',
    }).exactOptional(),
    'pt-BR': GroupContentSchema.meta({
      description: 'The content of the group in Portuguese (Brazil)',
    }).exactOptional(),
    'zh-CN': GroupContentSchema.meta({
      description: 'The content of the group in Chinese (China)',
    }).exactOptional(),
    'zh-TW': GroupContentSchema.meta({
      description: 'The content of the group in Chinese (Taiwan)',
    }).exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'The Translated Content of an Group. The keys are the locale codes and the values are the translated content of the Group.',
  })

export type GroupTranslatedContent = z.infer<typeof GroupTranslatedContentSchema>

export const CollectionSchema = z
  .object({
    type: z
      .literal('collection')
      .meta({ description: 'The type of object - `collection`.', examples: ['collection'] })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the collection which is given by Intercom.',
        examples: ['6871119'],
      })
      .exactOptional(),
    workspace_id: z
      .string()
      .meta({
        description: 'The id of the workspace which the collection belongs to.',
        examples: ['hfi1bx4l'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "The name of the collection. For multilingual collections, this will be the name of the default language's content.",
        examples: ['Default language name'],
      })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({
        description:
          'The description of the collection. For multilingual help centers, this will be the description of the collection for the default language.',
        examples: ['Default language description'],
      })
      .exactOptional(),
    created_at: z
      .int()
      .meta({
        description:
          "The time when the article was created (seconds). For multilingual articles, this will be the timestamp of creation of the default language's content.",
        examples: [1672928359],
      })
      .exactOptional(),
    updated_at: z
      .int()
      .meta({
        description:
          "The time when the article was last updated (seconds). For multilingual articles, this will be the timestamp of last update of the default language's content.",
        examples: [1672928610],
      })
      .exactOptional(),
    url: z
      .string()
      .nullable()
      .meta({
        description:
          'The URL of the collection. For multilingual help centers, this will be the URL of the collection for the default language.',
        examples: ['http://intercom.test/help/collection/name'],
      })
      .exactOptional(),
    icon: z
      .string()
      .nullable()
      .meta({ description: 'The icon of the collection.', examples: ['book-bookmark'] })
      .exactOptional(),
    order: z
      .int()
      .meta({
        description:
          "The order of the section in relation to others sections within a collection. Values go from `0` upwards. `0` is the default if there's no order.",
        examples: ['1'],
      })
      .exactOptional(),
    default_locale: z
      .string()
      .meta({
        description:
          'The default locale of the help center. This field is only returned for multilingual help centers.',
        examples: ['en'],
      })
      .exactOptional(),
    translated_content: GroupTranslatedContentSchema.nullable().exactOptional(),
    parent_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The id of the parent collection. If `null` then it is the first level collection.',
        examples: ['6871118'],
      })
      .exactOptional(),
    help_center_id: z
      .int()
      .nullable()
      .meta({ description: 'The id of the help center the collection is in.', examples: ['123'] })
      .exactOptional(),
  })
  .meta({
    description: 'Collections are top level containers for Articles within the Help Center.',
  })

export type Collection = z.infer<typeof CollectionSchema>

export const HelpCenterRedirectSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'The unique identifier for the redirect.', examples: ['26'] })
      .exactOptional(),
    type: z
      .literal('help_center_redirect')
      .meta({
        description: 'The type of the object - `help_center_redirect`.',
        examples: ['help_center_redirect'],
      })
      .exactOptional(),
    from_url: z
      .string()
      .meta({
        description:
          "The source URL that is redirected. This is an absolute URL within the help center's URL space, or a relative path such as `/old-page` for some existing redirects.",
        examples: ['http://help-center.test/lovelyhelpcenter/old-page'],
      })
      .exactOptional(),
    locale: z
      .string()
      .meta({
        description:
          "The locale of the redirect's target. For article targets this is the bound translation's locale, which may differ from the requested locale if no translation exists in that locale.",
        examples: ['en'],
      })
      .exactOptional(),
    help_center_id: z
      .string()
      .meta({
        description: 'The unique identifier for the help center the redirect belongs to.',
        examples: ['7'],
      })
      .exactOptional(),
    target_type: z
      .enum(['article', 'collection'])
      .meta({ description: 'The type of the redirect target.', examples: ['article'] })
      .exactOptional(),
    target_id: z
      .string()
      .meta({
        description:
          'The unique identifier of the target article or collection. For article targets this is the Article ID.',
        examples: ['11'],
      })
      .exactOptional(),
    created_at: z
      .int()
      .meta({
        description: 'The time the redirect was created as a UTC Unix timestamp.',
        examples: [1781619405],
      })
      .exactOptional(),
    updated_at: z
      .int()
      .meta({
        description: 'The time the redirect was last updated as a UTC Unix timestamp.',
        examples: [1781619405],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A redirect maps a source URL (`from_url`) to an article or collection within a\nhelp center, so that links to old or external URLs resolve to live content.\n',
  })

export type HelpCenterRedirect = z.infer<typeof HelpCenterRedirectSchema>

export const HelpCenterRedirectListSchema = z
  .object({
    type: z
      .literal('list')
      .meta({ description: 'The type of the object - `list`.', examples: ['list'] })
      .exactOptional(),
    pages: PagesLinkSchema.exactOptional(),
    total_count: z
      .int()
      .meta({ description: 'A count of the total number of redirects.', examples: [1] })
      .exactOptional(),
    data: z
      .array(HelpCenterRedirectSchema)
      .meta({ description: 'An array of help center redirect objects.' })
      .exactOptional(),
  })
  .meta({ description: 'This will return a list of redirects for the help center.' })

export type HelpCenterRedirectList = z.infer<typeof HelpCenterRedirectListSchema>

export const CreateHelpCenterRedirectRequestSchema = z
  .object({
    from_url: z
      .string()
      .meta({
        description:
          "The source URL to redirect. Must be an absolute URL within the help center's URL space.",
        examples: ['http://help-center.test/lovelyhelpcenter/old-page'],
      }),
    locale: z
      .string()
      .meta({
        description:
          'The locale of the target translation (e.g. `en`, `fr`). For article targets this selects the ArticleContent variant.',
        examples: ['en'],
      }),
    target_type: z
      .enum(['article', 'collection'])
      .meta({ description: 'The type of the redirect target.', examples: ['article'] }),
    target_id: z
      .string()
      .meta({
        description:
          'The unique identifier of the target article or collection. The target must be a member of the help center.',
        examples: ['11'],
      }),
  })
  .meta({ description: 'You can create a help center redirect.' })

export type CreateHelpCenterRedirectRequest = z.infer<typeof CreateHelpCenterRedirectRequestSchema>

export const DeletedHelpCenterRedirectObjectSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the redirect which you provided in the URL.',
        examples: ['26'],
      })
      .exactOptional(),
    object: z
      .literal('help_center_redirect')
      .meta({
        description: 'The type of object which was deleted. - `help_center_redirect`',
        examples: ['help_center_redirect'],
      })
      .exactOptional(),
    deleted: z
      .boolean()
      .meta({
        description: 'Whether the redirect was deleted successfully or not.',
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({ description: 'Response returned when a redirect is deleted.' })

export type DeletedHelpCenterRedirectObject = z.infer<typeof DeletedHelpCenterRedirectObjectSchema>

export const CollectionListSchema = z
  .object({
    type: z
      .literal('list')
      .meta({ description: 'The type of the object - `list`.', examples: ['list'] })
      .exactOptional(),
    pages: PagesLinkSchema.exactOptional(),
    total_count: z
      .int()
      .meta({ description: 'A count of the total number of collections.', examples: [1] })
      .exactOptional(),
    data: z
      .array(CollectionSchema)
      .meta({ description: 'An array of collection objects' })
      .exactOptional(),
  })
  .meta({ description: 'This will return a list of Collections for the App.' })

export type CollectionList = z.infer<typeof CollectionListSchema>

export const BulkCreateContactsRequestSchema = z
  .object({
    contacts: z
      .array(
        z.object({
          external_id: z
            .string()
            .meta({
              description: 'A unique identifier for the contact which you have defined.',
              examples: ['abc123'],
            })
            .exactOptional(),
          email: z
            .string()
            .meta({ description: "The contact's email address.", examples: ['joe@example.com'] })
            .exactOptional(),
          email_verified: z
            .boolean()
            .nullable()
            .meta({
              description:
                "Whether the contact has proved they own this email address, for example through a confirmation link or one-time code you sent. Send it together with `email`. `email_verified` without `email` is rejected.\n\nChanging a contact's email resets it to not verified. Intercom reuses leads with a verified email when an inbound email, conversation or ticket matches the address.",
              examples: [true],
            })
            .exactOptional(),
          name: z
            .string()
            .meta({ description: "The contact's name.", examples: ['Joe Bloggs'] })
            .exactOptional(),
          role: z
            .string()
            .meta({
              description:
                "The contact's role. One of `user` or `lead`. Leads are exempt from the uniqueness check described above.",
              examples: ['user'],
            })
            .exactOptional(),
          phone: z.string().meta({ description: "The contact's phone number." }).exactOptional(),
          avatar: z
            .string()
            .meta({
              description: 'An image URL containing the avatar of the contact.',
              examples: ['https://www.example.com/avatar_image.jpg'],
            })
            .exactOptional(),
          language_override: z
            .string()
            .meta({
              description:
                'A preferred language setting for the contact, used by the Intercom Messenger.',
              examples: ['fr'],
            })
            .exactOptional(),
          custom_attributes: z
            .object({})
            .meta({ description: 'Custom attributes to set on the contact.' })
            .exactOptional(),
          signed_up_at: z
            .int()
            .meta({ description: 'The time the contact signed up, in Unix timestamp format.' })
            .exactOptional(),
          last_seen_at: z
            .int()
            .meta({ description: 'The time the contact was last seen, in Unix timestamp format.' })
            .exactOptional(),
          owner_id: z
            .string()
            .meta({
              description:
                'The ID of an admin that has been assigned account ownership of the contact.',
              examples: ['321'],
            })
            .exactOptional(),
          unsubscribed_from_emails: z
            .boolean()
            .meta({
              description: 'Whether the contact is unsubscribed from emails.',
              examples: [true],
            })
            .exactOptional(),
          companies: z
            .array(
              z.object({
                company_id: z
                  .string()
                  .meta({
                    description: 'The company ID you have defined for the company.',
                    examples: ['6'],
                  }),
                name: z
                  .string()
                  .meta({ description: 'The name of the company.', examples: ['Blue Sun'] })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                'A list of companies to associate with the contact. Each company is identified by the `company_id` you have defined. A company that does not exist is created, and one that already exists has the supplied attributes applied to it.',
            })
            .exactOptional(),
          tags: z
            .object({
              add: z
                .array(
                  z.object({
                    id: z
                      .string()
                      .meta({
                        description: 'The ID of an existing tag to add to the contact.',
                        examples: ['123'],
                      }),
                  }),
                )
                .meta({ description: 'Tags to add to the contact.' })
                .exactOptional(),
            })
            .meta({
              description:
                'Tags to add to the contact. Each tag is identified by its `id`, which must be a positive integer for a tag that already exists in your workspace. Tag application is best-effort: unknown tag IDs are skipped while the rest of the contact create still applies. Per-tag results are not yet returned in the job status.\n',
            })
            .exactOptional(),
        }),
      )
      .max(100)
      .meta({
        description: 'An array of contact objects to create. Maximum 100 contacts per request.',
      }),
    job: z
      .object({
        id: z
          .string()
          .meta({
            description: 'The ID of an existing bulk job to append to.',
            examples: ['job_v2_1'],
          })
          .exactOptional(),
      })
      .meta({ description: 'Optional. Include to append tasks to an existing job.' })
      .exactOptional(),
  })
  .meta({ description: 'Request body for bulk creating contacts.' })

export type BulkCreateContactsRequest = z.infer<typeof BulkCreateContactsRequestSchema>

export const BulkDeleteContactsRequestSchema = z
  .object({
    contacts: z
      .array(
        z.object({
          id: z
            .string()
            .meta({ description: 'The unique identifier for the contact.', examples: ['abc123'] }),
        }),
      )
      .max(1000)
      .meta({
        description:
          'An array of contacts to delete, each identified by `id`. Maximum 1,000 contacts per request.',
      }),
    job: z
      .object({
        id: z
          .string()
          .meta({
            description: 'The ID of an existing bulk job to append to.',
            examples: ['job_v2_1'],
          })
          .exactOptional(),
      })
      .meta({ description: 'Optional. Include to append tasks to an existing job.' })
      .exactOptional(),
  })
  .meta({ description: 'Request body for permanently bulk deleting contacts.' })

export type BulkDeleteContactsRequest = z.infer<typeof BulkDeleteContactsRequestSchema>

export const BulkUpdateContactsRequestSchema = z
  .object({
    contacts: z
      .array(
        z.object({
          id: z
            .string()
            .meta({ description: 'The unique identifier for the contact.', examples: ['abc123'] }),
          external_id: z
            .string()
            .meta({
              description: 'A unique identifier for the contact which you have defined.',
              examples: ['abc123'],
            })
            .exactOptional(),
          email: z
            .string()
            .meta({ description: "The contact's email address.", examples: ['joe@example.com'] })
            .exactOptional(),
          email_verified: z
            .boolean()
            .nullable()
            .meta({
              description:
                "Whether the contact has proved they own this email address, for example through a confirmation link or one-time code you sent. Send it together with `email`. `email_verified` without `email` is rejected.\n\nChanging a contact's email resets it to not verified. Intercom reuses leads with a verified email when an inbound email, conversation or ticket matches the address.",
              examples: [true],
            })
            .exactOptional(),
          name: z
            .string()
            .meta({ description: "The contact's name.", examples: ['Joe Bloggs'] })
            .exactOptional(),
          phone: z.string().meta({ description: "The contact's phone number." }).exactOptional(),
          avatar: z
            .string()
            .meta({
              description: 'An image URL containing the avatar of the contact.',
              examples: ['https://www.example.com/avatar_image.jpg'],
            })
            .exactOptional(),
          owner_id: z
            .string()
            .meta({
              description:
                'The ID of an admin that has been assigned account ownership of the contact.',
              examples: ['321'],
            })
            .exactOptional(),
          unsubscribed_from_emails: z
            .boolean()
            .meta({
              description: 'Whether the contact is unsubscribed from emails.',
              examples: [true],
            })
            .exactOptional(),
          language_override: z
            .string()
            .meta({
              description:
                'A preferred language setting for the contact, used by the Intercom Messenger.',
              examples: ['fr'],
            })
            .exactOptional(),
          custom_attributes: z
            .object({})
            .meta({ description: 'Custom attributes to update on the contact.' })
            .exactOptional(),
          companies: z
            .array(
              z.object({
                company_id: z
                  .string()
                  .meta({
                    description: 'The company ID you have defined for the company.',
                    examples: ['6'],
                  }),
                name: z
                  .string()
                  .meta({ description: 'The name of the company.', examples: ['Blue Sun'] })
                  .exactOptional(),
                remove: z
                  .boolean()
                  .meta({
                    description:
                      'Set to true to detach this company from the contact instead of attaching it.',
                    examples: [true],
                  })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                'A list of companies to associate with the contact. Each company is identified by the `company_id` you have defined. A company that does not exist is created, and one that already exists has the supplied attributes applied to it.',
            })
            .exactOptional(),
          tags: z
            .object({
              add: z
                .array(
                  z.object({
                    id: z
                      .string()
                      .meta({
                        description: 'The ID of an existing tag to add to the contact.',
                        examples: ['123'],
                      }),
                  }),
                )
                .meta({ description: 'Tags to add to the contact.' })
                .exactOptional(),
              remove: z
                .array(
                  z.object({
                    id: z
                      .string()
                      .meta({
                        description: 'The ID of an existing tag to remove from the contact.',
                        examples: ['789'],
                      }),
                  }),
                )
                .meta({ description: 'Tags to remove from the contact.' })
                .exactOptional(),
            })
            .meta({
              description:
                'Tags to add to or remove from the contact. Each tag is identified by its `id`, which must be a positive integer for a tag that already exists in your workspace. Tag application is best-effort: unknown tag IDs are skipped while the rest of the contact update still applies. Per-tag results are not yet returned in the job status.\n',
            })
            .exactOptional(),
        }),
      )
      .max(100)
      .meta({
        description:
          'An array of contact objects to update. Each must include an `id` and the fields to update. Maximum 100 contacts per request.',
      }),
    job: z
      .object({
        id: z
          .string()
          .meta({
            description: 'The ID of an existing bulk job to append to.',
            examples: ['job_v2_1'],
          })
          .exactOptional(),
      })
      .meta({ description: 'Optional. Include to append tasks to an existing job.' })
      .exactOptional(),
  })
  .meta({ description: 'Request body for bulk updating contacts.' })

export type BulkUpdateContactsRequest = z.infer<typeof BulkUpdateContactsRequestSchema>

export const TagBasicSchema = z
  .object({
    type: z
      .string()
      .meta({ description: 'value is "tag"', examples: ['tag'] })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The id of the tag', examples: ['123456'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the tag', examples: ['Test tag'] })
      .exactOptional(),
  })
  .meta({
    description:
      'A tag allows you to label your contacts, companies, and conversations and list them using that tag.',
  })

export type TagBasic = z.infer<typeof TagBasicSchema>

export const SegmentSchema = z
  .object({
    type: z
      .literal('segment')
      .meta({ description: 'The type of object.', examples: ['segment'] })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'The unique identifier representing the segment.',
        examples: ['56203d253cba154d39010062'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the segment.', examples: ['Active'] })
      .exactOptional(),
    created_at: z
      .int()
      .meta({ description: 'The time the segment was created.', examples: [1394621988] })
      .exactOptional(),
    updated_at: z
      .int()
      .meta({ description: 'The time the segment was updated.', examples: [1394622004] })
      .exactOptional(),
    person_type: z
      .enum(['contact', 'user'])
      .meta({ description: 'Type of the contact: contact (lead) or user.', examples: ['contact'] })
      .exactOptional(),
    count: z
      .int()
      .nullable()
      .meta({
        description:
          "The number of items in the user segment. It's returned when the request has `include_count` with a value. A company segment only gets a count when a contact segment has the same name, and it shows that segment's count.",
        examples: [3],
      })
      .exactOptional(),
  })
  .meta({ description: 'A segment is a group of your contacts defined by the rules that you set.' })

export type Segment = z.infer<typeof SegmentSchema>

export const CompanyNoteSchema = z
  .object({
    type: z
      .string()
      .meta({
        description: "String representing the object's type. Always has the value `note`.",
        examples: ['note'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The id of the note.', examples: ['17495962'] })
      .exactOptional(),
    url: z
      .string()
      .meta({ description: 'The relative URL of the note.', examples: ['/notes/17495962'] })
      .exactOptional(),
    body: z
      .string()
      .meta({ description: 'The body text of the note.', examples: ['<p>Text for the note.</p>'] })
      .exactOptional(),
  })
  .meta({
    description:
      "A note as it appears inside a company's `notes` list. Fetch the full note with the retrieve note endpoint.",
  })

export type CompanyNote = z.infer<typeof CompanyNoteSchema>

export const CompanySchema = z
  .object({
    type: z
      .literal('company')
      .meta({ description: 'Value is `company`', examples: ['company'] })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'The Intercom defined id representing the company.',
        examples: ['531ee472cce572a6ec000006'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'The name of the company. Returned HTML-escaped, for example `&` as `&amp;`.',
        examples: ['Blue Sun'],
      })
      .exactOptional(),
    app_id: z
      .string()
      .meta({
        description: 'The Intercom defined code of the workspace the company is associated to.',
        examples: ['ecahpwf5'],
      })
      .exactOptional(),
    plan: z
      .object({
        type: z
          .string()
          .meta({ description: 'Value is always "plan"', examples: ['plan'] })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'The id of the plan', examples: ['269315'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name of the plan', examples: ['Pro'] })
          .exactOptional(),
      })
      .exactOptional(),
    company_id: z
      .string()
      .meta({
        description:
          'The company id you have defined for the company. Returned HTML-escaped, for example `&` as `&amp;`.',
        examples: ['6'],
      })
      .exactOptional(),
    remote_created_at: z
      .int()
      .meta({ description: 'The time the company was created by you.', examples: [1663597223] })
      .exactOptional(),
    created_at: z
      .int()
      .meta({ description: 'The time the company was added in Intercom.', examples: [1663597223] })
      .exactOptional(),
    updated_at: z
      .int()
      .meta({ description: 'The last time the company was updated.', examples: [1663597223] })
      .exactOptional(),
    last_request_at: z
      .int()
      .meta({
        description: 'The time the company last recorded making a request.',
        examples: [1663597223],
      })
      .exactOptional(),
    size: z
      .int()
      .meta({ description: 'The number of employees in the company.', examples: [100] })
      .exactOptional(),
    website: z
      .string()
      .meta({
        description: 'The URL for the company website.',
        examples: ['https://www.intercom.com'],
      })
      .exactOptional(),
    industry: z
      .string()
      .meta({ description: 'The industry that the company operates in.', examples: ['Software'] })
      .exactOptional(),
    monthly_spend: z
      .int()
      .meta({
        description: 'How much revenue the company generates for your business.',
        examples: [100],
      })
      .exactOptional(),
    session_count: z
      .int()
      .meta({ description: 'How many sessions the company has recorded.', examples: [100] })
      .exactOptional(),
    user_count: z
      .int()
      .meta({ description: 'The number of users in the company.', examples: [100] })
      .exactOptional(),
    custom_attributes: z
      .record(z.string(), z.union([z.string().nullable(), z.int(), z.number(), z.boolean()]))
      .meta({
        description: 'The custom attributes you have set on the company.',
        examples: [{ paid_subscriber: true, monthly_spend: 155.5, team_mates: 9 }],
      })
      .exactOptional(),
    tags: z
      .object({
        type: z.literal('tag.list').meta({ description: 'The type of the object' }).exactOptional(),
        tags: z.array(TagBasicSchema).exactOptional(),
      })
      .meta({ description: 'The list of tags associated with the company' })
      .exactOptional(),
    segments: z
      .object({
        type: z
          .literal('segment.list')
          .meta({ description: 'The type of the object' })
          .exactOptional(),
        segments: z.array(SegmentSchema).exactOptional(),
      })
      .meta({
        description:
          "Always returned empty. Fetch a company's segments with the list attached segments endpoint.",
      })
      .exactOptional(),
    notes: z
      .object({
        type: z
          .literal('note.list')
          .meta({ description: 'The type of the object' })
          .exactOptional(),
        data: z
          .array(CompanyNoteSchema)
          .meta({ description: 'The notes on the company, newest first.' })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description: "The relative URL of the company's notes.",
            examples: ['/companies/531ee472cce572a6ec000006/notes'],
          })
          .exactOptional(),
        total_count: z
          .int()
          .meta({ description: 'The number of notes in `data`.', examples: [1] })
          .exactOptional(),
        has_more: z
          .boolean()
          .meta({
            description: 'Always `false`. Every note on the company is returned in `data`.',
            examples: [false],
          })
          .exactOptional(),
      })
      .meta({ description: 'The list of notes associated with the company' })
      .exactOptional(),
  })
  .meta({
    description:
      'Companies allow you to represent organizations using your product. Each company will have its own description and be associated with contacts. You can fetch, create, update and list companies.',
  })

export type Company = z.infer<typeof CompanySchema>

export const ContactTagsSchema = z
  .object({
    data: z
      .array(AddressableListSchema)
      .meta({ description: 'This object represents the tags attached to a contact.' })
      .exactOptional(),
    url: z
      .url()
      .meta({
        description: 'url to get more tag resources for this contact',
        examples: ['/contacts/5ba682d23d7cf92bef87bfd4/tags'],
      })
      .exactOptional(),
    total_count: z
      .int()
      .meta({
        description: 'Int representing the total number of tags attached to this contact',
        examples: [100],
      })
      .exactOptional(),
    has_more: z
      .boolean()
      .meta({
        description:
          "Whether there's more Addressable Objects to be viewed. If true, use the url to view all",
        examples: [true],
      })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'An object containing tags meta data about the tags that a contact has. Up to 10 will be displayed here. Use the url to get more.',
  })

export type ContactTags = z.infer<typeof ContactTagsSchema>

export const ContactNotesSchema = z
  .object({
    data: z
      .array(AddressableListSchema)
      .meta({ description: 'This object represents the notes attached to a contact.' })
      .exactOptional(),
    url: z
      .url()
      .meta({
        description: 'Url to get more company resources for this contact',
        examples: ['/contacts/5ba682d23d7cf92bef87bfd4/notes'],
      })
      .exactOptional(),
    total_count: z
      .int()
      .meta({
        description: 'Int representing the total number of companyies attached to this contact',
        examples: [100],
      })
      .exactOptional(),
    has_more: z
      .boolean()
      .meta({
        description:
          "Whether there's more Addressable Objects to be viewed. If true, use the url to view all",
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An object containing notes meta data about the notes that a contact has. Up to 10 will be displayed here. Use the url to get more.',
  })

export type ContactNotes = z.infer<typeof ContactNotesSchema>

export const CompanyDataSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the company which is given by Intercom.',
        examples: ['5ba682d23d7cf92bef87bfd4'],
      })
      .exactOptional(),
    type: z
      .literal('company')
      .meta({ description: 'The type of the object. Always company.', examples: ['company'] })
      .exactOptional(),
    url: z
      .url()
      .meta({
        description: 'The relative URL of the company.',
        examples: ['/companies/5ba682d23d7cf92bef87bfd4'],
      })
      .exactOptional(),
  })
  .meta({
    description: 'An object containing data about the companies that a contact is associated with.',
  })

export type CompanyData = z.infer<typeof CompanyDataSchema>

export const ContactCompaniesSchema = z
  .object({
    data: z
      .array(CompanyDataSchema)
      .meta({ description: 'An array of company data objects attached to the contact.' })
      .exactOptional(),
    url: z
      .url()
      .meta({
        description: 'Url to get more company resources for this contact',
        examples: ['/contacts/5ba682d23d7cf92bef87bfd4/companies'],
      })
      .exactOptional(),
    total_count: z
      .int()
      .meta({
        description: 'Integer representing the total number of companies attached to this contact',
        examples: [100],
      })
      .exactOptional(),
    has_more: z
      .boolean()
      .meta({
        description:
          "Whether there's more Addressable Objects to be viewed. If true, use the url to view all",
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An object with metadata about companies attached to a contact . Up to 10 will be displayed here. Use the url to get more.',
  })

export type ContactCompanies = z.infer<typeof ContactCompaniesSchema>

export const ContactLocationSchema = z
  .object({
    type: z
      .string()
      .nullable()
      .meta({ description: 'Always location', examples: ['location'] })
      .exactOptional(),
    country: z
      .string()
      .nullable()
      .meta({ description: 'The country that the contact is located in', examples: ['Ireland'] })
      .exactOptional(),
    region: z
      .string()
      .nullable()
      .meta({
        description: 'The overal region that the contact is located in',
        examples: ['Dublin'],
      })
      .exactOptional(),
    city: z
      .string()
      .nullable()
      .meta({ description: 'The city that the contact is located in', examples: ['Dublin'] })
      .exactOptional(),
    country_code: z
      .string()
      .nullable()
      .meta({
        description: 'The ISO 3166-1 alpha-3 code of the country that the contact is located in',
        examples: ['IRL'],
      })
      .exactOptional(),
    continent_code: z
      .string()
      .nullable()
      .meta({
        description: 'The code of the continent that the contact is located in',
        examples: ['EU'],
      })
      .exactOptional(),
  })
  .meta({ description: 'An object containing location meta data about a Intercom contact.' })

export type ContactLocation = z.infer<typeof ContactLocationSchema>

export const SocialProfileSchema = z
  .object({
    type: z
      .string()
      .meta({ description: 'value is "social_profile"', examples: ['social_profile'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the Social media profile', examples: ['Facebook'] })
      .exactOptional(),
    url: z
      .url()
      .meta({
        description: 'The name of the Social media profile',
        examples: ['http://twitter.com/th1sland'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A Social Profile allows you to label your contacts, companies, and conversations and list them using that Social Profile.',
  })

export type SocialProfile = z.infer<typeof SocialProfileSchema>

export const ContactSocialProfilesSchema = z
  .object({
    data: z
      .array(SocialProfileSchema)
      .meta({ description: 'A list of social profiles objects associated with the contact.' })
      .exactOptional(),
  })
  .meta({ description: 'An object containing social profiles that a contact has.' })

export type ContactSocialProfiles = z.infer<typeof ContactSocialProfilesSchema>

export const ContactSubscriptionTypesSchema = z
  .object({
    type: z
      .literal('list')
      .meta({ description: 'The type of the object', examples: ['list'] })
      .exactOptional(),
    data: z
      .array(AddressableListSchema)
      .meta({ description: 'This object represents the subscriptions attached to a contact.' })
      .exactOptional(),
    url: z
      .url()
      .meta({
        description: 'Url to get more subscription type resources for this contact',
        examples: ['/contacts/5ba682d23d7cf92bef87bfd4/subscriptions'],
      })
      .exactOptional(),
    total_count: z
      .int()
      .meta({
        description:
          'Int representing the total number of subscription types attached to this contact',
        examples: [100],
      })
      .exactOptional(),
    has_more: z
      .boolean()
      .meta({
        description:
          "Whether there's more Addressable Objects to be viewed. If true, use the url to view all",
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An object containing Subscription Types meta data about the SubscriptionTypes that a contact has.',
  })

export type ContactSubscriptionTypes = z.infer<typeof ContactSubscriptionTypesSchema>

export const MergeHistoryItemSchema = z
  .object({
    type: z
      .string()
      .meta({ description: 'The type of object.', examples: ['merge_history'] })
      .exactOptional(),
    source_contact_id: z
      .string()
      .meta({
        description: 'The Intercom ID of the contact that was merged into this contact.',
        examples: ['5ba682d23d7cf92bef87bfd3'],
      })
      .exactOptional(),
    source_contact_role: z
      .enum(['lead', 'user'])
      .meta({ description: 'The role of the contact that was merged in.', examples: ['lead'] })
      .exactOptional(),
    merged_at: z
      .int()
      .nullable()
      .meta({
        description: '(Unix timestamp in seconds) The time when the merge occurred.',
        examples: [1571672154],
      })
      .exactOptional(),
  })
  .meta({ description: 'A record of a contact that was merged into another contact.' })

export type MergeHistoryItem = z.infer<typeof MergeHistoryItemSchema>

export const ContactSchema = z
  .object({
    type: z
      .string()
      .meta({ description: 'The type of object.', examples: ['contact'] })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the contact which is given by Intercom.',
        examples: ['5ba682d23d7cf92bef87bfd4'],
      })
      .exactOptional(),
    external_id: z
      .string()
      .nullable()
      .meta({
        description: 'The unique identifier for the contact which is provided by the Client.',
        examples: ['f3b87a2e09d514c6c2e79b9a'],
      })
      .exactOptional(),
    workspace_id: z
      .string()
      .meta({
        description: 'The id of the workspace which the contact belongs to.',
        examples: ['ecahpwf5'],
      })
      .exactOptional(),
    role: z
      .string()
      .meta({ description: 'The role of the contact.', examples: ['user'] })
      .exactOptional(),
    email: z
      .string()
      .meta({ description: "The contact's email.", examples: ['joe@example.com'] })
      .exactOptional(),
    email_domain: z
      .string()
      .meta({ description: "The contact's email domain.", examples: ['example.com'] })
      .exactOptional(),
    email_verified: z
      .boolean()
      .meta({
        description:
          "Whether the contact has proved they own their current email address. `true` only when this address was marked verified through the Contacts API (`email_verified: true` on create or update) and has not changed since; it becomes `false` again if the contact's email changes, until the new address is verified. Intercom reuses a lead with a verified email when it later matches an inbound email, or an outbound conversation or ticket, to that address, instead of creating a new lead. In List contacts and Search contacts responses it is left out only if the contact can't be loaded, for example when it is deleted while the request runs.",
        examples: [true],
      })
      .exactOptional(),
    phone: z
      .string()
      .nullable()
      .meta({ description: 'The contacts phone.', examples: ['+1123456789'] })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({ description: 'The contacts name.', examples: ['John Doe'] })
      .exactOptional(),
    owner_id: z
      .string()
      .nullable()
      .meta({
        description: 'The id of an admin that has been assigned account ownership of the contact.',
        examples: ['321'],
      })
      .exactOptional(),
    has_hard_bounced: z
      .boolean()
      .meta({
        description: 'Whether the contact has had an email sent to them hard bounce.',
        examples: [true],
      })
      .exactOptional(),
    marked_email_as_spam: z
      .boolean()
      .meta({
        description: 'Whether the contact has marked an email sent to them as spam.',
        examples: [true],
      })
      .exactOptional(),
    unsubscribed_from_emails: z
      .boolean()
      .meta({ description: 'Whether the contact is unsubscribed from emails.', examples: [true] })
      .exactOptional(),
    created_at: z
      .int()
      .meta({
        description: '(Unix timestamp in seconds) The time when the contact was created.',
        examples: [1571672154],
      })
      .exactOptional(),
    updated_at: z
      .int()
      .meta({
        description: '(Unix timestamp in seconds) The time when the contact was last updated.',
        examples: [1571672154],
      })
      .exactOptional(),
    signed_up_at: z
      .int()
      .nullable()
      .meta({
        description: '(Unix timestamp in seconds) The time specified for when a contact signed up.',
        examples: [1571672154],
      })
      .exactOptional(),
    last_seen_at: z
      .int()
      .nullable()
      .meta({
        description:
          '(Unix timestamp in seconds) The time when the contact was last seen (either where the Intercom Messenger was installed or when specified manually).',
        examples: [1571672154],
      })
      .exactOptional(),
    last_replied_at: z
      .int()
      .nullable()
      .meta({
        description: '(Unix timestamp in seconds) The time when the contact last messaged in.',
        examples: [1571672154],
      })
      .exactOptional(),
    last_contacted_at: z
      .int()
      .nullable()
      .meta({
        description: '(Unix timestamp in seconds) The time when the contact was last messaged.',
        examples: [1571672154],
      })
      .exactOptional(),
    last_email_opened_at: z
      .int()
      .nullable()
      .meta({
        description: '(Unix timestamp in seconds) The time when the contact last opened an email.',
        examples: [1571672154],
      })
      .exactOptional(),
    last_email_clicked_at: z
      .int()
      .nullable()
      .meta({
        description:
          '(Unix timestamp in seconds) The time when the contact last clicked a link in an email.',
        examples: [1571672154],
      })
      .exactOptional(),
    language_override: z
      .string()
      .nullable()
      .meta({
        description:
          'A preferred language setting for the contact, used by the Intercom Messenger even if their browser settings change.',
        examples: ['en'],
      })
      .exactOptional(),
    browser: z
      .string()
      .nullable()
      .meta({
        description: 'The name of the browser which the contact is using.',
        examples: ['Chrome'],
      })
      .exactOptional(),
    browser_version: z
      .string()
      .nullable()
      .meta({
        description: 'The version of the browser which the contact is using.',
        examples: ['80.0.3987.132'],
      })
      .exactOptional(),
    browser_language: z
      .string()
      .nullable()
      .meta({
        description: 'The language set by the browser which the contact is using.',
        examples: ['en-US'],
      })
      .exactOptional(),
    os: z
      .string()
      .nullable()
      .meta({
        description: 'The operating system which the contact is using.',
        examples: ['Mac OS X'],
      })
      .exactOptional(),
    android_app_name: z
      .string()
      .nullable()
      .meta({
        description: 'The name of the Android app which the contact is using.',
        examples: ['Intercom'],
      })
      .exactOptional(),
    android_app_version: z
      .string()
      .nullable()
      .meta({
        description: 'The version of the Android app which the contact is using.',
        examples: ['5.0.0'],
      })
      .exactOptional(),
    android_device: z
      .string()
      .nullable()
      .meta({
        description: 'The Android device which the contact is using.',
        examples: ['Pixel 3'],
      })
      .exactOptional(),
    android_os_version: z
      .string()
      .nullable()
      .meta({
        description: 'The version of the Android OS which the contact is using.',
        examples: ['10'],
      })
      .exactOptional(),
    android_sdk_version: z
      .string()
      .nullable()
      .meta({
        description: 'The version of the Android SDK which the contact is using.',
        examples: ['28'],
      })
      .exactOptional(),
    android_last_seen_at: z
      .int()
      .nullable()
      .meta({
        description:
          '(Unix timestamp in seconds) The time when the contact was last seen on an Android device.',
        examples: [1571672154],
      })
      .exactOptional(),
    ios_app_name: z
      .string()
      .nullable()
      .meta({
        description: 'The name of the iOS app which the contact is using.',
        examples: ['Intercom'],
      })
      .exactOptional(),
    ios_app_version: z
      .string()
      .nullable()
      .meta({
        description: 'The version of the iOS app which the contact is using.',
        examples: ['5.0.0'],
      })
      .exactOptional(),
    ios_device: z
      .string()
      .nullable()
      .meta({ description: 'The iOS device which the contact is using.', examples: ['iPhone 11'] })
      .exactOptional(),
    ios_os_version: z
      .string()
      .nullable()
      .meta({ description: 'The version of iOS which the contact is using.', examples: ['13.3.1'] })
      .exactOptional(),
    ios_sdk_version: z
      .string()
      .nullable()
      .meta({
        description: 'The version of the iOS SDK which the contact is using.',
        examples: ['13.3.1'],
      })
      .exactOptional(),
    ios_last_seen_at: z
      .int()
      .nullable()
      .meta({
        description: '(Unix timestamp in seconds) The last time the contact used the iOS app.',
        examples: [1571672154],
      })
      .exactOptional(),
    custom_attributes: z
      .object({})
      .meta({ description: 'The custom attributes which are set for the contact.' })
      .exactOptional(),
    avatar: z
      .url()
      .nullable()
      .meta({
        description: 'An image URL containing the avatar of a contact.',
        examples: ['https://example.org/128Wash.jpg'],
      })
      .exactOptional(),
    tags: ContactTagsSchema.exactOptional(),
    notes: ContactNotesSchema.exactOptional(),
    companies: ContactCompaniesSchema.exactOptional(),
    location: ContactLocationSchema.exactOptional(),
    social_profiles: ContactSocialProfilesSchema.exactOptional(),
    opted_out_subscription_types: ContactSubscriptionTypesSchema.exactOptional(),
    opted_in_subscription_types: ContactSubscriptionTypesSchema.exactOptional(),
    utm_campaign: z
      .string()
      .nullable()
      .meta({
        description: 'The `utm_campaign` value recorded for the contact.',
        examples: ['spring_launch'],
      })
      .exactOptional(),
    utm_content: z
      .string()
      .nullable()
      .meta({
        description: 'The `utm_content` value recorded for the contact.',
        examples: ['banner_ad'],
      })
      .exactOptional(),
    utm_medium: z
      .string()
      .nullable()
      .meta({
        description: 'The `utm_medium` value recorded for the contact.',
        examples: ['email'],
      })
      .exactOptional(),
    utm_source: z
      .string()
      .nullable()
      .meta({
        description: 'The `utm_source` value recorded for the contact.',
        examples: ['newsletter'],
      })
      .exactOptional(),
    utm_term: z
      .string()
      .nullable()
      .meta({
        description: 'The `utm_term` value recorded for the contact.',
        examples: ['support_software'],
      })
      .exactOptional(),
    referrer: z
      .string()
      .nullable()
      .meta({
        description: 'The URL of the page the contact came from, as recorded by the Messenger.',
        examples: ['https://example.com/pricing'],
      })
      .exactOptional(),
    sms_consent: z
      .boolean()
      .meta({
        description: 'Whether the contact has consented to receive SMS messages.',
        examples: [false],
      })
      .exactOptional(),
    unsubscribed_from_sms: z
      .boolean()
      .meta({
        description: 'Whether the contact is unsubscribed from SMS messages.',
        examples: [false],
      })
      .exactOptional(),
    enabled_push_messaging: z
      .boolean()
      .nullable()
      .meta({
        description: 'Whether the contact has a mobile device registered to receive push messages.',
        examples: [true],
      })
      .exactOptional(),
    merge_history: z
      .array(MergeHistoryItemSchema)
      .nullable()
      .meta({
        description:
          'A list of contacts that were merged into this contact, most recent first, capped at 10. Only included in the response when `include_merge_history=true` is passed as a query parameter.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Contacts represent your leads and users in Intercom.' })

export type Contact = z.infer<typeof ContactSchema>

export const CursorPagesSchema = z
  .object({
    type: z
      .literal('pages')
      .meta({ description: 'the type of object `pages`.', examples: ['pages'] })
      .exactOptional(),
    page: z
      .int()
      .meta({ description: 'The current page', examples: [1] })
      .exactOptional(),
    next: z
      .object({
        page: z
          .int()
          .meta({ description: 'The number of the next page', examples: [2] })
          .exactOptional(),
        starting_after: z
          .string()
          .meta({
            description: 'The cursor to send in the next request to get the next page of results.',
            examples: ['your-cursor-from-response'],
          })
          .exactOptional(),
      })
      .nullable()
      .meta({
        description:
          'Fetch the next page by sending this `starting_after` cursor. Omitted on the last page.',
      })
      .exactOptional(),
    per_page: z
      .int()
      .meta({ description: 'Number of results per page', examples: [2] })
      .exactOptional(),
    total_pages: z
      .int()
      .meta({ description: 'Total number of pages', examples: [13] })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'Cursor-based pagination is a technique used in the Intercom API to navigate through large amounts of data.\nA "cursor" or pointer is used to keep track of the current position in the result set, allowing the API to return the data in small chunks or "pages" as needed.\n',
  })

export type CursorPages = z.infer<typeof CursorPagesSchema>

export const CompanyAttachedContactsSchema = z
  .object({
    type: z
      .literal('list')
      .meta({ description: 'The type of object - `list`', examples: ['list'] })
      .exactOptional(),
    data: z
      .array(ContactSchema)
      .meta({ description: 'An array containing Contact Objects' })
      .exactOptional(),
    total_count: z
      .int()
      .meta({ description: 'The total number of contacts', examples: [100] })
      .exactOptional(),
    pages: CursorPagesSchema.exactOptional(),
  })
  .meta({ description: 'A list of Contact Objects' })

export type CompanyAttachedContacts = z.infer<typeof CompanyAttachedContactsSchema>

export const CompanyAttachedSegmentsSchema = z
  .object({
    type: z
      .literal('list')
      .meta({ description: 'The type of object - `list`', examples: ['list'] })
      .exactOptional(),
    data: z
      .array(SegmentSchema)
      .meta({ description: 'An array containing Segment Objects' })
      .exactOptional(),
  })
  .meta({ description: 'A list of Segment Objects' })

export type CompanyAttachedSegments = z.infer<typeof CompanyAttachedSegmentsSchema>

export const CompanyListSchema = z
  .object({
    type: z
      .literal('list')
      .meta({ description: 'The type of object - `list`.', examples: ['list'] })
      .exactOptional(),
    pages: PagesLinkSchema.exactOptional(),
    total_count: z
      .int()
      .meta({ description: 'The total number of companies.', examples: [100] })
      .exactOptional(),
    data: z
      .array(CompanySchema)
      .meta({ description: 'An array containing Company Objects.' })
      .exactOptional(),
  })
  .meta({
    description:
      'This will return a list of companies for the App. On the last page, `pages.next` is `null`.',
  })

export type CompanyList = z.infer<typeof CompanyListSchema>

export const CompanySearchResponseSchema = z
  .object({
    type: z
      .literal('list')
      .meta({ description: 'The type of object - `list`.', examples: ['list'] })
      .exactOptional(),
    pages: CursorPagesSchema.exactOptional(),
    total_count: z
      .int()
      .meta({ description: 'The total number of companies.', examples: [100] })
      .exactOptional(),
    data: z
      .array(CompanySchema)
      .meta({ description: 'An array containing Company Objects.' })
      .exactOptional(),
  })
  .meta({ description: 'This will return a list of companies matching a search query.' })

export type CompanySearchResponse = z.infer<typeof CompanySearchResponseSchema>

export const CompanyScrollSchema = z
  .object({
    type: z
      .literal('list')
      .meta({ description: 'The type of object - `list`', examples: ['list'] })
      .exactOptional(),
    data: z.array(CompanySchema).exactOptional(),
    pages: z
      .object({})
      .nullable()
      .meta({ description: 'Always `null`. Page through a scroll with `scroll_param` instead.' })
      .exactOptional(),
    total_count: z
      .int()
      .nullable()
      .meta({
        description: 'Always `null`. The scroll endpoint does not count the companies it returns.',
      })
      .exactOptional(),
    scroll_param: z
      .string()
      .meta({
        description:
          'The scroll parameter to use in the next request to fetch the next page of results.',
        examples: ['25b649f7-4d33-4ef6-88f5-60e5b8244309'],
      })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'Companies allow you to represent organizations using your product. Each company will have its own description and be associated with contacts. You can fetch, create, update and list companies.',
  })

export type CompanyScroll = z.infer<typeof CompanyScrollSchema>

export const CompanyUserListSchema = z
  .object({
    type: z
      .literal('user.list')
      .meta({ description: 'The type of object - `user.list`.', examples: ['user.list'] })
      .exactOptional(),
    users: z
      .array(z.object({}))
      .meta({ description: 'The contacts attached to the company, in the legacy user format.' })
      .exactOptional(),
    pages: PagesLinkSchema.exactOptional(),
    total_count: z
      .int()
      .meta({ description: 'The total number of contacts attached to the company.', examples: [1] })
      .exactOptional(),
    limited: z
      .boolean()
      .meta({ description: 'Always `false` for this list.', examples: [false] })
      .exactOptional(),
  })
  .meta({
    description:
      'The contacts attached to one company, returned when `type` is `user` or `users` and the request names a single company. Contacts are in the legacy user format. On the last page, `pages.next` is `null`.',
  })

export type CompanyUserList = z.infer<typeof CompanyUserListSchema>

export const ContactAttachedCompaniesSchema = z
  .object({
    type: z
      .literal('list')
      .meta({ description: 'The type of object', examples: ['list'] })
      .exactOptional(),
    data: z
      .array(CompanySchema)
      .meta({ description: 'An array containing Company Objects' })
      .exactOptional(),
    total_count: z
      .int()
      .meta({
        description: 'The total number of companies associated to this contact',
        examples: [100],
      })
      .exactOptional(),
    pages: PagesLinkSchema.exactOptional(),
  })
  .meta({ description: 'A list of Company Objects' })

export type ContactAttachedCompanies = z.infer<typeof ContactAttachedCompaniesSchema>

export const ContactReferenceSchema = z
  .object({
    type: z
      .literal('contact')
      .meta({ description: 'always contact', examples: ['contact'] })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the contact which is given by Intercom.',
        examples: ['5ba682d23d7cf92bef87bfd4'],
      })
      .exactOptional(),
    external_id: z
      .string()
      .nullable()
      .meta({
        description: 'The unique identifier for the contact which is provided by the Client.',
        examples: ['70'],
      })
      .exactOptional(),
  })
  .meta({ description: 'reference to contact object' })

export type ContactReference = z.infer<typeof ContactReferenceSchema>

export const ContactDeletedSchema = ContactReferenceSchema.meta({
  description: 'deleted contact object',
})

export type ContactDeleted = z.infer<typeof ContactDeletedSchema>

export const ContactActivitySchema = z
  .object({
    type: z
      .literal('contact_activity')
      .meta({ description: 'Always contact_activity', examples: ['contact_activity'] })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the activity event.',
        examples: ['1717000000000.0000a1'],
      })
      .exactOptional(),
    event_type: z
      .enum([
        'contact.created',
        'contact.role_updated',
        'contact.deleted',
        'contact.merged',
        'contact.merge_failed',
      ])
      .meta({ description: 'The type of activity event.', examples: ['contact.created'] })
      .exactOptional(),
    contact_id: z
      .string()
      .meta({
        description: 'The unique identifier for the contact the event relates to.',
        examples: ['6329bd9ffe4e2e91dc5d6a1e'],
      })
      .exactOptional(),
    external_id: z
      .string()
      .meta({
        description: 'The external identifier of the contact. Omitted when not set.',
        examples: ['user-42'],
      })
      .exactOptional(),
    role: z
      .string()
      .meta({
        description:
          'The role of the contact at the time of the event, either user, lead, or visitor. Omitted when not recorded.',
        examples: ['user'],
      })
      .exactOptional(),
    merge_source_id: z
      .string()
      .meta({
        description:
          'For merge events, the identifier of the contact that was merged away. Omitted on other events.',
        examples: ['5f7f0d217c3f2e001a4e8b12'],
      })
      .exactOptional(),
    merge_target_id: z
      .string()
      .meta({
        description:
          'For merge events, the identifier of the contact that was merged into. Omitted on other events.',
        examples: ['6329bd9ffe4e2e91dc5d6a1e'],
      })
      .exactOptional(),
    failure_reason: z
      .string()
      .meta({
        description:
          'For failed events, the reason the activity did not succeed. Omitted on other events.',
        examples: ['duplicate_external_id'],
      })
      .exactOptional(),
    created_at: z
      .int()
      .meta({
        description: 'The time the activity event occurred, as a Unix timestamp in seconds.',
        examples: [1717000000],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An activity event that occurred for a contact, such as creation, merge, or deletion.',
  })

export type ContactActivity = z.infer<typeof ContactActivitySchema>

export const ContactActivityListSchema = z
  .object({
    type: z
      .literal('list')
      .meta({ description: 'Always list', examples: ['list'] })
      .exactOptional(),
    data: z
      .array(ContactActivitySchema)
      .meta({ description: 'The list of contact activity objects.' })
      .exactOptional(),
    pages: z
      .object({
        type: z
          .literal('pages')
          .meta({ examples: ['pages'] })
          .exactOptional(),
        per_page: z
          .int()
          .meta({ description: 'The number of results per page.', examples: [10] })
          .exactOptional(),
        next: z
          .object({
            starting_after: z
              .string()
              .meta({
                description: 'The cursor value to use for the next page.',
                examples: ['1717000000000.0000a1'],
              })
              .exactOptional(),
          })
          .meta({ description: 'Cursor for the next page of results. Omitted on the last page.' })
          .exactOptional(),
      })
      .meta({ description: 'Pagination information.' })
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of contact activity events.' })

export type ContactActivityList = z.infer<typeof ContactActivityListSchema>

export const ContactListSchema = z
  .object({
    type: z
      .literal('list')
      .meta({ description: 'Always list', examples: ['list'] })
      .exactOptional(),
    data: z
      .array(ContactSchema)
      .meta({ description: 'The list of contact objects' })
      .exactOptional(),
    total_count: z
      .int()
      .meta({ description: 'A count of the total number of objects.', examples: [100] })
      .exactOptional(),
    pages: CursorPagesSchema.exactOptional(),
  })
  .meta({ description: 'Contacts are your users in Intercom.' })

export type ContactList = z.infer<typeof ContactListSchema>

export const ContactsBulkJobSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'The unique identifier for the bulk job.', examples: ['job_v2_1'] })
      .exactOptional(),
    type: z
      .literal('contacts.bulk.job')
      .meta({ description: 'The type of the object.', examples: ['contacts.bulk.job'] })
      .exactOptional(),
    state: z
      .enum(['running', 'completed', 'completed_with_errors'])
      .meta({ description: 'The current state of the job.', examples: ['running'] })
      .exactOptional(),
    created_at: z
      .int()
      .meta({
        description: 'The time the job was created as a Unix timestamp.',
        examples: [1713360000],
      })
      .exactOptional(),
    updated_at: z
      .int()
      .meta({
        description: 'The time the job was last updated as a Unix timestamp.',
        examples: [1713360060],
      })
      .exactOptional(),
    completed_at: z
      .int()
      .nullable()
      .meta({
        description:
          'The time the most recent task completed as a Unix timestamp. Set as soon as any task completes, so check `state` to know whether the whole job has finished. Null until a task completes.',
        examples: [1713360120],
      })
      .exactOptional(),
    tasks: z
      .array(
        z.object({
          id: z
            .string()
            .meta({ description: 'The unique identifier for the task.', examples: ['task_v2_1'] })
            .exactOptional(),
          item_count: z
            .int()
            .meta({ description: 'The number of items in this task.', examples: [3] })
            .exactOptional(),
          state: z
            .enum(['pending', 'running', 'completed', 'completed_with_errors'])
            .meta({ description: 'The current state of the task.', examples: ['pending'] })
            .exactOptional(),
          created_at: z
            .int()
            .meta({
              description: 'The time the task was created as a Unix timestamp.',
              examples: [1713360000],
            })
            .exactOptional(),
          started_at: z
            .int()
            .nullable()
            .meta({
              description:
                'The time the task started as a Unix timestamp. Null if not yet started.',
              examples: [1713360060],
            })
            .exactOptional(),
          completed_at: z
            .int()
            .nullable()
            .meta({
              description:
                'The time the task completed as a Unix timestamp. Null if not yet completed.',
              examples: [1713360120],
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The tasks that make up this bulk job.' })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description: 'The URL to check the job status.',
        examples: ['https://api.intercom.io/contacts/bulk/job_v2_1'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A bulk job for updating contacts asynchronously. Track the job status using the `state` field.',
  })

export type ContactsBulkJob = z.infer<typeof ContactsBulkJobSchema>

export const ContactReplyBaseRequestSchema = z.object({
  message_type: z.literal('comment'),
  type: z.literal('user'),
  body: z
    .string()
    .meta({
      description:
        'The text body of the comment. Required unless the reply includes attachments. Always required when replying to a ticket.',
    })
    .exactOptional(),
  created_at: z
    .int()
    .meta({
      description:
        'The time the reply was created. If not provided, the current time will be used.',
      examples: [1590000000],
    })
    .exactOptional(),
  attachment_urls: z
    .array(z.url())
    .max(10)
    .meta({
      description:
        'A list of image URLs that will be added as attachments. You can include up to 10 URLs.',
    })
    .exactOptional(),
  reply_options: z
    .array(
      z.object({
        text: z.string().meta({ description: 'The text of the chosen reply option.' }),
        uuid: z
          .uuid()
          .meta({ description: 'The unique identifier for the quick reply option selected.' }),
      }),
    )
    .meta({
      description:
        'The quick reply selection the contact wishes to respond with. These map to buttons displayed in the Messenger UI if sent by a bot, or the reply options sent by an Admin via the API.',
    })
    .exactOptional(),
})

export type ContactReplyBaseRequest = z.infer<typeof ContactReplyBaseRequestSchema>

export const ContactReplyIntercomUserIdRequestSchema = ContactReplyBaseRequestSchema.meta({
  description:
    'Payload of the request to reply on behalf of a contact using their `intercom_user_id`',
})

export type ContactReplyIntercomUserIdRequest = z.infer<
  typeof ContactReplyIntercomUserIdRequestSchema
>

export const ContactReplyEmailRequestSchema = ContactReplyBaseRequestSchema.meta({
  description: 'Payload of the request to reply on behalf of a contact using their `email`',
})

export type ContactReplyEmailRequest = z.infer<typeof ContactReplyEmailRequestSchema>

export const ContactReplyUserIdRequestSchema = ContactReplyBaseRequestSchema.meta({
  description: 'Payload of the request to reply on behalf of a contact using their `user_id`',
})

export type ContactReplyUserIdRequest = z.infer<typeof ContactReplyUserIdRequestSchema>

export const ContactReplyConversationRequestSchema = z.xor([
  ContactReplyIntercomUserIdRequestSchema,
  ContactReplyEmailRequestSchema,
  ContactReplyUserIdRequestSchema,
])

export type ContactReplyConversationRequest = z.infer<typeof ContactReplyConversationRequestSchema>

export const ContactReplyTicketEmailRequestSchema = ContactReplyBaseRequestSchema.meta({
  description: 'Payload of the request to reply on behalf of a contact using their `email`',
})

export type ContactReplyTicketEmailRequest = z.infer<typeof ContactReplyTicketEmailRequestSchema>

export const ContactReplyTicketIntercomUserIdRequestSchema = ContactReplyBaseRequestSchema.meta({
  description:
    'Payload of the request to reply on behalf of a contact using their `intercom_user_id`',
})

export type ContactReplyTicketIntercomUserIdRequest = z.infer<
  typeof ContactReplyTicketIntercomUserIdRequestSchema
>

export const ContactReplyTicketUserIdRequestSchema = ContactReplyBaseRequestSchema.meta({
  description: 'Payload of the request to reply on behalf of a contact using their `user_id`',
})

export type ContactReplyTicketUserIdRequest = z.infer<typeof ContactReplyTicketUserIdRequestSchema>

export const ContactReplyTicketRequestSchema = z.xor([
  ContactReplyTicketIntercomUserIdRequestSchema,
  ContactReplyTicketUserIdRequestSchema,
  ContactReplyTicketEmailRequestSchema,
])

export type ContactReplyTicketRequest = z.infer<typeof ContactReplyTicketRequestSchema>

export const SingleFilterSearchRequestSchema = z
  .object({
    field: z
      .string()
      .meta({
        description: 'The accepted field that you want to search on.',
        examples: ['created_at'],
      })
      .exactOptional(),
    operator: z
      .enum(['=', '!=', 'IN', 'NIN', '<', '<=', '>', '>=', '~', '!~', '^', '$'])
      .meta({
        description:
          "The accepted operators you can use to define how you want to search for the value. Operator support depends on the field's data type. The breakdown below is for Contacts search; the other search endpoints that share this schema accept a different set per field:\n- `string` fields: `=`, `!=`, `IN`, `NIN`, `~`, `!~`, `^`, `$`\n- `tag_id`: `=` and `!=` only. Every other operator returns an error.\n- `boolean` fields: `=`, `!=`, `IN`, `NIN`\n- `integer` fields: `=`, `!=`, `IN`, `NIN`, `<`, `>`, `<=`, `>=`\n- `datetime` fields (standard contact timestamps such as `created_at` and `last_seen_at`): `=`, `!=`, `<`, `>`, `<=`, `>=`. Filtering is on the exact second, in UTC.\n- `date` fields (Date custom attributes): `=`, `<`, `>` only. `!=`, `<=`, and `>=` are not supported and return an error. Values are truncated to a whole UTC day.",
        examples: ['>'],
      })
      .exactOptional(),
    value: z
      .xor([z.string(), z.int(), z.boolean(), z.array(z.xor([z.string(), z.int()]))])
      .nullable()
      .meta({ description: 'The value that you want to search on.', examples: ['73732934'] })
      .exactOptional(),
  })
  .meta({ description: 'Search using Intercoms Search APIs with a single filter.' })

export type SingleFilterSearchRequest = z.infer<typeof SingleFilterSearchRequestSchema>

type MultipleFilterSearchRequestType = {
  operator?: 'AND' | 'OR'
  value?: MultipleFilterSearchRequestType[] | z.infer<typeof SingleFilterSearchRequestSchema>[]
}

export const MultipleFilterSearchRequestSchema: z.ZodType<MultipleFilterSearchRequestType> = z
  .object({
    operator: z
      .enum(['AND', 'OR'])
      .meta({
        description: 'An operator to allow boolean inspection between multiple fields.',
        examples: ['AND'],
      })
      .exactOptional(),
    value: z
      .xor([
        z
          .array(z.lazy(() => MultipleFilterSearchRequestSchema))
          .meta({ description: 'Add mutiple filters.' }),
        z
          .array(SingleFilterSearchRequestSchema)
          .meta({ description: 'Add a single filter field.' }),
      ])
      .exactOptional(),
  })
  .meta({ description: 'Search using Intercoms Search APIs with more than one filter.' })

export type MultipleFilterSearchRequest = z.infer<typeof MultipleFilterSearchRequestSchema>

export const StartingAfterPagingSchema = z
  .object({
    per_page: z
      .int()
      .meta({ description: 'The number of results to fetch per page.', examples: [2] })
      .exactOptional(),
    starting_after: z
      .string()
      .nullable()
      .meta({
        description: 'The cursor to use in the next request to get the next page of results.',
        examples: ['your-cursor-from-response'],
      })
      .exactOptional(),
  })
  .nullable()

export type StartingAfterPaging = z.infer<typeof StartingAfterPagingSchema>

export const ContactSearchRequestSchema = z
  .object({
    query: z.xor([SingleFilterSearchRequestSchema, MultipleFilterSearchRequestSchema]),
    pagination: StartingAfterPagingSchema.exactOptional(),
    sort: z
      .object({
        field: z
          .string()
          .meta({ description: 'The field to sort the results on.', examples: ['created_at'] })
          .exactOptional(),
        order: z
          .enum(['ascending', 'descending'])
          .default('descending')
          .meta({
            description:
              'The order to sort the results in. Defaults to `descending` when omitted. Values other than `ascending` or `descending` return a `400` error with code `invalid_sort_order`.',
            examples: ['descending'],
          })
          .exactOptional(),
      })
      .meta({ description: 'An optional object to sort the results by.' })
      .exactOptional(),
  })
  .meta({ description: "Search for contacts using Intercom's Search API." })

export type ContactSearchRequest = z.infer<typeof ContactSearchRequestSchema>

export const ContactSegmentsSchema = z
  .object({
    type: z
      .literal('list')
      .meta({ description: 'The type of the object', examples: ['list'] })
      .exactOptional(),
    data: z
      .array(SegmentSchema)
      .meta({ description: 'Segment objects associated with the contact.' })
      .exactOptional(),
  })
  .meta({ description: 'A list of segments objects attached to a specific contact.' })

export type ContactSegments = z.infer<typeof ContactSegmentsSchema>

export const ContactArchivedSchema = ContactReferenceSchema.meta({
  description: 'archived contact object',
})

export type ContactArchived = z.infer<typeof ContactArchivedSchema>

export const ContactUnarchivedSchema = ContactReferenceSchema.meta({
  description: 'unarchived contact object',
})

export type ContactUnarchived = z.infer<typeof ContactUnarchivedSchema>

export const DeletedContactSchema = z
  .object({
    type: z
      .literal('contact')
      .meta({ description: 'always contact', examples: ['contact'] })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the contact which is given by Intercom.',
        examples: ['5ba682d23d7cf92bef87bfd4'],
      })
      .exactOptional(),
    external_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The unique identifier for the contact which is provided by the Client. `null` for permanently deleted contacts.',
        examples: ['70'],
      })
      .exactOptional(),
    email: z
      .string()
      .nullable()
      .meta({
        description: "The contact's email address. `null` for permanently deleted contacts.",
        examples: ['joe@example.com'],
      })
      .exactOptional(),
    role: z
      .enum(['user', 'lead'])
      .meta({ description: 'The role of the contact.', examples: ['user'] })
      .exactOptional(),
    status: z
      .enum(['archived', 'blocked', 'merged', 'pending_deletion', 'permanently_deleted'])
      .meta({ description: 'Why the contact is no longer active.', examples: ['archived'] })
      .exactOptional(),
    merged_into_id: z
      .string()
      .meta({
        description:
          'The id of the contact this one was merged into. Present only when `status` is `merged`.',
        examples: ['5ba682d23d7cf92bef87bfd9'],
      })
      .exactOptional(),
    updated_at: z
      .int()
      .meta({
        description:
          'The time the contact record was last updated as a UNIX timestamp. This is a last-modified time, not a deletion time.',
        examples: [1756636800],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A contact that is no longer active, returned by the list deleted contacts endpoint.',
  })

export type DeletedContact = z.infer<typeof DeletedContactSchema>

export const DeletedContactListSchema = z
  .object({
    type: z
      .literal('list')
      .meta({ description: 'Always list', examples: ['list'] })
      .exactOptional(),
    data: z
      .array(DeletedContactSchema)
      .meta({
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
      })
      .exactOptional(),
    total_count: z
      .int()
      .meta({ description: 'A count of the total number of deleted contacts.', examples: [100] })
      .exactOptional(),
    pages: z
      .object({
        type: z
          .literal('pages')
          .meta({ examples: ['pages'] })
          .exactOptional(),
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .int()
          .meta({ examples: [10] })
          .exactOptional(),
        total_pages: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
      })
      .meta({
        description: 'Offset-based pagination metadata.',
        examples: [{ type: 'pages', page: 1, per_page: 10, total_pages: 1 }],
      })
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of deleted contacts.' })

export type DeletedContactList = z.infer<typeof DeletedContactListSchema>

export const ContactBlockedSchema = ContactReferenceSchema.meta({
  description: 'blocked contact object',
})

export type ContactBlocked = z.infer<typeof ContactBlockedSchema>

export const ContentBulkActionRequestSchema = z.object({
  action: z
    .enum(['publish', 'unpublish', 'delete', 'set_availability', 'set_audience', 'update_tags'])
    .meta({
      description:
        'The bulk action to perform. Allowed `content_ids[].type` values vary per action:\n  * `publish`, `unpublish`: `article_content`\n  * `delete`: `article_content`, `content_snippet`, `file_source_content`, `internal_article`\n  * `set_availability`, `set_audience`: `article_content`, `content_snippet`, `external_content`, `file_source_content`, `internal_article`\n  * `update_tags`: `article` (the parent Article id, not `article_content`), `content_snippet`, `external_content`, `file_source_content`, `internal_article`\n',
      examples: ['publish'],
    }),
  content_ids: z
    .array(
      z.object({
        type: z
          .enum([
            'article',
            'article_content',
            'content_snippet',
            'external_content',
            'file_source_content',
            'internal_article',
          ])
          .meta({ examples: ['article_content'] }),
        id: z.string().meta({ examples: ['12345678'] }),
      }),
    )
    .max(1000)
    .meta({ description: 'Up to 1,000 content items to apply the action to.' }),
  availability: z
    .object({
      ai_agent: z
        .boolean()
        .meta({ description: 'Toggle Fin AI Agent availability.' })
        .exactOptional(),
      copilot: z.boolean().meta({ description: 'Toggle Copilot availability.' }).exactOptional(),
      sales_agent: z
        .boolean()
        .meta({ description: 'Toggle Sales Agent availability.' })
        .exactOptional(),
    })
    .meta({
      description:
        'Required when `action` is `set_availability`. Each field is optional — only the\nproperties present in the request are toggled.\n',
    })
    .exactOptional(),
  audience: z
    .object({
      add_segment_ids: z
        .array(z.int())
        .meta({ description: 'Segment IDs to assign to the selected content.', examples: [[100]] })
        .exactOptional(),
      remove_segment_ids: z
        .array(z.int())
        .meta({
          description: 'Segment IDs to remove from the selected content.',
          examples: [[200]],
        })
        .exactOptional(),
      remove_all: z
        .boolean()
        .meta({
          description: 'When `true`, removes all segments from the selected content.',
          examples: [false],
        })
        .exactOptional(),
    })
    .meta({ description: 'Required when `action` is `set_audience`. Manages segment membership.' })
    .exactOptional(),
  tags: z
    .object({
      add_tag_ids: z
        .array(z.int())
        .meta({ description: 'Tag IDs to apply to the selected content.', examples: [[100]] })
        .exactOptional(),
      remove_tag_ids: z
        .array(z.int())
        .meta({ description: 'Tag IDs to remove from the selected content.', examples: [[200]] })
        .exactOptional(),
    })
    .meta({
      description:
        'Required when `action` is `update_tags`. Applies and/or removes existing tags.\nSupply at least one of `add_tag_ids` / `remove_tag_ids`. At most 100 distinct tag IDs\nmay be supplied across `add_tag_ids` and `remove_tag_ids` combined. Tag IDs must\nreference existing, non-archived tags; exceeding the limit or referencing unknown or\narchived IDs is rejected with `parameter_invalid` (HTTP 422).\n',
    })
    .exactOptional(),
})

export type ContentBulkActionRequest = z.infer<typeof ContentBulkActionRequestSchema>

export const ContentBulkActionResponseSchema = z
  .object({
    type: z
      .string()
      .meta({ examples: ['content_bulk_action'] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['queued'] })
      .exactOptional(),
  })
  .meta({
    description:
      'Phase 1 envelope returned immediately after the request is enqueued. A future\nPreview release will replace this with a polling-friendly job resource that\nsurfaces progress and per-item results (updated, unchanged, skipped, failed).\n',
  })

export type ContentBulkActionResponse = z.infer<typeof ContentBulkActionResponseSchema>

export const ContentImportSourceSchema = z
  .object({
    type: z
      .literal('content_import_source')
      .default('content_import_source')
      .meta({ description: 'Always content_import_source', examples: ['content_import_source'] }),
    id: z
      .int()
      .meta({
        description:
          'The unique identifier for the content import source which is given by Intercom.',
        examples: [1234],
      }),
    last_synced_at: z
      .int()
      .meta({
        description: 'The time when the content import source was last synced.',
        examples: [1672928610],
      }),
    sync_behavior: z
      .enum(['api', 'automatic', 'manual'])
      .meta({
        description:
          'If you intend to create or update External Pages via the API, this should be set to `api`.',
        examples: ['api'],
      }),
    status: z
      .enum(['active', 'deactivated', 'deletion_in_progress'])
      .default('active')
      .meta({
        description:
          'The status of the content import source. A source that is being deleted has the status `deletion_in_progress`.',
        examples: ['active'],
      }),
    url: z
      .string()
      .meta({
        description: 'The URL of the root of the external source.',
        examples: ['https://help.example.com/'],
      }),
    created_at: z
      .int()
      .meta({
        description: 'The time when the content import source was created.',
        examples: [1672928359],
      }),
    updated_at: z
      .int()
      .meta({
        description: 'The time when the content import source was last updated.',
        examples: [1672928610],
      }),
    audience_ids: z
      .array(z.int())
      .nullable()
      .meta({
        description:
          'The unique identifiers for the audiences associated with this content import source.',
        examples: [[5678]],
      })
      .exactOptional(),
  })
  .meta({
    description: 'An external source for External Pages that you add to your Fin Content Library.',
  })

export type ContentImportSource = z.infer<typeof ContentImportSourceSchema>

export const ContentImportSourcesListSchema = z
  .object({
    type: z
      .literal('list')
      .meta({ description: 'The type of the object - `list`.', examples: ['list'] })
      .exactOptional(),
    pages: PagesLinkSchema.exactOptional(),
    total_count: z
      .int()
      .meta({
        description:
          'A count of the total number of content import sources, including deleted ones that the list leaves out.',
        examples: [1],
      })
      .exactOptional(),
    data: z
      .array(ContentImportSourceSchema)
      .meta({ description: 'An array of Content Import Source objects' })
      .exactOptional(),
  })
  .meta({ description: 'This will return a list of the content import sources for the App.' })

export type ContentImportSourcesList = z.infer<typeof ContentImportSourcesListSchema>

export const ContentSnippetSchema = z
  .object({
    type: z
      .string()
      .meta({
        description:
          "String representing the object's type. Always has the value `content_snippet`.",
        examples: ['content_snippet'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The unique identifier for the content snippet.', examples: ['123'] })
      .exactOptional(),
    title: z
      .string()
      .nullable()
      .meta({
        description: 'The title of the content snippet.',
        examples: ['How to reset your password'],
      })
      .exactOptional(),
    locale: z
      .string()
      .meta({ description: 'The locale of the content snippet.', examples: ['en'] })
      .exactOptional(),
    json_blocks: z
      .array(z.object({}))
      .meta({
        description:
          'The content blocks that make up the body of the snippet. In responses, the blocks are returned as a JSON-encoded string rather than as an array.',
        examples: [
          [{ type: 'paragraph', text: 'Navigate to Settings > Security > Reset password.' }],
        ],
      })
      .exactOptional(),
    body_markdown: z
      .string()
      .nullable()
      .meta({
        description: 'The body of the content snippet in markdown.',
        examples: ['Navigate to Settings \\> Security \\> Reset password.\n'],
      })
      .exactOptional(),
    chatbot_availability: z
      .int()
      .meta({
        description: 'Deprecated. Use ai_chatbot_availability instead.',
        examples: [2],
        deprecated: true,
      })
      .exactOptional(),
    copilot_availability: z
      .int()
      .meta({
        description: 'Deprecated. Use ai_copilot_availability instead.',
        examples: [2],
        deprecated: true,
      })
      .exactOptional(),
    ai_chatbot_availability: z
      .boolean()
      .meta({
        description: 'Whether the content snippet is available for AI Chatbot (Fin).',
        examples: [true],
      })
      .exactOptional(),
    ai_copilot_availability: z
      .boolean()
      .meta({
        description: 'Whether the content snippet is available for AI Copilot.',
        examples: [true],
      })
      .exactOptional(),
    ai_sales_agent_availability: z
      .boolean()
      .meta({
        description: 'Whether the content snippet is available for AI Sales Agent.',
        examples: [true],
      })
      .exactOptional(),
    created_at: z
      .int()
      .meta({
        description: 'The time the snippet was created as a UNIX timestamp.',
        examples: [1663597223],
      })
      .exactOptional(),
    updated_at: z
      .int()
      .meta({
        description: 'The time the snippet was last updated as a UNIX timestamp.',
        examples: [1663597223],
      })
      .exactOptional(),
    audience_ids: z
      .array(z.int())
      .nullable()
      .meta({
        description:
          'The list of audience IDs this content snippet is targeted to for Fin AI Agent. Empty array means no audience targeting is set.',
        examples: [[1, 2]],
      })
      .exactOptional(),
  })
  .meta({
    description: 'A content snippet is a reusable piece of content for your AI agent and Copilot.',
  })

export type ContentSnippet = z.infer<typeof ContentSnippetSchema>

export const ContentSnippetListSchema = z
  .object({
    type: z
      .literal('list')
      .meta({ examples: ['list'] })
      .exactOptional(),
    data: z
      .array(ContentSnippetSchema)
      .meta({ description: 'An array of content snippet objects.' })
      .exactOptional(),
    total_count: z
      .int()
      .meta({ description: 'The total number of content snippets.', examples: [1] })
      .exactOptional(),
    page: z
      .int()
      .meta({ description: 'The current page number.', examples: [1] })
      .exactOptional(),
    per_page: z
      .int()
      .meta({ description: 'The number of results per page.', examples: [50] })
      .exactOptional(),
    total_pages: z
      .int()
      .meta({ description: 'The total number of pages.', examples: [1] })
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of content snippets.' })

export type ContentSnippetList = z.infer<typeof ContentSnippetListSchema>

export const ContentSnippetCreateRequestSchema = z
  .object({
    title: z
      .string()
      .max(255)
      .meta({
        description:
          'The title of the content snippet. The API accepts a missing, `null` or empty title.',
        examples: ['How to reset your password'],
      }),
    json_blocks: z
      .array(z.object({}))
      .meta({
        description:
          'The content blocks that make up the body of the snippet. Mutually exclusive with `body_markdown`.',
        examples: [
          [{ type: 'paragraph', text: 'Navigate to Settings > Security > Reset password.' }],
        ],
      })
      .exactOptional(),
    body_markdown: z
      .string()
      .meta({
        description:
          'The content of the snippet in markdown. An alternative to `json_blocks` — you can provide content as markdown instead of structured blocks. Mutually exclusive with `json_blocks`.',
        examples: ['# Hello\n\nSome content.\n'],
      })
      .exactOptional(),
    locale: z
      .string()
      .default('en')
      .meta({
        description: 'The locale of the content snippet. Defaults to `en`.',
        examples: ['en'],
      })
      .exactOptional(),
    audience_ids: z
      .array(z.int())
      .nullable()
      .meta({
        description:
          'The list of audience IDs to target this content snippet to for Fin AI Agent. Pass an empty array or omit the field for no audience targeting. Unknown audience IDs return a `404` error with no partial commit.',
        examples: [[1, 2]],
      })
      .exactOptional(),
    ai_chatbot_availability: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Whether the content snippet should be available for AI Chatbot (Fin). Defaults to true.',
        examples: [true],
      })
      .exactOptional(),
    ai_copilot_availability: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Whether the content snippet should be available for AI Copilot. Defaults to true.',
        examples: [true],
      })
      .exactOptional(),
    ai_sales_agent_availability: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Whether the content snippet should be available for AI Sales Agent. Defaults to true.',
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The request payload for creating a content snippet. You can provide either `json_blocks` or `body_markdown` for the snippet content — they are mutually exclusive. When `json_blocks` is omitted or `null` and `body_markdown` is omitted or blank, the snippet is created with a single empty paragraph.',
  })

export type ContentSnippetCreateRequest = z.infer<typeof ContentSnippetCreateRequestSchema>

export const ContentSnippetUpdateRequestSchema = z
  .object({
    title: z
      .string()
      .max(255)
      .meta({
        description: 'The title of the content snippet.',
        examples: ['How to reset your password'],
      })
      .exactOptional(),
    json_blocks: z
      .array(z.object({}))
      .meta({
        description:
          'The content blocks that make up the body of the snippet. Mutually exclusive with `body_markdown`.',
        examples: [
          [{ type: 'paragraph', text: 'Navigate to Settings > Security > Reset password.' }],
        ],
      })
      .exactOptional(),
    body_markdown: z
      .string()
      .meta({
        description:
          'The content of the snippet in markdown. An alternative to `json_blocks` — you can provide content as markdown instead of structured blocks. Mutually exclusive with `json_blocks`.',
        examples: ['## Updated heading\n\nNew content.\n'],
      })
      .exactOptional(),
    locale: z
      .string()
      .meta({ description: 'The locale of the content snippet.', examples: ['en'] })
      .exactOptional(),
    audience_ids: z
      .array(z.int())
      .nullable()
      .meta({
        description:
          'The list of audience IDs to target this content snippet to for Fin AI Agent. Omitting the field leaves existing audience memberships unchanged (PATCH semantics). Pass `[]` to clear all audience memberships. Unknown audience IDs return a `404` error with no partial commit.',
        examples: [[1, 2]],
      })
      .exactOptional(),
    ai_chatbot_availability: z
      .boolean()
      .meta({
        description: 'Whether the content snippet should be available for AI Chatbot (Fin).',
        examples: [true],
      })
      .exactOptional(),
    ai_copilot_availability: z
      .boolean()
      .meta({
        description: 'Whether the content snippet should be available for AI Copilot.',
        examples: [true],
      })
      .exactOptional(),
    ai_sales_agent_availability: z
      .boolean()
      .meta({
        description: 'Whether the content snippet should be available for AI Sales Agent.',
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The request payload for updating a content snippet. All fields are optional — only provided fields will be updated. `json_blocks` and `body_markdown` are mutually exclusive.',
  })

export type ContentSnippetUpdateRequest = z.infer<typeof ContentSnippetUpdateRequestSchema>

export const DynamicContentVariationSchema = z
  .object({
    type: z
      .string()
      .meta({
        description:
          "String representing the object's type. Always has the value `dynamic_content_variation`.",
        examples: ['dynamic_content_variation'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The unique identifier for the variation.', examples: ['456'] })
      .exactOptional(),
    locale: z
      .string()
      .meta({ description: 'The locale of the variation.', examples: ['en'] })
      .exactOptional(),
    brand_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The unique identifier for the brand the variation applies to. `null` for a variation that applies to all brands.',
        examples: ['42'],
      })
      .exactOptional(),
    text_content: z
      .string()
      .nullable()
      .meta({
        description: 'The value of an inline variation. `null` for block dynamic content.',
        examples: ['+1-555-0100'],
      })
      .exactOptional(),
    json_blocks: z
      .array(z.object({}))
      .nullable()
      .meta({
        description: 'The content blocks of a block variation. `null` for inline dynamic content.',
        examples: [
          [{ type: 'paragraph', text: 'You can request a refund within 30 days of purchase.' }],
        ],
      })
      .exactOptional(),
    intentionally_empty: z
      .boolean()
      .meta({
        description:
          'Whether the variation is intentionally empty. An intentionally empty variation shows nothing instead of falling back to the default content, and has an empty `text_content` or `json_blocks`.',
        examples: [false],
      })
      .exactOptional(),
    created_at: z
      .int()
      .meta({
        description: 'The time the variation was created as a Unix timestamp.',
        examples: [1663597223],
      })
      .exactOptional(),
    updated_at: z
      .int()
      .meta({
        description: 'The time the variation was last updated as a Unix timestamp.',
        examples: [1663597223],
      })
      .exactOptional(),
  })
  .meta({ description: 'The value of a dynamic content for one locale, and optionally one brand.' })

export type DynamicContentVariation = z.infer<typeof DynamicContentVariationSchema>

export const DynamicContentSchema = z
  .object({
    type: z
      .string()
      .meta({
        description:
          "String representing the object's type. Always has the value `dynamic_content`.",
        examples: ['dynamic_content'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The unique identifier for the dynamic content.', examples: ['123'] })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the dynamic content. Returned HTML-escaped, for example `&` as `&amp;`.',
        examples: ['Support phone number'],
      })
      .exactOptional(),
    key: z
      .string()
      .meta({
        description:
          'The identifier that articles use to reference the dynamic content. Derived from the name when the dynamic content is created, and never changes.',
        examples: ['support-phone-number'],
      })
      .exactOptional(),
    content_type: z
      .enum(['inline', 'block'])
      .meta({
        description:
          'Whether the dynamic content is a short inline value (`inline`) or one or more blocks of content (`block`).',
        examples: ['inline'],
      })
      .exactOptional(),
    default_locale: z
      .string()
      .meta({
        description:
          "The locale whose variation is used when there's no variation for the requested locale.",
        examples: ['en'],
      })
      .exactOptional(),
    variations: z
      .array(DynamicContentVariationSchema)
      .meta({ description: 'The variations of the dynamic content.' })
      .exactOptional(),
    created_at: z
      .int()
      .meta({
        description: 'The time the dynamic content was created as a Unix timestamp.',
        examples: [1663597223],
      })
      .exactOptional(),
    updated_at: z
      .int()
      .meta({
        description: 'The time the dynamic content was last updated as a Unix timestamp.',
        examples: [1663597223],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Dynamic content is a reusable piece of content that you can insert into Help Center articles. It holds one variation per locale, and optionally per brand.',
  })

export type DynamicContent = z.infer<typeof DynamicContentSchema>

export const DynamicContentListSchema = z
  .object({
    type: z
      .literal('list')
      .meta({ examples: ['list'] })
      .exactOptional(),
    data: z
      .array(DynamicContentSchema)
      .meta({ description: 'An array of dynamic content objects.' })
      .exactOptional(),
    total_count: z
      .int()
      .meta({ description: 'The total number of dynamic content.', examples: [1] })
      .exactOptional(),
    page: z
      .int()
      .meta({ description: 'The current page number.', examples: [1] })
      .exactOptional(),
    per_page: z
      .int()
      .meta({ description: 'The number of results per page.', examples: [50] })
      .exactOptional(),
    total_pages: z
      .int()
      .meta({ description: 'The total number of pages.', examples: [1] })
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of dynamic content.' })

export type DynamicContentList = z.infer<typeof DynamicContentListSchema>

export const DynamicContentVariationRequestSchema = z
  .object({
    locale: z
      .string()
      .meta({
        description: 'The locale of the variation. Each locale can appear once per brand.',
        examples: ['en'],
      }),
    brand_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The unique identifier for the brand the variation applies to. Omit for a variation that applies to all brands.',
        examples: ['42'],
      })
      .exactOptional(),
    text_content: z
      .string()
      .meta({ description: 'The value of an inline variation.', examples: ['+1-555-0100'] })
      .exactOptional(),
    body: z
      .string()
      .meta({
        description: 'The content of a block variation in HTML.',
        examples: ['<p>You can request a refund within 30 days of purchase.</p>'],
      })
      .exactOptional(),
    intentionally_empty: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Set to `true` to make the variation show nothing instead of falling back to the default content. Any `text_content` or `body` sent with it is ignored.',
        examples: [false],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A variation of a dynamic content. Provide `text_content` for inline dynamic content, or `body` for block dynamic content.',
  })

export type DynamicContentVariationRequest = z.infer<typeof DynamicContentVariationRequestSchema>

export const DynamicContentCreateRequestSchema = z
  .object({
    name: z
      .string()
      .max(255)
      .meta({
        description: 'The name of the dynamic content. Must be unique in the workspace.',
        examples: ['Support phone number'],
      }),
    content_type: z
      .enum(['inline', 'block'])
      .meta({
        description:
          "Whether the dynamic content is a short inline value (`inline`) or one or more blocks of content (`block`). Can't be changed later.",
        examples: ['inline'],
      }),
    default_locale: z
      .string()
      .meta({
        description:
          "The locale whose variation is used when there's no variation for the requested locale. `variations` must include a variation for this locale that applies to all brands.",
        examples: ['en'],
      }),
    variations: z
      .array(DynamicContentVariationRequestSchema)
      .min(1)
      .meta({
        description:
          'The variations of the dynamic content, one per locale and optionally per brand. Set `brand_id` on a variation to override the all-brands value for that brand. At least one is required.',
      }),
  })
  .meta({ description: 'The request payload for creating dynamic content.' })

export type DynamicContentCreateRequest = z.infer<typeof DynamicContentCreateRequestSchema>

export const DynamicContentUpdateRequestSchema = z
  .object({
    name: z
      .string()
      .max(255)
      .meta({
        description:
          "The name of the dynamic content. Must be unique in the workspace. Renaming doesn't change the `key`.",
        examples: ['Support phone number'],
      })
      .exactOptional(),
    default_locale: z
      .string()
      .meta({
        description:
          "The locale whose variation is used when there's no variation for the requested locale. The dynamic content must have a variation for this locale that applies to all brands.",
        examples: ['en'],
      })
      .exactOptional(),
    variations: z
      .array(DynamicContentVariationRequestSchema)
      .min(1)
      .meta({
        description:
          "The full set of variations. Existing variations that aren't included are deleted.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The request payload for updating dynamic content. All fields are optional — only provided fields are updated.',
  })

export type DynamicContentUpdateRequest = z.infer<typeof DynamicContentUpdateRequestSchema>

export const ContentSearchArticleContentItemSchema = z
  .object({
    type: z
      .literal('article_content')
      .meta({ description: 'Always `article_content`.', examples: ['article_content'] })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The unique identifier of the article content.', examples: ['678'] })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'The localized title of the article.', examples: ['Billing FAQ'] })
      .exactOptional(),
    locale: z
      .string()
      .meta({ description: 'The locale of this article content.', examples: ['en'] })
      .exactOptional(),
  })
  .meta({
    description:
      'A single locale variant of a help center article returned from Knowledge Hub search.',
  })

export type ContentSearchArticleContentItem = z.infer<typeof ContentSearchArticleContentItemSchema>

export const ContentSearchArticleItemSchema = z
  .object({
    type: z.literal('article').meta({ description: 'Always `article`.', examples: ['article'] }),
    id: z
      .string()
      .meta({ description: 'The unique identifier of the article.', examples: ['345'] })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: "The article's canonical title.", examples: ['Billing FAQ'] })
      .exactOptional(),
    contents: z
      .array(ContentSearchArticleContentItemSchema)
      .meta({ description: 'One entry per locale of the article.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A help center article result from Knowledge Hub search, with one nested `article_content` entry per locale.',
  })

export type ContentSearchArticleItem = z.infer<typeof ContentSearchArticleItemSchema>

export const ContentSearchDefaultItemSchema = z
  .object({
    type: z
      .enum(['content_snippet', 'external_content', 'file_source_content', 'internal_article'])
      .meta({ description: 'The kind of content item.', examples: ['content_snippet'] }),
    id: z
      .string()
      .meta({ description: 'The unique identifier of the content item.', examples: ['123'] })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'The display title of the content item.', examples: ['Billing FAQ'] })
      .exactOptional(),
  })
  .meta({
    description:
      'The flat result shape returned from Knowledge Hub search for content snippets, external pages, uploaded files, and internal articles.',
  })

export type ContentSearchDefaultItem = z.infer<typeof ContentSearchDefaultItemSchema>

export const ContentSearchResultSchema = z
  .xor([
    z.intersection(
      ContentSearchDefaultItemSchema,
      z.object({
        type: z.enum([
          'content_snippet',
          'external_content',
          'file_source_content',
          'internal_article',
        ]),
      }),
    ),
    z.intersection(ContentSearchArticleItemSchema, z.object({ type: z.literal('article') })),
  ])
  .meta({
    description:
      'A single search result. The `type` field discriminates between the flat shape used for snippets, external pages, files, and internal articles, and the nested shape used for help center articles.',
  })

export type ContentSearchResult = z.infer<typeof ContentSearchResultSchema>

export const ContentSearchResponseSchema = z
  .object({
    type: z
      .literal('list')
      .meta({ description: 'Always `list`.', examples: ['list'] })
      .exactOptional(),
    total_count: z
      .int()
      .meta({ description: 'Total number of results matching the query.', examples: [5] })
      .exactOptional(),
    pages: z
      .object({
        type: z
          .literal('pages')
          .meta({ examples: ['pages'] })
          .exactOptional(),
        page: z
          .int()
          .meta({ description: 'The current page number.', examples: [1] })
          .exactOptional(),
        per_page: z
          .int()
          .meta({ description: 'Number of results per page.', examples: [10] })
          .exactOptional(),
        total_pages: z
          .int()
          .meta({ description: 'Total number of pages of results.', examples: [1] })
          .exactOptional(),
        next: z
          .url()
          .meta({
            description: 'A link to the next page of results. Omitted when on the last page.',
            examples: ['https://api.intercom.io/content/search?query=billing&per_page=10&page=2'],
          })
          .exactOptional(),
        prev: z
          .url()
          .meta({
            description: 'A link to the previous page of results. Omitted when on the first page.',
            examples: ['https://api.intercom.io/content/search?query=billing&per_page=10&page=1'],
          })
          .exactOptional(),
      })
      .meta({ description: 'Pagination metadata, including links to neighbouring pages.' })
      .exactOptional(),
    data: z
      .array(ContentSearchResultSchema)
      .meta({
        description:
          "The list of matched content items. Each item's `type` field determines its shape.",
      })
      .exactOptional(),
  })
  .meta({
    description: 'A paginated list of Knowledge Hub content results matching a search query.',
  })

export type ContentSearchResponse = z.infer<typeof ContentSearchResponseSchema>

export const ConversationRatingSchema = z
  .object({
    rating: z
      .int()
      .meta({ description: 'The rating, between 1 and 5, for the conversation.', examples: [5] })
      .exactOptional(),
    remark: z
      .string()
      .meta({
        description: 'An optional field to add a remark to correspond to the number rating',
        examples: [''],
      })
      .exactOptional(),
    created_at: z
      .int()
      .meta({
        description: 'The time the rating was requested in the conversation being rated.',
        examples: [1671028894],
      })
      .exactOptional(),
    updated_at: z
      .int()
      .meta({ description: 'The time the rating was last updated.', examples: [1671028894] })
      .exactOptional(),
    contact: ContactReferenceSchema.exactOptional(),
    teammate: z
      .object({
        type: z
          .enum(['admin', 'team', 'bot', 'workflow'])
          .meta({
            description:
              'The type of the rated actor. `workflow` when a workflow requested the rating and no teammate took part.',
            examples: ['admin'],
          })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'The unique identifier for the rated actor.', examples: ['123'] })
          .exactOptional(),
      })
      .nullable()
      .meta({ description: 'The teammate, bot or workflow the rating is attributed to.' })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'The Conversation Rating object which contains information on the rating and/or remark added by a Contact and the Admin assigned to the conversation.',
  })

export type ConversationRating = z.infer<typeof ConversationRatingSchema>

export const ConversationSourceAuthorSchema = z
  .object({
    type: z
      .string()
      .meta({ description: 'The type of the author.', examples: ['admin'] })
      .exactOptional(),
    id: z
      .string()
      .nullable()
      .meta({ description: 'The id of the author.', examples: ['274'] })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({ description: 'The name of the author.', examples: ['Jane Doe'] })
      .exactOptional(),
    email: z
      .email()
      .nullable()
      .meta({ description: 'The email of the author.', examples: ['jane.doe@example.com'] })
      .exactOptional(),
  })
  .meta({
    description: 'The author who started the conversation. Can be a Contact, Admin, or Bot.',
  })

export type ConversationSourceAuthor = z.infer<typeof ConversationSourceAuthorSchema>

export const PartAttachmentSchema = z
  .object({
    type: z
      .string()
      .meta({ description: 'The type of attachment', examples: ['upload'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the attachment', examples: ['example.png'] })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description: 'The URL of the attachment',
        examples: ['https://picsum.photos/200/300'],
      })
      .exactOptional(),
    content_type: z
      .string()
      .meta({ description: 'The content type of the attachment', examples: ['image/png'] })
      .exactOptional(),
    filesize: z
      .int()
      .meta({ description: 'The size of the attachment', examples: [100] })
      .exactOptional(),
    width: z
      .int()
      .meta({ description: 'The width of the attachment', examples: [100] })
      .exactOptional(),
    height: z
      .int()
      .meta({ description: 'The height of the attachment', examples: [100] })
      .exactOptional(),
  })
  .meta({ description: 'The file attached to a part' })

export type PartAttachment = z.infer<typeof PartAttachmentSchema>

export const EmailAddressHeaderSchema = z
  .object({
    type: z
      .string()
      .meta({ description: 'The type of email address header', examples: ['from'] })
      .exactOptional(),
    email_address: z
      .string()
      .meta({ description: 'The email address', examples: ['jdoe@example.com'] })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({
        description: 'The name associated with the email address',
        examples: ['Joe Example'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Contains data for an email address header for a conversation part that was sent as an email.',
  })

export type EmailAddressHeader = z.infer<typeof EmailAddressHeaderSchema>

export const SourceEmailMessageMetadataSchema = z
  .object({
    message_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The unique identifier for the email message as specified in the Message-ID header',
        examples: ['<CADKw7xrXzqSn8v3mP8K8Q8yZ6K8Q8yZ6@mail.gmail.com>'],
      })
      .exactOptional(),
    subject: z
      .string()
      .meta({ description: 'The subject of the email', examples: ['Question about my order'] })
      .exactOptional(),
    email_address_headers: z
      .array(EmailAddressHeaderSchema)
      .meta({ description: 'A list of an email address headers.' })
      .exactOptional(),
    history: z
      .string()
      .meta({
        description:
          'The HTML content of any quoted or forwarded email history from the initial inbound message',
        examples: [
          '<div><span>On Jan 28, wrote:</span><blockquote>Previous thread</blockquote></div>',
        ],
      })
      .exactOptional(),
  })
  .meta({ description: 'Contains metadata if the message was sent as an email' })

export type SourceEmailMessageMetadata = z.infer<typeof SourceEmailMessageMetadataSchema>

export const ConversationSourceSchema = z
  .object({
    type: z
      .string()
      .meta({ description: 'The origin of this conversation.', examples: ['email'] })
      .exactOptional(),
    id: z
      .string()
      .nullable()
      .meta({ description: 'The id of the source message.', examples: ['3'] })
      .exactOptional(),
    delivered_as: z
      .string()
      .meta({
        description: 'How the conversation was initiated.',
        examples: ['operator_initiated'],
      })
      .exactOptional(),
    recipients: z
      .array(
        z.object({
          type: z
            .string()
            .meta({
              description: 'The recipient type. One of `to`, `cc`, or `bcc`.',
              examples: ['to'],
            })
            .exactOptional(),
          email: z
            .email()
            .meta({ description: 'The recipient email address.', examples: ['user@example.com'] })
            .exactOptional(),
          drop_reason: z
            .string()
            .nullable()
            .meta({
              description: 'The reason this recipient was dropped, if applicable.',
              examples: [null],
            })
            .exactOptional(),
        }),
      )
      .nullable()
      .meta({
        description: 'The recipients of the source message. Only present for email conversations.',
      })
      .exactOptional(),
    reply_to: z
      .array(
        z.object({
          email: z
            .email()
            .meta({ description: 'The Reply-To email address.', examples: ['replies@example.com'] })
            .exactOptional(),
          name: z
            .string()
            .nullable()
            .meta({
              description: 'The display name associated with the Reply-To address.',
              examples: ['Support Team'],
            })
            .exactOptional(),
        }),
      )
      .nullable()
      .meta({
        description:
          "The Reply-To header addresses of the source message, where a reply will be routed. Can differ from the sender's From address. Only present for email conversations.",
      })
      .exactOptional(),
    subject: z
      .string()
      .meta({
        description:
          'Optional. The message subject. For Twitter, this will show a generic message regarding why the subject is obscured. In webhook payloads for API version 2.15+, this field returns plain text.',
        examples: [''],
      })
      .exactOptional(),
    body: z
      .string()
      .meta({
        description:
          'The message body, which may contain HTML. For Twitter, this will show a generic message regarding why the body is obscured. In webhook payloads for API version 2.15+, this field returns plain text.',
        examples: ['<p>Hey there!</p>'],
      })
      .exactOptional(),
    author: ConversationSourceAuthorSchema.exactOptional(),
    attachments: z
      .array(PartAttachmentSchema)
      .meta({ description: 'A list of attachments for the part.' })
      .exactOptional(),
    url: z
      .string()
      .nullable()
      .meta({
        description:
          'The URL where the conversation was started. For Twitter, Email, and Bots, this will be blank.',
        examples: [null],
      })
      .exactOptional(),
    redacted: z
      .boolean()
      .meta({
        description:
          'Whether or not the source message has been redacted. Only applicable for contact initiated messages.',
        examples: [false],
      })
      .exactOptional(),
    email_message_metadata: SourceEmailMessageMetadataSchema.exactOptional(),
  })
  .meta({
    description:
      'The type of the conversation part that started this conversation. Can be Contact, Admin, Campaign, Automated or Operator initiated.',
  })

export type ConversationSource = z.infer<typeof ConversationSourceSchema>

export const ConversationContactsSchema = z
  .object({
    type: z
      .literal('contact.list')
      .meta({ description: '', examples: ['contact.list'] })
      .exactOptional(),
    contacts: z
      .array(ContactReferenceSchema)
      .meta({
        description:
          'The list of contacts (users or leads) involved in this conversation. This will only contain one customer unless more were added via the group conversation feature.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The list of contacts (users or leads) involved in this conversation. This will only contain one customer unless more were added via the group conversation feature.',
  })

export type ConversationContacts = z.infer<typeof ConversationContactsSchema>

export const ConversationTeammatesSchema = z
  .object({
    type: z
      .string()
      .meta({ description: 'The type of the object - `admin.list`.', examples: ['admin.list'] })
      .exactOptional(),
    admins: z
      .array(ReferenceSchema)
      .meta({
        description:
          'The list of teammates who participated in the conversation (wrote at least one conversation part).',
      })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'The list of teammates who participated in the conversation (wrote at least one conversation part).',
  })

export type ConversationTeammates = z.infer<typeof ConversationTeammatesSchema>

export const AiTopicSubtopicSchema = z
  .object({
    topic_name: z
      .string()
      .meta({ description: 'The name of the AI-generated topic.', examples: ['Billing'] })
      .exactOptional(),
    subtopic_name: z
      .string()
      .nullable()
      .meta({
        description: 'The name of the AI-generated subtopic, if any.',
        examples: ['Payment Issues'],
      })
      .exactOptional(),
    id: z
      .int()
      .nullable()
      .meta({ description: 'The id of the subtopic.', examples: [42] })
      .exactOptional(),
  })
  .meta({
    description:
      'A single AI-generated topic and subtopic classification for a conversation. Surfaced inside `custom_attributes` under the "AI Topic and Subtopic" key as an array of these objects. Requires the AI add-on; the key is omitted when the conversation has no classification.',
  })

export type AiTopicSubtopic = z.infer<typeof AiTopicSubtopicSchema>

export const CxScoreReasonSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'The name of the reason.', examples: ['Resolution speed'] })
      .exactOptional(),
    value: z
      .string()
      .meta({ description: 'The value recorded for the reason.', examples: ['Fast'] })
      .exactOptional(),
  })
  .meta({
    description:
      'A single reason behind a conversation\'s CX Score. Surfaced inside `custom_attributes` under the "CX Score reasons" key as an array of these objects.',
  })

export type CxScoreReason = z.infer<typeof CxScoreReasonSchema>

export const CustomObjectInstanceSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The Intercom defined id representing the custom object instance.',
        examples: [16032025],
      })
      .exactOptional(),
    external_id: z
      .string()
      .meta({
        description: 'The id you have defined for the custom object instance.',
        examples: ['0001d1c1e65a7a19e9f59ae2'],
      })
      .exactOptional(),
    external_created_at: z
      .int()
      .nullable()
      .meta({
        description:
          'The time when the Custom Object instance was created in the external system it originated from.',
        examples: [1571672154],
      })
      .exactOptional(),
    external_updated_at: z
      .int()
      .nullable()
      .meta({
        description:
          'The time when the Custom Object instance was last updated in the external system it originated from.',
        examples: [1571672154],
      })
      .exactOptional(),
    created_at: z
      .int()
      .meta({
        description: 'The time the attribute was created as a UTC Unix timestamp',
        examples: [1671028894],
      })
      .exactOptional(),
    updated_at: z
      .int()
      .meta({
        description: 'The time the attribute was last updated as a UTC Unix timestamp',
        examples: [1671028894],
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'The identifier of the custom object type that defines the structure of the custom object instance.',
        examples: ['Order'],
      })
      .exactOptional(),
    custom_attributes: z
      .record(
        z.string(),
        z.union([z.string().nullable(), z.int(), z.number(), z.boolean(), z.object({})]),
      )
      .meta({
        description:
          'The custom attributes you have set on the custom object instance.\n\nEach value is returned with the type of the attribute it is set on: a string, integer, number or boolean, or `null` when the attribute is unset. A list attribute returns the label of the selected option. A reference attribute returns an object holding the referenced records, under `contacts` for a contact reference, `conversations` for a conversation reference, or `instances` for a reference to another custom object type.',
        examples: [{ order_number: 'ORDER-12345', total_amount: 99.99 }],
      })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'A Custom Object Instance represents an instance of a custom object type. This allows you to create and set custom attributes to store data about your customers that is not already captured by Intercom. The parent object includes recommended default attributes and you can add your own custom attributes.',
  })

export type CustomObjectInstance = z.infer<typeof CustomObjectInstanceSchema>

export const CustomObjectInstanceListSchema = z
  .object({
    type: z
      .string()
      .meta({ examples: ['order.list'] })
      .exactOptional(),
    instances: z
      .array(CustomObjectInstanceSchema)
      .meta({
        description:
          'The list of associated custom object instances for a given reference attribute on the parent object.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The list of associated custom object instances for a given reference attribute on the parent object.',
  })

export type CustomObjectInstanceList = z.infer<typeof CustomObjectInstanceListSchema>

export const CustomAttributesSchema = z
  .looseObject({
    'AI Topic and Subtopic': z
      .array(AiTopicSubtopicSchema)
      .meta({
        description:
          'Read-only AI Insights classification of the conversation. Present only with the AI add-on; omitted when the conversation has no classification.',
        examples: [[{ topic_name: 'Billing', subtopic_name: 'Payment Issues', id: 42 }]],
        readOnly: true,
      })
      .exactOptional(),
    'CX Score reasons': z
      .array(CxScoreReasonSchema)
      .meta({
        description:
          "Read-only reasons behind the conversation's CX Score. Intercom generates this attribute, so it cannot be set. Omitted when the conversation has no CX Score reasons.",
        examples: [[{ name: 'Resolution speed', value: 'Fast' }]],
        readOnly: true,
      })
      .exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['AI Topic and Subtopic', 'CX Score reasons'].includes(key) ||
        z
          .union([
            z.string(),
            z.int(),
            z.number(),
            z.boolean(),
            DatetimeSchema,
            CustomObjectInstanceListSchema,
          ])
          .safeParse(value).success,
    ),
  )
  .meta({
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
  })

export type CustomAttributes = z.infer<typeof CustomAttributesSchema>

export const ConversationFirstContactReplySchema = z
  .object({
    created_at: z
      .int()
      .meta({ description: '', examples: [1663597223] })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: '', examples: ['conversation'] })
      .exactOptional(),
    url: z
      .string()
      .nullable()
      .meta({ description: '', examples: ['https://developers.intercom.com/'] })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'An object containing information on the first users message. For a contact initiated message this will represent the users original message.',
  })

export type ConversationFirstContactReply = z.infer<typeof ConversationFirstContactReplySchema>

export const SlaAppliedSchema = z
  .object({
    type: z
      .string()
      .meta({ description: 'object type', examples: ['conversation_sla_summary'] })
      .exactOptional(),
    sla_name: z
      .string()
      .meta({
        description: 'The name of the SLA as given by the teammate when it was created.',
        examples: [''],
      })
      .exactOptional(),
    sla_status: z
      .enum(['hit', 'missed', 'canceled', 'active'])
      .meta({
        description:
          'SLA statuses:\n            - `hit`: If there’s at least one hit event in the underlying sla_events table, and no “missed” or “canceled” events for the conversation.\n            - `missed`: If there are any missed sla_events for the conversation and no canceled events. If there’s even a single missed sla event, the status will always be missed. A missed status is not applied when the SLA expires, only the next time a teammate replies.\n            - `active`: An SLA has been applied to a conversation, but has not yet been fulfilled. SLA status is active only if there are no “hit, “missed”, or “canceled” events.',
        examples: ['hit'],
      })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'The SLA Applied object contains the details for which SLA has been applied to this conversation.\nImportant: if there are any canceled sla_events for the conversation - meaning an SLA has been manually removed from a conversation, the sla_status will always be returned as null.\n',
  })

export type SlaApplied = z.infer<typeof SlaAppliedSchema>

export const ConversationResponseTimeSchema = z
  .object({
    team_id: z
      .int()
      .meta({ description: 'Id of the assigned team.', examples: [100] })
      .exactOptional(),
    team_name: z
      .string()
      .meta({
        description:
          'Name of the assigned Team, null if team does not exist, Unassigned if no team is assigned.',
        examples: ['Team One'],
      })
      .exactOptional(),
    response_time: z
      .int()
      .meta({ description: 'First response time of assigned team in seconds.', examples: [2310] })
      .exactOptional(),
  })
  .meta({ description: 'Details of first response time of assigned team in seconds.' })

export type ConversationResponseTime = z.infer<typeof ConversationResponseTimeSchema>

export const ConversationStatisticsSchema = z
  .object({
    type: z
      .string()
      .meta({ description: '', examples: ['conversation_statistics'] })
      .exactOptional(),
    time_to_assignment: z
      .int()
      .meta({
        description: 'Duration until last assignment before first admin reply. In seconds.',
        examples: [2310],
      })
      .exactOptional(),
    time_to_admin_reply: z
      .int()
      .meta({
        description:
          'Duration until first admin reply. Subtracts out of business hours. In seconds.',
        examples: [2310],
      })
      .exactOptional(),
    time_to_first_close: z
      .int()
      .meta({
        description:
          'Duration until conversation was closed first time. Subtracts out of business hours. In seconds.',
        examples: [2310],
      })
      .exactOptional(),
    time_to_last_close: z
      .int()
      .meta({
        description:
          'Duration until conversation was closed last time. Subtracts out of business hours. In seconds.',
        examples: [2310],
      })
      .exactOptional(),
    median_time_to_reply: z
      .int()
      .meta({
        description:
          'Median based on all admin replies after a contact reply. Subtracts out of business hours. In seconds.',
        examples: [2310],
      })
      .exactOptional(),
    first_contact_reply_at: z
      .int()
      .meta({
        description: 'Time of first text conversation part from a contact.',
        examples: [1663597233],
      })
      .exactOptional(),
    first_assignment_at: z
      .int()
      .meta({
        description: 'Time of first assignment after first_contact_reply_at.',
        examples: [1663597233],
      })
      .exactOptional(),
    first_admin_reply_at: z
      .int()
      .meta({
        description: 'Time of first admin reply after first_contact_reply_at.',
        examples: [1663597233],
      })
      .exactOptional(),
    first_close_at: z
      .int()
      .meta({
        description: 'Time of first close after first_contact_reply_at.',
        examples: [1663597233],
      })
      .exactOptional(),
    last_assignment_at: z
      .int()
      .meta({
        description: 'Time of last assignment after first_contact_reply_at.',
        examples: [1663597233],
      })
      .exactOptional(),
    last_assignment_admin_reply_at: z
      .int()
      .meta({
        description: 'Time of first admin reply since most recent assignment.',
        examples: [1663597233],
      })
      .exactOptional(),
    last_contact_reply_at: z
      .int()
      .meta({
        description: 'Time of the last conversation part from a contact.',
        examples: [1663597233],
      })
      .exactOptional(),
    last_admin_reply_at: z
      .int()
      .meta({
        description: 'Time of the last conversation part from an admin.',
        examples: [1663597233],
      })
      .exactOptional(),
    last_close_at: z
      .int()
      .meta({ description: 'Time of the last conversation close.', examples: [1663597233] })
      .exactOptional(),
    last_closed_by_id: z
      .string()
      .meta({
        description:
          'The last admin who closed the conversation. Returns a reference to an Admin object.',
        examples: ['c3po'],
      })
      .exactOptional(),
    count_reopens: z
      .int()
      .meta({ description: 'Number of reopens after first_contact_reply_at.', examples: [1] })
      .exactOptional(),
    count_assignments: z
      .int()
      .meta({ description: 'Number of assignments after first_contact_reply_at.', examples: [1] })
      .exactOptional(),
    count_conversation_parts: z
      .int()
      .meta({ description: 'Total number of conversation parts.', examples: [1] })
      .exactOptional(),
    assigned_team_first_response_time: z
      .array(ConversationResponseTimeSchema)
      .meta({ description: 'An array of conversation response time objects' })
      .exactOptional(),
    assigned_team_first_response_time_in_office_hours: z
      .array(ConversationResponseTimeSchema)
      .meta({ description: 'An array of conversation response time objects within office hours' })
      .exactOptional(),
    handling_time: z
      .int()
      .meta({
        description: 'Time from conversation assignment to conversation close in seconds.',
        examples: [2310],
      })
      .exactOptional(),
    adjusted_handling_time: z
      .int()
      .nullable()
      .meta({
        description:
          'Adjusted handling time for conversation in seconds. This is the active handling time excluding idle periods when teammates are not actively working on the conversation.',
        examples: [1800],
      })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'A Statistics object containing all information required for reporting, with timestamps and calculated metrics.',
  })

export type ConversationStatistics = z.infer<typeof ConversationStatisticsSchema>

export const LinkedObjectSchema = z
  .object({
    type: z
      .enum(['ticket', 'conversation'])
      .meta({ description: 'ticket or conversation', examples: ['ticket'] })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The ID of the linked object', examples: ['7583'] })
      .exactOptional(),
    category: z
      .enum(['Customer', 'Back-office', 'Tracker'])
      .nullable()
      .meta({ description: 'Category of the Linked Ticket Object.', examples: ['Customer'] })
      .exactOptional(),
  })
  .meta({ description: 'A linked conversation or ticket.' })

export type LinkedObject = z.infer<typeof LinkedObjectSchema>

export const LinkedObjectListSchema = z
  .object({
    type: z
      .literal('list')
      .meta({ description: 'Always list.', examples: ['list'] })
      .exactOptional(),
    total_count: z
      .int()
      .meta({ description: 'The total number of linked objects.', examples: [100] })
      .exactOptional(),
    has_more: z
      .boolean()
      .meta({
        description: 'Whether or not there are more linked objects than returned.',
        examples: [false],
      })
      .exactOptional(),
    data: z
      .array(LinkedObjectSchema)
      .meta({ description: 'An array containing the linked conversations and linked tickets.' })
      .exactOptional(),
  })
  .meta({
    description:
      'An object containing metadata about linked conversations and linked tickets. Up to 1000 can be returned.',
  })

export type LinkedObjectList = z.infer<typeof LinkedObjectListSchema>

export const ConversationChannelSchema = z
  .object({
    initial: z
      .string()
      .nullable()
      .meta({
        description:
          'The channel through which the conversation was originally initiated. Possible values include `messenger`, `zendesk_sunshine`, `zendesk_ticket`, `twitter`, `email`. Returns `null` if channel data is unavailable.',
        examples: ['messenger'],
      })
      .exactOptional(),
    current: z
      .string()
      .nullable()
      .meta({
        description:
          'The current channel of the conversation. May differ from `initial` if the conversation was migrated between channels. Returns `null` if channel data is unavailable.',
        examples: ['messenger'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The channel through which a conversation was originally initiated and its current channel.',
  })

export type ConversationChannel = z.infer<typeof ConversationChannelSchema>

export const FileAttributeSchema = z
  .object({
    type: z
      .string()
      .meta({ examples: ['upload'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the file', examples: ['Screenshot.png'] })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description:
          'The url of the file. This is a temporary URL and will expire after 30 minutes.',
        examples: ['https://intercom-attachments-1.com/.../Screenshot.png'],
      })
      .exactOptional(),
    content_type: z
      .string()
      .meta({ description: 'The type of file', examples: ['image/png'] })
      .exactOptional(),
    filesize: z
      .int()
      .meta({ description: 'The size of the file in bytes', examples: [11308309] })
      .exactOptional(),
    width: z
      .int()
      .meta({ description: 'The width of the file in pixels, if applicable', examples: [3024] })
      .exactOptional(),
    height: z
      .int()
      .meta({ description: 'The height of the file in pixels, if applicable', examples: [1964] })
      .exactOptional(),
  })
  .meta({ description: 'The value describing a file upload set for a custom attribute' })

export type FileAttribute = z.infer<typeof FileAttributeSchema>

export const ConversationExternalReferenceSchema = z
  .object({
    type: z
      .string()
      .meta({
        description:
          'The type of external system the reference points to. Possible values include `zendesk_ticket`, `zendesk_sunshine_conversation`, `salesforce_case`, `salesforce_in_app_message_conversation`, `freshdesk_ticket`, `freshchat_conversation`, `hubspot_conversation`, `custom_helpdesk_conversation`, `api_conversation`.',
        examples: ['zendesk_ticket'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'The identifier of the record in the external system. Always serialized as a string, since some external IDs exceed 32-bit integer range.',
        examples: ['3633338'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A reference linking a conversation to a record in an external helpdesk or CRM system, surfaced for Fin Standalone workspaces.',
  })

export type ConversationExternalReference = z.infer<typeof ConversationExternalReferenceSchema>

export const ConversationMonitorEvaluationSchema = z
  .object({
    monitor_id: z
      .string()
      .meta({
        description: 'The unique identifier of the monitor that produced this evaluation.',
        examples: ['12345'],
      })
      .exactOptional(),
    monitor_name: z
      .string()
      .nullable()
      .meta({
        description:
          'The name of the monitor at the time of evaluation. Null if the monitor has since been deleted.',
        examples: ['Customer complaint handling'],
      })
      .exactOptional(),
    monitor_type: z
      .string()
      .nullable()
      .meta({
        description: 'The type of the monitor. Null if the monitor has since been deleted.',
        examples: ['prompt'],
      })
      .exactOptional(),
    result: z
      .string()
      .meta({
        description:
          "The evaluation outcome reported by the monitor: `included` (the conversation matches the monitor's criteria), `excluded`, `error` or `awaiting_async_data`.",
        examples: ['included'],
      })
      .exactOptional(),
    explanation: z
      .string()
      .nullable()
      .meta({
        description:
          'The reasoning provided by the monitor for its result. May be null if no reasoning was generated.',
        examples: ['The customer mentioned wanting a refund without resolution.'],
      })
      .exactOptional(),
    evaluated_at: z
      .int()
      .nullable()
      .meta({
        description:
          "The time the monitor evaluated this conversation. Null in the rare case the underlying record's timestamp is not yet set.",
        examples: [1719493065],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A QA monitor evaluation of this conversation. Returned in the `monitor_evaluations` array on conversation responses when `include_monitors=true` is passed.',
  })

export type ConversationMonitorEvaluation = z.infer<typeof ConversationMonitorEvaluationSchema>

export const ConversationScorecardReviewedTeammateSchema = z
  .object({
    type: z
      .enum(['ai', 'admin'])
      .meta({
        description:
          'The kind of reviewee. `ai` if the conversation was handled by Fin or scored without a specific teammate; `admin` if a specific teammate was reviewed.',
        examples: ['admin'],
      })
      .exactOptional(),
    admin_id: z
      .string()
      .nullable()
      .meta({
        description: 'The id of the admin who was reviewed. Present only when `type` is `admin`.',
        examples: ['991267715'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The teammate (or AI agent) whose handling of the conversation was reviewed by this scorecard.',
  })

export type ConversationScorecardReviewedTeammate = z.infer<
  typeof ConversationScorecardReviewedTeammateSchema
>

export const ConversationScorecardReviewerSchema = z
  .object({
    type: z
      .enum(['ai', 'admin'])
      .meta({
        description:
          'The kind of reviewer. `ai` if the review is assigned to Fin; `admin` if it is assigned to a teammate.',
        examples: ['admin'],
      })
      .exactOptional(),
    admin_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The id of the admin the review is assigned to. Present only when `type` is `admin`.',
        examples: ['884120017'],
      })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'Who the review of this scorecard is assigned to. `ai` when it is assigned to Fin; `admin` when it is assigned to a teammate. Null when no review exists for this scorecard or the review is unassigned.',
  })

export type ConversationScorecardReviewer = z.infer<typeof ConversationScorecardReviewerSchema>

export const ConversationScorecardSubmittedBySchema = z
  .object({
    type: z
      .enum(['ai', 'admin'])
      .meta({
        description:
          'The kind of submitter. `ai` if Fin submitted the review; `admin` if a teammate did.',
        examples: ['admin'],
      })
      .exactOptional(),
    admin_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The id of the admin who submitted the review. Present only when `type` is `admin`.',
        examples: ['884120017'],
      })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'Who last submitted the review of this scorecard, which can differ from the `reviewer` it is assigned to. `ai` when Fin submitted it; `admin` when a teammate did. Null while the review is unreviewed or when no review exists for this scorecard.',
  })

export type ConversationScorecardSubmittedBy = z.infer<
  typeof ConversationScorecardSubmittedBySchema
>

export const ConversationScorecardRevisedBySchema = z
  .object({
    type: z
      .enum(['ai', 'admin'])
      .meta({
        description:
          'The kind of reviser. `ai` if Fin changed the review; `admin` if a teammate did.',
        examples: ['admin'],
      })
      .exactOptional(),
    admin_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The id of the admin who last changed the review. Present only when `type` is `admin`.',
        examples: ['884120017'],
      })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'Who last changed the review of this scorecard after it was submitted. `ai` when Fin made the change; `admin` when a teammate did. Null while the review is unreviewed, when it has not been changed since it was submitted, or when no review exists for this scorecard.',
  })

export type ConversationScorecardRevisedBy = z.infer<typeof ConversationScorecardRevisedBySchema>

export const ConversationScorecardNoteAuthorSchema = z
  .object({
    type: z
      .enum(['ai', 'admin'])
      .meta({
        description:
          'The kind of author. `admin` when a teammate wrote the note; `ai` when Fin did.',
        examples: ['admin'],
      })
      .exactOptional(),
    admin_id: z
      .string()
      .nullable()
      .meta({
        description: 'The id of the admin who wrote the note. Present only when `type` is `admin`.',
        examples: ['884120017'],
      })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description: 'Who wrote the note. Null when the teammate who wrote it has since been deleted.',
  })

export type ConversationScorecardNoteAuthor = z.infer<typeof ConversationScorecardNoteAuthorSchema>

export const ConversationScorecardNoteSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'The id of the note.', examples: ['9001'] })
      .exactOptional(),
    created_at: z
      .int()
      .meta({ description: 'The time the note was created.', examples: [1734537900] })
      .exactOptional(),
    updated_at: z
      .int()
      .meta({
        description:
          'The time the note was last edited. Equal to `created_at` when the note has never been edited.',
        examples: [1734537900],
      })
      .exactOptional(),
    author: ConversationScorecardNoteAuthorSchema.exactOptional(),
    body: z
      .string()
      .meta({
        description:
          'The text of the note exactly as the teammate entered it. Plain text; it is not rendered as HTML.',
        examples: ['Great empathy in the second reply.'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A note a teammate left on the QA review of this scorecard.' })

export type ConversationScorecardNote = z.infer<typeof ConversationScorecardNoteSchema>

export const ConversationScorecardEvaluatorReasonSchema = z
  .object({
    name: z
      .string()
      .nullable()
      .meta({
        description: "The name of the reason. Null if the reason's name could not be resolved.",
        examples: ['Clear and concise'],
      })
      .exactOptional(),
  })
  .meta({ description: "A single structured reason assigned to an evaluator's result." })

export type ConversationScorecardEvaluatorReason = z.infer<
  typeof ConversationScorecardEvaluatorReasonSchema
>

export const ConversationScorecardEvaluatorResultSchema = z
  .object({
    value: z
      .string()
      .nullable()
      .meta({
        description:
          "The evaluator's selected value (typically a label such as `pass`, `fail`, or a category identifier).",
        examples: ['pass'],
      })
      .exactOptional(),
    value_label: z
      .string()
      .meta({
        description:
          'The label of the rating option matching `value` (for example `Needs improvement`). Omitted when the label could not be resolved.',
        examples: ['Pass'],
      })
      .exactOptional(),
    source: z
      .string()
      .nullable()
      .meta({
        description: 'The origin of the result (for example, `ai` or `human`).',
        examples: ['ai'],
      })
      .exactOptional(),
    reasoning: z
      .string()
      .nullable()
      .meta({
        description: 'A free-text explanation of the result.',
        examples: ['The agent acknowledged the issue and resolved it within the same response.'],
      })
      .exactOptional(),
    reason_ids: z
      .array(z.string())
      .nullable()
      .meta({
        description: 'Identifiers for structured reasons assigned to the result, if any.',
        examples: [['101', '102']],
      })
      .exactOptional(),
    reasons: z
      .array(ConversationScorecardEvaluatorReasonSchema)
      .meta({
        description:
          'The structured reasons chosen for this result. Omitted when none were chosen.',
        examples: [[{ name: 'Clear and concise' }, { name: 'Empathetic tone' }]],
      })
      .exactOptional(),
    other_text: z
      .string()
      .nullable()
      .meta({
        description:
          'Free-text entered by the reviewer to supplement or stand in for the structured `reason_ids` — typically captured when the reviewer selects an "Other" option or adds a custom note. Null when not provided.',
        examples: ['Agent acknowledged the issue but missed the follow-up question about billing.'],
      })
      .exactOptional(),
  })
  .meta({ description: 'The outcome of a single evaluator within a scorecard.' })

export type ConversationScorecardEvaluatorResult = z.infer<
  typeof ConversationScorecardEvaluatorResultSchema
>

export const ConversationScorecardEvaluatorSchema = z
  .object({
    evaluator_id: z
      .string()
      .meta({
        description: 'The unique identifier of the evaluator (criterion) within the scorecard.',
        examples: ['54321'],
      })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({
        description:
          "The name of the evaluator (criterion). Null if the evaluator's name could not be resolved.",
        examples: ['Tone of voice'],
      })
      .exactOptional(),
    result: ConversationScorecardEvaluatorResultSchema.nullable()
      .meta({
        description:
          "The evaluator's result for this conversation. Null if the evaluator was not scored.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A single evaluator within a scorecard, including its result for this conversation.',
  })

export type ConversationScorecardEvaluator = z.infer<typeof ConversationScorecardEvaluatorSchema>

export const ConversationScorecardSchema = z
  .object({
    scorecard_id: z
      .string()
      .meta({
        description: 'The unique identifier of the scorecard definition.',
        examples: ['67890'],
      })
      .exactOptional(),
    scorecard_version_id: z
      .string()
      .meta({
        description:
          'The unique identifier of the specific scorecard version that produced this result.',
        examples: ['67891'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the scorecard.', examples: ['Standard QA Review'] })
      .exactOptional(),
    scorecard_type: z
      .string()
      .meta({ description: 'The type of scorecard.', examples: ['human'] })
      .exactOptional(),
    passed: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Whether the conversation passed the scorecard. Null when the scorecard has not been scored.',
        examples: [true],
      })
      .exactOptional(),
    score: z
      .number()
      .nullable()
      .meta({
        description:
          'The numeric score for the scorecard. Null when the scorecard has not been scored.',
        examples: [0.85],
      })
      .exactOptional(),
    ai_score: z
      .number()
      .nullable()
      .meta({
        description:
          'The numeric score produced by AI evaluation, if applicable. Null when not AI-scored.',
        examples: [0.9],
      })
      .exactOptional(),
    evaluated_at: z
      .int()
      .nullable()
      .meta({
        description:
          "The time the scorecard was last evaluated. Null in the rare case the underlying record's timestamp is not yet set.",
        examples: [1719493065],
      })
      .exactOptional(),
    reviewed_teammate: ConversationScorecardReviewedTeammateSchema.exactOptional(),
    reviewer: ConversationScorecardReviewerSchema.exactOptional(),
    review_status: z
      .enum(['unreviewed', 'submitted', 'passed_review', 'needs_fix', 'wont_fix', 'fix_complete'])
      .nullable()
      .meta({
        description:
          "The status of the review of this scorecard, as shown in the QA reviews list in Intercom. `unreviewed` while the review is waiting for a reviewer's verdict; `submitted` once the review has been submitted; `passed_review`, `needs_fix`, `wont_fix` or `fix_complete` when a teammate set a specific outcome. Null when no review exists for this scorecard.",
        examples: ['submitted'],
      })
      .exactOptional(),
    submitted_by: ConversationScorecardSubmittedBySchema.exactOptional(),
    revised_by: ConversationScorecardRevisedBySchema.exactOptional(),
    notes: z
      .array(ConversationScorecardNoteSchema)
      .meta({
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
      })
      .exactOptional(),
    evaluators: z
      .array(ConversationScorecardEvaluatorSchema)
      .meta({ description: 'Per-evaluator results within this scorecard.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A QA scorecard result for this conversation. Returned in the `scorecards` array on conversation responses when `include_scorecards=true` is passed.',
  })

export type ConversationScorecard = z.infer<typeof ConversationScorecardSchema>

export const ConversationListItemSchema = z
  .object({
    type: z
      .string()
      .meta({ description: 'Always conversation.', examples: ['conversation'] })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The id representing the conversation.', examples: ['1295'] })
      .exactOptional(),
    title: z
      .string()
      .nullable()
      .meta({
        description: 'The title given to the conversation.',
        examples: ['Conversation Title'],
      })
      .exactOptional(),
    created_at: z
      .int()
      .meta({ description: 'The time the conversation was created.', examples: [1663597223] })
      .exactOptional(),
    updated_at: z
      .int()
      .meta({ description: 'The last time the conversation was updated.', examples: [1663597260] })
      .exactOptional(),
    waiting_since: z
      .int()
      .nullable()
      .meta({
        description:
          'The last time a Contact responded to an Admin. In other words, the time a customer started waiting for a response. Set to null if last reply is from an Admin.',
        examples: [1663597260],
      })
      .exactOptional(),
    snoozed_until: z
      .int()
      .nullable()
      .meta({
        description:
          'If set this is the time in the future when this conversation will be marked as open. i.e. it will be in a snoozed state until this time. i.e. it will be in a snoozed state until this time.',
        examples: [1663597260],
      })
      .exactOptional(),
    open: z
      .boolean()
      .meta({
        description: 'Indicates whether a conversation is open (true) or closed (false).',
        examples: [true],
      })
      .exactOptional(),
    state: z
      .enum(['open', 'closed', 'snoozed'])
      .meta({ description: 'Can be set to "open", "closed" or "snoozed".', examples: ['open'] })
      .exactOptional(),
    read: z
      .boolean()
      .meta({ description: 'Indicates whether a conversation has been read.', examples: [true] })
      .exactOptional(),
    priority: z
      .enum(['none', 'low', 'medium', 'high', 'urgent'])
      .meta({
        description:
          'The priority level of the conversation. Returns one of none, low, medium, high, or urgent.',
        examples: ['high'],
      })
      .exactOptional(),
    admin_assignee_id: z
      .int()
      .meta({
        description:
          "The id of the admin assigned to the conversation. If it's not assigned to an admin it will return 0.",
        examples: [0],
      })
      .exactOptional(),
    team_assignee_id: z
      .int()
      .meta({
        description:
          "The id of the team assigned to the conversation. If it's not assigned to a team it will return 0.",
        examples: [5017691],
      })
      .exactOptional(),
    company: CompanySchema.nullable()
      .meta({ description: 'The company associated with the conversation.' })
      .exactOptional(),
    tags: TagsSchema.exactOptional(),
    conversation_rating: ConversationRatingSchema.exactOptional(),
    source: ConversationSourceSchema.exactOptional(),
    contacts: ConversationContactsSchema.exactOptional(),
    teammates: ConversationTeammatesSchema.exactOptional(),
    custom_attributes: CustomAttributesSchema.exactOptional(),
    first_contact_reply: ConversationFirstContactReplySchema.exactOptional(),
    sla_applied: SlaAppliedSchema.exactOptional(),
    statistics: ConversationStatisticsSchema.exactOptional(),
    linked_objects: LinkedObjectListSchema.exactOptional(),
    ai_agent_participated: z
      .boolean()
      .meta({
        description: 'Indicates whether the AI Agent participated in the conversation.',
        examples: [true],
      })
      .exactOptional(),
    ai_agent: AiAgentSchema.nullable().exactOptional(),
    sales_agent_participated: z
      .boolean()
      .meta({
        description: 'Indicates whether the Sales Agent participated in the conversation.',
        examples: [false],
      })
      .exactOptional(),
    sales_agent: SalesAgentSchema.nullable().exactOptional(),
    channel: ConversationChannelSchema.nullable()
      .meta({
        description:
          'The channel through which the conversation was initiated and its current channel.',
      })
      .exactOptional(),
    topics: z
      .object({
        type: z
          .string()
          .meta({ description: 'Always `topic.list`.', examples: ['topic.list'] })
          .exactOptional(),
        topics: z
          .array(
            z.object({
              type: z
                .string()
                .meta({ description: 'Always `topic`.', examples: ['topic'] })
                .exactOptional(),
              id: z
                .int()
                .meta({ description: 'The id of the topic.', examples: [4521] })
                .exactOptional(),
              name: z
                .string()
                .meta({ description: 'The name of the topic.', examples: ['Billing'] })
                .exactOptional(),
            }),
          )
          .meta({ description: 'The topics of the conversation.' })
          .exactOptional(),
        total_count: z
          .int()
          .meta({ description: 'The number of topics.', examples: [1] })
          .exactOptional(),
      })
      .meta({
        description:
          "The topics of the conversation. An empty object when the workspace doesn't use topics.",
      })
      .exactOptional(),
    ticket: z
      .object({
        type: z
          .string()
          .meta({ description: 'Always `ticket`.', examples: ['ticket'] })
          .exactOptional(),
        id: z
          .int()
          .meta({ description: "The id of the ticket's conversation.", examples: [1295] })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description: 'The link to the ticket in the inbox.',
            examples: ['https://app.intercom.com/a/apps/abcd1234/conversations/1295'],
          })
          .exactOptional(),
        custom_attributes: z
          .record(
            z.string(),
            z.object({
              value: z
                .union([
                  z.string().nullable(),
                  z.number(),
                  z.boolean(),
                  z.array(z.int()),
                  FileAttributeSchema,
                ])
                .meta({ description: 'The value of the attribute.' })
                .exactOptional(),
              type: z
                .string()
                .meta({ description: 'The data type of the attribute.', examples: ['string'] })
                .exactOptional(),
            }),
          )
          .meta({ description: "The ticket's attributes, keyed by attribute name." })
          .exactOptional(),
        state: z
          .string()
          .meta({ description: 'The current state of the ticket.', examples: ['submitted'] })
          .exactOptional(),
        ticket_type: z
          .string()
          .meta({ description: 'The name of the ticket type.', examples: ['Bug report'] })
          .exactOptional(),
        ticket_type_description: z
          .string()
          .meta({
            description: 'The description of the ticket type.',
            examples: ['Something is broken'],
          })
          .exactOptional(),
        ticket_type_emoji: z
          .string()
          .nullable()
          .meta({ description: 'The emoji of the ticket type.', examples: ['🐛'] })
          .exactOptional(),
        ticket_custom_state_admin_label: z
          .string()
          .nullable()
          .meta({
            description: "The label of the ticket's state as teammates see it.",
            examples: ['Submitted'],
          })
          .exactOptional(),
        ticket_custom_state_user_label: z
          .string()
          .nullable()
          .meta({
            description: "The label of the ticket's state as the customer sees it.",
            examples: ['Received'],
          })
          .exactOptional(),
      })
      .nullable()
      .meta({
        description:
          'The ticket details when the conversation is a ticket. `null` for any other conversation.',
      })
      .exactOptional(),
    external_references: z
      .array(ConversationExternalReferenceSchema)
      .meta({
        description:
          'References linking this conversation to records in an external helpdesk or CRM system. Populated for Fin Standalone workspaces synced from an external platform; an empty array otherwise. Sorted alphabetically by `type` and capped at 20 entries.',
        examples: [
          [
            { type: 'zendesk_ticket', id: '3633338' },
            { type: 'zendesk_sunshine_conversation', id: 'abc-def-uuid' },
          ],
        ],
      })
      .exactOptional(),
    monitor_evaluations: z
      .array(ConversationMonitorEvaluationSchema)
      .meta({
        description:
          'The latest QA monitor evaluation for each monitor that has evaluated this conversation, whatever its result. Only included when `include_monitors=true` is passed as a query parameter.',
      })
      .exactOptional(),
    scorecards: z
      .array(ConversationScorecardSchema)
      .meta({
        description:
          'QA scorecard results for this conversation. Only included when `include_scorecards=true` is passed as a query parameter.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The data returned about your conversations when you list or search them.' })

export type ConversationListItem = z.infer<typeof ConversationListItemSchema>

export const ConversationPartAuthorSchema = z
  .object({
    type: z
      .string()
      .meta({ description: 'The type of the author', examples: ['admin'] })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The id of the author', examples: ['274'] })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({
        description:
          'The name of the author. `null` if the author is a contact that has since been archived or deleted.',
        examples: ['Operator'],
      })
      .exactOptional(),
    email: z
      .email()
      .nullable()
      .meta({
        description:
          'The email of the author. `null` if the author is a contact that has since been archived or deleted.',
        examples: ['operator+abcd1234@intercom.io'],
      })
      .exactOptional(),
    from_ai_agent: z
      .boolean()
      .meta({ description: 'If this conversation part was sent by the AI Agent', examples: [true] })
      .exactOptional(),
    is_ai_answer: z
      .boolean()
      .meta({
        description: 'If this conversation part body was generated by the AI Agent',
        examples: [false],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The object who initiated the conversation, which can be a Contact, Admin or Team. Bots and campaigns send messages on behalf of Admins or Teams. For Twitter, this will be blank.',
  })

export type ConversationPartAuthor = z.infer<typeof ConversationPartAuthorSchema>

export const EmailMessageMetadataSchema = z
  .object({
    subject: z
      .string()
      .meta({ description: 'The subject of the email', examples: ['Question about my order'] })
      .exactOptional(),
    email_address_headers: z
      .array(EmailAddressHeaderSchema)
      .meta({ description: 'A list of an email address headers.' })
      .exactOptional(),
    message_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The unique identifier for the email message as specified in the Message-ID header',
        examples: ['<CADKw7xrXzqSn8v3mP8K8Q8yZ6K8Q8yZ6@mail.gmail.com>'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Contains metadata if the message was sent as an email' })

export type EmailMessageMetadata = z.infer<typeof EmailMessageMetadataSchema>

export const ConversationPartMetadataSchema = z
  .object({
    quick_reply_options: z
      .array(QuickReplyOptionSchema)
      .meta({
        description:
          'The quick reply options sent by the Admin or bot, presented in this conversation part.',
      })
      .exactOptional(),
    quick_reply_option_uuid: z
      .uuid()
      .meta({
        description:
          'The unique identifier for the quick reply option that was clicked by the end user.',
        examples: ['123e4567-e89b-12d3-a456-426614174000'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for a conversation part' })

export type ConversationPartMetadata = z.infer<typeof ConversationPartMetadataSchema>

export const ConversationAttributeUpdatedByWorkflowSchema = z
  .object({
    workflow: z
      .object({
        name: z
          .string()
          .meta({ description: 'Name of the workflow', examples: ['Workflow 1'] })
          .exactOptional(),
      })
      .exactOptional(),
    attribute: z
      .object({
        name: z
          .string()
          .meta({ description: 'Name of the CDA updated', examples: ['flight_category'] })
          .exactOptional(),
      })
      .exactOptional(),
    value: z
      .object({
        name: z
          .string()
          .meta({ description: 'Value of the CDA updated', examples: ['vip_status'] })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Contains details about the workflow that was triggered and any Custom Data Attributes (CDAs) that were modified during the workflow execution for conversation part type <code>conversation_attribute_updated_by_workflow</code>.',
  })

export type ConversationAttributeUpdatedByWorkflow = z.infer<
  typeof ConversationAttributeUpdatedByWorkflowSchema
>

export const ConversationAttributeUpdatedByAdminSchema = z
  .object({
    attribute: z
      .object({
        name: z
          .string()
          .meta({ description: 'Name of the CDA updated', examples: ['jira_issue_key'] })
          .exactOptional(),
      })
      .exactOptional(),
    value: z
      .object({
        name: z
          .string()
          .meta({ description: 'Current value of the CDA updated', examples: ['PROJ-007'] })
          .exactOptional(),
        previous: z
          .string()
          .nullable()
          .meta({ description: 'Previous value of the CDA', examples: ['PROJ-006'] })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Contains details about Custom Data Attributes (CDAs) that were modified by an admin (operator) for conversation part type <code>conversation_attribute_updated_by_admin</code>.',
  })

export type ConversationAttributeUpdatedByAdmin = z.infer<
  typeof ConversationAttributeUpdatedByAdminSchema
>

export const ConversationAttributeUpdatedByUserSchema = z
  .object({
    attribute: z
      .object({
        name: z
          .string()
          .meta({ description: 'Name of the CDA updated', examples: ['Priority'] })
          .exactOptional(),
      })
      .exactOptional(),
    value: z
      .object({
        name: z
          .string()
          .meta({ description: 'Current value of the CDA updated', examples: ['High'] })
          .exactOptional(),
        previous: z
          .string()
          .nullable()
          .meta({
            description: 'Previous value of the CDA (null for older events)',
            examples: ['Medium'],
          })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Contains details about Custom Data Attributes (CDAs) that were modified by a user for conversation part type <code>conversation_attribute_updated_by_user</code>.',
  })

export type ConversationAttributeUpdatedByUser = z.infer<
  typeof ConversationAttributeUpdatedByUserSchema
>

export const CustomActionStartedSchema = z
  .object({
    action: z
      .object({
        name: z
          .string()
          .meta({ description: 'Name of the action', examples: ['Jira Create Issue'] })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Contains details about name of the action that was initiated for conversation part type <code>custom_action_started</code>.',
  })

export type CustomActionStarted = z.infer<typeof CustomActionStartedSchema>

export const CustomActionFinishedSchema = z
  .object({
    action: z
      .object({
        name: z
          .string()
          .meta({ description: 'Name of the action', examples: ['Jira Create Issue'] })
          .exactOptional(),
        result: z
          .enum(['success', 'failed'])
          .meta({ description: 'Status of the action', examples: ['success'] })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Contains details about final status of the completed action for conversation part type <code>custom_action_finished</code>.',
  })

export type CustomActionFinished = z.infer<typeof CustomActionFinishedSchema>

export const OperatorWorkflowEventSchema = z
  .object({
    workflow: z
      .object({
        name: z
          .string()
          .meta({ description: 'The name of the workflow', examples: ['Custom Bot 1'] })
          .exactOptional(),
      })
      .exactOptional(),
    event: z
      .object({
        type: z
          .string()
          .meta({
            description: 'Type of the workflow event initiated',
            examples: ['wait_finished'],
          })
          .exactOptional(),
        result: z
          .string()
          .meta({ description: 'Result of the workflow event', examples: ['Finsihed waiting'] })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Contains details about name of the workflow for conversation part type <code>operator_workflow_event</code>.',
  })

export type OperatorWorkflowEvent = z.infer<typeof OperatorWorkflowEventSchema>

export const CallSummarySchema = z
  .object({
    call_id: z
      .string()
      .meta({ description: 'The id of the call the summary describes', examples: ['3822007689'] })
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the id of the call the summary describes, for conversation part type <code>call_summary</code>. A conversation can contain several calls, and therefore several call summaries, so this identifies which call each summary belongs to. The id matches the <code>id</code> returned by the Calls API and by the <code>call.started</code>, <code>call.ended</code>, <code>call.recording_available</code> and <code>call.transcription_available</code> webhook topics.',
  })

export type CallSummary = z.infer<typeof CallSummarySchema>

export const AiAgentEventOtpEmailVerificationFailedSchema = z
  .object({
    event: z
      .object({
        type: z
          .string()
          .meta({ description: 'The event type', examples: ['otp_email_verification_failed'] })
          .exactOptional(),
        value: z
          .string()
          .meta({
            description: 'A readable label for the event',
            examples: ['OTP email verification failed'],
          })
          .exactOptional(),
        data: z
          .object({
            otp_email_verification_failed: z
              .object({
                reason: z
                  .string()
                  .meta({
                    description:
                      'Why the one-time passcode email could not verify the contact. Treat this as a free-form string and fall back to <code>value</code> for a reason you do not recognise. <code>no_email</code> means the contact has no email address on record.',
                    examples: ['no_email'],
                  })
                  .exactOptional(),
              })
              .meta({
                description: 'Details of the failed verification',
                examples: [{ reason: 'no_email' }],
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Data recorded with the event. Empty when the failure was recorded without a reason.',
            examples: [{ otp_email_verification_failed: { reason: 'no_email' } }],
          })
          .exactOptional(),
      })
      .meta({
        description: 'The event the part records',
        examples: [
          {
            type: 'otp_email_verification_failed',
            value: 'OTP email verification failed',
            data: { otp_email_verification_failed: { reason: 'no_email' } },
          },
        ],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the reason Fin could not verify a contact by one-time passcode email, for conversation part type <code>ai_agent_event</code> when the event type is <code>otp_email_verification_failed</code>. Other <code>ai_agent_event</code> event types are not described here.',
  })

export type AiAgentEventOtpEmailVerificationFailed = z.infer<
  typeof AiAgentEventOtpEmailVerificationFailedSchema
>

export const EventDetailsSchema = z.union([
  ConversationAttributeUpdatedByWorkflowSchema,
  ConversationAttributeUpdatedByAdminSchema,
  ConversationAttributeUpdatedByUserSchema,
  CustomActionStartedSchema,
  CustomActionFinishedSchema,
  OperatorWorkflowEventSchema,
  CallSummarySchema,
  AiAgentEventOtpEmailVerificationFailedSchema,
])

export type EventDetails = z.infer<typeof EventDetailsSchema>

export const ConversationPartSchema = z
  .object({
    type: z
      .string()
      .meta({ description: 'Always conversation_part', examples: ['conversation_part'] })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The id representing the conversation part.', examples: ['3'] })
      .exactOptional(),
    part_type: z
      .string()
      .meta({ description: 'The type of conversation part.', examples: ['comment'] })
      .exactOptional(),
    body: z
      .string()
      .nullable()
      .meta({
        description:
          'The message body, which may contain HTML. For Twitter, this will show a generic message regarding why the body is obscured. In webhook payloads for API version 2.15+, this field returns plain text.',
        examples: ['<p>Okay!</p>'],
      })
      .exactOptional(),
    created_at: z
      .int()
      .meta({ description: 'The time the conversation part was created.', examples: [1663597223] })
      .exactOptional(),
    updated_at: z
      .int()
      .meta({
        description: 'The last time the conversation part was updated.',
        examples: [1663597260],
      })
      .exactOptional(),
    notified_at: z
      .int()
      .meta({
        description: 'The time the user was notified with the conversation part.',
        examples: [1663597260],
      })
      .exactOptional(),
    assigned_to: ReferenceSchema.nullable()
      .meta({
        description:
          'The assignee this conversation_part assigned the conversation to, as a reference whose `type` is `admin`, `team` or `bot`. When the part unassigned the conversation, `type` is `nobody_admin` and `id` is `null`. Null when the part did not change the assignment, or when the assignee has since been deleted.',
      })
      .exactOptional(),
    admin_assignee_id: z
      .int()
      .nullable()
      .meta({
        description:
          'The id of the teammate that this conversation_part assigned the conversation to, or 0 if the part removed the teammate. Null or absent when the part did not change the teammate, including an unassignment that did not name which assignee it cleared. A bot is reported here, because assignment treats anything that is not a team as a teammate.',
        examples: [991267715],
      })
      .exactOptional(),
    team_assignee_id: z
      .int()
      .nullable()
      .meta({
        description:
          'The id of the team that this conversation_part assigned the conversation to, or 0 if the part removed the team. Null or absent when the part did not change the team, including an unassignment that did not name which assignee it cleared. A part can assign a team and a teammate at the same time, for example when the team uses Round Robin distribution and the teammate is resolved inline. In that case assigned_to reports only the teammate, and these two fields report each assignee separately.',
        examples: [5017691],
      })
      .exactOptional(),
    author: ConversationPartAuthorSchema.exactOptional(),
    attachments: z
      .array(PartAttachmentSchema)
      .meta({ description: 'A list of attachments for the part.' })
      .exactOptional(),
    external_id: z
      .string()
      .nullable()
      .meta({ description: 'The external id of the conversation part', examples: ['abcd1234'] })
      .exactOptional(),
    redacted: z
      .boolean()
      .meta({
        description: 'Whether or not the conversation part has been redacted.',
        examples: [false],
      })
      .exactOptional(),
    email_message_metadata: EmailMessageMetadataSchema.nullable().exactOptional(),
    metadata: ConversationPartMetadataSchema.nullable().exactOptional(),
    state: z
      .enum(['open', 'closed', 'snoozed'])
      .meta({
        description:
          'Indicates the current state of conversation when the conversation part was created.',
        examples: ['open'],
      })
      .exactOptional(),
    tags: z
      .array(TagBasicSchema)
      .nullable()
      .meta({ description: 'A list of tags objects associated with the conversation part.' })
      .exactOptional(),
    event_details: EventDetailsSchema.nullable().exactOptional(),
    app_package_code: z
      .string()
      .nullable()
      .meta({
        description:
          'The app package code if this part was created via API. null if the part was not created via API.',
        examples: ['test-integration'],
      })
      .exactOptional(),
    translations: z
      .looseObject({
        original: z
          .string()
          .meta({
            description:
              'The locale code identifying the language the reply was originally written in.',
            examples: ['en'],
          })
          .exactOptional(),
      })
      .refine((val) =>
        Object.entries(val).every(
          ([key, value]) => ['original'].includes(key) || z.string().safeParse(value).success,
        ),
      )
      .nullable()
      .meta({
        description:
          'A map of the reply text keyed by locale code. Backs the `conversation.admin.replied.translated` webhook topic. `original` holds the locale code the reply was written in, when it is known; every other key holds the reply translated into that locale.',
        examples: [{ original: 'en', en: '<p>Hello</p>', fr: '<p>Bonjour</p>' }],
      })
      .exactOptional(),
  })
  .meta({ description: 'A Conversation Part represents a message in the conversation.' })

export type ConversationPart = z.infer<typeof ConversationPartSchema>

export const ConversationPartsSchema = z
  .object({
    type: z
      .literal('conversation_part.list')
      .meta({ description: '', examples: ['conversation_part.list'] })
      .exactOptional(),
    conversation_parts: z
      .array(ConversationPartSchema)
      .meta({
        description:
          'A list of Conversation Part objects for each part message in the conversation. This is only returned when Retrieving a Conversation, and ignored when Listing all Conversations. There is a limit of 500 parts.',
      })
      .exactOptional(),
    total_count: z
      .int()
      .meta({ description: '', examples: [1] })
      .exactOptional(),
  })
  .meta({
    description:
      'A list of Conversation Part objects for each part message in the conversation. This is only returned when Retrieving a Conversation, and ignored when Listing all Conversations. There is a limit of 500 parts.',
  })

export type ConversationParts = z.infer<typeof ConversationPartsSchema>

export const ConversationSchema = z
  .object({
    type: z
      .string()
      .meta({ description: 'Always conversation.', examples: ['conversation'] })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The id representing the conversation.', examples: ['1295'] })
      .exactOptional(),
    title: z
      .string()
      .nullable()
      .meta({
        description: 'The title given to the conversation.',
        examples: ['Conversation Title'],
      })
      .exactOptional(),
    created_at: z
      .int()
      .meta({ description: 'The time the conversation was created.', examples: [1663597223] })
      .exactOptional(),
    updated_at: z
      .int()
      .meta({ description: 'The last time the conversation was updated.', examples: [1663597260] })
      .exactOptional(),
    waiting_since: z
      .int()
      .nullable()
      .meta({
        description:
          'The last time a Contact responded to an Admin. In other words, the time a customer started waiting for a response. Set to null if last reply is from an Admin.',
        examples: [1663597260],
      })
      .exactOptional(),
    snoozed_until: z
      .int()
      .nullable()
      .meta({
        description:
          'If set this is the time in the future when this conversation will be marked as open. i.e. it will be in a snoozed state until this time. i.e. it will be in a snoozed state until this time.',
        examples: [1663597260],
      })
      .exactOptional(),
    open: z
      .boolean()
      .meta({
        description: 'Indicates whether a conversation is open (true) or closed (false).',
        examples: [true],
      })
      .exactOptional(),
    state: z
      .enum(['open', 'closed', 'snoozed'])
      .meta({ description: 'Can be set to "open", "closed" or "snoozed".', examples: ['open'] })
      .exactOptional(),
    read: z
      .boolean()
      .meta({ description: 'Indicates whether a conversation has been read.', examples: [true] })
      .exactOptional(),
    priority: z
      .enum(['none', 'low', 'medium', 'high', 'urgent'])
      .meta({
        description:
          'The priority level of the conversation. Returns one of none, low, medium, high, or urgent.',
        examples: ['high'],
      })
      .exactOptional(),
    admin_assignee_id: z
      .int()
      .meta({
        description:
          "The id of the admin assigned to the conversation. If it's not assigned to an admin it will return 0.",
        examples: [0],
      })
      .exactOptional(),
    team_assignee_id: z
      .int()
      .meta({
        description:
          "The id of the team assigned to the conversation. If it's not assigned to a team it will return 0.",
        examples: [5017691],
      })
      .exactOptional(),
    company: CompanySchema.nullable()
      .meta({ description: 'The company associated with the conversation.' })
      .exactOptional(),
    tags: TagsSchema.exactOptional(),
    conversation_rating: ConversationRatingSchema.exactOptional(),
    source: ConversationSourceSchema.exactOptional(),
    contacts: ConversationContactsSchema.exactOptional(),
    teammates: ConversationTeammatesSchema.exactOptional(),
    custom_attributes: CustomAttributesSchema.exactOptional(),
    first_contact_reply: ConversationFirstContactReplySchema.exactOptional(),
    sla_applied: SlaAppliedSchema.exactOptional(),
    statistics: ConversationStatisticsSchema.exactOptional(),
    conversation_parts: ConversationPartsSchema.exactOptional(),
    linked_objects: LinkedObjectListSchema.exactOptional(),
    ai_agent_participated: z
      .boolean()
      .meta({
        description: 'Indicates whether the AI Agent participated in the conversation.',
        examples: [true],
      })
      .exactOptional(),
    ai_agent: AiAgentSchema.nullable().exactOptional(),
    sales_agent_participated: z
      .boolean()
      .meta({
        description: 'Indicates whether the Sales Agent participated in the conversation.',
        examples: [false],
      })
      .exactOptional(),
    sales_agent: SalesAgentSchema.nullable().exactOptional(),
    channel: ConversationChannelSchema.nullable()
      .meta({
        description:
          'The channel through which the conversation was initiated and its current channel.',
      })
      .exactOptional(),
    external_references: z
      .array(ConversationExternalReferenceSchema)
      .meta({
        description:
          'References linking this conversation to records in an external helpdesk or CRM system. Populated for Fin Standalone workspaces synced from an external platform; an empty array otherwise. Sorted alphabetically by `type` and capped at 20 entries.',
        examples: [
          [
            { type: 'zendesk_ticket', id: '3633338' },
            { type: 'zendesk_sunshine_conversation', id: 'abc-def-uuid' },
          ],
        ],
      })
      .exactOptional(),
    monitor_evaluations: z
      .array(ConversationMonitorEvaluationSchema)
      .meta({
        description:
          'The latest QA monitor evaluation for each monitor that has evaluated this conversation, whatever its result. Only included when `include_monitors=true` is passed as a query parameter.',
      })
      .exactOptional(),
    scorecards: z
      .array(ConversationScorecardSchema)
      .meta({
        description:
          'QA scorecard results for this conversation. Only included when `include_scorecards=true` is passed as a query parameter.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Conversations are how you can communicate with users in Intercom. They are created when a contact replies to an outbound message, or when one admin directly sends a message to a single contact.',
  })

export type Conversation = z.infer<typeof ConversationSchema>

export const ConversationDeletedSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the conversation.',
        examples: ['5ba682d23d7cf92bef87bfd4'],
      })
      .exactOptional(),
    object: z
      .enum(['conversation', 'ticket'])
      .meta({
        description: '`conversation`, or `ticket` when the deleted item is a ticket.',
        examples: ['conversation'],
      })
      .exactOptional(),
    deleted: z
      .boolean()
      .meta({ description: 'Whether the conversation is deleted or not.', examples: [true] })
      .exactOptional(),
  })
  .meta({ description: 'deleted conversation object' })

export type ConversationDeleted = z.infer<typeof ConversationDeletedSchema>

export const DeletedConversationItemSchema = z
  .object({
    type: z
      .string()
      .meta({
        description: "String representing the object's type. Always has the value `conversation`.",
        examples: ['conversation'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The ID of the deleted conversation.', examples: ['512'] })
      .exactOptional(),
    metrics_retained: z
      .boolean()
      .meta({
        description: 'Whether reporting metrics are retained for this conversation ID',
        examples: [true],
      })
      .exactOptional(),
    deleted_at: z
      .int()
      .meta({ description: 'The time when the conversation was deleted.', examples: [1734537745] })
      .exactOptional(),
  })
  .meta({
    description:
      'A deleted conversation record containing its ID, metrics retained status and deletion timestamp.',
  })

export type DeletedConversationItem = z.infer<typeof DeletedConversationItemSchema>

export const CreateConversationStreamTokenRequestSchema = z.object({
  external_id: z
    .string()
    .meta({
      description: 'The external ID of the contact to issue a token for.',
      examples: ['contact-1234'],
    }),
})

export type CreateConversationStreamTokenRequest = z.infer<
  typeof CreateConversationStreamTokenRequestSchema
>

export const ConversationStreamTokenSchema = z
  .object({
    type: z
      .literal('conversation_stream_token')
      .meta({
        description:
          "String representing the object's type. Always has the value `conversation_stream_token`.",
        examples: ['conversation_stream_token'],
      })
      .exactOptional(),
    expires_at: z
      .int()
      .meta({
        description: 'The time the token expires, as a UNIX timestamp.',
        examples: [1731241200],
      })
      .exactOptional(),
    stream: z
      .object({
        provider: z
          .string()
          .meta({
            description: 'The realtime provider that delivers the stream.',
            examples: ['ably'],
          })
          .exactOptional(),
        url: z
          .string()
          .meta({ description: 'The host to connect to.', examples: ['main.realtime.ably.net'] })
          .exactOptional(),
        channel: z
          .string()
          .meta({
            description: 'The channel to subscribe to.',
            examples: ['conversation_stream:abc123:6710a1b2c3d4e5f6a7b8c9d0'],
          })
          .exactOptional(),
        token: z
          .string()
          .meta({ description: 'The token to connect with.', examples: ['<stream token>'] })
          .exactOptional(),
      })
      .meta({ description: 'What the client needs to connect to the stream.' })
      .exactOptional(),
    links: z
      .object({
        self: z
          .object({
            href: z
              .string()
              .meta({
                description: 'The URL to request.',
                examples: ['https://api.intercom.io/conversations/stream/token'],
              })
              .exactOptional(),
            method: z
              .string()
              .meta({ description: 'The HTTP method to use.', examples: ['POST'] })
              .exactOptional(),
          })
          .meta({ description: 'The request that issues a new token for the contact.' })
          .exactOptional(),
        revoke: z
          .object({
            href: z
              .string()
              .meta({
                description: 'The URL to request.',
                examples: [
                  'https://api.intercom.io/conversations/stream/token?external_id=contact-1234',
                ],
              })
              .exactOptional(),
            method: z
              .string()
              .meta({ description: 'The HTTP method to use.', examples: ['DELETE'] })
              .exactOptional(),
          })
          .meta({ description: 'The request that revokes every active token for the contact.' })
          .exactOptional(),
      })
      .meta({ description: 'The requests you can make with this token.' })
      .exactOptional(),
  })
  .meta({
    description:
      "A token that lets a contact's client subscribe to a realtime stream of their conversation events.",
  })

export type ConversationStreamToken = z.infer<typeof ConversationStreamTokenSchema>

export const DeletedConversationListSchema = z
  .object({
    type: z
      .string()
      .meta({
        description:
          "String representing the object's type. Always has the value `conversations.list`.",
        examples: ['conversations.list'],
      })
      .exactOptional(),
    conversations: z
      .array(DeletedConversationItemSchema)
      .meta({ description: 'The list of deleted conversation IDs.' })
      .exactOptional(),
    total_count: z
      .int()
      .meta({ description: 'Total number of items available.', examples: [10] })
      .exactOptional(),
    pages: PagesLinkSchema.exactOptional(),
  })
  .meta({ description: 'A paginated list of deleted conversation IDs.' })

export type DeletedConversationList = z.infer<typeof DeletedConversationListSchema>

export const ConversationListSchema = z
  .object({
    type: z
      .literal('conversation.list')
      .meta({ description: 'Always conversation.list', examples: ['conversation.list'] })
      .exactOptional(),
    conversations: z
      .array(ConversationListItemSchema)
      .meta({ description: 'The list of conversation objects' })
      .exactOptional(),
    total_count: z
      .int()
      .meta({ description: 'A count of the total number of objects.', examples: [12345] })
      .exactOptional(),
    pages: CursorPagesSchema.exactOptional(),
  })
  .meta({
    description:
      'Conversations are how you can communicate with users in Intercom. They are created when a contact replies to an outbound message, or when one admin directly sends a message to a single contact.',
  })

export type ConversationList = z.infer<typeof ConversationListSchema>

export const RateConversationRequestSchema = z.object({
  intercom_user_id: z
    .string()
    .meta({
      description: 'The unique identifier for the contact the rating request was sent to.',
      examples: ['6541f0a2c3d4e5f607182930'],
    }),
  rating: z
    .int()
    .min(1)
    .max(5)
    .meta({ description: 'The rating, from 1 to 5.', examples: [4] }),
  remark: z
    .string()
    .meta({
      description: 'Free text from the contact to go with the rating.',
      examples: ['Fast and friendly'],
    })
    .exactOptional(),
})

export type RateConversationRequest = z.infer<typeof RateConversationRequestSchema>

export const RatedConversationSchema = z
  .object({
    type: z
      .literal('conversation_rating')
      .meta({
        description:
          "String representing the object's type. Always has the value `conversation_rating`.",
        examples: ['conversation_rating'],
      })
      .exactOptional(),
    conversation_id: z
      .string()
      .meta({
        description: 'The unique identifier for the conversation.',
        examples: ['215471234567890'],
      })
      .exactOptional(),
    rating: z
      .int()
      .meta({ description: 'The rating, from 1 to 5.', examples: [4] })
      .exactOptional(),
    remark: z
      .string()
      .nullable()
      .meta({ description: 'The free text left with the rating.', examples: ['Fast and friendly'] })
      .exactOptional(),
    created_at: z
      .int()
      .meta({
        description: 'The time the rating request was created, as a UNIX timestamp.',
        examples: [1793664000],
      })
      .exactOptional(),
    updated_at: z
      .int()
      .meta({
        description: 'The time the rating or remark last changed, as a UNIX timestamp.',
        examples: [1793664120],
      })
      .exactOptional(),
    customer: z
      .object({
        type: z
          .enum(['user', 'lead', 'visitor'])
          .meta({ description: 'The type of contact.', examples: ['user'] })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'The unique identifier for the contact.',
            examples: ['6541f0a2c3d4e5f607182930'],
          })
          .exactOptional(),
      })
      .meta({ description: 'The contact who answered.' })
      .exactOptional(),
    teammate: z
      .object({
        type: z
          .enum(['admin', 'bot', 'workflow'])
          .meta({
            description: '`admin` for a teammate, `bot` for Fin, or `workflow` for a workflow.',
            examples: ['admin'],
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'The unique identifier for the teammate, Fin or workflow. For a deleted workflow, this is the identifier recorded with the rating.',
            examples: ['12345'],
          })
          .exactOptional(),
      })
      .meta({ description: 'Who was rated.' })
      .exactOptional(),
  })
  .meta({ description: 'The CSAT rating recorded on a conversation.' })

export type RatedConversation = z.infer<typeof RatedConversationSchema>

export const TicketRequestCustomAttributesSchema = z
  .record(
    z.string(),
    z.union([
      z.string().nullable(),
      z.number(),
      z.boolean(),
      z.array(z.int()),
      z.array(z.string()),
    ]),
  )
  .meta({
    description:
      'The attributes set on the ticket. When setting the default title and description attributes, the attribute keys that should be used are `_default_title_` and `_default_description_`. When setting ticket type attributes of the list attribute type, the key should be the attribute name and the value of the attribute should be the list item id, obtainable by [listing the ticket type](ref:get_ticket-types). For example, if the ticket type has an attribute called `priority` of type `list`, the key should be `priority` and the value of the attribute should be the guid of the list item (e.g. `de1825a0-0164-4070-8ca6-13e22462fa7e`). For a `files` attribute, pass an array of upload ids; for a `relationship` attribute, pass an array of related object ids as strings.',
    examples: [
      { _default_title_: 'Found a bug', _default_description_: 'The button is not working' },
    ],
  })

export type TicketRequestCustomAttributes = z.infer<typeof TicketRequestCustomAttributesSchema>

export const ConvertConversationToTicketRequestSchema = z
  .object({
    ticket_type_id: z
      .string()
      .meta({
        description: 'The ID of the type of ticket you want to convert the conversation to',
        examples: ['1234'],
      }),
    ticket_state_id: z
      .string()
      .meta({ description: 'The ID of the ticket state associated with the ticket type.' })
      .exactOptional(),
    attributes: TicketRequestCustomAttributesSchema.exactOptional(),
  })
  .meta({ description: 'You can convert a Conversation to a Ticket' })

export type ConvertConversationToTicketRequest = z.infer<
  typeof ConvertConversationToTicketRequestSchema
>

export const ConvertVisitorRequestSchema = z
  .object({
    type: z
      .string()
      .meta({
        description: 'Represents the role of the Contact model. Accepts `lead` or `user`.',
        examples: ['user'],
      }),
    user: z
      .union([z.any(), z.any(), z.any()])
      .meta({
        description:
          'The unique identifiers retained after converting or merging. Required when `type` is `user`; not read when `type` is `lead`.',
      })
      .exactOptional(),
    visitor: z
      .union([z.any(), z.any()])
      .meta({
        description:
          'The unique identifiers to convert a single Visitor. One of `id` or `user_id` is required; an `email` on its own does not identify a visitor.',
      }),
  })
  .meta({ description: 'You can merge a Visitor to a Contact of role type lead or user.' })

export type ConvertVisitorRequest = z.infer<typeof ConvertVisitorRequestSchema>

export const CreateAudienceRequestSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'The name of the audience.', examples: ['VIP Customers'] }),
    predicates: z
      .array(PredicateSchema)
      .meta({
        description: 'The predicates that define which contacts belong to the audience.',
        examples: [
          [{ attribute: 'company.name', type: 'string', comparison: 'contains', value: 'Acme' }],
        ],
      })
      .exactOptional(),
    role_predicates: z
      .array(PredicateSchema)
      .meta({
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
      })
      .exactOptional(),
  })
  .meta({ description: 'The request payload for creating an audience.' })

export type CreateAudienceRequest = z.infer<typeof CreateAudienceRequestSchema>

export const CreateArticleRequestSchema = z
  .object({
    title: z
      .string()
      .meta({
        description:
          "The title of the article. For multilingual articles, this will be the title of the default language's content. Required unless a title is provided in `translated_content` under the workspace's default Help Center locale.",
        examples: ['Thanks for everything'],
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          "The description of the article. For multilingual articles, this will be the description of the default language's content.",
        examples: ['Description of the Article'],
      })
      .exactOptional(),
    body: z
      .string()
      .meta({
        description:
          "The content of the article in HTML. For multilingual articles, this will be the body of the default language's content. Mutually exclusive with `body_markdown`.",
        examples: ['<p>This is the body in html</p>'],
      })
      .exactOptional(),
    body_markdown: z
      .string()
      .meta({
        description:
          "The content of the article in markdown. For multilingual articles, this will be the body of the default language's content. An alternative to `body` — you can provide content as markdown instead of HTML. Mutually exclusive with `body`.",
        examples: ['# Hello\n\nA paragraph with **bold** text.\n'],
      })
      .exactOptional(),
    author_id: z
      .int()
      .meta({
        description:
          "The id of the author of the article. For multilingual articles, this will be the id of the author of the default language's content. Must be a teammate on the help center's workspace. Required unless an `author_id` is provided in `translated_content` under the workspace's default Help Center locale.",
        examples: [1295],
      })
      .exactOptional(),
    state: z
      .enum(['published', 'draft'])
      .meta({
        description:
          "Whether the article will be `published` or will be a `draft`. Defaults to draft. For multilingual articles, this will be the state of the default language's content.",
        examples: ['draft'],
      })
      .exactOptional(),
    parent_id: z
      .int()
      .meta({
        description:
          "The id of the article's parent collection or section. An article without this field stands alone.",
        examples: [18],
      })
      .exactOptional(),
    parent_ids: z
      .array(z.int())
      .meta({
        description:
          'The ids of the parent collections to place this article in. Send an empty array to leave the article without a collection. When provided, this takes precedence over `parent_id`.',
        examples: [[18, 19]],
      })
      .exactOptional(),
    locale: z
      .string()
      .meta({
        description:
          "The locale of the article's default content, for example `en`. Defaults to the locale of the help center that the parent collection belongs to when `parent_id` is sent, and otherwise to the default Help Center locale. Must be a locale supported by the workspace's Help Center.",
        examples: ['en'],
      })
      .exactOptional(),
    translated_content: ArticleTranslatedContentSchema.meta({
      description:
        "Content for other locales, keyed by locale code. Content for the article's default locale can also be given here instead of at the top level. If it is given in both places, the values must match.",
    }).exactOptional(),
    folder_id: z
      .int()
      .nullable()
      .meta({
        description:
          'The ID of the folder to place this article in, or null to leave it without a folder.',
        examples: [6],
      })
      .exactOptional(),
    audience_ids: z
      .array(z.int())
      .nullable()
      .meta({
        description:
          'The list of audience IDs to assign to this article for Fin AI Agent targeting. Sending a top-level `audience_ids` broadcasts the same set to every locale. For per-locale targeting, use `translated_content.<locale>.audience_ids` instead. Sending both top-level and per-locale in the same request causes top-level to win. Unknown audience IDs return a 404 error. No partial commit occurs.',
        examples: [[1, 2]],
      })
      .exactOptional(),
    ai_chatbot_availability: z
      .boolean()
      .meta({
        description:
          "Whether the article should be available for AI Chatbot (Fin). For multilingual articles, this sets the default language's availability.",
        examples: [true],
      })
      .exactOptional(),
    ai_copilot_availability: z
      .boolean()
      .meta({
        description:
          "Whether the article should be available for AI Copilot. For multilingual articles, this sets the default language's availability.",
        examples: [true],
      })
      .exactOptional(),
    ai_sales_agent_availability: z
      .boolean()
      .meta({
        description:
          "Whether the article should be available for AI Sales Agent. For multilingual articles, this sets the default language's availability.",
        examples: [true],
      })
      .exactOptional(),
    scheduled_publish_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'ISO 8601 timestamp at which to schedule a future publish of the article. When set together with `state: "published"`, the article is scheduled instead of published immediately. Setting `null` cancels a pending publish schedule. Timestamps in the past or equal to the current time are rejected with 400 `parameter_invalid` — the value must be strictly in the future. Combining with `state: "draft"` returns 400 `parameter_invalid`. Sending in the same request as `scheduled_unpublish_at` returns 400 — only one pending schedule per article. Empty string returns 400 `parameter_invalid`.',
        examples: ['2026-12-31T09:00:00Z'],
      })
      .exactOptional(),
    scheduled_unpublish_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'ISO 8601 timestamp at which to schedule a future unpublish of the article. The same request must also publish the article (`state: "published"`), otherwise it returns 400 `parameter_invalid`. The value must be strictly in the future; timestamps in the past or equal to the current time are rejected with 400 `parameter_invalid`. Setting `null` cancels a pending unpublish schedule. Sending in the same request as `scheduled_publish_at` returns 400 — only one pending schedule per article. Empty string returns 400 `parameter_invalid`.',
        examples: ['2026-12-31T17:00:00Z'],
      })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'You can create an Article' })

export type CreateArticleRequest = z.infer<typeof CreateArticleRequestSchema>

export const CreateInternalArticleRequestSchema = z
  .object({
    title: z
      .string()
      .meta({ description: 'The title of the article.', examples: ['Thanks for everything'] }),
    body: z
      .string()
      .meta({
        description: 'The content of the article in HTML. Mutually exclusive with `body_markdown`.',
        examples: ['<p>This is the body in html</p>'],
      })
      .exactOptional(),
    body_markdown: z
      .string()
      .meta({
        description:
          'The content of the article in markdown. An alternative to `body` — you can provide content as markdown instead of HTML. Mutually exclusive with `body` and `json_blocks`.',
        examples: ['# Internal Guide\n\nSome instructions.\n'],
      })
      .exactOptional(),
    json_blocks: z
      .array(z.object({}))
      .meta({
        description:
          'The content of the article as a list of content blocks. Used only when `body` is not provided. Cannot be combined with `body_markdown`.',
      })
      .exactOptional(),
    locale: z
      .string()
      .meta({ description: 'The locale of the article. Defaults to `en`.', examples: ['en'] })
      .exactOptional(),
    author_id: z
      .int()
      .meta({ description: 'The id of the author of the article.', examples: [1295] }),
    owner_id: z
      .int()
      .meta({ description: 'The id of the owner of the article.', examples: [1295] }),
    folder_id: z
      .int()
      .nullable()
      .meta({
        description:
          'The ID of the folder to place this article in. Pass `null` to leave it without a folder.',
        examples: [6],
      })
      .exactOptional(),
    audience_ids: z
      .array(z.int())
      .nullable()
      .meta({
        description:
          'The list of audience IDs to target this internal article to for Fin AI Agent. Pass an empty array or omit the field for no audience targeting. Unknown audience IDs return a `404` error with no partial commit.',
        examples: [[1, 2]],
      })
      .exactOptional(),
    ai_chatbot_availability: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether the internal article should be available for AI Chatbot (Fin). Defaults to false.',
        examples: [true],
      })
      .exactOptional(),
    ai_copilot_availability: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether the internal article should be available for AI Copilot. Defaults to false.',
        examples: [true],
      })
      .exactOptional(),
    ai_sales_agent_availability: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether the internal article should be available for AI Sales Agent. Defaults to false.',
        examples: [true],
      })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'You can create an Internal Article' })

export type CreateInternalArticleRequest = z.infer<typeof CreateInternalArticleRequestSchema>

export const CreateCollectionRequestSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          "The name of the collection. For multilingual collections, this will be the name of the default language's content. Required unless a name is provided in `translated_content` under the workspace's default Help Center locale.",
        examples: ['collection 51'],
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          "The description of the collection. For multilingual collections, this will be the description of the default language's content.",
        examples: ['English description'],
      })
      .exactOptional(),
    icon: z
      .string()
      .meta({
        description:
          'The icon of the collection, for example `book-bookmark`. Defaults to `book-bookmark`.',
        examples: ['book-bookmark'],
      })
      .exactOptional(),
    translated_content: GroupTranslatedContentSchema.nullable().exactOptional(),
    parent_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The id of the parent collection. If `null` then it will be created as the first level collection.',
        examples: ['6871118'],
      })
      .exactOptional(),
    help_center_id: z
      .int()
      .nullable()
      .meta({
        description:
          'The id of the help center where the collection will be created. If `null` then it will be created in the default help center.',
        examples: ['123'],
      })
      .exactOptional(),
  })
  .meta({ description: 'You can create a collection' })

export type CreateCollectionRequest = z.infer<typeof CreateCollectionRequestSchema>

export const CreateContactRequestSchema = z
  .union([z.any(), z.any(), z.any()])
  .meta({ description: 'Payload to create a contact' })

export type CreateContactRequest = z.infer<typeof CreateContactRequestSchema>

export const CreateContentImportSourceRequestSchema = z
  .object({
    sync_behavior: z
      .literal('api')
      .meta({
        description:
          'If you intend to create or update External Pages via the API, this should be set to `api`.',
        examples: ['api'],
      }),
    status: z
      .enum(['active', 'deactivated'])
      .default('active')
      .meta({ description: 'The status of the content import source.', examples: ['active'] })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description:
          'The URL of the content import source. It must be an http or https URL whose host is a valid public domain name.',
        examples: ['https://help.example.com'],
      }),
    audience_ids: z
      .xor([z.int(), z.array(z.int())])
      .nullable()
      .meta({
        description:
          'The unique identifiers for the audiences to associate with this content import source. Can be a single integer or an array of integers.',
        examples: [[5678]],
      })
      .exactOptional(),
  })
  .meta({ description: 'You can add an Content Import Source to your Fin Content Library.' })

export type CreateContentImportSourceRequest = z.infer<
  typeof CreateContentImportSourceRequestSchema
>

export const CreateConversationRequestSchema = z
  .object({
    from: z.object({
      type: z
        .enum(['lead', 'user'])
        .meta({
          description: 'The role associated to the contact - user or lead.',
          examples: ['user'],
        }),
      id: z
        .string()
        .length(24)
        .meta({
          description:
            'The identifier for the contact which is given by Intercom. Provide one of `id`, `user_id` or `email`. If you send more than one, `id` is used first, then `user_id`.',
          examples: ['536e564f316c83104c000020'],
        })
        .exactOptional(),
      user_id: z
        .string()
        .meta({
          description:
            'The external identifier you gave the user. Matches users only; for a lead, use `id` or `email`.',
          examples: ['25'],
        })
        .exactOptional(),
      email: z
        .string()
        .meta({
          description:
            "The contact's email. Matches a user or a lead, depending on `type`. Used only when `user_id` isn't sent. If several leads share the email and it's the only identifier sent, the request fails with `multiple_users`; use `id` instead.",
          examples: ['joe@example.com'],
        })
        .exactOptional(),
    }),
    body: z
      .string()
      .meta({
        description: 'The content of the message. HTML is not supported.',
        examples: ['Hello'],
      }),
    subject: z
      .string()
      .meta({
        description: 'The title of the email. Only applicable if the message type is email.',
        examples: ['Thanks for everything'],
      })
      .exactOptional(),
    attachment_urls: z
      .array(z.url())
      .max(10)
      .meta({
        description:
          'A list of image URLs that will be added as attachments. You can include up to 10 URLs.',
      })
      .exactOptional(),
    created_at: z
      .int()
      .meta({
        description:
          'The time the conversation was created as a UTC Unix timestamp. If not provided, the current time will be used. This field is only recommneded for migrating past conversations from another source into Intercom.',
        examples: [1671028894],
      })
      .exactOptional(),
    brand_id: z
      .string()
      .meta({
        description: 'The unique identifier of the brand to associate with this conversation.',
        examples: ['123'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Conversations are how you can communicate with users in Intercom. They are created when a contact replies to an outbound message, or when one admin directly sends a message to a single contact.',
  })

export type CreateConversationRequest = z.infer<typeof CreateConversationRequestSchema>

export const CreateDataAttributeRequestSchema = z
  .xor([
    z.object({
      data_type: z.literal('options').exactOptional(),
      options: z
        .array(z.object({ value: z.string().exactOptional() }))
        .meta({
          description:
            'Array of objects representing the options of the list, with `value` as the key and the option as the value. At least two options are required.',
          examples: [[{ value: '1-10' }, { value: '11-50' }]],
        }),
    }),
    z.object({
      data_type: z.enum(['string', 'integer', 'float', 'boolean', 'date']).exactOptional(),
    }),
  ])
  .meta({ description: '' })

export type CreateDataAttributeRequest = z.infer<typeof CreateDataAttributeRequestSchema>

export const CreateDataEventRequestSchema = z
  .union([z.any(), z.any(), z.any()])
  .meta({ description: '' })

export type CreateDataEventRequest = z.infer<typeof CreateDataEventRequestSchema>

export const CreateDataEventSummariesRequestSchema = z
  .union([z.any(), z.any(), z.any()])
  .meta({
    description:
      'You can send a list of event summaries for a user. Each event summary should contain the event name, the time the event occurred, and the number of times the event occurred. The event name should be a past tense "verb-noun" combination, to improve readability, for example `updated-plan`.',
  })

export type CreateDataEventSummariesRequest = z.infer<typeof CreateDataEventSummariesRequestSchema>

export const CreateDataExportsRequestSchema = z
  .object({
    created_at_after: z
      .int()
      .meta({
        description:
          'The start date that you request data for. It must be formatted as a unix timestamp.',
        examples: [1527811200],
      }),
    created_at_before: z
      .int()
      .meta({
        description:
          'The end date that you request data for. It must be formatted as a unix timestamp.',
        examples: [1527811200],
      }),
  })
  .meta({ description: 'Request for creating a data export' })

export type CreateDataExportsRequest = z.infer<typeof CreateDataExportsRequestSchema>

export const CreateExternalPageRequestSchema = z
  .object({
    title: z
      .string()
      .meta({
        description: 'The title of the external page.',
        examples: ['Getting started with...'],
      }),
    html: z
      .string()
      .meta({
        description: 'The body of the external page in HTML.',
        examples: ['<p>Hello world!</p>'],
      }),
    url: z
      .string()
      .meta({
        description:
          'The URL of the external page. This will be used by Fin to link end users to the page it based its answer on. When a URL is not present, Fin will not reference the source.',
        examples: ['https://help.example.com/en/articles/1234-getting-started'],
      })
      .exactOptional(),
    ai_agent_availability: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether the external page should be used to answer questions by AI Agent. Will not default when updating an existing external page.',
        examples: [true],
      })
      .exactOptional(),
    ai_copilot_availability: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether the external page should be used to answer questions by AI Copilot. Will not default when updating an existing external page.',
        examples: [true],
      })
      .exactOptional(),
    ai_sales_agent_availability: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether the external page should be used to answer questions by AI Sales Agent. Will not default when updating an existing external page.',
        examples: [true],
      })
      .exactOptional(),
    locale: z
      .string()
      .meta({
        description:
          'The language code of the external page, for example `en` or `fr`. It must be a language supported by the workspace.',
        examples: ['en'],
      }),
    source_id: z
      .int()
      .meta({
        description:
          'The unique identifier for the source of the external page which was given by Intercom. Every external page must be associated with a Content Import Source which represents the place it comes from and from which it inherits a default audience (configured in the UI). For a new source, make a POST request to the Content Import Source endpoint and an ID for the source will be returned in the response.',
        examples: [1234],
      }),
    external_id: z
      .string()
      .meta({
        description:
          'The identifier for the external page which was given by the source. Must be unique for the source.',
        examples: ['5678'],
      }),
    audience_ids: z
      .array(z.int())
      .nullable()
      .meta({
        description:
          'The list of audience IDs to target this external page to for Fin AI Agent. Omitting the field keeps the default audience inherited from the source. Pass `[]` to clear all audience memberships, including the inherited ones. If an external page already exists with the specified source_id and external_id, omitting the field leaves its audience memberships unchanged. Unknown audience IDs return a `404` error.',
        examples: [[1, 2]],
      })
      .exactOptional(),
  })
  .meta({ description: 'You can add an External Page to your Fin Content Library.' })

export type CreateExternalPageRequest = z.infer<typeof CreateExternalPageRequestSchema>

export const RecipientSchema = z
  .object({
    type: z
      .enum(['user', 'lead'])
      .meta({
        description: 'The role associated to the contact - `user` or `lead`.',
        examples: ['user'],
      }),
    id: z
      .string()
      .meta({
        description: 'The identifier for the contact which is given by Intercom.',
        examples: ['536e564f316c83104c000020'],
      }),
  })
  .meta({ description: 'A recipient of a message' })

export type Recipient = z.infer<typeof RecipientSchema>

export const CreateMessageRequestSchema = z
  .union([z.any(), z.any(), z.any()])
  .nullable()
  .meta({ description: 'You can create a message' })

export type CreateMessageRequest = z.infer<typeof CreateMessageRequestSchema>

export const CreateOrUpdateCompanyRequestSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'The name of the Company. Leading and trailing whitespace is removed.',
        examples: ['Intercom'],
      })
      .exactOptional(),
    company_id: z
      .string()
      .meta({
        description: "The company id you have defined for the company. Can't be updated",
        examples: ['625e90fc55ab113b6d92175f'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'An alternative name for `company_id`. Supply this or `company_id`.',
        examples: ['625e90fc55ab113b6d92175f'],
      })
      .exactOptional(),
    plan: z
      .string()
      .meta({
        description: 'The name of the plan you have associated with the company.',
        examples: ['Enterprise'],
      })
      .exactOptional(),
    size: z
      .int()
      .meta({ description: 'The number of employees in this company.', examples: [100] })
      .exactOptional(),
    website: z
      .string()
      .meta({
        description:
          "The URL for this company's website. Please note that the value specified here is not validated. Accepts any string.",
        examples: ['https://www.example.com'],
      })
      .exactOptional(),
    industry: z
      .string()
      .meta({
        description: 'The industry that this company operates in.',
        examples: ['Manufacturing'],
      })
      .exactOptional(),
    custom_attributes: z
      .record(z.string(), z.union([z.string().nullable(), z.int(), z.number(), z.boolean()]))
      .meta({
        description:
          "Values for custom attributes that already exist in your workspace. Each value can be a string, integer, number, boolean or null. Arrays and objects aren't accepted.",
        examples: [{ paid_subscriber: true, monthly_spend: 155.5, team_mates: 9 }],
      })
      .exactOptional(),
    remote_created_at: z
      .int()
      .meta({ description: 'The time the company was created by you.', examples: [1394531169] })
      .exactOptional(),
    update_last_request_at: z
      .boolean()
      .meta({
        description: "Set to true to update the company's last seen time to now.",
        examples: [true],
      })
      .exactOptional(),
    monthly_spend: z
      .int()
      .meta({
        description:
          'How much revenue the company generates for your business. Floats are truncated to whole integers, so 155.98 is stored as 155. A value above 2147483647 (2**31-1) is stored as 0. 2147483647 itself, or a value of -2147483648 or below, returns a `422` error.',
        examples: [1000],
      })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'You can create or update a Company. Send either `company_id` or `id`; a request with neither returns a `400` error.',
  })

export type CreateOrUpdateCompanyRequest = z.infer<typeof CreateOrUpdateCompanyRequestSchema>

export const UpdateCompanyRequestSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'The name of the Company. Leading and trailing whitespace is removed.',
        examples: ['Intercom'],
      })
      .exactOptional(),
    update_last_request_at: z
      .boolean()
      .meta({
        description: "Set to true to update the company's last seen time to now.",
        examples: [true],
      })
      .exactOptional(),
    plan: z
      .string()
      .meta({
        description: 'The name of the plan you have associated with the company.',
        examples: ['Enterprise'],
      })
      .exactOptional(),
    size: z
      .int()
      .meta({ description: 'The number of employees in this company.', examples: [100] })
      .exactOptional(),
    website: z
      .string()
      .meta({
        description:
          "The URL for this company's website. Please note that the value specified here is not validated. Accepts any string.",
        examples: ['https://www.example.com'],
      })
      .exactOptional(),
    industry: z
      .string()
      .meta({
        description: 'The industry that this company operates in.',
        examples: ['Manufacturing'],
      })
      .exactOptional(),
    custom_attributes: z
      .record(z.string(), z.union([z.string().nullable(), z.int(), z.number(), z.boolean()]))
      .meta({
        description:
          "Values for custom attributes that already exist in your workspace. Each value can be a string, integer, number, boolean or null. Arrays and objects aren't accepted.",
        examples: [{ paid_subscriber: true, monthly_spend: 155.5, team_mates: 9 }],
      })
      .exactOptional(),
    remote_created_at: z
      .int()
      .meta({ description: 'The time the company was created by you.', examples: [1394531169] })
      .exactOptional(),
    monthly_spend: z
      .int()
      .meta({
        description:
          'How much revenue the company generates for your business. Floats are truncated to whole integers, so 155.98 is stored as 155. A value above 2147483647 (2**31-1) is stored as 0. 2147483647 itself, or a value of -2147483648 or below, returns a `422` error.',
        examples: [1000],
      })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'You can update a Company' })

export type UpdateCompanyRequest = z.infer<typeof UpdateCompanyRequestSchema>

export const CreateOrUpdateCustomObjectInstanceRequestSchema = z
  .object({
    external_id: z
      .string()
      .meta({
        description:
          'A unique identifier for the Custom Object instance in the external system it originated from. The value `reference_not_found` is reserved and is rejected with a `400`. Omitting this field creates a new instance on every request instead of updating an existing one.',
      })
      .exactOptional(),
    external_created_at: z
      .int()
      .nullable()
      .meta({
        description:
          'The time when the Custom Object instance was created in the external system it originated from. A value that cannot be read as a time is stored as `null` rather than rejected.',
        examples: [1571672154],
      })
      .exactOptional(),
    external_updated_at: z
      .int()
      .nullable()
      .meta({
        description:
          'The time when the Custom Object instance was last updated in the external system it originated from. A value that cannot be read as a time is stored as `null` rather than rejected.',
        examples: [1571672154],
      })
      .exactOptional(),
    custom_attributes: z
      .record(
        z.string(),
        z.union([z.string().nullable(), z.int(), z.number(), z.boolean(), z.array(z.string())]),
      )
      .nullable()
      .meta({
        description:
          'The custom attributes which are set for the Custom Object instance.\n\nEach value must match the type of the attribute it is set on: a string, integer, number or boolean, a Unix timestamp or date string for a datetime attribute, or `null` to clear the attribute. A list attribute takes the label or id of one of its options; a value that matches no option clears the attribute rather than being rejected. A reference attribute takes the Intercom id of the record it points at, or an array of ids for a reference to several records; an id that matches no record is skipped.',
        examples: [{ order_number: 'ORDER-12345', total_amount: 99.99 }],
      })
      .exactOptional(),
  })
  .meta({ description: 'Payload to create or update a Custom Object instance' })

export type CreateOrUpdateCustomObjectInstanceRequest = z.infer<
  typeof CreateOrUpdateCustomObjectInstanceRequestSchema
>

export const CreateOrUpdateTagRequestSchema = z
  .object({
    name: z
      .string()
      .max(191)
      .meta({
        description:
          'The name of the tag, which will be created if not found, or the new name for the tag if this is an update request. Names are case insensitive and can be at most 191 characters long. Creating a tag with a longer name returns a 400. When updating by `id`, a longer name or one that another tag already has returns 200 with the new name, but the tag keeps its old name.',
        examples: ['Independent'],
      }),
    id: z
      .string()
      .meta({ description: 'The id of tag to updates.', examples: ['656452352'] })
      .exactOptional(),
    ids_to_add: z
      .array(z.string())
      .meta({
        description:
          'The Intercom ids of the contacts or companies to apply the tag to. A contact id that does not exist returns a 404; a company id that does not exist is skipped. A 404 still leaves the tag created or renamed. The `users` and `companies` arrays in the response are always empty when this field is used.',
        examples: [['536e564f316c83104c000020']],
      })
      .exactOptional(),
    taggable_type: z
      .enum(['user', 'company'])
      .meta({
        description:
          'Whether the ids in `ids_to_add` are contacts or companies. Defaults to `user`.',
        examples: ['user'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'You can create or update an existing tag, and optionally apply it to a list of contact or company ids.',
  })

export type CreateOrUpdateTagRequest = z.infer<typeof CreateOrUpdateTagRequestSchema>

export const CreatePhoneSwitchRequestSchema = z
  .object({
    phone: z
      .string()
      .meta({
        description:
          'Phone number in E.164 format, that will receive the SMS to continue the conversation in the Messenger.',
        examples: ['+1 1234567890'],
      }),
    custom_attributes: z
      .record(z.string(), z.xor([z.string().nullable(), z.number(), z.boolean()]))
      .meta({
        description:
          "Custom attributes to add to the user or lead's custom data attributes. Values are strings. Numbers and booleans are converted to strings. An empty string, or any array or object value, returns a `422` error with the key `context`. A `null` value is ignored.",
        examples: [{ issue_type: 'Billing', priority: 'High' }],
      })
      .exactOptional(),
    body: z
      .string()
      .meta({
        description:
          "The text of the contact's first message. When you send it, a conversation is created straight away with this text as its first message.",
        examples: ['I need help with my invoice'],
      })
      .exactOptional(),
    send_notification: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Whether to send the SMS with the link to the Messenger. When `false`, no SMS is sent.',
        examples: [true],
      })
      .exactOptional(),
    user_input_phone: z
      .string()
      .nullable()
      .meta({
        description:
          'The phone number as the contact typed it, in national format. When sent with `country`, used in place of `phone` to read the number. `phone` is still required.',
        examples: ['087 234 5678'],
      })
      .exactOptional(),
    country: z
      .string()
      .nullable()
      .meta({
        description:
          'The two-letter country code used to read `user_input_phone`. When `country` is `US`, Intercom also looks up the carrier to detect landlines.',
        examples: ['IE'],
      })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'You can create an phone switch' })

export type CreatePhoneSwitchRequest = z.infer<typeof CreatePhoneSwitchRequestSchema>

export const CreateTicketReplyWithCommentRequestSchema = z.xor([
  ContactReplyTicketRequestSchema,
  AdminReplyTicketRequestSchema,
])

export type CreateTicketReplyWithCommentRequest = z.infer<
  typeof CreateTicketReplyWithCommentRequestSchema
>

export const CreateTicketRequestSchema = z
  .object({
    ticket_type_id: z
      .string()
      .meta({ description: 'The ID of the type of ticket you want to create', examples: ['1234'] }),
    contacts: z
      .array(
        z.xor([
          z.object({
            id: z
              .string()
              .meta({ description: 'The identifier for the contact as given by Intercom.' }),
          }),
          z.object({
            external_id: z
              .string()
              .meta({
                description:
                  'The external_id you have defined for the contact who is being added as a participant.',
              }),
          }),
          z.object({
            email: z
              .string()
              .meta({
                description:
                  'The email you have defined for the contact who is being added as a participant. If a contact with this email does not exist, one will be created.',
              }),
          }),
        ]),
      )
      .meta({
        description:
          'The list of contacts (users or leads) affected by this ticket. Currently only one is allowed. Required for Customer and Back-office ticket types, and optional for Tracker ticket types.',
        examples: [[{ id: '1234' }]],
      })
      .exactOptional(),
    conversation_to_link_id: z
      .string()
      .meta({
        description:
          'The ID of the conversation you want to link to the ticket. Here are the valid ways of linking two tickets:\n - conversation | back-office ticket\n - customer tickets | non-shared back-office ticket\n - conversation | tracker ticket\n - customer ticket | tracker ticket',
        examples: ['1234'],
      })
      .exactOptional(),
    company_id: z
      .string()
      .meta({
        description:
          'The ID of the company that the ticket is associated with. The unique identifier for the company which is given by Intercom',
        examples: ['5f4d3c1c-7b1b-4d7d-a97e-6095715c6632'],
      })
      .exactOptional(),
    created_at: z
      .int()
      .meta({
        description:
          'The time the ticket was created. If not provided, the current time will be used.',
        examples: [1590000000],
      })
      .exactOptional(),
    ticket_attributes: TicketRequestCustomAttributesSchema.exactOptional(),
    assignment: z
      .object({
        admin_assignee_id: z
          .string()
          .meta({
            description:
              'The ID of the admin to which the ticket is assigned. If not provided, the ticket will be unassigned.',
            examples: ['123'],
          })
          .exactOptional(),
        team_assignee_id: z
          .string()
          .meta({
            description:
              'The ID of the team to which the ticket is assigned. If not provided, the ticket will be unassigned.',
            examples: ['8'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    channel: z
      .literal('email')
      .meta({
        description:
          'The channel for the ticket. Only supported for customer ticket types. Defaults to messenger if not provided.',
        examples: ['email'],
      })
      .exactOptional(),
  })
  .meta({ description: 'You can create a Ticket' })

export type CreateTicketRequest = z.infer<typeof CreateTicketRequestSchema>

export const CreateTicketTypeAttributeRequestSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'The name of the ticket type attribute', examples: ['Bug Priority'] }),
    description: z
      .string()
      .meta({
        description: 'The description of the attribute presented to the teammate or contact',
        examples: ['Priority level of the bug'],
      })
      .exactOptional(),
    data_type: z
      .enum(['string', 'list', 'integer', 'decimal', 'boolean', 'datetime', 'files'])
      .meta({ description: 'The data type of the attribute', examples: ['string'] }),
    required_to_create: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether the attribute is required to be filled in when teammates are creating the ticket in Inbox.',
        examples: [false],
      })
      .exactOptional(),
    required_to_create_for_contacts: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether the attribute is required to be filled in when contacts are creating the ticket in Messenger.',
        examples: [false],
      })
      .exactOptional(),
    visible_on_create: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Whether the attribute is visible to teammates when creating a ticket in Inbox.',
        examples: [true],
      })
      .exactOptional(),
    visible_to_contacts: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Whether the attribute is visible to contacts when creating a ticket in Messenger.',
        examples: [true],
      })
      .exactOptional(),
    multiline: z
      .boolean()
      .meta({
        description:
          'Whether the attribute allows multiple lines of text (only applicable to string attributes)',
        examples: [false],
      })
      .exactOptional(),
    list_items: z
      .string()
      .meta({
        description:
          'A comma delimited list of items for the attribute value (only applicable to list attributes)',
        examples: ['Low Priority,Medium Priority,High Priority'],
      })
      .exactOptional(),
    allow_multiple_values: z
      .boolean()
      .meta({
        description:
          'Whether the attribute allows multiple files to be attached to it (only applicable to file attributes)',
        examples: [false],
      })
      .exactOptional(),
  })
  .meta({ description: 'You can create a Ticket Type Attribute' })

export type CreateTicketTypeAttributeRequest = z.infer<
  typeof CreateTicketTypeAttributeRequestSchema
>

export const CreateTicketTypeRequestSchema = z
  .object({
    name: z.string().meta({ description: 'The name of the ticket type.', examples: ['Bug'] }),
    description: z
      .string()
      .meta({
        description: 'The description of the ticket type.',
        examples: ['Used for tracking bugs'],
      })
      .exactOptional(),
    category: z
      .enum(['Customer', 'Back-office', 'Tracker'])
      .meta({ description: 'Category of the Ticket Type.', examples: ['Customer'] }),
    icon: z
      .string()
      .default('🎟️')
      .meta({ description: 'The icon of the ticket type.', examples: ['🐞'] })
      .exactOptional(),
    is_internal: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether the tickets associated with this ticket type are intended for internal use only or will be shared with customers. This is currently a limited attribute.',
        examples: [false],
      })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'The request payload for creating a ticket type.\n  You can copy the `icon` property for your ticket type from [Twemoji Cheatsheet](https://twemoji-cheatsheet.vercel.app/)\n',
  })

export type CreateTicketTypeRequest = z.infer<typeof CreateTicketTypeRequestSchema>

export const CallSchema = z
  .object({
    type: z
      .string()
      .meta({
        description: "String representing the object's type. Always has the value `call`.",
        examples: ['call'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The id of the call.', examples: ['123'] })
      .exactOptional(),
    conversation_id: z
      .string()
      .nullable()
      .meta({
        description: 'The id of the conversation associated with the call, if any.',
        examples: ['456'],
      })
      .exactOptional(),
    admin_id: z
      .string()
      .nullable()
      .meta({
        description: 'The id of the admin associated with the call, if any.',
        examples: ['789'],
      })
      .exactOptional(),
    contact_id: z
      .string()
      .nullable()
      .meta({
        description: 'The id of the contact associated with the call, if any.',
        examples: ['6762f0dd1bb69f9f2193bb83'],
      })
      .exactOptional(),
    state: z
      .string()
      .meta({ description: 'The current state of the call.', examples: ['ended'] })
      .exactOptional(),
    initiated_at: DatetimeSchema.exactOptional(),
    answered_at: DatetimeSchema.exactOptional(),
    ended_at: DatetimeSchema.exactOptional(),
    created_at: DatetimeSchema.exactOptional(),
    updated_at: DatetimeSchema.exactOptional(),
    recording_url: z
      .url()
      .nullable()
      .meta({
        description: 'API URL to download or redirect to the call recording if available.',
        examples: ['https://api.intercom.io/calls/123/recording'],
      })
      .exactOptional(),
    transcription_url: z
      .url()
      .nullable()
      .meta({
        description: 'API URL to download or redirect to the call transcript if available.',
        examples: ['https://api.intercom.io/calls/123/transcript'],
      })
      .exactOptional(),
    call_type: z
      .string()
      .meta({ description: 'The type of call.', examples: ['phone'] })
      .exactOptional(),
    direction: z
      .string()
      .meta({ description: 'The direction of the call.', examples: ['outbound'] })
      .exactOptional(),
    ended_reason: z
      .string()
      .nullable()
      .meta({ description: 'The reason for the call end, if applicable.', examples: ['missed'] })
      .exactOptional(),
    phone: z
      .string()
      .nullable()
      .meta({
        description: 'The phone number involved in the call, in E.164 format.',
        examples: ['+15551234567'],
      })
      .exactOptional(),
    fin_recording_url: z
      .url()
      .nullable()
      .meta({ description: 'API URL to the AI Agent (Fin) call recording if available.' })
      .exactOptional(),
    fin_transcription_url: z
      .url()
      .nullable()
      .meta({ description: 'API URL to the AI Agent (Fin) call transcript if available.' })
      .exactOptional(),
    duration: z
      .int()
      .nullable()
      .meta({
        description:
          "Total call duration in seconds from the caller's perspective. For inbound calls, measured from initiated to ended. For outbound calls, measured from answered to ended. Null until the call ends, and for outbound calls that were never answered.",
        examples: [900],
      })
      .exactOptional(),
    talk_time: z
      .int()
      .nullable()
      .meta({
        description: 'Total time in seconds the agent and customer were connected.',
        examples: [300],
      })
      .exactOptional(),
    queue_time: z
      .int()
      .nullable()
      .meta({
        description:
          'Total time in seconds the caller waited in queue before connecting, when assigned to a team.',
        examples: [45],
      })
      .exactOptional(),
    hold_time: z
      .int()
      .nullable()
      .meta({
        description: 'Total time in seconds the caller was placed on hold during the call.',
        examples: [60],
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a phone call in Intercom' })

export type Call = z.infer<typeof CallSchema>

export const CallListSchema = z
  .object({
    type: z
      .string()
      .meta({
        description: "String representing the object's type. Always has the value `list`.",
        examples: ['list'],
      })
      .exactOptional(),
    data: z.array(CallSchema).meta({ description: 'A list of calls.' }).exactOptional(),
    total_count: z
      .int()
      .meta({ description: 'Total number of items available.', examples: [0] })
      .exactOptional(),
    pages: PagesLinkSchema.exactOptional(),
  })
  .meta({ description: 'A paginated list of calls.' })

export type CallList = z.infer<typeof CallListSchema>

export const CallTranscriptTurnSchema = z
  .object({
    start_time: z
      .xor([z.string(), z.number()])
      .meta({
        description:
          'The start time of the turn, as a seconds offset from the start of the call. A string on calls transcribed by Amazon Transcribe, a number on Fin Voice calls.',
        examples: ['0.0'],
      })
      .exactOptional(),
    end_time: z
      .xor([z.string(), z.number()])
      .meta({
        description:
          'The end time of the turn, as a seconds offset from the start of the call. A string on calls transcribed by Amazon Transcribe, a number on Fin Voice calls.',
        examples: ['3.00'],
      })
      .exactOptional(),
    speaker_label: z
      .string()
      .meta({ description: 'The diarization label for the speaker.', examples: ['Teammate 1'] })
      .exactOptional(),
    speaker: z
      .string()
      .meta({
        description: 'The diarization label for the speaker. Same value as `speaker_label`.',
        examples: ['Teammate 1'],
      })
      .exactOptional(),
    content: z
      .string()
      .meta({
        description: 'The transcribed text spoken during this turn.',
        examples: ['Hello, thanks for calling. How can I help today?'],
      })
      .exactOptional(),
    speaker_type: z
      .string()
      .meta({
        description:
          'The type of the speaker - either `admin` for a teammate or `user` for a contact. Absent on Fin Voice call transcripts and on calls transcribed before speaker attribution shipped, where only `speaker_label` identifies the speaker.',
        examples: ['admin'],
      })
      .exactOptional(),
    speaker_id: z
      .string()
      .meta({
        description: 'The id of the teammate or contact who is the speaker.',
        examples: ['789'],
      })
      .exactOptional(),
    article_sources: z
      .array(
        z.object({
          title: z
            .string()
            .meta({
              description: 'The title of the cited source.',
              examples: ['Password Reset Guide'],
            })
            .exactOptional(),
          entity_type: z
            .int()
            .meta({ description: 'The type of the cited entity.', examples: [120] })
            .exactOptional(),
          entity_id: z
            .string()
            .meta({ description: 'The id of the cited entity.', examples: ['8185560'] })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'Sources Fin cited during this turn. Only present on Fin Voice call transcripts.',
        examples: [[{ title: 'Password Reset Guide', entity_type: 120, entity_id: '8185560' }]],
      })
      .exactOptional(),
    triggered_guidance: z
      .array(
        z.object({
          match_type: z
            .string()
            .meta({ description: 'How the rule was matched.', examples: ['clarification'] })
            .exactOptional(),
          rule_id: z
            .string()
            .meta({ description: 'The id of the matched guidance rule.', examples: ['3'] })
            .exactOptional(),
          rule_text: z
            .string()
            .meta({
              description: 'The text of the matched guidance rule.',
              examples: [
                "If the customer asks about pricing, ask which plan they're interested in before answering",
              ],
            })
            .exactOptional(),
        }),
      )
      .meta({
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
      })
      .exactOptional(),
  })
  .meta({ description: 'A single turn in a call transcript.' })

export type CallTranscriptTurn = z.infer<typeof CallTranscriptTurnSchema>

export const CustomAttributesRequestSchema = z
  .record(
    z.string(),
    z.union([
      z.string(),
      z.int(),
      z.number(),
      z.boolean(),
      DatetimeSchema,
      CustomObjectInstanceListSchema,
    ]),
  )
  .meta({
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
  })

export type CustomAttributesRequest = z.infer<typeof CustomAttributesRequestSchema>

export const CustomObjectInstanceDeletedSchema = z
  .object({
    object: z
      .string()
      .meta({
        description:
          'The unique identifier of the Custom Object type that defines the structure of the Custom Object instance.',
        examples: ['Order'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'The Intercom defined id representing the Custom Object instance.',
        examples: ['123'],
      })
      .exactOptional(),
    deleted: z
      .boolean()
      .meta({
        description: 'Whether the Custom Object instance is deleted or not.',
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({ description: 'deleted custom object instance object' })

export type CustomObjectInstanceDeleted = z.infer<typeof CustomObjectInstanceDeletedSchema>

export const CustomObjectInstanceNotFoundSchema = z
  .object({
    found: z
      .boolean()
      .meta({ description: 'Always `false`. Only present on this response.', examples: [false] }),
    id: z
      .string()
      .nullable()
      .meta({ description: 'The requested id, echoed back. Null when looked up by `external_id`.' })
      .exactOptional(),
    external_id: z
      .string()
      .nullable()
      .meta({ description: 'The requested external_id, echoed back. Null when looked up by `id`.' })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description: 'The identifier of the custom object type that was queried.',
        examples: ['Order'],
      })
      .exactOptional(),
    custom_attributes: z
      .object({})
      .meta({ description: 'Always an empty object.' })
      .exactOptional(),
    external_created_at: z.int().nullable().exactOptional(),
    external_updated_at: z.int().nullable().exactOptional(),
    created_at: z.int().nullable().exactOptional(),
    updated_at: z.int().nullable().exactOptional(),
  })
  .meta({
    description:
      'Returned with HTTP 200 (not 404) when the custom object type exists but no instance matches the requested id or external_id.',
  })

export type CustomObjectInstanceNotFound = z.infer<typeof CustomObjectInstanceNotFoundSchema>

export const CustomObjectInstancesPaginatedListSchema = z
  .object({
    type: z
      .literal('list')
      .meta({ description: 'The type of the object - `list`.', examples: ['list'] })
      .exactOptional(),
    pages: PagesLinkSchema.exactOptional(),
    total_count: z
      .int()
      .meta({
        description: 'A count of the total number of custom object instances.',
        examples: [2],
      })
      .exactOptional(),
    data: z
      .array(CustomObjectInstanceSchema)
      .meta({ description: 'An array of Custom Object Instance objects.' })
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of custom object instances.' })

export type CustomObjectInstancesPaginatedList = z.infer<
  typeof CustomObjectInstancesPaginatedListSchema
>

export const DataAttributeSchema = z
  .object({
    type: z
      .literal('data_attribute')
      .meta({ description: 'Value is `data_attribute`.', examples: ['data_attribute'] })
      .exactOptional(),
    id: z
      .int()
      .meta({
        description:
          'The unique identifier for the data attribute which is given by Intercom. Only available for custom attributes.',
        examples: [12878],
      })
      .exactOptional(),
    model: z
      .enum(['contact', 'company'])
      .meta({
        description:
          'Value is `contact` for user/lead attributes and `company` for company attributes.',
        examples: ['contact'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name of the attribute.', examples: ['paid_subscriber'] })
      .exactOptional(),
    full_name: z
      .string()
      .meta({
        description:
          "Full name of the attribute. Should match the name unless it's a nested attribute. We can split full_name on `.` to access nested user object values.",
        examples: ['custom_attributes.paid_subscriber'],
      })
      .exactOptional(),
    label: z
      .string()
      .meta({
        description: 'Readable name of the attribute (i.e. name you see in the UI)',
        examples: ['Paid Subscriber'],
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Readable description of the attribute.',
        examples: ['Whether the user is a paid subscriber.'],
      })
      .exactOptional(),
    data_type: z
      .enum(['string', 'integer', 'float', 'boolean', 'date', 'datetime', 'relationship'])
      .meta({
        description:
          'The data type of the attribute. A list attribute created with the `options` data type is returned as `string`, with its choices in `options`. `relationship` is a reference to a custom object.',
        examples: ['boolean'],
      })
      .exactOptional(),
    options: z
      .array(z.string())
      .meta({
        description: 'List of predefined options for attribute value.',
        examples: [['true', 'false']],
      })
      .exactOptional(),
    api_writable: z
      .boolean()
      .meta({ description: 'Can this attribute be updated through API', examples: [true] })
      .exactOptional(),
    messenger_writable: z
      .boolean()
      .meta({ description: 'Can this attribute be updated by the Messenger', examples: [false] })
      .exactOptional(),
    ui_writable: z
      .boolean()
      .meta({ description: 'Can this attribute be updated in the UI', examples: [true] })
      .exactOptional(),
    custom: z
      .boolean()
      .meta({ description: 'Set to true if this is a CDA', examples: [true] })
      .exactOptional(),
    archived: z
      .boolean()
      .meta({
        description: 'Is this attribute archived. (Only applicable to CDAs)',
        examples: [false],
      })
      .exactOptional(),
    created_at: z
      .int()
      .meta({
        description: 'The time the attribute was created as a UTC Unix timestamp',
        examples: [1671028894],
      })
      .exactOptional(),
    updated_at: z
      .int()
      .meta({
        description: 'The time the attribute was last updated as a UTC Unix timestamp',
        examples: [1671028894],
      })
      .exactOptional(),
    admin_id: z
      .string()
      .meta({
        description: 'Teammate who created the attribute. Only applicable to CDAs',
        examples: ['5712945'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Data Attributes are metadata used to describe your contact and company models. These include standard and custom attributes. By using the data attributes endpoint, you can get the global list of attributes for your workspace, as well as create and archive custom attributes.',
  })

export type DataAttribute = z.infer<typeof DataAttributeSchema>

export const DataAttributeListSchema = z
  .object({
    type: z
      .literal('list')
      .meta({ description: 'The type of the object', examples: ['list'] })
      .exactOptional(),
    data: z
      .array(DataAttributeSchema)
      .meta({ description: 'A list of data attributes' })
      .exactOptional(),
  })
  .meta({
    description:
      'A list of all data attributes belonging to a workspace for contacts or companies.',
  })

export type DataAttributeList = z.infer<typeof DataAttributeListSchema>

export const ConversationAttributeBaseSchema = z.object({
  type: z
    .literal('conversation_attribute')
    .meta({
      description: 'Value is `conversation_attribute`.',
      examples: ['conversation_attribute'],
    })
    .exactOptional(),
  id: z
    .int()
    .meta({ description: 'The unique identifier for the conversation attribute.', examples: [8] })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'Name of the attribute.', examples: ['api_test_attr'] })
    .exactOptional(),
  description: z
    .string()
    .meta({
      description: 'Readable description of the attribute.',
      examples: ['Created via API test'],
    })
    .exactOptional(),
  data_type: z
    .enum(['string', 'integer', 'list', 'decimal', 'boolean', 'datetime', 'relationship', 'files'])
    .meta({
      description:
        'The data type of the attribute. Allowed types: string, integer, list, decimal, boolean, datetime, relationship, files.',
      examples: ['string'],
    })
    .exactOptional(),
  required: z
    .boolean()
    .meta({ description: 'Whether this attribute is required.', examples: [false] })
    .exactOptional(),
  visible_to_team_ids: z
    .array(z.string())
    .meta({
      description: 'Team IDs that can see this attribute. Empty array means all teams.',
      examples: [[]],
    })
    .exactOptional(),
  archived: z
    .boolean()
    .meta({ description: 'Whether this attribute is archived.', examples: [false] })
    .exactOptional(),
  created_at: z
    .int()
    .meta({
      description: 'The time the attribute was created as a UTC Unix timestamp.',
      examples: [1778239701],
    })
    .exactOptional(),
  updated_at: z
    .int()
    .meta({
      description: 'The time the attribute was last updated as a UTC Unix timestamp.',
      examples: [1778239701],
    })
    .exactOptional(),
  admin_id: z
    .string()
    .nullable()
    .meta({
      description: "ID of the admin who created the attribute, or `null` if there isn't one.",
      examples: ['16'],
    })
    .exactOptional(),
})

export type ConversationAttributeBase = z.infer<typeof ConversationAttributeBaseSchema>

export const ConversationAttributeStringTypeSchema = z.intersection(
  ConversationAttributeBaseSchema,
  z.object({
    data_type: z.literal('string').exactOptional(),
    multiline: z
      .boolean()
      .meta({ description: 'Whether this string attribute is multiline.', examples: [false] })
      .exactOptional(),
  }),
)

export type ConversationAttributeStringType = z.infer<typeof ConversationAttributeStringTypeSchema>

export const ConversationAttributeIntegerTypeSchema = z.intersection(
  ConversationAttributeBaseSchema,
  z.object({ data_type: z.literal('integer').exactOptional() }),
)

export type ConversationAttributeIntegerType = z.infer<
  typeof ConversationAttributeIntegerTypeSchema
>

export const ConversationAttributeOptionSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'The unique UUID identifier for this option. Use this value as `option_id` in the options management endpoints.',
        examples: ['a1b2c3d4-e5f6-7890-abcd-ef1234567890'],
      })
      .exactOptional(),
    label: z
      .string()
      .meta({ description: 'The display label for the option.', examples: ['High'] })
      .exactOptional(),
    archived: z
      .boolean()
      .meta({ description: 'Whether this option is archived (soft-deleted).', examples: [false] })
      .exactOptional(),
  })
  .meta({ description: 'A single option on a list-type conversation attribute.' })

export type ConversationAttributeOption = z.infer<typeof ConversationAttributeOptionSchema>

export const ConversationAttributeListTypeSchema = z.intersection(
  ConversationAttributeBaseSchema,
  z.object({
    data_type: z.literal('list').exactOptional(),
    options: z
      .array(ConversationAttributeOptionSchema)
      .meta({
        description:
          'Predefined options for this attribute. Each option has a unique UUID used to identify it in the options management endpoints.',
      })
      .exactOptional(),
  }),
)

export type ConversationAttributeListType = z.infer<typeof ConversationAttributeListTypeSchema>

export const ConversationAttributeDecimalTypeSchema = z.intersection(
  ConversationAttributeBaseSchema,
  z.object({ data_type: z.literal('decimal').exactOptional() }),
)

export type ConversationAttributeDecimalType = z.infer<
  typeof ConversationAttributeDecimalTypeSchema
>

export const ConversationAttributeBooleanTypeSchema = z.intersection(
  ConversationAttributeBaseSchema,
  z.object({ data_type: z.literal('boolean').exactOptional() }),
)

export type ConversationAttributeBooleanType = z.infer<
  typeof ConversationAttributeBooleanTypeSchema
>

export const ConversationAttributeDatetimeTypeSchema = z.intersection(
  ConversationAttributeBaseSchema,
  z.object({ data_type: z.literal('datetime').exactOptional() }),
)

export type ConversationAttributeDatetimeType = z.infer<
  typeof ConversationAttributeDatetimeTypeSchema
>

export const ConversationAttributeRelationshipTypeSchema = z.intersection(
  ConversationAttributeBaseSchema,
  z.object({
    data_type: z.literal('relationship').exactOptional(),
    reference: z
      .object({
        type: z
          .enum(['one', 'many'])
          .meta({
            description: 'The cardinality of the relationship: `one` or `many`.',
            examples: ['many'],
          })
          .exactOptional(),
        object_type_id: z
          .string()
          .meta({
            description: 'The ID of the related custom object type.',
            examples: ['Test_Object'],
          })
          .exactOptional(),
      })
      .meta({ description: 'Reference configuration for related objects.' })
      .exactOptional(),
  }),
)

export type ConversationAttributeRelationshipType = z.infer<
  typeof ConversationAttributeRelationshipTypeSchema
>

export const ConversationAttributeFilesTypeSchema = z.intersection(
  ConversationAttributeBaseSchema,
  z.object({ data_type: z.literal('files').exactOptional() }),
)

export type ConversationAttributeFilesType = z.infer<typeof ConversationAttributeFilesTypeSchema>

export const ConversationAttributeSchema = z
  .xor([
    z.intersection(
      ConversationAttributeStringTypeSchema,
      z.object({ data_type: z.literal('string') }),
    ),
    z.intersection(
      ConversationAttributeIntegerTypeSchema,
      z.object({ data_type: z.literal('integer') }),
    ),
    z.intersection(ConversationAttributeListTypeSchema, z.object({ data_type: z.literal('list') })),
    z.intersection(
      ConversationAttributeDecimalTypeSchema,
      z.object({ data_type: z.literal('decimal') }),
    ),
    z.intersection(
      ConversationAttributeBooleanTypeSchema,
      z.object({ data_type: z.literal('boolean') }),
    ),
    z.intersection(
      ConversationAttributeDatetimeTypeSchema,
      z.object({ data_type: z.literal('datetime') }),
    ),
    z.intersection(
      ConversationAttributeRelationshipTypeSchema,
      z.object({ data_type: z.literal('relationship') }),
    ),
    z.intersection(
      ConversationAttributeFilesTypeSchema,
      z.object({ data_type: z.literal('files') }),
    ),
  ])
  .meta({
    description:
      'Conversation Attributes represent custom metadata fields for conversations. They support type-specific properties: strings (multiline), lists (options), and relationships (reference).',
  })

export type ConversationAttribute = z.infer<typeof ConversationAttributeSchema>

export const ConversationAttributeListSchema = z
  .object({
    type: z
      .literal('list')
      .meta({ description: 'The type of the object.', examples: ['list'] })
      .exactOptional(),
    data: z
      .array(ConversationAttributeSchema)
      .meta({ description: 'A list of conversation attributes.' })
      .exactOptional(),
  })
  .meta({ description: 'A list of all conversation attributes belonging to a workspace.' })

export type ConversationAttributeList = z.infer<typeof ConversationAttributeListSchema>

export const CreateConversationAttributeOptionRequestSchema = z
  .object({
    label: z.string().meta({ description: 'The label for the new option.', examples: ['High'] }),
  })
  .meta({ description: 'Payload for adding a new option to a list-type conversation attribute.' })

export type CreateConversationAttributeOptionRequest = z.infer<
  typeof CreateConversationAttributeOptionRequestSchema
>

export const UpdateConversationAttributeOptionRequestSchema = z
  .object({
    label: z
      .string()
      .meta({ description: 'The updated label for the option.', examples: ['Renamed'] }),
  })
  .meta({ description: 'Payload for renaming a list option on a conversation attribute.' })

export type UpdateConversationAttributeOptionRequest = z.infer<
  typeof UpdateConversationAttributeOptionRequestSchema
>

export const CreateConversationAttributeRequestBaseSchema = z.object({
  name: z.string().meta({ description: 'Name of the attribute.', examples: ['api_test_attr'] }),
  description: z
    .string()
    .meta({
      description: 'Readable description of the attribute.',
      examples: ['Created via API test'],
    })
    .exactOptional(),
  data_type: z
    .enum(['string', 'integer', 'list', 'decimal', 'boolean', 'datetime', 'relationship', 'files'])
    .meta({
      description:
        'The data type of the attribute. Allowed types: string, integer, list, decimal, boolean, datetime, relationship, files.',
      examples: ['string'],
    }),
  required: z
    .boolean()
    .meta({ description: 'Whether this attribute is required.', examples: [false] })
    .exactOptional(),
  visible_to_team_ids: z
    .array(z.string())
    .meta({
      description: 'Team IDs that can see this attribute. Empty array means all teams.',
      examples: [[]],
    })
    .exactOptional(),
})

export type CreateConversationAttributeRequestBase = z.infer<
  typeof CreateConversationAttributeRequestBaseSchema
>

export const CreateConversationAttributeStringRequestSchema = z.intersection(
  CreateConversationAttributeRequestBaseSchema,
  z.object({
    data_type: z.literal('string').exactOptional(),
    multiline: z
      .boolean()
      .meta({ description: 'Whether this string attribute is multiline.', examples: [false] })
      .exactOptional(),
  }),
)

export type CreateConversationAttributeStringRequest = z.infer<
  typeof CreateConversationAttributeStringRequestSchema
>

export const CreateConversationAttributeIntegerRequestSchema = z.intersection(
  CreateConversationAttributeRequestBaseSchema,
  z.object({ data_type: z.literal('integer').exactOptional() }),
)

export type CreateConversationAttributeIntegerRequest = z.infer<
  typeof CreateConversationAttributeIntegerRequestSchema
>

export const CreateConversationAttributeListRequestSchema = z.intersection(
  CreateConversationAttributeRequestBaseSchema,
  z.object({
    data_type: z.literal('list').exactOptional(),
    options: z
      .array(CreateConversationAttributeOptionRequestSchema)
      .min(2)
      .meta({
        description:
          'Initial options for this list attribute. Each option must have a `label`. A list attribute needs at least 2 options.',
      }),
  }),
)

export type CreateConversationAttributeListRequest = z.infer<
  typeof CreateConversationAttributeListRequestSchema
>

export const CreateConversationAttributeDecimalRequestSchema = z.intersection(
  CreateConversationAttributeRequestBaseSchema,
  z.object({ data_type: z.literal('decimal').exactOptional() }),
)

export type CreateConversationAttributeDecimalRequest = z.infer<
  typeof CreateConversationAttributeDecimalRequestSchema
>

export const CreateConversationAttributeBooleanRequestSchema = z.intersection(
  CreateConversationAttributeRequestBaseSchema,
  z.object({ data_type: z.literal('boolean').exactOptional() }),
)

export type CreateConversationAttributeBooleanRequest = z.infer<
  typeof CreateConversationAttributeBooleanRequestSchema
>

export const CreateConversationAttributeDatetimeRequestSchema = z.intersection(
  CreateConversationAttributeRequestBaseSchema,
  z.object({ data_type: z.literal('datetime').exactOptional() }),
)

export type CreateConversationAttributeDatetimeRequest = z.infer<
  typeof CreateConversationAttributeDatetimeRequestSchema
>

export const CreateConversationAttributeRelationshipRequestSchema = z.intersection(
  CreateConversationAttributeRequestBaseSchema,
  z.object({
    data_type: z.literal('relationship').exactOptional(),
    reference: z
      .object({
        type: z
          .enum(['one', 'many'])
          .meta({ description: 'The cardinality of the relationship: `one` or `many`.' }),
        object_type_id: z
          .string()
          .meta({
            description:
              'The ID of the related custom object type. It must match an existing custom object type.',
          }),
      })
      .meta({ description: 'Reference configuration for related objects.' }),
  }),
)

export type CreateConversationAttributeRelationshipRequest = z.infer<
  typeof CreateConversationAttributeRelationshipRequestSchema
>

export const CreateConversationAttributeFilesRequestSchema = z.intersection(
  CreateConversationAttributeRequestBaseSchema,
  z.object({ data_type: z.literal('files').exactOptional() }),
)

export type CreateConversationAttributeFilesRequest = z.infer<
  typeof CreateConversationAttributeFilesRequestSchema
>

export const CreateConversationAttributeRequestSchema = z
  .xor([
    z.intersection(
      CreateConversationAttributeStringRequestSchema,
      z.object({ data_type: z.literal('string') }),
    ),
    z.intersection(
      CreateConversationAttributeIntegerRequestSchema,
      z.object({ data_type: z.literal('integer') }),
    ),
    z.intersection(
      CreateConversationAttributeListRequestSchema,
      z.object({ data_type: z.literal('list') }),
    ),
    z.intersection(
      CreateConversationAttributeDecimalRequestSchema,
      z.object({ data_type: z.literal('decimal') }),
    ),
    z.intersection(
      CreateConversationAttributeBooleanRequestSchema,
      z.object({ data_type: z.literal('boolean') }),
    ),
    z.intersection(
      CreateConversationAttributeDatetimeRequestSchema,
      z.object({ data_type: z.literal('datetime') }),
    ),
    z.intersection(
      CreateConversationAttributeRelationshipRequestSchema,
      z.object({ data_type: z.literal('relationship') }),
    ),
    z.intersection(
      CreateConversationAttributeFilesRequestSchema,
      z.object({ data_type: z.literal('files') }),
    ),
  ])
  .meta({ description: 'Payload for creating a new conversation attribute.' })

export type CreateConversationAttributeRequest = z.infer<
  typeof CreateConversationAttributeRequestSchema
>

export const UpdateConversationAttributeRequestSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Name of the attribute.', examples: ['api_test_renamed'] })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Readable description of the attribute.',
        examples: ['Updated via API'],
      })
      .exactOptional(),
    multiline: z
      .boolean()
      .meta({
        description: '(String data type only) Whether this string attribute is multiline.',
        examples: [false],
      })
      .exactOptional(),
    required: z
      .boolean()
      .meta({ description: 'Whether this attribute is required.', examples: [false] })
      .exactOptional(),
    visible_to_team_ids: z
      .array(z.string())
      .meta({
        description: 'Team IDs that can see this attribute. Empty array means all teams.',
        examples: [[]],
      })
      .exactOptional(),
    reference: z
      .object({
        type: z
          .enum(['one', 'many'])
          .meta({ description: 'The cardinality of the relationship: `one` or `many`.' }),
        object_type_id: z
          .string()
          .meta({ description: 'The ID of the related custom object type.' })
          .exactOptional(),
      })
      .meta({
        description: '(Relationship data type only) Reference configuration for related objects.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Payload for updating a conversation attribute.' })

export type UpdateConversationAttributeRequest = z.infer<
  typeof UpdateConversationAttributeRequestSchema
>

export const CreateDataConnectorRequestSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'The name of the data connector.', examples: ['Get Order Status'] }),
    description: z
      .string()
      .meta({
        description: 'A description of what this data connector does.',
        examples: ['Looks up order status from an external service'],
      })
      .exactOptional(),
    internal_description: z
      .string()
      .meta({
        description:
          'The internal description of the data connector. If omitted, it is an empty string.',
      })
      .exactOptional(),
    http_method: z
      .enum(['get', 'post', 'put', 'delete', 'patch'])
      .meta({
        description: 'The HTTP method used when calling the external API.',
        examples: ['get'],
      })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description:
          'The URL of the external API endpoint. Supports template variables like `{{order_id}}`.',
        examples: ['https://api.example.com/orders/{{order_id}}/status'],
      })
      .exactOptional(),
    body: z
      .string()
      .meta({ description: 'The request body template. Supports template variables.' })
      .exactOptional(),
    direct_fin_usage: z
      .boolean()
      .meta({
        description:
          'Whether the connector is used directly by Fin (true) or only in workflows (false). Defaults to false.',
        examples: [false],
      })
      .exactOptional(),
    audiences: z
      .array(z.enum(['leads', 'users', 'visitors']))
      .meta({
        description: 'The user types this connector is available for.',
        examples: [['leads', 'visitors']],
      })
      .exactOptional(),
    headers: z
      .array(
        z.object({
          name: z.string().meta({ description: 'The header name.', examples: ['Content-Type'] }),
          value: z
            .string()
            .meta({
              description: 'The header value. Supports template variables.',
              examples: ['application/json'],
            }),
        }),
      )
      .meta({
        description:
          "HTTP headers to include in the request. Don't put credentials such as API keys here: header values are recorded unmasked in the connector's execution logs, except `Authorization`, which is always masked. Attach an authentication token with `token_ids` instead; its value is masked in execution logs.\n",
      })
      .exactOptional(),
    data_inputs: z
      .array(
        z.object({
          name: z.string().meta({ description: 'The parameter name.', examples: ['order_id'] }),
          type: z
            .enum(['string', 'integer', 'decimal', 'boolean'])
            .meta({ description: 'The parameter type.', examples: ['string'] }),
          description: z
            .string()
            .meta({
              description: 'A description of the parameter.',
              examples: ['The order ID to look up'],
            }),
          required: z
            .boolean()
            .meta({ description: 'Whether the parameter is required.', examples: [true] }),
          default_value: z
            .string()
            .meta({
              description:
                'The default value for the parameter. Defaults to an empty string if omitted.',
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Input parameters accepted by the connector.' })
      .exactOptional(),
    customer_authentication: z
      .boolean()
      .meta({
        description:
          'Whether the connector requires customer authentication before executing. Defaults to false.',
        examples: [false],
      })
      .exactOptional(),
    bypass_authentication: z
      .boolean()
      .meta({
        description:
          'Whether authentication is bypassed entirely (public endpoint). Defaults to false.',
        examples: [false],
      })
      .exactOptional(),
    enforce_auth: z
      .boolean()
      .meta({
        description:
          'Whether authentication is enforced. On workspaces where this is supported, it takes precedence over `customer_authentication` and `bypass_authentication` when sent together, and setting it to false disables OTP.',
      })
      .exactOptional(),
    validate_missing_attributes: z
      .boolean()
      .meta({
        description:
          'Whether to validate that all required data inputs have values before executing.',
        examples: [false],
      })
      .exactOptional(),
    mock_response: z
      .object({})
      .meta({
        description:
          'A sample JSON response from the external API. Auto-generates `response_fields` and sets `configuration_response_type` to `mock_response_type`.',
        examples: [{ order: { id: 12345, status: 'shipped' } }],
      })
      .exactOptional(),
    token_ids: z
      .array(z.string())
      .meta({
        description: 'IDs of authentication tokens to attach to this data connector.',
        examples: [['1234', '5678']],
      })
      .exactOptional(),
  })
  .meta({ description: 'You can create a data connector by providing the required parameters.' })

export type CreateDataConnectorRequest = z.infer<typeof CreateDataConnectorRequestSchema>

export const UpdateDataConnectorRequestSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'The name of the data connector.',
        examples: ['Updated Connector Name'],
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'A description of what this data connector does.',
        examples: ['Updated description'],
      })
      .exactOptional(),
    internal_description: z
      .string()
      .meta({
        description:
          "The internal description of the data connector. If omitted, it keeps its current value, unless the connector has no internal description yet, in which case it is set to the connector's `description`.",
      })
      .exactOptional(),
    state: z
      .enum(['draft', 'live'])
      .meta({ description: 'The desired state of the connector.' })
      .exactOptional(),
    http_method: z
      .enum(['get', 'post', 'put', 'delete', 'patch'])
      .meta({ description: 'The HTTP method used by the data connector.', examples: ['post'] })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description:
          'The URL of the external API endpoint. Supports template variables like `{{order_id}}`.',
        examples: ['https://api.example.com/orders/{{order_id}}/status'],
      })
      .exactOptional(),
    body: z
      .string()
      .meta({ description: 'The request body template. Supports template variables.' })
      .exactOptional(),
    direct_fin_usage: z
      .boolean()
      .meta({ description: 'Whether this connector is used directly by Fin.', examples: [false] })
      .exactOptional(),
    audiences: z
      .array(z.enum(['leads', 'users', 'visitors']))
      .meta({
        description: 'The audience types this connector targets.',
        examples: [['leads', 'users']],
      })
      .exactOptional(),
    headers: z
      .array(
        z.object({
          name: z.string().meta({ description: 'The header name.', examples: ['Content-Type'] }),
          value: z
            .string()
            .meta({
              description: 'The header value. Supports template variables.',
              examples: ['application/json'],
            }),
        }),
      )
      .meta({
        description:
          "HTTP headers to include in the request. Don't put credentials such as API keys here: header values are recorded unmasked in the connector's execution logs, except `Authorization`, which is always masked. Attach an authentication token with `token_ids` instead; its value is masked in execution logs.\n",
      })
      .exactOptional(),
    data_inputs: z
      .array(
        z.object({
          name: z
            .string()
            .meta({ description: 'The name of the input parameter.', examples: ['order_id'] }),
          type: z
            .enum(['string', 'integer', 'decimal', 'boolean'])
            .meta({ description: 'The data type of the input.', examples: ['string'] }),
          description: z
            .string()
            .meta({
              description: 'A description of the input parameter. Required for each input.',
              examples: ['The order ID to look up'],
            }),
          required: z
            .boolean()
            .meta({ description: 'Whether this input is required.', examples: [true] }),
          default_value: z
            .string()
            .meta({ description: 'The default value for this input, if any.' })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'The input parameters accepted by this data connector. Replaces all existing inputs.',
      })
      .exactOptional(),
    customer_authentication: z
      .boolean()
      .meta({
        description: 'Whether OTP authentication is enabled for this connector.',
        examples: [false],
      })
      .exactOptional(),
    bypass_authentication: z
      .boolean()
      .meta({
        description: 'Whether authentication is bypassed for this connector.',
        examples: [false],
      })
      .exactOptional(),
    enforce_auth: z
      .boolean()
      .meta({
        description:
          'Whether authentication is enforced. On workspaces where this is supported, it takes precedence over `customer_authentication` and `bypass_authentication` when sent together, and setting it to false disables OTP.',
      })
      .exactOptional(),
    validate_missing_attributes: z
      .boolean()
      .meta({
        description: 'Whether to validate missing attributes before execution.',
        examples: [true],
      })
      .exactOptional(),
    mock_response: z
      .object({})
      .meta({
        description:
          'A sample JSON response from the external API. Auto-generates `response_fields` and sets `configuration_response_type` to `mock_response_type`.',
        examples: [{ order: { id: 12345, status: 'shipped' } }],
      })
      .exactOptional(),
    token_ids: z
      .array(z.string())
      .meta({
        description:
          'IDs of authentication tokens to attach to this data connector. An empty array removes all tokens.',
        examples: [['1234', '5678']],
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Update an existing data connector. All fields are optional — only provided fields will be updated. Set `state` to `live` or `draft` to change the connector's state.\n",
  })

export type UpdateDataConnectorRequest = z.infer<typeof UpdateDataConnectorRequestSchema>

export const DataConnectorSchema = z
  .object({
    type: z
      .literal('data_connector')
      .meta({ description: 'The type of object - `data_connector`.', examples: ['data_connector'] })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The unique identifier for the data connector.', examples: ['12345'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the data connector.', examples: ['Order Status Service'] })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({
        description: 'A description of what this data connector does.',
        examples: ['Fetches order status from external fulfillment API'],
      })
      .exactOptional(),
    internal_description: z
      .string()
      .meta({ description: 'The internal description of the data connector.' })
      .exactOptional(),
    state: z
      .enum(['draft', 'live'])
      .meta({ description: 'The current state of the data connector.', examples: ['live'] })
      .exactOptional(),
    http_method: z
      .enum(['get', 'post', 'put', 'delete', 'patch'])
      .meta({ description: 'The HTTP method used by the data connector.', examples: ['post'] })
      .exactOptional(),
    enforce_auth: z
      .boolean()
      .meta({
        description: 'Whether authentication is enforced for this connector.',
        examples: [true],
      })
      .exactOptional(),
    direct_fin_usage: z
      .boolean()
      .meta({
        description: 'Whether this data connector is assigned to Fin for direct usage.',
        examples: [false],
      })
      .exactOptional(),
    created_by_admin_id: z
      .string()
      .meta({
        description: 'The ID of the admin who created this data connector.',
        examples: ['12345'],
      })
      .exactOptional(),
    updated_by_admin_id: z
      .string()
      .meta({
        description: 'The ID of the admin who last updated this data connector.',
        examples: ['12345'],
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time the data connector was created.',
        examples: ['2025-11-15T09:30:00Z'],
      })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time the data connector was last updated.',
        examples: ['2026-01-20T14:22:15Z'],
      })
      .exactOptional(),
    execution_results_url: z
      .string()
      .meta({
        description: 'The URL path to fetch execution results for this connector.',
        examples: ['/data_connectors/12345/execution_results'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A data connector allows you to make HTTP requests to external APIs from Intercom workflows and AI agents.\n',
  })

export type DataConnector = z.infer<typeof DataConnectorSchema>

export const DataConnectorDetailSchema = z
  .object({
    type: z
      .literal('data_connector')
      .meta({ description: 'The type of object - `data_connector`.', examples: ['data_connector'] })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The unique identifier for the data connector.', examples: ['12345'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the data connector.', examples: ['Order Status Service'] })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({
        description: 'A description of what this data connector does.',
        examples: ['Fetches order status from external fulfillment API'],
      })
      .exactOptional(),
    internal_description: z
      .string()
      .meta({ description: 'The internal description of the data connector.' })
      .exactOptional(),
    state: z
      .enum(['draft', 'live'])
      .meta({ description: 'The current state of the data connector.', examples: ['live'] })
      .exactOptional(),
    url: z
      .string()
      .nullable()
      .meta({
        description:
          'The URL of the external API endpoint. Supports template variables like `{{order_id}}`.',
        examples: ['https://api.example.com/orders/{{order_id}}/status'],
      })
      .exactOptional(),
    body: z
      .string()
      .meta({
        description: 'The request body template. Supports template variables.',
        examples: ['{"text": "{{message}}"}'],
      })
      .exactOptional(),
    headers: z
      .array(
        z.object({
          name: z
            .string()
            .meta({ description: 'The header name.', examples: ['Authorization'] })
            .exactOptional(),
          value: z
            .string()
            .meta({ description: 'Always `"****"` in responses.', examples: ['****'] })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'HTTP headers for the request. Header values are always redacted as `"****"` in responses.',
        examples: [[{ name: 'Authorization', value: '****' }]],
      })
      .exactOptional(),
    http_method: z
      .enum(['get', 'post', 'put', 'delete', 'patch'])
      .meta({ description: 'The HTTP method used by the data connector.', examples: ['post'] })
      .exactOptional(),
    direct_fin_usage: z
      .boolean()
      .meta({ description: 'Whether this connector is used directly by Fin.', examples: [false] })
      .exactOptional(),
    audiences: z
      .array(z.enum(['users', 'leads', 'visitors']))
      .meta({
        description: 'The audience types this connector targets.',
        examples: [['users', 'leads']],
      })
      .exactOptional(),
    execution_type: z
      .enum(['server_side', 'client_side'])
      .meta({ description: 'How the connector executes.', examples: ['server_side'] })
      .exactOptional(),
    configuration_response_type: z
      .enum(['test_response_type', 'mock_response_type'])
      .meta({
        description: 'The expected response format from the connector.',
        examples: ['test_response_type'],
      })
      .exactOptional(),
    data_transformation_type: z
      .enum(['full_access', 'redacted_access', 'code_block_transformation'])
      .meta({ description: 'The type of data transformation applied to the response.' })
      .exactOptional(),
    transform_code_block: z
      .object({
        code: z
          .string()
          .meta({
            description:
              "The source code of the transform code block. The API response body is available as `inputs['data']`. The code must `return` the transformed value.",
            examples: [
              'def transform(response):\n    return {"status": response["order_status"]}\n\nreturn transform(inputs[\'data\'])\n',
            ],
          })
          .exactOptional(),
        language: z
          .string()
          .meta({
            description:
              'The programming language of the transform code block. Currently always `python`.',
            examples: ['python'],
          })
          .exactOptional(),
      })
      .meta({
        description:
          "The code block used to transform the connector's response. Present only when `data_transformation_type` is\n`code_block_transformation` and a code block exists; otherwise omitted.\n",
        examples: [
          {
            code: 'def transform(response):\n    return {"status": response["order_status"]}\n\nreturn transform(inputs[\'data\'])\n',
            language: 'python',
          },
        ],
      })
      .exactOptional(),
    client_function_name: z
      .string()
      .nullable()
      .meta({ description: 'The name of the client-side function, if applicable.' })
      .exactOptional(),
    client_function_timeout_ms: z
      .int()
      .nullable()
      .meta({ description: 'Timeout in milliseconds for the client function, if applicable.' })
      .exactOptional(),
    data_inputs: z
      .array(
        z.object({
          name: z
            .string()
            .meta({
              description: 'The name of the input parameter.',
              examples: ['conversation_id'],
            })
            .exactOptional(),
          type: z
            .enum(['string', 'integer', 'decimal', 'boolean'])
            .meta({ description: 'The data type of the input.', examples: ['string'] })
            .exactOptional(),
          description: z
            .string()
            .nullable()
            .meta({ description: 'A description of the input parameter.' })
            .exactOptional(),
          required: z
            .boolean()
            .meta({ description: 'Whether this input is required.', examples: [true] })
            .exactOptional(),
          default_value: z
            .string()
            .meta({ description: 'The default value for this input, if any.' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The input parameters accepted by this data connector.' })
      .exactOptional(),
    response_fields: z
      .array(
        z.object({
          path: z
            .string()
            .meta({ description: 'The JSON path of the response field.', examples: ['status'] })
            .exactOptional(),
          type: z
            .enum(['unknown', 'string', 'integer', 'decimal', 'datetime', 'boolean'])
            .meta({ description: 'The data type of the response field.', examples: ['string'] })
            .exactOptional(),
          example_value: z
            .any()
            .nullable()
            .meta({ description: 'An example value for this field.', examples: ['ok'] })
            .exactOptional(),
          redacted: z
            .boolean()
            .meta({ description: 'Whether this field is redacted in logs.', examples: [false] })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The fields returned in the connector response.' })
      .exactOptional(),
    object_mappings: z
      .array(
        z.object({
          response_object_path: z.string().exactOptional(),
          intercom_object_type: z.enum(['conversation', 'user']).exactOptional(),
          attribute_mappings: z
            .array(
              z.object({
                response_attribute_path: z.string().exactOptional(),
                intercom_attribute_identifier: z.string().exactOptional(),
                mapping_type: z.enum(['primitive_mapping', 'context_mapping']).exactOptional(),
              }),
            )
            .exactOptional(),
          reference_mappings: z
            .array(
              z.object({
                intercom_object_type: z.enum(['conversation', 'user']).exactOptional(),
                intercom_attribute_identifier: z.string().exactOptional(),
              }),
            )
            .exactOptional(),
        }),
      )
      .meta({ description: 'Mappings from connector response objects to Intercom objects.' })
      .exactOptional(),
    token_ids: z
      .array(z.string())
      .meta({
        description: 'IDs of authentication tokens associated with this connector.',
        examples: [[]],
      })
      .exactOptional(),
    customer_authentication: z
      .boolean()
      .meta({
        description: 'Whether OTP authentication is enabled for this connector.',
        examples: [false],
      })
      .exactOptional(),
    bypass_authentication: z
      .boolean()
      .meta({
        description: 'Whether authentication is bypassed for this connector.',
        examples: [false],
      })
      .exactOptional(),
    enforce_auth: z
      .boolean()
      .meta({
        description: 'Whether authentication is enforced for this connector.',
        examples: [true],
      })
      .exactOptional(),
    validate_missing_attributes: z
      .boolean()
      .nullable()
      .meta({ description: 'Whether to validate missing attributes before execution.' })
      .exactOptional(),
    created_by_admin_id: z
      .string()
      .nullable()
      .meta({ description: 'The ID of the admin who created this connector.', examples: ['456'] })
      .exactOptional(),
    updated_by_admin_id: z
      .string()
      .nullable()
      .meta({
        description: 'The ID of the admin who last updated this connector.',
        examples: ['456'],
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time the data connector was created.',
        examples: ['2025-11-15T09:30:00Z'],
      })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time the data connector was last updated.',
        examples: ['2026-01-20T14:22:15Z'],
      })
      .exactOptional(),
    execution_results_url: z
      .string()
      .meta({
        description: 'The URL path to fetch execution results for this connector.',
        examples: ['/data_connectors/12345/execution_results'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Full detail view of a data connector, returned by `GET /data_connectors/{id}`, `POST /data_connectors`, and `PATCH /data_connectors/{id}`.\nIncludes configuration, data inputs, response fields, and object mappings.\n',
  })

export type DataConnectorDetail = z.infer<typeof DataConnectorDetailSchema>

export const DataConnectorExecutionResultSchema = z
  .object({
    type: z
      .literal('data_connector.execution')
      .meta({
        description: 'The type of object - `data_connector.execution`.',
        examples: ['data_connector.execution'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The unique identifier for the execution result.', examples: ['99001'] })
      .exactOptional(),
    data_connector_id: z
      .string()
      .meta({
        description: 'The unique identifier of the data connector that produced this result.',
        examples: ['12345'],
      })
      .exactOptional(),
    success: z
      .boolean()
      .meta({ description: 'Whether the execution was successful.', examples: [true] })
      .exactOptional(),
    http_status: z
      .int()
      .nullable()
      .meta({ description: 'The HTTP status code returned by the external API.', examples: [200] })
      .exactOptional(),
    http_method: z
      .enum(['get', 'post', 'put', 'delete', 'patch'])
      .meta({ description: 'The HTTP method used for the request.', examples: ['post'] })
      .exactOptional(),
    error_type: z
      .enum([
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
      ])
      .nullable()
      .meta({
        description: 'The type of error that occurred, if any.',
        examples: ['3rd_party_error'],
      })
      .exactOptional(),
    error_message: z
      .string()
      .nullable()
      .meta({
        description:
          'A human-readable error message. Any http or https URLs in it are redacted the same way as `request_url`; the rest of the message is returned as is.',
        examples: ['Connection refused'],
      })
      .exactOptional(),
    execution_time_ms: z
      .int()
      .nullable()
      .meta({ description: 'The execution time in milliseconds.', examples: [245] })
      .exactOptional(),
    source_type: z
      .enum([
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
      ])
      .nullable()
      .meta({
        description: 'The type of source that triggered this execution.',
        examples: ['workflow'],
      })
      .exactOptional(),
    source_id: z
      .string()
      .nullable()
      .meta({
        description: 'The identifier of the source that triggered this execution.',
        examples: ['5001'],
      })
      .exactOptional(),
    conversation_id: z
      .string()
      .nullable()
      .meta({
        description: 'The conversation associated with this execution, if any.',
        examples: ['8001'],
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time the execution occurred.', examples: ['2026-02-10T18:15:32Z'] })
      .exactOptional(),
    request_url: z
      .string()
      .nullable()
      .meta({
        description:
          'The request URL. Query parameters, userinfo, and fragments are redacted. For some hosts that put credentials in the path, the path is removed too. A suffix such as ` [query params redacted]` or ` [credentials redacted]` is appended when anything is redacted, and a URL that cannot be parsed becomes `[invalid URL redacted]`.',
        examples: ['https://api.example.com/webhook'],
      })
      .exactOptional(),
    request_body: z
      .string()
      .nullable()
      .meta({
        description: 'The request body sent to the external API.',
        examples: ['{"message": "hello"}'],
      })
      .exactOptional(),
    response_body: z
      .string()
      .nullable()
      .meta({
        description: 'The response body from the external API.',
        examples: ['{"status": "ok"}'],
      })
      .exactOptional(),
    raw_response_body: z
      .string()
      .nullable()
      .meta({ description: 'The raw (unmapped) response body.', examples: ['{"status": "ok"}'] })
      .exactOptional(),
  })
  .meta({ description: 'An execution result from a data connector HTTP request.' })

export type DataConnectorExecutionResult = z.infer<typeof DataConnectorExecutionResultSchema>

export const DataConnectorExecutionResultListSchema = z
  .object({
    type: z
      .literal('list')
      .meta({ description: 'The type of object - `list`.', examples: ['list'] })
      .exactOptional(),
    data: z
      .array(DataConnectorExecutionResultSchema)
      .meta({ description: 'An array of execution result objects.' })
      .exactOptional(),
    pages: z
      .object({
        type: z
          .literal('pages')
          .meta({ examples: ['pages'] })
          .exactOptional(),
        per_page: z
          .int()
          .meta({ description: 'The number of results per page.', examples: [10] })
          .exactOptional(),
        next: z
          .object({
            starting_after: z
              .string()
              .meta({
                description: 'The cursor value to use for the next page.',
                examples: ['WzE3NzA3NDU1MTUuMCw5OTAwMCxudWxsXQ=='],
              })
              .exactOptional(),
          })
          .nullable()
          .meta({ description: 'Cursor for the next page of results.' })
          .exactOptional(),
      })
      .meta({ description: 'Pagination information.' })
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of data connector execution results.' })

export type DataConnectorExecutionResultList = z.infer<
  typeof DataConnectorExecutionResultListSchema
>

export const DataConnectorListSchema = z
  .object({
    type: z
      .literal('list')
      .meta({ description: 'The type of object - `list`.', examples: ['list'] })
      .exactOptional(),
    data: z
      .array(DataConnectorSchema)
      .meta({ description: 'An array of data connector objects.' })
      .exactOptional(),
    pages: z
      .object({
        type: z
          .literal('pages')
          .meta({ examples: ['pages'] })
          .exactOptional(),
        per_page: z
          .int()
          .meta({ description: 'The number of results per page.', examples: [20] })
          .exactOptional(),
        next: z
          .object({
            starting_after: z
              .string()
              .meta({
                description: 'The cursor value to use for the next page.',
                examples: ['WzE3Njg5MTg5MzUuMCwxMjM0NSxudWxsXQ=='],
              })
              .exactOptional(),
          })
          .nullable()
          .meta({ description: 'Cursor for the next page of results.' })
          .exactOptional(),
      })
      .meta({ description: 'Pagination information.' })
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of data connectors.' })

export type DataConnectorList = z.infer<typeof DataConnectorListSchema>

export const DataConnectorVersionSchema = z
  .object({
    type: z
      .literal('data_connector_version')
      .meta({
        description: 'The type of object - `data_connector_version`.',
        examples: ['data_connector_version'],
      })
      .exactOptional(),
    status: z
      .enum(['live', 'paused', 'draft', 'previously_live'])
      .meta({ description: 'The status of this version today.', examples: ['live'] })
      .exactOptional(),
    note: z
      .string()
      .nullable()
      .meta({
        description: 'A note describing this version, if one has been set.',
        examples: ['Switched to the v2 orders endpoint'],
      })
      .exactOptional(),
    author: z
      .object({
        id: z
          .int()
          .meta({ description: 'The unique identifier of the teammate.', examples: [456] })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name of the teammate.', examples: ['Alice Admin'] })
          .exactOptional(),
      })
      .nullable()
      .meta({ description: 'The teammate who created this version.' })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time this version was created.',
        examples: ['2026-09-14T10:02:11Z'],
      })
      .exactOptional(),
    entity_version_id: z
      .int()
      .meta({
        description:
          'The identifier of this version. Use it as `version_id` when retrieving or updating a version.',
        examples: [9821],
      })
      .exactOptional(),
    definition: z
      .object({
        name: z
          .string()
          .meta({
            description: 'The name of the data connector.',
            examples: ['Order Status Service'],
          })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ description: 'A description of what this data connector does.' })
          .exactOptional(),
        internal_description: z
          .string()
          .nullable()
          .meta({ description: 'The internal description of the data connector.' })
          .exactOptional(),
        state: z
          .string()
          .meta({
            description: 'The state of the data connector at this version.',
            examples: ['live'],
          })
          .exactOptional(),
        url: z
          .string()
          .nullable()
          .meta({
            description:
              'The URL of the external API endpoint. Supports template variables like `{{order_id}}`.',
          })
          .exactOptional(),
        body: z
          .string()
          .nullable()
          .meta({ description: 'The request body template. Supports template variables.' })
          .exactOptional(),
        headers: z
          .array(
            z.object({
              name: z
                .string()
                .meta({ examples: ['Authorization'] })
                .exactOptional(),
              value: z
                .string()
                .meta({ description: 'Always `"****"` in responses.', examples: ['****'] })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'HTTP headers for the request. Header values are always redacted as `"****"`.',
          })
          .exactOptional(),
        http_method: z
          .string()
          .meta({ description: 'The HTTP method used by the data connector.', examples: ['get'] })
          .exactOptional(),
        direct_fin_usage: z
          .boolean()
          .meta({ description: 'Whether this connector is used directly by Fin.' })
          .exactOptional(),
        audiences: z
          .array(z.string())
          .meta({ description: 'The audience types this connector targets.' })
          .exactOptional(),
        execution_type: z
          .string()
          .nullable()
          .meta({
            description: 'How the connector executes, for example `server_side` or `client_side`.',
          })
          .exactOptional(),
        configuration_response_type: z
          .string()
          .nullable()
          .meta({ description: 'The expected response format from the connector.' })
          .exactOptional(),
        data_transformation_type: z
          .string()
          .nullable()
          .meta({ description: 'The type of data transformation applied to the response.' })
          .exactOptional(),
        client_function_name: z
          .string()
          .nullable()
          .meta({ description: 'The name of the client-side function, if applicable.' })
          .exactOptional(),
        client_function_timeout_ms: z
          .int()
          .nullable()
          .meta({ description: 'Timeout in milliseconds for the client function, if applicable.' })
          .exactOptional(),
        data_inputs: z
          .array(
            z.object({
              name: z.string().exactOptional(),
              type: z.string().exactOptional(),
              description: z.string().nullable().exactOptional(),
              required: z.boolean().exactOptional(),
              default_value: z.any().exactOptional(),
            }),
          )
          .meta({ description: 'The input parameters accepted by this data connector.' })
          .exactOptional(),
        response_fields: z
          .array(
            z.object({
              path: z.string().exactOptional(),
              type: z.string().exactOptional(),
              example_value: z.any().exactOptional(),
              redacted: z.boolean().exactOptional(),
            }),
          )
          .meta({ description: 'The fields returned in the connector response.' })
          .exactOptional(),
        object_mappings: z
          .array(
            z.object({
              response_object_path: z.string().exactOptional(),
              intercom_object_type: z.string().exactOptional(),
              attribute_mappings: z
                .array(
                  z.object({
                    response_attribute_path: z.string().exactOptional(),
                    intercom_attribute_identifier: z.string().exactOptional(),
                    mapping_type: z.string().exactOptional(),
                  }),
                )
                .exactOptional(),
              reference_mappings: z
                .array(
                  z.object({
                    intercom_object_type: z.string().exactOptional(),
                    intercom_attribute_identifier: z.string().exactOptional(),
                  }),
                )
                .exactOptional(),
            }),
          )
          .meta({ description: 'Mappings from connector response objects to Intercom objects.' })
          .exactOptional(),
        token_ids: z
          .array(z.string())
          .meta({ description: 'IDs of authentication tokens associated with this connector.' })
          .exactOptional(),
        customer_authentication: z
          .boolean()
          .meta({ description: 'Whether OTP authentication is enabled for this connector.' })
          .exactOptional(),
        bypass_authentication: z
          .boolean()
          .meta({ description: 'Whether authentication is bypassed for this connector.' })
          .exactOptional(),
        enforce_auth: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether authentication is enforced for this connector.' })
          .exactOptional(),
        validate_missing_attributes: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether to validate missing attributes before execution.' })
          .exactOptional(),
      })
      .nullable()
      .meta({
        description:
          "The data connector's configuration at this version. `null` if the snapshot is no longer available. Mirrors the response of [Retrieve a data connector](/docs/references/rest-api/api.intercom.io/data-connectors/retrievedataconnector), without `id`, `type`, `created_by_admin_id`, `updated_by_admin_id`, `created_at`, `updated_at`, `execution_results_url` and `transform_code_block`.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      "A point-in-time snapshot of a data connector's configuration, with the version's status and an optional note.",
  })

export type DataConnectorVersion = z.infer<typeof DataConnectorVersionSchema>

export const DataConnectorVersionListSchema = z
  .object({
    type: z
      .literal('list')
      .meta({ description: 'The type of object - `list`.', examples: ['list'] })
      .exactOptional(),
    data: z
      .array(DataConnectorVersionSchema)
      .meta({ description: 'An array of data connector version objects.' })
      .exactOptional(),
    pages: z
      .object({
        type: z
          .literal('pages')
          .meta({ examples: ['pages'] })
          .exactOptional(),
        per_page: z
          .int()
          .meta({ description: 'The number of results per page.', examples: [20] })
          .exactOptional(),
        next: z
          .object({
            starting_after: z
              .string()
              .meta({
                description: 'The cursor value to use for the next page.',
                examples: ['WzQ0MDksNDQwOSxudWxsXQ=='],
              })
              .exactOptional(),
          })
          .meta({ description: 'Cursor for the next page of results.' })
          .exactOptional(),
      })
      .meta({ description: 'Pagination information. `next` is omitted on the last page.' })
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of data connector versions, newest first.' })

export type DataConnectorVersionList = z.infer<typeof DataConnectorVersionListSchema>

export const UpdateDataConnectorVersionRequestSchema = z
  .object({
    note: z
      .string()
      .nullable()
      .meta({
        description:
          'The new note for the version. Sending `null`, an empty string, or a whitespace-only string clears the note.',
        examples: ['Switched to the v2 orders endpoint'],
      }),
  })
  .meta({ description: 'Payload for updating a data connector version.' })

export type UpdateDataConnectorVersionRequest = z.infer<
  typeof UpdateDataConnectorVersionRequestSchema
>

export const DeletedDataConnectorObjectSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'The unique identifier for the data connector.', examples: ['125'] })
      .exactOptional(),
    object: z
      .literal('data_connector')
      .meta({ description: 'The type of object which was deleted.', examples: ['data_connector'] })
      .exactOptional(),
    deleted: z
      .boolean()
      .meta({
        description: 'Whether the data connector was deleted successfully.',
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({ description: 'Response returned when a data connector is deleted.' })

export type DeletedDataConnectorObject = z.infer<typeof DeletedDataConnectorObjectSchema>

export const DataEventSchema = z
  .object({
    type: z
      .literal('event')
      .meta({ description: 'The type of the object', examples: ['event'] })
      .exactOptional(),
    event_name: z
      .string()
      .meta({
        description:
          "The name of the event that occurred. This is presented to your App's admins when filtering and creating segments - a good event name is typically a past tense 'verb-noun' combination, to improve readability, for example `updated-plan`.",
        examples: ['invited-friend'],
      }),
    created_at: z
      .int()
      .meta({
        description: 'The time the event occurred as a UTC Unix timestamp',
        examples: [1671028894],
      }),
    user_id: z
      .string()
      .meta({ description: 'Your identifier for the user.', examples: ['314159'] })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'Your identifier for a lead or a user.',
        examples: ['8a88a590-e1c3-41e2-a502-e0649dbf721c'],
      })
      .exactOptional(),
    intercom_user_id: z
      .string()
      .meta({
        description: 'The Intercom identifier for the user.',
        examples: ['63a0979a5eeebeaf28dd56ba'],
      })
      .exactOptional(),
    email: z
      .string()
      .meta({
        description:
          'An email address for your user. An email should only be used where your application uses email to uniquely identify users.',
        examples: ['frodo.baggins@example.com'],
      })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.union([z.string(), z.int(), z.number(), z.boolean(), z.object({})]))
      .meta({
        description: 'Optional metadata about the event. Values keep the type they were sent with.',
        examples: [{ invite_code: 'ADDAFRIEND' }],
      })
      .exactOptional(),
  })
  .meta({ description: 'Data events are used to notify Intercom of changes to your data.' })

export type DataEvent = z.infer<typeof DataEventSchema>

export const DataEventListSchema = z
  .object({
    type: z
      .literal('event.list')
      .meta({ description: 'The type of the object', examples: ['event.list'] })
      .exactOptional(),
    events: z.array(DataEventSchema).meta({ description: 'A list of data events' }).exactOptional(),
    pages: z
      .object({
        next: z
          .string()
          .meta({
            examples: [
              'https://api.intercom.io/events?per_page=2&before=1389913941064&intercom_user_id=63a0979a5eeebeaf28dd56ba&type=user"',
            ],
          })
          .exactOptional(),
        since: z
          .string()
          .meta({
            examples: [
              'https://api.intercom.io/events?intercom_user_id=63a0979a5eeebeaf28dd56ba&type=user&since=1389913941065',
            ],
          })
          .exactOptional(),
      })
      .meta({ description: 'Pagination' })
      .exactOptional(),
  })
  .meta({ description: 'This will return a list of data events for the App.' })

export type DataEventList = z.infer<typeof DataEventListSchema>

export const DataEventSummaryItemSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'The name of the event', examples: ['placed-order'] })
      .exactOptional(),
    first: z
      .string()
      .meta({
        description: 'The first time the event was sent',
        examples: ['2014-01-16T23:12:21.000+00:00'],
      })
      .exactOptional(),
    last: z
      .string()
      .meta({
        description: 'The last time the event was sent',
        examples: ['2014-01-16T23:12:21.000+00:00 '],
      })
      .exactOptional(),
    count: z
      .int()
      .meta({ description: 'The number of times the event was sent', examples: [1] })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description of the event', examples: ['A user placed an order'] })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'This will return a summary of a data event for the App.' })

export type DataEventSummaryItem = z.infer<typeof DataEventSummaryItemSchema>

export const DataEventSummarySchema = z
  .object({
    type: z
      .literal('event.summary')
      .meta({ description: 'The type of the object', examples: ['event.summary'] })
      .exactOptional(),
    email: z
      .string()
      .meta({ description: 'The email address of the user', examples: ['Sam.Sung@example.com'] })
      .exactOptional(),
    intercom_user_id: z
      .string()
      .meta({
        description: 'The Intercom user ID of the user',
        examples: ['63a0979a5eeebeaf28dd56ba'],
      })
      .exactOptional(),
    user_id: z
      .string()
      .meta({ description: 'The user ID of the user', examples: ['62b997f288e14803c5006932'] })
      .exactOptional(),
    events: z
      .array(DataEventSummaryItemSchema)
      .meta({ description: 'A summary of data events' })
      .exactOptional(),
  })
  .meta({ description: 'This will return a summary of data events for the App.' })

export type DataEventSummary = z.infer<typeof DataEventSummarySchema>

export const DataExportSchema = z
  .object({
    job_identifier: z
      .string()
      .meta({ description: 'The identifier for your job.', examples: ['orzzsbd7hk67xyu'] })
      .exactOptional(),
    status: z
      .enum(['pending', 'in_progress', 'failed', 'completed', 'no_data', 'canceled'])
      .meta({ description: 'The current state of your job.', examples: ['pending'] })
      .exactOptional(),
    download_expires_at: z
      .string()
      .meta({
        description:
          'The time after which you will not be able to access the data, as a Unix timestamp. It is one week from the time the job was created. Empty until the job completes.',
        examples: ['1674917488'],
      })
      .exactOptional(),
    download_url: z
      .string()
      .meta({
        description:
          'The location where you can download your data. Empty until the job completes.',
        examples: ['https://api.intercom.io/download/content/data/orzzsbd7hk67xyu'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The data export API is used to export message delivery and engagement statistics for outbound content (Emails, Posts, Custom Bots, Surveys, Tours, Series, and more) sent in a given timeframe. The exported data includes who received each message, when they received it, and how they engaged with it (opens, clicks, replies, completions, dismissals, unsubscribes, and bounces).',
  })

export type DataExport = z.infer<typeof DataExportSchema>

export const DataExportCsvSchema = z
  .object({
    user_id: z
      .string()
      .meta({ description: 'The user_id of the user who was sent the message.' })
      .exactOptional(),
    user_external_id: z
      .string()
      .meta({ description: 'The external_user_id of the user who was sent the message' })
      .exactOptional(),
    company_id: z
      .string()
      .meta({
        description:
          'The company ID of the user in relation to the message that was sent. Will return -1 if no company is present.',
      })
      .exactOptional(),
    email: z
      .string()
      .meta({ description: 'The users email who was sent the message.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The full name of the user receiving the message' })
      .exactOptional(),
    ruleset_id: z.string().meta({ description: 'The id of the message.' }).exactOptional(),
    content_id: z
      .string()
      .meta({
        description:
          'The specific content that was received. In an A/B test each version has its own Content ID.',
      })
      .exactOptional(),
    content_type: z.string().meta({ description: 'Email, Chat, Post etc.' }).exactOptional(),
    content_title: z
      .string()
      .meta({ description: 'The title of the content you see in your Intercom workspace.' })
      .exactOptional(),
    ruleset_version_id: z
      .string()
      .meta({
        description:
          'As you edit content we record new versions. This ID can help you determine which version of a piece of content that was received.',
      })
      .exactOptional(),
    receipt_id: z
      .string()
      .meta({
        description:
          'ID for this receipt. Will be included with any related stats in other files to identify this specific delivery of a message.',
      })
      .exactOptional(),
    received_at: z
      .int()
      .meta({ description: 'Timestamp for when the receipt was recorded.' })
      .exactOptional(),
    series_id: z
      .string()
      .meta({
        description:
          'The id of the series that this content is part of. Will return -1 if not part of a series.',
      })
      .exactOptional(),
    series_title: z
      .string()
      .meta({ description: 'The title of the series that this content is part of.' })
      .exactOptional(),
    node_id: z
      .string()
      .meta({
        description:
          'The id of the series node that this ruleset is associated with. Each block in a series has a corresponding node_id.',
      })
      .exactOptional(),
    first_reply: z
      .int()
      .meta({
        description:
          "The first time a user replied to this message if the content was able to receive replies. Only events within the export job's requested date range are counted.",
      })
      .exactOptional(),
    first_completion: z
      .int()
      .meta({
        description:
          "The first time a user completed this message if the content was able to be completed e.g. Tours, Surveys. Only events within the export job's requested date range are counted.",
      })
      .exactOptional(),
    first_series_completion: z
      .int()
      .meta({
        description:
          "The first time the series this message was a part of was completed by the user. Only events within the export job's requested date range are counted.",
      })
      .exactOptional(),
    first_series_disengagement: z
      .int()
      .meta({
        description:
          "The first time the series this message was a part of was disengaged by the user. Only events within the export job's requested date range are counted.",
      })
      .exactOptional(),
    first_series_exit: z
      .int()
      .meta({
        description:
          "The first time the series this message was a part of was exited by the user. Only events within the export job's requested date range are counted.",
      })
      .exactOptional(),
    first_goal_success: z
      .int()
      .meta({
        description:
          "The first time the user met this messages associated goal if one exists. Only events within the export job's requested date range are counted.",
      })
      .exactOptional(),
    first_open: z
      .int()
      .meta({
        description:
          "The first time the user opened this message. Only events within the export job's requested date range are counted.",
      })
      .exactOptional(),
    first_click: z
      .int()
      .meta({
        description:
          "The first time the series the user clicked on a link within this message. Only events within the export job's requested date range are counted.",
      })
      .exactOptional(),
    first_dismisall: z
      .int()
      .meta({
        description:
          "The first time the series the user dismissed this message. Only events within the export job's requested date range are counted.",
      })
      .exactOptional(),
    first_unsubscribe: z
      .int()
      .meta({
        description:
          "The first time the user unsubscribed from this message. Only events within the export job's requested date range are counted.",
      })
      .exactOptional(),
    first_hard_bounce: z
      .int()
      .meta({
        description:
          "The first time this message hard bounced for this user. Only events within the export job's requested date range are counted.",
      })
      .exactOptional(),
  })
  .meta({ description: 'A CSV output file' })

export type DataExportCsv = z.infer<typeof DataExportCsvSchema>

export const DeletedArticleObjectSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the article which you provided in the URL.',
        examples: ['6890762'],
      })
      .exactOptional(),
    object: z
      .literal('article')
      .meta({
        description: 'The type of object which was deleted. - article',
        examples: ['article'],
      })
      .exactOptional(),
    deleted: z
      .boolean()
      .meta({
        description: 'Whether the article was deleted successfully or not.',
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({ description: 'Response returned when an object is deleted' })

export type DeletedArticleObject = z.infer<typeof DeletedArticleObjectSchema>

export const DeletedInternalArticleObjectSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'The unique identifier for the internal article which you provided in the URL.',
        examples: ['6890762'],
      })
      .exactOptional(),
    object: z
      .literal('internal_article')
      .meta({
        description: 'The type of object which was deleted. - internal_article',
        examples: ['internal_article'],
      })
      .exactOptional(),
    deleted: z
      .boolean()
      .meta({
        description: 'Whether the internal article was deleted successfully or not.',
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({ description: 'Response returned when an object is deleted' })

export type DeletedInternalArticleObject = z.infer<typeof DeletedInternalArticleObjectSchema>

export const DeletedCollectionObjectSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the collection which you provided in the URL.',
        examples: ['6890762'],
      })
      .exactOptional(),
    object: z
      .literal('collection')
      .meta({
        description: 'The type of object which was deleted. - `collection`',
        examples: ['collection'],
      })
      .exactOptional(),
    deleted: z
      .boolean()
      .meta({
        description: 'Whether the collection was deleted successfully or not.',
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({ description: 'Response returned when an object is deleted' })

export type DeletedCollectionObject = z.infer<typeof DeletedCollectionObjectSchema>

export const DeletedCompanyObjectSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the company which is given by Intercom.',
        examples: ['5b7e8b2f-7a1a-4e6c-8e1b-4f9d4f4c4d4f'],
      })
      .exactOptional(),
    object: z
      .literal('company')
      .meta({
        description: 'The type of object which was deleted. - `company`',
        examples: ['company'],
      })
      .exactOptional(),
    deleted: z
      .boolean()
      .meta({
        description: 'Always `true`. The contacts are detached after the response is sent.',
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({ description: 'Response returned when an object is deleted' })

export type DeletedCompanyObject = z.infer<typeof DeletedCompanyObjectSchema>

export const DeletedObjectSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the news item which you provided in the URL.',
        examples: ['6890762'],
      })
      .exactOptional(),
    object: z
      .literal('news-item')
      .meta({
        description: 'The type of object which was deleted - news-item.',
        examples: ['news-item'],
      })
      .exactOptional(),
    deleted: z
      .boolean()
      .meta({
        description: 'Whether the news item was deleted successfully or not.',
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({ description: 'Response returned when an object is deleted' })

export type DeletedObject = z.infer<typeof DeletedObjectSchema>

export const DeletedNoteObjectSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the note which you provided in the URL.',
        examples: ['34'],
      })
      .exactOptional(),
    type: z
      .literal('note')
      .meta({ description: 'The type of object which was deleted. - `note`', examples: ['note'] })
      .exactOptional(),
    deleted: z
      .boolean()
      .meta({ description: 'Whether the note was deleted successfully or not.', examples: [true] })
      .exactOptional(),
  })
  .meta({ description: 'Response returned when an object is deleted' })

export type DeletedNoteObject = z.infer<typeof DeletedNoteObjectSchema>

export const DetachContactFromConversationRequestSchema = z.object({
  admin_id: z
    .string()
    .meta({
      description: 'The `id` of the admin who is performing the action.',
      examples: ['5017690'],
    }),
})

export type DetachContactFromConversationRequest = z.infer<
  typeof DetachContactFromConversationRequestSchema
>

export const EmailSettingSchema = z
  .object({
    type: z
      .string()
      .meta({ description: 'The type of object', examples: ['email_setting'] })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'Unique email setting identifier', examples: ['10'] })
      .exactOptional(),
    email: z
      .string()
      .meta({ description: 'Full sender email address', examples: ['support@company.com'] })
      .exactOptional(),
    verified: z
      .boolean()
      .meta({ description: 'Whether the email address has been verified', examples: [true] })
      .exactOptional(),
    domain: z
      .string()
      .meta({ description: 'Domain portion of the email address', examples: ['company.com'] })
      .exactOptional(),
    brand_id: z
      .string()
      .meta({ description: 'Associated brand identifier', examples: ['10'] })
      .exactOptional(),
    forwarding_enabled: z
      .boolean()
      .meta({ description: 'Whether email forwarding is active', examples: [true] })
      .exactOptional(),
    forwarded_email_last_received_at: z
      .int()
      .nullable()
      .meta({
        description: 'Unix timestamp of last forwarded email received (null if never)',
        examples: [1710498600],
      })
      .exactOptional(),
    created_at: z
      .int()
      .meta({ description: 'Unix timestamp of creation', examples: [1692530400] })
      .exactOptional(),
    updated_at: z
      .int()
      .meta({ description: 'Unix timestamp of last modification', examples: [1710498600] })
      .exactOptional(),
  })
  .meta({ description: 'Represents a sender email address configuration' })

export type EmailSetting = z.infer<typeof EmailSettingSchema>

export const EmailListSchema = z
  .object({
    type: z
      .string()
      .meta({ description: 'The type of object', examples: ['list'] })
      .exactOptional(),
    data: z.array(EmailSettingSchema).exactOptional(),
  })
  .meta({ description: 'A list of email settings' })

export type EmailList = z.infer<typeof EmailListSchema>

export const ErrorSchema = z
  .object({
    type: z.string().meta({ description: 'The type is error.list', examples: ['error.list'] }),
    request_id: z
      .uuid()
      .nullable()
      .meta({ description: '', examples: ['f93ecfa8-d08a-4325-8694-89aeb89c8f85'] })
      .exactOptional(),
    errors: z
      .array(
        z.object({
          code: z
            .union([z.string(), z.int()])
            .meta({
              description:
                'A string indicating the kind of error, used to further qualify the HTTP response code. A few request validation errors send an HTTP status code as an integer here instead, for example `422`.',
              examples: ['unauthorized'],
            }),
          message: z
            .string()
            .nullable()
            .meta({
              description: 'Optional. Human readable description of the error.',
              examples: ['Access Token Invalid'],
            })
            .exactOptional(),
          data: z
            .any()
            .nullable()
            .meta({
              description:
                'Optional. Extra detail about the error, for example `required_permissions` on a 403 `action_forbidden` error.',
              examples: [{ required_permissions: ['read_conversations'] }],
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'An array of one or more error objects' }),
  })
  .meta({
    description:
      'The API will return an Error List for a failed request, which will contain one or more Error objects.',
  })

export type Error = z.infer<typeof ErrorSchema>

export const ExternalPageSchema = z
  .object({
    type: z
      .literal('external_page')
      .default('external_page')
      .meta({ description: 'Always external_page', examples: ['external_page'] }),
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the external page which is given by Intercom.',
        examples: ['1234'],
      }),
    title: z
      .string()
      .meta({
        description: 'The title of the external page.',
        examples: ['Getting started with...'],
      }),
    html: z
      .string()
      .meta({
        description: 'The body of the external page in HTML.',
        examples: ['<p>Hello world!</p>'],
      }),
    url: z
      .string()
      .meta({
        description:
          'The URL of the external page. This will be used by Fin to link end users to the page it based its answer on.',
        examples: ['https://help.example.com/en/articles/1234-getting-started'],
      })
      .exactOptional(),
    ai_agent_availability: z
      .boolean()
      .meta({
        description: 'Whether the external page should be used to answer questions by AI Agent.',
        examples: [true],
      }),
    ai_copilot_availability: z
      .boolean()
      .meta({
        description: 'Whether the external page should be used to answer questions by AI Copilot.',
        examples: [true],
      }),
    ai_sales_agent_availability: z
      .boolean()
      .meta({
        description:
          'Whether the external page should be used to answer questions by AI Sales Agent.',
        examples: [true],
      })
      .exactOptional(),
    fin_availability: z
      .boolean()
      .meta({
        description: 'Deprecated. Use ai_agent_availability and ai_copilot_availability instead.',
        examples: [true],
      })
      .exactOptional(),
    locale: z
      .string()
      .meta({
        description: 'The language code of the external page, for example `en` or `fr`.',
        examples: ['en'],
      }),
    source_id: z
      .int()
      .meta({
        description:
          'The unique identifier for the source of the external page which was given by Intercom. Every external page must be associated with a Content Import Source which represents the place it comes from and from which it inherits a default audience (configured in the UI). For a new source, make a POST request to the Content Import Source endpoint and an ID for the source will be returned in the response.',
        examples: [1234],
      }),
    external_id: z
      .string()
      .meta({
        description:
          'The identifier for the external page which was given by the source. Must be unique for the source.',
        examples: ['5678'],
      }),
    audience_ids: z
      .array(z.int())
      .meta({
        description:
          'The list of audience IDs that this external page is targeted to for Fin AI Agent. Empty when the external page has no audience targeting.',
        examples: [[1, 2]],
      })
      .exactOptional(),
    created_at: z
      .int()
      .meta({
        description: 'The time when the external page was created.',
        examples: [1672928359],
      }),
    updated_at: z
      .int()
      .meta({
        description: 'The time when the external page was last updated.',
        examples: [1672928610],
      }),
    last_ingested_at: z
      .int()
      .meta({
        description: 'The time when the external page was last ingested.',
        examples: [1672928610],
      }),
    tags: TagsSchema.meta({
      description: 'The tags applied to the external page.',
    }).exactOptional(),
  })
  .meta({ description: 'External pages that you have added to your Fin Content Library.' })

export type ExternalPage = z.infer<typeof ExternalPageSchema>

export const ExternalPagesListSchema = z
  .object({
    type: z
      .literal('list')
      .meta({ description: 'The type of the object - `list`.', examples: ['list'] })
      .exactOptional(),
    pages: PagesLinkSchema.exactOptional(),
    total_count: z
      .int()
      .meta({ description: 'A count of the total number of external pages.', examples: [1] })
      .exactOptional(),
    data: z
      .array(ExternalPageSchema)
      .meta({ description: 'An array of External Page objects' })
      .exactOptional(),
  })
  .meta({ description: 'This will return a list of external pages for the App.' })

export type ExternalPagesList = z.infer<typeof ExternalPagesListSchema>

export const FinAgentMessageSchema = z
  .object({
    author: z
      .enum(['user', 'agent', 'fin'])
      .meta({
        description:
          'The author that created the message. In `conversation_metadata.history`, only `user` and `agent` are accepted.',
        examples: ['user'],
      }),
    body: z
      .string()
      .meta({
        description:
          "The body of the message. Accepts both plain text and HTML format.\nFor the message you send to Fin, this is the user's message. For an `agent` item in `conversation_metadata.history`, it is the agent's message.\nFin's response is returned in the format set by `response_format` (HTML by default).\n",
        examples: ['How can I see my account details?'],
      }),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The timestamp when the message was created.\nUsed to deduplicate messages sent within a 5 minute window.\nIdeally should include milliseconds for higher precision.\nSend `timestamp` or `timestamp_ms`; at least one is required. If you send both, `timestamp_ms` is used.\nOn the top-level `message`, sending neither fails with a 422 error (`message: timestamp_ms is required`). In `conversation_metadata.history`, an item with neither causes the whole history to be ignored.\n',
        examples: ['2025-01-24T10:01:20.000Z'],
      })
      .exactOptional(),
    timestamp_ms: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The timestamp when the message was created, with millisecond precision.\nAccepted in place of `timestamp` when you send a message, and also present in webhook event responses (fin_replied). At least one of `timestamp` or `timestamp_ms` is required.\n',
        examples: ['2025-01-24T10:01:20.456Z'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A message exchanged within a Fin Agent conversation.' })

export type FinAgentMessage = z.infer<typeof FinAgentMessageSchema>

export const FinAgentUserSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'The ID of the user. This value will be used to uniquely identify the user\nduring a conversation with Fin. Maps to the user_id field on the Intercom User object.\n',
        examples: ['123456'],
      }),
    name: z
      .string()
      .meta({ description: 'The name of the user.', examples: ['John Doe'] })
      .exactOptional(),
    email: z
      .email()
      .meta({ description: 'The email of the user.', examples: ['john.doe@example.com'] })
      .exactOptional(),
    attributes: z
      .any()
      .meta({
        description:
          'A hash of attributes associated with the user.\nAttributes can be used by Fin to target content and responses.\nLimit to 10 attributes.\n',
        examples: [{ plan_type: 'Pro', subscription_status: 'active' }],
      })
      .exactOptional(),
  })
  .meta({ description: 'A user object representing the user in a Fin Agent conversation.' })

export type FinAgentUser = z.infer<typeof FinAgentUserSchema>

export const FinAgentAttachmentSchema = z
  .object({
    type: z
      .enum(['url', 'file'])
      .meta({ description: 'The type of attachment.', examples: ['url'] }),
    url: z
      .url()
      .meta({
        description:
          "The URL of the attachment. Required when type is 'url'. Must be publicly accessible.",
        examples: ['https://example.com/document.pdf'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: "The name of the file. Required when type is 'file'.",
        examples: ['screenshot.png'],
      })
      .exactOptional(),
    content_type: z
      .string()
      .meta({
        description: "The MIME type of the file. Required when type is 'file'.",
        examples: ['image/png'],
      })
      .exactOptional(),
    data: z
      .string()
      .meta({
        description: "Base64-encoded file data. Required when type is 'file'.",
        examples: ['iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk...'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An attachment object representing a file or URL attachment included with a message.\nAttachments can be used to provide additional context to Fin.\nMaximum of 10 attachments per request.\n',
  })

export type FinAgentAttachment = z.infer<typeof FinAgentAttachmentSchema>

export const FinAgentConversationMetadataSchema = z
  .object({
    history: z
      .array(FinAgentMessageSchema)
      .max(10)
      .meta({
        description:
          'An array of previous messages in the conversation before Fin is initialized.\nThis data provides context to Fin and helps generate a better answer.\nLimit to the last 10 messages.\nOnly `user` and `agent` authors are accepted. If any item is invalid, for example it has no `timestamp` or `timestamp_ms`, or has another author, the whole history is ignored.\n',
      })
      .exactOptional(),
    attributes: z
      .any()
      .meta({
        description:
          'A hash of attributes associated with the conversation.\nThese attributes can be used by Fin to provide more contextual responses.\nLimit to 20 attributes.\n',
        examples: [{ priority_level: 'high', department: 'sales' }],
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata about the conversation, including history and attributes.' })

export type FinAgentConversationMetadata = z.infer<typeof FinAgentConversationMetadataSchema>

export const FinAgentAttributeErrorsSchema = z
  .object({
    user: z
      .object({
        attributes: z
          .record(z.string(), z.string())
          .meta({
            description: 'Map of user attribute names to error messages.',
            examples: [{ invalid_attr: "User attribute 'invalid_attr' does not exist" }],
          })
          .exactOptional(),
      })
      .meta({ description: 'User-related attribute errors.' })
      .exactOptional(),
    conversation: z
      .object({
        attributes: z
          .record(z.string(), z.string())
          .meta({
            description: 'Map of conversation attribute names to error messages.',
            examples: [{ bad_attr: "Conversation attribute 'bad_attr' does not exist" }],
          })
          .exactOptional(),
      })
      .meta({ description: 'Conversation-related attribute errors.' })
      .exactOptional(),
  })
  .meta({
    description: 'Contains error details if any user or conversation attribute updates failed.',
  })

export type FinAgentAttributeErrors = z.infer<typeof FinAgentAttributeErrorsSchema>

export const FinAgentStatusUpdatedEventSchema = z
  .object({
    event_name: z
      .literal('fin_status_updated')
      .meta({ description: 'The name of the event.', examples: ['fin_status_updated'] }),
    conversation_id: z
      .string()
      .meta({ description: 'The ID of the conversation.', examples: ['123456'] }),
    user_id: z.string().meta({ description: 'The ID of the user.', examples: ['7891'] }),
    status: z
      .enum(['thinking', 'awaiting_user_reply', 'escalated', 'resolved', 'complete'])
      .meta({
        description:
          "Fin's current status.\n- thinking: Fin has started running a procedure. Not sent on every turn\n- awaiting_user_reply: Fin has finished replying and is waiting for the user to respond\n- escalated: The conversation has been escalated to a human\n- resolved: The user's query has been resolved\n- complete: Fin has completed its workflow. When CSAT is enabled a csat_requested event may follow\n",
        examples: ['escalated'],
      }),
    reason: z
      .string()
      .meta({
        description:
          'Optional. A human-readable explanation of why the conversation was escalated.\nOnly present when status is \'escalated\'.\n\nWhen you escalate deterministically with `/fin/escalate`, the reason is always\n"Escalation requested via API".\n\nThe following reasons apply to Fin-decided escalations when Fin owns the\nconversation (`/fin/start`, `/fin/procedures/{procedure_id}/run`, and\n`/fin/reply` on a conversation that was started that way). `/fin/ask` can\nreport any of them, because escalation rules still apply and the conversation\ncan still be routed to a team or finish without resolution. On an Ask,\n"Escalation requested by user" normally only follows an escalation rule match.\n- "Escalation requested by user"\n- "Escalation rule: {rule_name}"\n- "Escalation rule matched"\n- "Routed to team"\n- "Conversation finished without resolution"\n\n"Escalation requested by user" is sent whenever Fin decides to hand over, not\nonly when the user asks for a human, for example on a procedure handoff or a\ncustom answer handover. It also follows an escalation rule match, as a second\n`escalated` event after the rule\'s reason. While a procedure is running, every\nescalation Fin decides on reports it.\n',
        examples: ['Escalation requested via API'],
      })
      .exactOptional(),
    created_at_ms: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp the event was created at, with millisecond precision.',
        examples: ['2025-01-24T10:00:00.123Z'],
      }),
  })
  .meta({
    description:
      "Event fired when Fin's status changes during a conversation.\nDelivered via webhooks. Fin will report its status to the client via this event.\n",
  })

export type FinAgentStatusUpdatedEvent = z.infer<typeof FinAgentStatusUpdatedEventSchema>

export const FinAgentRepliedEventSchema = z
  .object({
    event_name: z
      .literal('fin_replied')
      .meta({ description: 'The name of the event.', examples: ['fin_replied'] }),
    conversation_id: z
      .string()
      .meta({ description: 'The ID of the conversation.', examples: ['123456'] }),
    user_id: z.string().meta({ description: 'The ID of the user.', examples: ['7891'] }),
    message: z
      .object({
        id: z
          .string()
          .meta({ description: 'A unique identifier for this message.', examples: ['98765'] })
          .exactOptional(),
        author: z
          .literal('fin')
          .meta({
            description: "The author of the message (always 'fin' for this event).",
            examples: ['fin'],
          }),
        body: z
          .string()
          .meta({
            description:
              "The body of Fin's response, in the format given by `format` (HTML by default).",
            examples: [
              '<p>You can see your account details by clicking on the <em>Account</em> tab in the top right corner of the screen.</p>',
            ],
          }),
        format: z
          .enum(['html', 'markdown'])
          .meta({
            description:
              'Present only when the request set `response_format` to `markdown`. `markdown` when Fin converted the reply to Markdown, or `html` if it could not convert the reply and sent HTML instead. When absent, `body` is HTML.',
          })
          .exactOptional(),
        timestamp_ms: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The timestamp the message was created at, with millisecond precision.',
            examples: ['2025-01-24T09:01:00.456Z'],
          }),
        sources: z
          .array(
            z.object({
              title: z
                .string()
                .meta({
                  description: 'The title of the source.',
                  examples: ['Managing your account'],
                }),
              type: z
                .enum(['article', 'external'])
                .meta({
                  description: 'Whether the source is an Intercom article or external content.',
                  examples: ['article'],
                }),
              url: z
                .string()
                .meta({
                  description: 'The URL of the source.',
                  examples: ['https://www.example.com/help/en/articles/1-managing-your-account'],
                }),
            }),
          )
          .meta({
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
          })
          .exactOptional(),
      })
      .meta({ description: "Fin's answer to the user's query." }),
    status: z
      .enum(['replying', 'awaiting_user_reply', 'complete'])
      .meta({
        description:
          "Fin's current status.\n- replying: Intermediate reply part; more parts may follow\n- awaiting_user_reply: Legacy status; instead use the fin_status_updated event with 'awaiting_user_reply', which fires once Fin's reply is done\n- complete: Fin's reply is final and no user reply is expected. Sent for one-shot Ask replies only\n",
        examples: ['replying'],
      }),
    created_at_ms: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp the event was created at, with millisecond precision.',
        examples: ['2025-01-24T10:00:00.123Z'],
      }),
  })
  .meta({
    description:
      "Event fired when Fin replies to a user.\nDelivered via webhooks. The content of the response will be contained in the message object.\nIntermediate replies have status 'replying'; a separate fin_status_updated event with 'awaiting_user_reply' fires once Fin's reply is done.\n",
  })

export type FinAgentRepliedEvent = z.infer<typeof FinAgentRepliedEventSchema>

export const FinAgentCsatRequestedEventSchema = z
  .object({
    event_name: z
      .literal('csat_requested')
      .meta({ description: 'The name of the event.', examples: ['csat_requested'] }),
    conversation_id: z
      .string()
      .meta({ description: 'The ID of the conversation.', examples: ['123456'] }),
    user_id: z.string().meta({ description: 'The ID of the user.', examples: ['7891'] }),
    csat: z
      .object({
        options: z
          .array(
            z.object({
              key: z
                .enum(['terrible', 'bad', 'ok', 'good', 'amazing'])
                .meta({
                  description: "The stable key to send back as 'rating' on POST /fin/csat.",
                  examples: ['amazing'],
                }),
              emoji: z
                .string()
                .meta({ description: 'The emoji representing this rating.', examples: ['🤩'] }),
              label: z
                .string()
                .meta({
                  description:
                    "The human-readable label for this rating, localised to the conversation's\ndetected language. Distinct from 'key' — display the label, but send back\nthe key.\n",
                  examples: ['Amazing'],
                }),
            }),
          )
          .meta({
            description: 'The ordered rating options to show the user.',
            examples: [
              [
                { key: 'good', emoji: '😃', label: 'Great' },
                { key: 'amazing', emoji: '🤩', label: 'Amazing' },
              ],
            ],
          }),
      })
      .meta({
        description: 'The rating survey to present to the user.',
        examples: [
          {
            options: [
              { key: 'good', emoji: '😃', label: 'Great' },
              { key: 'amazing', emoji: '🤩', label: 'Amazing' },
            ],
          },
        ],
      }),
    created_at_ms: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp the event was created at, with millisecond precision.',
        examples: ['2025-01-24T10:00:00.123Z'],
      }),
  })
  .meta({
    description:
      "Event fired when Fin asks the user to rate the conversation.\nDelivered via webhooks. Carries the rating options to present to the user; submit\nthe user's choice with POST /fin/csat. Unlike the reply events it has no message — a\nrating survey is a set of options to choose from, not readable text.\n",
  })

export type FinAgentCsatRequestedEvent = z.infer<typeof FinAgentCsatRequestedEventSchema>

export const TeammateReferenceSchema = z
  .object({
    type: z
      .enum(['admin', 'team', 'bot'])
      .meta({ description: 'The type of teammate', examples: ['admin'] }),
    id: z.int().meta({ description: 'The unique identifier of the teammate', examples: [123] }),
    name: z
      .string()
      .meta({ description: 'The display name of the teammate', examples: ['Jane Example'] }),
    email: z
      .email()
      .nullable()
      .meta({
        description: 'The email address of the teammate (optional for teams/bots)',
        examples: ['jane@example.com'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A reference to a teammate' })

export type TeammateReference = z.infer<typeof TeammateReferenceSchema>

export const HandlingEventSchema = z
  .object({
    teammate: TeammateReferenceSchema,
    type: z
      .enum(['paused', 'resumed'])
      .meta({ description: 'The type of handling event', examples: ['paused'] }),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO8601 timestamp when the event occurred',
        examples: ['2026-01-09T09:00:00Z'],
      }),
    reason: z
      .string()
      .nullable()
      .meta({
        description: 'Optional reason for the event (e.g., "Paused", "Away")',
        examples: ['Paused'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A pause or resume event for a conversation' })

export type HandlingEvent = z.infer<typeof HandlingEventSchema>

export const HandlingEventListSchema = z
  .object({
    handling_events: z
      .array(HandlingEventSchema)
      .meta({ description: 'Array of handling events' })
      .exactOptional(),
  })
  .meta({ description: 'A list of handling events for a conversation' })

export type HandlingEventList = z.infer<typeof HandlingEventListSchema>

export const HitlEventSchema = z
  .object({
    hitl_cycle_id: z
      .string()
      .meta({
        description:
          'Identifies the consultation this event belongs to. The same on every event of one consultation, so it is not unique per event.',
        examples: ['3f2a91c4-8e77-4d61-9a2b-0c5d7e1f4a80'],
      })
      .exactOptional(),
    event_type: z
      .enum([
        'fin_consultation_started',
        'fin_draft_proposed',
        'fin_teammate_input_received',
        'fin_draft_revised',
        'fin_consultation_finished',
      ])
      .meta({ description: 'What happened.', examples: ['fin_consultation_started'] })
      .exactOptional(),
    conversation_part_id: z
      .string()
      .nullable()
      .meta({
        description: 'The conversation part this event relates to, where one exists.',
        examples: ['4471002'],
      })
      .exactOptional(),
    rule_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The escalation rule that triggered the consultation, as recorded when it began. Null if no rule triggered it.',
        examples: ['88'],
      })
      .exactOptional(),
    rule_name: z
      .string()
      .nullable()
      .meta({
        description:
          "The rule's name as recorded when the consultation began, which may differ from its current name.",
        examples: ['Refunds over $100'],
      })
      .exactOptional(),
    created_at: z
      .int()
      .meta({
        description:
          'Unix timestamp for when the event occurred. Approximate on `fin_draft_proposed`.',
        examples: [1767225600],
      })
      .exactOptional(),
    data: z
      .object({
        channel: z
          .enum(['email', 'chat', 'voice', 'unknown'])
          .meta({
            description: 'The channel the conversation was on when Fin consulted a teammate.',
            examples: ['email'],
          })
          .exactOptional(),
        rule_threshold_percent: z
          .int()
          .nullable()
          .meta({
            description: 'The confidence threshold the rule required, as a percentage.',
            examples: [60],
          })
          .exactOptional(),
        confidence_percent: z
          .int()
          .nullable()
          .meta({
            description:
              'How confident Fin was in its answer, as a percentage. Compare against `rule_threshold_percent`.',
            examples: [42],
          })
          .exactOptional(),
        sharp_ask: z
          .string()
          .nullable()
          .meta({
            description: 'The question Fin put to the teammate.',
            examples: ['How long do refunds take?'],
          })
          .exactOptional(),
        ask_rationale: z
          .string()
          .nullable()
          .meta({
            description: 'Why Fin needed to ask.',
            examples: ['No article covers refund timelines.'],
          })
          .exactOptional(),
        issue_summary: z
          .string()
          .nullable()
          .meta({
            description: "Fin's summary of what the customer needs.",
            examples: ['Customer chasing a refund.'],
          })
          .exactOptional(),
        customer_question: z
          .string()
          .nullable()
          .meta({
            description: "The customer's message that prompted the consultation.",
            examples: ['Where is my refund?'],
          })
          .exactOptional(),
        draft: z
          .string()
          .nullable()
          .meta({
            description: 'The reply Fin proposed to the teammate.',
            examples: ['Refunds are processed within 30 days.'],
          })
          .exactOptional(),
        round_index: z
          .int()
          .meta({
            description: 'Which round of teammate feedback this event belongs to, starting at 1.',
            examples: [1],
          })
          .exactOptional(),
        teammate_input: z
          .string()
          .nullable()
          .meta({
            description: 'The feedback the teammate gave Fin.',
            examples: ['Tell them 5 business days.'],
          })
          .exactOptional(),
        reviewer_admin_id: z
          .string()
          .nullable()
          .meta({
            description:
              'The teammate involved in this event — who gave the feedback, or who approved the draft or took over.',
            examples: ['4001'],
          })
          .exactOptional(),
        regeneration_outcome: z
          .string()
          .nullable()
          .meta({
            description:
              'How Fin responded to the feedback. `answer` means it produced a revised draft, and is the only value accompanied by a `fin_draft_revised` event. `no_answer` means it had nothing to send, `failed` that regeneration failed, `consult_teammate` that it asked the teammate again, and `pending` that the consultation ended before Fin responded.',
            examples: ['answer'],
          })
          .exactOptional(),
        revised_draft: z
          .string()
          .nullable()
          .meta({
            description: "The reply Fin produced after the teammate's feedback.",
            examples: ['Refunds take 5 business days.'],
          })
          .exactOptional(),
        outcome: z
          .enum(['approved', 'taken_over', 'timed_out_sent', 'timed_out_escalated', 'superseded'])
          .meta({ description: 'How the consultation ended.', examples: ['approved'] })
          .exactOptional(),
        approved_draft_type: z
          .enum(['original', 'revised'])
          .nullable()
          .meta({
            description:
              "Whether the teammate approved Fin's original draft or the one it revised after their feedback.",
            examples: ['revised'],
          })
          .exactOptional(),
        final_draft: z
          .string()
          .nullable()
          .meta({
            description: 'The reply as it stood when the consultation ended.',
            examples: ['Refunds take 5 business days.'],
          })
          .exactOptional(),
        sent_text: z
          .string()
          .nullable()
          .meta({
            description: 'What was sent to the customer. Null when nothing was sent.',
            examples: ['Refunds take 5 business days.'],
          })
          .exactOptional(),
        duration_seconds: z
          .int()
          .nullable()
          .meta({ description: 'How long the consultation took, in seconds.', examples: [180] })
          .exactOptional(),
        rounds_count: z
          .int()
          .meta({
            description:
              'How many rounds of teammate feedback the consultation had. Only the ten most recent are returned as events, so this can exceed the number of `fin_teammate_input_received` events.',
            examples: [1],
          })
          .exactOptional(),
        payload_truncated: z
          .boolean()
          .meta({
            description:
              'Whether any text on this consultation was too long to store in full and was cut.',
            examples: [false],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Fields specific to this event. Which are present depends on `event_type` — see the endpoint description for the full mapping.\n',
      })
      .exactOptional(),
  })
  .meta({
    description: 'A single event in a Fin human-in-the-loop consultation on a conversation.',
  })

export type HitlEvent = z.infer<typeof HitlEventSchema>

export const HitlEventListSchema = z
  .object({
    type: z
      .literal('list')
      .meta({ description: 'The type of the object.', examples: ['list'] })
      .exactOptional(),
    data: z
      .array(HitlEventSchema)
      .meta({ description: 'An array of HITL event objects.' })
      .exactOptional(),
  })
  .meta({ description: 'A list of human-in-the-loop events for a conversation, oldest first.' })

export type HitlEventList = z.infer<typeof HitlEventListSchema>

export const SideConversationSummarySchema = z
  .object({
    side_conversation_id: z
      .string()
      .meta({ description: 'The unique identifier for the side conversation.', examples: ['456'] })
      .exactOptional(),
    conversation_parts: z
      .array(ConversationPartSchema)
      .meta({ description: 'The conversation parts (messages) in this side conversation.' })
      .exactOptional(),
    total_count: z
      .int()
      .meta({
        description: 'The total number of conversation parts in this side conversation.',
        examples: [1],
      })
      .exactOptional(),
  })
  .meta({ description: 'A side conversation with its conversation parts.' })

export type SideConversationSummary = z.infer<typeof SideConversationSummarySchema>

export const SideConversationListSchema = z
  .object({
    type: z
      .literal('side_conversation.list')
      .meta({
        description: 'The type of the response object.',
        examples: ['side_conversation.list'],
      })
      .exactOptional(),
    side_conversations: z
      .array(SideConversationSummarySchema)
      .meta({ description: 'An array of side conversation objects.' })
      .exactOptional(),
    total_count: z
      .int()
      .meta({ description: 'The total number of side conversations.', examples: [1] })
      .exactOptional(),
    pages: z
      .object({
        type: z
          .literal('pages')
          .meta({ examples: ['pages'] })
          .exactOptional(),
        page: z
          .int()
          .meta({ description: 'The current page number.', examples: [1] })
          .exactOptional(),
        per_page: z
          .int()
          .meta({ description: 'The number of results per page.', examples: [25] })
          .exactOptional(),
        total_pages: z
          .int()
          .meta({ description: 'The total number of pages.', examples: [1] })
          .exactOptional(),
      })
      .meta({ description: 'Pagination metadata.' })
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of side conversations for a conversation.' })

export type SideConversationList = z.infer<typeof SideConversationListSchema>

export const HelpCenterSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the Help Center which is given by Intercom.',
        examples: ['123'],
      })
      .exactOptional(),
    workspace_id: z
      .string()
      .meta({
        description: 'The id of the workspace which the Help Center belongs to.',
        examples: ['hfi1bx4l'],
      })
      .exactOptional(),
    created_at: z
      .int()
      .meta({ description: 'The time when the Help Center was created.', examples: [1672928359] })
      .exactOptional(),
    updated_at: z
      .int()
      .meta({
        description: 'The time when the Help Center was last updated.',
        examples: [1672928610],
      })
      .exactOptional(),
    identifier: z
      .string()
      .meta({
        description:
          'The identifier of the Help Center. This is used in the URL of the Help Center.',
        examples: ['intercom'],
      })
      .exactOptional(),
    website_turned_on: z
      .boolean()
      .meta({
        description:
          'Whether the Help Center is turned on or not. This is controlled in your Help Center settings.',
        examples: [true],
      })
      .exactOptional(),
    display_name: z
      .string()
      .meta({
        description: 'The display name of the Help Center only seen by teammates.',
        examples: ['Intercom Help Center'],
      })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description:
          'The URL for the help center, if you have a custom domain then this will show the URL using the custom domain.',
        examples: ['https://help.mycompany.com'],
      })
      .exactOptional(),
    custom_domain: z
      .string()
      .nullable()
      .meta({
        description: 'Custom domain configured for the help center',
        examples: ['help.mycompany.com'],
      })
      .exactOptional(),
    default: z
      .boolean()
      .meta({
        description: 'Whether this help center is the default for the workspace.',
        examples: [false],
      })
      .exactOptional(),
    locales: z
      .array(z.string())
      .meta({
        description: 'The locales in which the help center is available.',
        examples: [['en', 'fr']],
      })
      .exactOptional(),
  })
  .meta({ description: 'Help Centers contain collections' })

export type HelpCenter = z.infer<typeof HelpCenterSchema>

export const HelpCenterListSchema = z
  .object({
    type: z
      .literal('list')
      .meta({ description: 'The type of the object - `list`.', examples: ['list'] })
      .exactOptional(),
    data: z
      .array(HelpCenterSchema)
      .meta({ description: 'An array of Help Center objects' })
      .exactOptional(),
  })
  .meta({ description: 'A list of Help Centers belonging to the App' })

export type HelpCenterList = z.infer<typeof HelpCenterListSchema>

export const JobsSchema = z
  .object({
    type: z.literal('job').meta({ description: 'The type of the object' }).exactOptional(),
    id: z
      .string()
      .meta({
        description: "The id of the job that's currently being processed or has completed.",
        examples: ['20'],
      }),
    url: z
      .string()
      .meta({
        description: 'API endpoint URL to check the job status.',
        examples: ['https://api.intercom.io/jobs/status/20'],
      })
      .exactOptional(),
    status: z
      .enum(['pending', 'success', 'failed'])
      .meta({ description: 'The status of the job execution.' })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({
        description: 'The type of resource created during job execution.',
        examples: ['ticket'],
      })
      .exactOptional(),
    resource_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The id of the resource created during job execution (e.g. ticket id). Only set once the job has succeeded.',
        examples: ['123'],
      })
      .exactOptional(),
    resource_url: z
      .string()
      .nullable()
      .meta({
        description:
          'The url of the resource created during job execution. Use this url to fetch the resource. Only set once the job has succeeded.',
        examples: ['https://api.intercom.io/tickets/123'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Jobs are tasks that are processed asynchronously by the Intercom system after being enqueued via the API. This allows for efficient handling of operations that may take time to complete, such as data imports or exports. You can check the status of your jobs to monitor their progress and ensure they are completed successfully.',
  })

export type Jobs = z.infer<typeof JobsSchema>

export const IpAllowlistSchema = z
  .object({
    type: z
      .string()
      .meta({
        description: "String representing the object's type. Always has the value `ip_allowlist`.",
        examples: ['ip_allowlist'],
      })
      .exactOptional(),
    enabled: z
      .boolean()
      .meta({
        description: 'Whether the IP allowlist is enabled for the workspace.',
        examples: [true],
      })
      .exactOptional(),
    ip_allowlist: z
      .array(z.string())
      .meta({
        description:
          'List of allowed IP addresses and/or IP ranges in CIDR notation.\nExamples:\n- Single IP: `192.168.0.1`\n- IP range: `192.168.0.1/24` (allows 192.168.0.0 - 192.168.0.255)\n',
        examples: [['192.168.1.0/24', '10.0.0.1']],
      })
      .exactOptional(),
  })
  .meta({ description: 'IP allowlist settings for the workspace.' })

export type IpAllowlist = z.infer<typeof IpAllowlistSchema>

export const IntercomVersionSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'Intercom API version.</br>If you omit the header, the API uses the version set in your app package, and 1.0 if none is set.',
    examples: ['2.17'],
  })

export type IntercomVersion = z.infer<typeof IntercomVersionSchema>

export const MacroSchema = z
  .object({
    type: z
      .literal('macro')
      .meta({
        description: "String representing the object's type. Always has the value `macro`.",
        examples: ['macro'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The unique identifier for the macro.', examples: ['123'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the macro.', examples: ['Order Status Update'] })
      .exactOptional(),
    body: z
      .string()
      .meta({
        description:
          'The body of the macro in HTML format with placeholders transformed to XML-like format.',
        examples: ['<p>Hi <attribute key="user.name" default="there"/>, your order is ready!</p>'],
      })
      .exactOptional(),
    body_text: z
      .string()
      .meta({
        description:
          'The plain text version of the macro body with original Intercom placeholder format.',
        examples: ['Hi {{user.name|fallback:"there"}}, your order is ready!'],
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time the macro was created in ISO 8601 format.',
        examples: ['2025-07-17T11:18:08.000Z'],
      })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time the macro was last updated in ISO 8601 format.',
        examples: ['2025-07-17T15:30:24.000Z'],
      })
      .exactOptional(),
    visible_to: z
      .enum(['everyone', 'specific_teams'])
      .meta({ description: 'Who can view this macro.', examples: ['everyone'] })
      .exactOptional(),
    visible_to_team_ids: z
      .array(z.string())
      .meta({
        description:
          'The team IDs that can view this macro when visible_to is set to specific_teams.',
        examples: [['456', '789']],
      })
      .exactOptional(),
    available_on: z
      .array(z.enum(['inbox', 'messenger']))
      .meta({
        description: 'Where the macro is available for use.',
        examples: [['inbox', 'messenger']],
      })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'A macro is a pre-defined response template (saved reply) that can be used to quickly reply to conversations.',
  })

export type Macro = z.infer<typeof MacroSchema>

export const MacroListSchema = z
  .object({
    type: z
      .literal('list')
      .meta({ description: 'Always list', examples: ['list'] })
      .exactOptional(),
    data: z.array(MacroSchema).meta({ description: 'The list of macro objects' }).exactOptional(),
    pages: z
      .object({
        type: z
          .literal('pages')
          .meta({ description: 'The type of pagination', examples: ['pages'] })
          .exactOptional(),
        per_page: z
          .int()
          .meta({ description: 'Number of results per page', examples: [50] })
          .exactOptional(),
        next: z
          .object({
            starting_after: z
              .string()
              .meta({
                description: 'Base64-encoded cursor containing [updated_at, id] for pagination',
                examples: ['WzE3MTk0OTM3NTcuMCwgIjEyMyJd'],
              })
              .exactOptional(),
          })
          .nullable()
          .meta({ description: 'Cursor for the next page' })
          .exactOptional(),
      })
      .meta({ description: 'Pagination information' })
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of macros (saved replies) in the workspace.' })

export type MacroList = z.infer<typeof MacroListSchema>

export const MergeContactsRequestSchema = z
  .object({
    from: z
      .string()
      .meta({
        description: 'The unique identifier for the contact to merge away from. Must be a lead.',
        examples: ['5d70dd30de4efd54f42fd526'],
      }),
    into: z
      .string()
      .meta({
        description: 'The unique identifier for the contact to merge into. Must be a user.',
        examples: ['5ba682d23d7cf92bef87bfd4'],
      }),
    skip_duplicate_validation: z
      .boolean()
      .meta({
        description:
          'Set to `true` to merge two contacts that are not duplicates (they share no matching email or phone).',
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({ description: 'Merge contact data.' })

export type MergeContactsRequest = z.infer<typeof MergeContactsRequestSchema>

export const MergeHistoryListSchema = z
  .object({
    type: z
      .literal('list')
      .meta({ description: 'The type of object.', examples: ['list'] })
      .exactOptional(),
    data: z
      .array(MergeHistoryItemSchema)
      .meta({ description: 'An array of merge history entries.' })
      .exactOptional(),
    next_cursor: z
      .string()
      .nullable()
      .meta({
        description:
          'A cursor to pass as the `cursor` query parameter to fetch the next page of results. `null` when there are no more pages.',
        examples: ['WyIxNjM0NTY3ODkwIl0'],
      })
      .exactOptional(),
    has_more: z
      .boolean()
      .meta({ description: 'Whether there are more results to fetch.', examples: [false] })
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of merge history entries for a contact.' })

export type MergeHistoryList = z.infer<typeof MergeHistoryListSchema>

export const MergePreviewRequestSchema = z
  .object({
    from: z
      .string()
      .meta({
        description:
          'The unique identifier for the contact to merge away from (the source contact).',
        examples: ['6762f0d51bb69f9f2193bb7f'],
      }),
    into: z
      .string()
      .meta({
        description:
          'The unique identifier for the contact to merge into (the destination contact). Must have a `role` of `user`.',
        examples: ['6762f0d51bb69f9f2193bb80'],
      }),
    skip_duplicate_validation: z
      .boolean()
      .default(false)
      .meta({
        description:
          'When `true`, previews the merge even if the contacts don\'t share a common identifier. Must be a JSON boolean; the string `"true"` does not bypass the check. Defaults to false.',
      })
      .exactOptional(),
    custom_attribute_names: z
      .array(z.string())
      .meta({
        description: 'Custom attribute names to include in the previewed attribute changes.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Preview a contact merge.' })

export type MergePreviewRequest = z.infer<typeof MergePreviewRequestSchema>

export const MergePreviewAttributeChangeSchema = z
  .object({
    field: z
      .string()
      .meta({ description: 'The contact field that would change.', examples: ['name'] })
      .exactOptional(),
    outcome: z
      .enum(['adopted', 'discarded', 'merged'])
      .meta({
        description:
          "How the value is resolved. adopted = the source's value is taken; discarded = the source's value is dropped and the target's kept; merged = the two values are combined.",
      })
      .exactOptional(),
    from_value: z
      .any()
      .nullable()
      .meta({
        description:
          "The source contact's value. Omitted when null. May be a string, array, or object depending on the field.",
      })
      .exactOptional(),
    into_value: z
      .any()
      .nullable()
      .meta({
        description:
          "The target contact's value. Omitted when null. May be a string, array, or object depending on the field.",
      })
      .exactOptional(),
    new_into_value: z
      .any()
      .nullable()
      .meta({
        description:
          'The resulting value on the surviving contact. Always present; may be null. May be a string, array, or object depending on the field.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A single attribute change on the surviving contact.' })

export type MergePreviewAttributeChange = z.infer<typeof MergePreviewAttributeChangeSchema>

export const MergePreviewAttributeChangesSchema = z
  .object({
    attributes: z
      .array(MergePreviewAttributeChangeSchema)
      .meta({
        description:
          'The individual attribute changes. At most 50 custom attribute changes are included; changes to standard fields are always included, so this array can hold more than 50 items. total_count reflects the full number of changes.',
      })
      .exactOptional(),
    total_count: z
      .int()
      .meta({
        description:
          'The total number of attribute changes detected, which may exceed the number of items in attributes.',
        examples: [3],
      })
      .exactOptional(),
  })
  .meta({ description: 'The attribute changes the merge would make to the surviving contact.' })

export type MergePreviewAttributeChanges = z.infer<typeof MergePreviewAttributeChangesSchema>

export const MergePreviewReassignmentsSchema = z
  .object({
    conversations: z
      .object({
        from: z
          .int()
          .meta({
            description:
              'The number of non-ticket conversations on the lead that would be reassigned to the surviving contact.',
            examples: [12],
          }),
        into: z
          .int()
          .meta({
            description:
              'The number of non-ticket conversations the surviving contact already has.',
            examples: [5],
          }),
      })
      .meta({
        description:
          'Distinct non-ticket conversations, counting both conversations the contact owns and conversations it participates in. Tickets are excluded here and reported separately under `tickets`.',
      })
      .exactOptional(),
    tickets: z
      .object({
        from: z
          .int()
          .meta({
            description:
              'The number of tickets on the lead that would be reassigned to the surviving contact.',
            examples: [2],
          }),
        into: z
          .int()
          .meta({
            description: 'The number of tickets the surviving contact already has.',
            examples: [1],
          }),
      })
      .meta({
        description:
          'Tickets, meaning conversations of any ticket type. Counted separately from `conversations` so a single conversation is never counted twice.',
      })
      .exactOptional(),
    phone_calls: z
      .object({
        from: z
          .int()
          .meta({
            description:
              'The number of phone calls on the lead that would be reassigned to the surviving contact.',
            examples: [1],
          }),
        into: z
          .int()
          .meta({
            description: 'The number of phone calls the surviving contact already has.',
            examples: [0],
          }),
      })
      .meta({ description: 'Phone calls. Present only for phone-lead merges.' })
      .exactOptional(),
    tags: z
      .object({
        from: z
          .int()
          .meta({
            description:
              'The number of tags on the lead that would be added to the surviving contact.',
            examples: [3],
          }),
        into: z
          .int()
          .meta({
            description: 'The number of tags the surviving contact already has.',
            examples: [4],
          }),
      })
      .meta({
        description: 'Tags. `from` counts only tags the surviving contact does not already have.',
      })
      .exactOptional(),
    notes: z
      .object({
        from: z
          .int()
          .meta({
            description:
              'The number of notes on the lead that would be reassigned to the surviving contact.',
            examples: [2],
          }),
        into: z
          .int()
          .meta({
            description: 'The number of notes the surviving contact already has.',
            examples: [6],
          }),
      })
      .meta({ description: 'Notes attached to the contact.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Two counts per object type — `from`, how many are on the lead and would move to the surviving contact, and `into`, how many the surviving contact already has. Only types with reassignments are included, and both counts are always present on a type that is included.',
  })

export type MergePreviewReassignments = z.infer<typeof MergePreviewReassignmentsSchema>

export const MergePreviewSummarySchema = z
  .object({
    attribute_changes: MergePreviewAttributeChangesSchema.exactOptional(),
    reassignments: MergePreviewReassignmentsSchema.exactOptional(),
  })
  .meta({ description: 'A summary of the changes the merge would make to the surviving contact.' })

export type MergePreviewSummary = z.infer<typeof MergePreviewSummarySchema>

export const MergePreviewAllowedSchema = z
  .object({
    allowed: z
      .literal(true)
      .meta({ description: 'Always true. The merge is allowed.' })
      .exactOptional(),
    summary: MergePreviewSummarySchema.exactOptional(),
  })
  .meta({ description: 'Returned when the merge is allowed.' })

export type MergePreviewAllowed = z.infer<typeof MergePreviewAllowedSchema>

export const MergePreviewReasonSchema = z
  .object({
    code: z
      .enum([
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
      ])
      .meta({ description: 'A stable code identifying the reason. Branch on this value.' })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human-readable explanation. Display this to people; do not match on it, as the wording may change.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A reason a merge is not allowed.' })

export type MergePreviewReason = z.infer<typeof MergePreviewReasonSchema>

export const MergePreviewBlockedSchema = z
  .object({
    allowed: z
      .literal(false)
      .meta({ description: 'Always false. The merge is not allowed.' })
      .exactOptional(),
    reasons: z
      .array(MergePreviewReasonSchema)
      .meta({ description: 'One or more reasons the merge is not allowed.' })
      .exactOptional(),
  })
  .meta({ description: 'Returned when the merge is not allowed.' })

export type MergePreviewBlocked = z.infer<typeof MergePreviewBlockedSchema>

export const MergePreviewResponseSchema = z
  .xor([MergePreviewAllowedSchema, MergePreviewBlockedSchema])
  .meta({
    description:
      'The result of a merge preview. Either the merge is allowed (with a summary of the changes) or it is not (with reasons).',
  })

export type MergePreviewResponse = z.infer<typeof MergePreviewResponseSchema>

export const MergeConversationsRequestSchema = z
  .object({
    merge_into_conversation_id: z
      .int()
      .meta({
        description: 'The ID of the primary (target) conversation to merge into.',
        examples: [456],
      }),
  })
  .meta({ description: 'Payload to merge a secondary conversation into a primary conversation.' })

export type MergeConversationsRequest = z.infer<typeof MergeConversationsRequestSchema>

export const MessageSchema = z
  .object({
    type: z.string().meta({ description: 'The type of the message', examples: ['user_message'] }),
    id: z
      .string()
      .meta({ description: 'The id representing the message.', examples: ['1488971108'] }),
    created_at: z
      .int()
      .meta({ description: 'The time the conversation was created.', examples: [1667560812] }),
    subject: z
      .string()
      .meta({
        description: 'The subject of the message. Only present if message_type: email.',
        examples: ['Greetings'],
      })
      .exactOptional(),
    body: z
      .string()
      .meta({ description: 'The message body, which may contain HTML.', examples: ['Hello'] }),
    message_type: z
      .enum(['email', 'inapp', 'facebook', 'twitter', 'whatsapp'])
      .meta({
        description:
          'The type of message that was sent. Can be email, inapp, facebook, twitter or whatsapp.',
        examples: ['inapp'],
      }),
    conversation_id: z
      .string()
      .meta({ description: 'The associated conversation_id', examples: ['64619700005570'] })
      .exactOptional(),
    owner: AdminSchema.meta({
      description: 'The admin who sent the message. Only present when the message has an owner.',
    }).exactOptional(),
    template: z
      .string()
      .meta({
        description:
          'The style of the email, such as `plain` or `personal`. Only present when `message_type` is `email`.',
        examples: ['plain'],
      })
      .exactOptional(),
    external_id: z
      .string()
      .meta({
        description:
          'The external identifier of the message, if one was set when the message was created. Only returned for messages started by a contact.',
        examples: ['api:order-1234'],
      })
      .exactOptional(),
    whatsapp_message_id: z
      .string()
      .meta({
        description:
          'The id WhatsApp gave the message. Only present for `whatsapp` messages that WhatsApp accepted.',
        examples: ['wamid.EXAMPLE123'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Message are how you reach out to contacts in Intercom. They are created when an admin sends an outbound message to a contact.',
  })

export type Message = z.infer<typeof MessageSchema>

export const WhatsappMessageStatusSchema = z
  .object({
    conversation_id: z
      .string()
      .meta({ description: 'ID of the conversation', examples: ['123456789'] })
      .exactOptional(),
    status: z
      .enum(['sent', 'delivered', 'read', 'failed'])
      .meta({ description: 'Current delivery status of the message', examples: ['delivered'] })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'Event type', examples: ['broadcast_outbound'] })
      .exactOptional(),
    created_at: z
      .int()
      .meta({ description: 'Creation timestamp', examples: [1734537980] })
      .exactOptional(),
    updated_at: z
      .int()
      .meta({ description: 'Last update timestamp', examples: [1734538000] })
      .exactOptional(),
    template_name: z
      .string()
      .meta({
        description: 'Name of the WhatsApp template used',
        examples: ['appointment_reminder'],
      })
      .exactOptional(),
    message_id: z
      .string()
      .meta({ description: 'The WhatsApp message ID', examples: ['wamid_abc123'] })
      .exactOptional(),
    error: z
      .object({
        message: z.string().meta({ description: 'Error message' }).exactOptional(),
        details: z.string().meta({ description: 'Detailed error information' }).exactOptional(),
      })
      .nullable()
      .meta({ description: 'Error details, present only when status is "failed"' })
      .exactOptional(),
  })
  .meta({ description: 'The delivery status of a specific WhatsApp message.' })

export type WhatsappMessageStatus = z.infer<typeof WhatsappMessageStatusSchema>

export const WhatsappMessageStatusListSchema = z.object({
  type: z.literal('list'),
  ruleset_id: z.string().meta({ description: 'The provided ruleset ID' }),
  pages: z.object({
    type: z.literal('pages'),
    per_page: z.int().meta({ description: 'Number of results per page' }),
    total_pages: z.int().meta({ description: 'Total number of pages' }),
    next: z
      .object({
        starting_after: z
          .string()
          .meta({ description: 'Cursor for the next page' })
          .exactOptional(),
      })
      .nullable()
      .meta({ description: 'Information for fetching next page (null if no more pages)' })
      .exactOptional(),
  }),
  total_count: z.int().meta({ description: 'Total number of events' }),
  events: z.array(
    z.object({
      id: z.string().meta({ description: 'Event ID' }),
      conversation_id: z.string().meta({ description: 'ID of the conversation' }),
      status: z
        .enum(['sent', 'delivered', 'read', 'failed'])
        .meta({ description: 'Current status of the message' }),
      type: z.literal('broadcast_outbound').meta({ description: 'Event type' }),
      created_at: z.int().meta({ description: 'Creation timestamp' }),
      updated_at: z.int().meta({ description: 'Last update timestamp' }),
      whatsapp_message_id: z.string().meta({ description: "WhatsApp's message identifier" }),
      template_name: z
        .string()
        .meta({ description: 'Name of the WhatsApp template used' })
        .exactOptional(),
    }),
  ),
})

export type WhatsappMessageStatusList = z.infer<typeof WhatsappMessageStatusListSchema>

export const NewsfeedAssignmentSchema = z
  .object({
    newsfeed_id: z
      .int()
      .meta({
        description: 'The unique identifier for the newsfeed which is given by Intercom.',
        examples: [198313],
      })
      .exactOptional(),
    published_at: z
      .int()
      .nullable()
      .meta({
        description:
          'Publish date of the news item on the newsfeed, use this field if you want to set a publish date in the past (e.g. when importing existing news items). On write, this field will be ignored if the news item state is "draft", and a date in the future is rejected with a `400`. Null while the news item isn\'t live.',
        examples: [1674917488],
      })
      .exactOptional(),
  })
  .meta({ description: 'Assigns a news item to a newsfeed.' })

export type NewsfeedAssignment = z.infer<typeof NewsfeedAssignmentSchema>

export const NewsItemSchema = z
  .object({
    type: z
      .literal('news-item')
      .meta({ description: 'The type of object.', examples: ['news-item'] })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the news item which is given by Intercom.',
        examples: ['141'],
      })
      .exactOptional(),
    workspace_id: z
      .string()
      .meta({
        description: 'The id of the workspace which the news item belongs to.',
        examples: ['t74hdn32'],
      })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'The title of the news item.', examples: ['New feature: News Items'] })
      .exactOptional(),
    body: z
      .string()
      .meta({
        description: 'The news item body, which may contain HTML.',
        examples: [
          'We are excited to announce the launch of News Items, a new content type in Intercom enabling you to announce product updates, company news, promotions, events and more with your customers.',
        ],
      })
      .exactOptional(),
    sender_id: z
      .int()
      .meta({
        description: 'The id of the sender of the news item. Must be a teammate on the workspace.',
        examples: [123],
      })
      .exactOptional(),
    state: z
      .enum(['draft', 'live'])
      .meta({
        description:
          'News items will not be visible to your users in the assigned newsfeeds until they are set live.',
        examples: ['live'],
      })
      .exactOptional(),
    newsfeed_assignments: z
      .array(NewsfeedAssignmentSchema)
      .meta({ description: 'A list of newsfeed_assignments to assign to the specified newsfeed.' })
      .exactOptional(),
    labels: z
      .array(z.string().meta({ description: 'The label name.', examples: ['Product Update'] }))
      .meta({
        description:
          'Label names displayed to users to categorize the news item, sorted with uppercase letters before lowercase.',
      })
      .exactOptional(),
    cover_image_url: z
      .url()
      .nullable()
      .meta({
        description:
          'URL of the image used as cover. Must have .jpg or .png extension. Intercom copies the image you send on write, so the URL returned here is a signed Intercom URL that expires; fetch the news item again for a fresh one.',
        examples: ['https://example.com/cover.jpg'],
      })
      .exactOptional(),
    reactions: z
      .array(
        z.string().meta({ description: 'The emoji reaction to the news item.', examples: ['👍'] }),
      )
      .meta({
        description:
          'Ordered list of emoji reactions to the news item. When empty, reactions are disabled. An update that leaves out `reactions` also disables them but leaves this list as it was.',
      })
      .exactOptional(),
    deliver_silently: z
      .boolean()
      .meta({
        description:
          'When set to true, the news item will appear in the messenger newsfeed without showing a notification badge.',
        examples: [true],
      })
      .exactOptional(),
    created_at: z
      .int()
      .meta({
        description: 'Timestamp for when the news item was created.',
        examples: [1610589632],
      })
      .exactOptional(),
    updated_at: z
      .int()
      .meta({
        description: 'Timestamp for when the news item was last updated.',
        examples: [1610589632],
      })
      .exactOptional(),
    published_at: z
      .int()
      .nullable()
      .meta({
        description:
          'Timestamp for when the news item last went live. Null if the news item has never been live.',
        examples: [1610589632],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A News Item is a content type in Intercom enabling you to announce product updates, company news, promotions, events and more with your customers.',
  })

export type NewsItem = z.infer<typeof NewsItemSchema>

export const NewsItemRequestSchema = z
  .object({
    title: z
      .string()
      .meta({ description: 'The title of the news item.', examples: ['Halloween is here!'] }),
    body: z
      .string()
      .meta({
        description: 'The news item body, which may contain HTML.',
        examples: ['<p>New costumes in store for this spooky season</p>'],
      })
      .exactOptional(),
    sender_id: z
      .int()
      .meta({
        description: 'The id of the sender of the news item. Must be a teammate on the workspace.',
        examples: [123],
      }),
    state: z
      .enum(['draft', 'live'])
      .meta({
        description:
          'News items will not be visible to your users in the assigned newsfeeds until they are set live.',
        examples: ['live'],
      })
      .exactOptional(),
    deliver_silently: z
      .boolean()
      .meta({
        description:
          'When set to `true`, the news item will appear in the messenger newsfeed without showing a notification badge.',
        examples: [true],
      })
      .exactOptional(),
    labels: z
      .array(z.string())
      .meta({
        description: 'Label names displayed to users to categorize the news item.',
        examples: [['Product', 'Update', 'New']],
      })
      .exactOptional(),
    cover_image_url: z
      .url()
      .meta({
        description:
          'URL of the image to use as the cover. Must contain `.png` or `.jpg` in lower case, so `.jpeg` and `.PNG` are rejected. Intercom copies the image and serves it from its own signed URL.',
        examples: ['https://example.com/cover.jpg'],
      })
      .exactOptional(),
    reactions: z
      .array(z.string())
      .meta({
        description:
          'Ordered list of emoji reactions to the news item. Send an empty list to disable reactions. Send at most five, each a single Unicode code point, so an emoji with a skin tone, a joiner sequence or a variation selector (such as ❤️) is rejected. More than five returns a 400, but the news item is still saved as a draft, with no reactions or cover image.',
        examples: [['😆', '😅']],
      })
      .exactOptional(),
    newsfeed_assignments: z
      .array(NewsfeedAssignmentSchema)
      .meta({ description: 'A list of newsfeed_assignments to assign to the specified newsfeed.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A News Item is a content type in Intercom enabling you to announce product updates, company news, promotions, events and more with your customers.',
  })

export type NewsItemRequest = z.infer<typeof NewsItemRequestSchema>

export const UpdateNewsItemRequestSchema = z
  .object({
    title: z
      .string()
      .meta({ description: 'The title of the news item.', examples: ['Halloween is here!'] })
      .exactOptional(),
    body: z
      .string()
      .meta({
        description: 'The news item body, which may contain HTML.',
        examples: ['<p>New costumes in store for this spooky season</p>'],
      })
      .exactOptional(),
    sender_id: z
      .int()
      .meta({
        description: 'The id of the sender of the news item. Must be a teammate on the workspace.',
        examples: [123],
      }),
    state: z
      .enum(['draft', 'live'])
      .meta({
        description:
          'News items will not be visible to your users in the assigned newsfeeds until they are set live.',
        examples: ['live'],
      })
      .exactOptional(),
    deliver_silently: z
      .boolean()
      .meta({
        description:
          'When set to `true`, the news item will appear in the messenger newsfeed without showing a notification badge.',
        examples: [true],
      })
      .exactOptional(),
    labels: z
      .array(z.string())
      .meta({
        description:
          'Label names displayed to users to categorize the news item. Send the full list; the labels you leave out are removed.',
        examples: [['Product', 'Update', 'New']],
      })
      .exactOptional(),
    cover_image_url: z
      .url()
      .meta({
        description:
          'URL of the image to use as the cover. Must contain `.png` or `.jpg` in lower case, so `.jpeg` and `.PNG` are rejected. Intercom copies the image and serves it from its own signed URL.',
        examples: ['https://example.com/cover.jpg'],
      })
      .exactOptional(),
    reactions: z
      .array(z.string())
      .meta({
        description:
          'Ordered list of emoji reactions to the news item. Send an empty list to disable reactions. Send at most five, each a single Unicode code point, so an emoji with a skin tone, a joiner sequence or a variation selector (such as ❤️) is rejected.',
        examples: [['😆', '😅']],
      })
      .exactOptional(),
    newsfeed_assignments: z
      .array(NewsfeedAssignmentSchema)
      .meta({
        description:
          'A list of newsfeed_assignments to assign to the specified newsfeed. Send the full list; the assignments you leave out are removed.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The body of a request that updates an existing news item. Leaving `labels` or `newsfeed_assignments` out clears them, and leaving `reactions` out disables reactions; every other optional field keeps its current value when left out.',
  })

export type UpdateNewsItemRequest = z.infer<typeof UpdateNewsItemRequestSchema>

export const NewsfeedSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the newsfeed which is given by Intercom.',
        examples: ['12312'],
      })
      .exactOptional(),
    type: z
      .literal('newsfeed')
      .meta({ description: 'The type of object.', examples: ['newsfeed'] })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the newsfeed. This name will never be visible to your users. Returned HTML-escaped, for example `&` as `&amp;`. The News Center newsfeed always returns the name `News center newsfeed`.',
        examples: ['My Newsfeed'],
      })
      .exactOptional(),
    created_at: z
      .int()
      .meta({ description: 'Timestamp for when the newsfeed was created.', examples: [1674917488] })
      .exactOptional(),
    updated_at: z
      .int()
      .meta({
        description: 'Timestamp for when the newsfeed was last updated.',
        examples: [1674917488],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A newsfeed is a collection of news items, targeted to a specific audience.\n\nNewsfeeds currently cannot be edited through the API, please refer to [this article](https://www.intercom.com/help/en/articles/6362267-getting-started-with-news) to set up your newsfeeds in Intercom.\n',
  })

export type Newsfeed = z.infer<typeof NewsfeedSchema>

export const NoteSchema = z
  .object({
    type: z
      .string()
      .meta({
        description: "String representing the object's type. Always has the value `note`.",
        examples: ['note'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The id of the note.', examples: ['17495962'] })
      .exactOptional(),
    created_at: z
      .int()
      .meta({ description: 'The time the note was created.', examples: [1674589321] })
      .exactOptional(),
    contact: z
      .object({
        type: z
          .string()
          .meta({
            description: "String representing the object's type. Always has the value `contact`.",
          })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'The id of the contact.', examples: ['214656d0c743eafcfde7f248'] })
          .exactOptional(),
      })
      .nullable()
      .meta({ description: 'Represents the contact that the note was created about.' })
      .exactOptional(),
    company: z
      .object({
        type: z
          .string()
          .meta({
            description: "String representing the object's type. Always has the value `company`.",
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'The id of the company.',
            examples: ['5f4d3c1c-7b1b-4d7d-a97e-6095715c6632'],
          })
          .exactOptional(),
      })
      .nullable()
      .meta({ description: 'Represents the company that the note was created about.' })
      .exactOptional(),
    author: AdminSchema.nullable()
      .meta({
        description:
          'Represents the Admin that created the note. When the note has no recorded admin, this is `null` on a single note and left out of each note in a list.',
      })
      .exactOptional(),
    body: z
      .string()
      .meta({ description: 'The body text of the note.', examples: ['<p>Text for the note.</p>'] })
      .exactOptional(),
  })
  .meta({
    description:
      'Notes allow you to annotate and comment on your contacts and companies. A note is attached to either a contact or a company, never both.',
  })

export type Note = z.infer<typeof NoteSchema>

export const NoteListSchema = z
  .object({
    type: z
      .string()
      .meta({
        description: "String representing the object's type. Always has the value `list`.",
        examples: ['list'],
      })
      .exactOptional(),
    data: z.array(NoteSchema).meta({ description: 'An array of notes.' }).exactOptional(),
    total_count: z
      .int()
      .meta({ description: 'A count of the total number of notes.', examples: [1] })
      .exactOptional(),
    pages: PagesLinkSchema.exactOptional(),
  })
  .meta({
    description:
      'A paginated list of notes associated with a contact or a company. On the last page, `pages.next` is `null`. These lists never send `pages.prev`.',
  })

export type NoteList = z.infer<typeof NoteListSchema>

export const OpenConversationRequestSchema = z
  .object({
    message_type: z.literal('open').meta({ examples: ['open'] }),
    admin_id: z
      .string()
      .meta({
        description: 'The id of the admin who is performing the action.',
        examples: ['5017690'],
      }),
    assignee_id: z
      .string()
      .meta({
        description:
          'The `id` of the `admin` or `team` to assign the conversation to when it is opened. Set `0` to unassign it, which clears both the teammate and the team assignee.',
        examples: ['4324241'],
      })
      .exactOptional(),
    skip_notifications: z
      .boolean()
      .meta({
        description:
          'Option to disable notifications when opening a conversation. Available from API version 2.15.',
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({ description: 'Payload of the request to open a conversation' })

export type OpenConversationRequest = z.infer<typeof OpenConversationRequestSchema>

export const PaginatedResponseSchema = z
  .object({
    type: z
      .literal('list')
      .meta({ description: 'The type of object', examples: ['list'] })
      .exactOptional(),
    pages: PagesLinkSchema.exactOptional(),
    total_count: z
      .int()
      .meta({ description: 'A count of the total number of objects.', examples: [1] })
      .exactOptional(),
    data: z
      .array(z.union([NewsItemSchema, NewsfeedSchema]))
      .meta({ description: 'An array of Objects' })
      .exactOptional(),
  })
  .meta({ description: 'Paginated Response' })

export type PaginatedResponse = z.infer<typeof PaginatedResponseSchema>

export const PhoneSwitchSchema = z
  .object({
    type: z
      .literal('phone_call_redirect')
      .default('phone_call_redirect')
      .meta({ description: '', examples: ['phone_call_redirect'] })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description:
          'The Messenger link for the phone call redirect, which is also the link sent by SMS to the phone number.',
        examples: ['http://via.intercom.io/msgr/1add3dd1-a75e-4a96-96fd-984d16aba059'],
      })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'Phone Switch Response' })

export type PhoneSwitch = z.infer<typeof PhoneSwitchSchema>

export const RegisterFinVoiceCallRequestSchema = z
  .object({
    phone_number: z
      .string()
      .meta({
        description: 'Phone number in E.164 format for the call',
        examples: ['+1234567890'],
      }),
    call_id: z
      .string()
      .meta({
        description: 'External call identifier from the call provider',
        examples: ['call-123-abc'],
      }),
    source: z
      .enum(['five9', 'zoom_phone', 'nice_cxone', 'dialpad', 'generic', 'aws_connect'])
      .meta({
        description:
          'Source of the call. Can be "five9", "zoom_phone", "nice_cxone", "dialpad", "generic", or "aws_connect". Defaults to "aws_connect", and any other value is treated as "aws_connect".',
        examples: ['aws_connect'],
      })
      .exactOptional(),
    vendor_internal_id: z
      .string()
      .max(191)
      .nullable()
      .meta({
        description:
          "Optional vendor-supplied identifier for linking the Fin Voice session to records in the vendor's own systems. Stored as-is and returned on every lookup. Cannot exceed 191 characters.",
        examples: ['vendor-internal-abc-123'],
      })
      .exactOptional(),
    data: z
      .xor([z.object({}).nullable(), z.string().meta({ examples: ['abc123'] })])
      .meta({
        description:
          'Customer-defined data about the call, as an object or a string. Stored as sent and returned unchanged in the register and collect responses.',
        examples: [{ key: 'value' }],
      })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'Register a Fin Voice call with Intercom' })

export type RegisterFinVoiceCallRequest = z.infer<typeof RegisterFinVoiceCallRequestSchema>

export const RedactConversationRequestSchema = z.xor([
  z
    .object({
      type: z
        .literal('conversation_part')
        .meta({
          description: 'The type of resource being redacted.',
          examples: ['conversation_part'],
        }),
      conversation_id: z
        .string()
        .meta({ description: 'The id of the conversation.', examples: ['19894788788'] }),
      conversation_part_id: z
        .string()
        .meta({ description: 'The id of the conversation_part.', examples: ['19381789428'] }),
    })
    .meta({ description: 'Payload of the request to redact a conversation part' }),
  z
    .object({
      type: z
        .literal('source')
        .meta({ description: 'The type of resource being redacted.', examples: ['source'] }),
      conversation_id: z
        .string()
        .meta({ description: 'The id of the conversation.', examples: ['19894788788'] }),
      source_id: z
        .string()
        .meta({ description: 'The id of the source.', examples: ['19894781231'] }),
    })
    .meta({ description: 'Payload of the request to redact a conversation source' }),
])

export type RedactConversationRequest = z.infer<typeof RedactConversationRequestSchema>

export const ReplyConversationRequestSchema = z.xor([
  ContactReplyConversationRequestSchema,
  AdminReplyConversationRequestSchema,
  BotReplyConversationRequestSchema,
])

export type ReplyConversationRequest = z.infer<typeof ReplyConversationRequestSchema>

export const SearchRequestSchema = z
  .object({
    query: z.xor([SingleFilterSearchRequestSchema, MultipleFilterSearchRequestSchema]),
    pagination: StartingAfterPagingSchema.exactOptional(),
    sort: z
      .object({
        field: z
          .string()
          .meta({
            description:
              "The field to sort by, one of the searchable fields listed for the endpoint. Some fields can't be sorted; the endpoint's Sorting section says which. A missing `field`, or one that isn't searchable, returns a `400` error with the code `invalid_field`.",
            examples: ['updated_at'],
          }),
        order: z
          .enum(['ascending', 'descending'])
          .default('descending')
          .meta({ description: 'The sort order.', examples: ['descending'] })
          .exactOptional(),
      })
      .meta({
        description: "How to sort the results. Without it, the endpoint's default order is used.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Search using Intercoms Search APIs.' })

export type SearchRequest = z.infer<typeof SearchRequestSchema>

export const CompanySearchRequestSchema = z
  .object({
    query: z.xor([SingleFilterSearchRequestSchema, MultipleFilterSearchRequestSchema]),
    pagination: StartingAfterPagingSchema.exactOptional(),
    sort: z
      .object({
        field: z
          .string()
          .meta({ description: 'The field to sort the results on.', examples: ['created_at'] })
          .exactOptional(),
        order: z
          .enum(['ascending', 'descending'])
          .default('descending')
          .meta({
            description:
              'The order to sort the results in. Defaults to `descending` when omitted. Values other than `ascending` or `descending` return a `400` error with code `invalid_sort_order`.',
            examples: ['descending'],
          })
          .exactOptional(),
      })
      .meta({ description: 'An optional object to sort the results by.' })
      .exactOptional(),
  })
  .meta({ description: "Search for companies using Intercom's Search API." })

export type CompanySearchRequest = z.infer<typeof CompanySearchRequestSchema>

export const SegmentListSchema = z
  .object({
    type: z
      .literal('segment.list')
      .meta({ description: 'The type of the object', examples: ['segment.list'] })
      .exactOptional(),
    segments: z
      .array(SegmentSchema)
      .meta({ description: 'A list of Segment objects' })
      .exactOptional(),
  })
  .meta({ description: 'This will return a list of Segment Objects. The list is not paginated.' })

export type SegmentList = z.infer<typeof SegmentListSchema>

export const SnoozeConversationRequestSchema = z
  .object({
    message_type: z.literal('snoozed').meta({ examples: ['snoozed'] }),
    admin_id: z
      .string()
      .meta({
        description: 'The id of the admin who is performing the action.',
        examples: ['5017691'],
      }),
    snoozed_until: z
      .int()
      .meta({
        description: 'The time you want the conversation to reopen.',
        examples: [1673609604],
      }),
  })
  .meta({ description: 'Payload of the request to snooze a conversation' })

export type SnoozeConversationRequest = z.infer<typeof SnoozeConversationRequestSchema>

export const TranslationSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'The localised name of the subscription type.',
        examples: ['Announcements'],
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'The localised description of the subscription type.',
        examples: ['Offers, product and feature announcements'],
      })
      .exactOptional(),
    locale: z
      .string()
      .meta({
        description: 'The two character identifier for the language of the translation object.',
        examples: ['en'],
      })
      .exactOptional(),
  })
  .meta({
    description: 'A translation object contains the localised details of a subscription type.',
  })

export type Translation = z.infer<typeof TranslationSchema>

export const SubscriptionTypeSchema = z
  .object({
    type: z
      .string()
      .meta({ description: 'The type of the object - subscription', examples: ['subscription'] })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'The unique identifier representing the subscription type.',
        examples: ['123456'],
      })
      .exactOptional(),
    state: z
      .enum(['live', 'draft', 'archived'])
      .meta({ description: 'The state of the subscription type.', examples: ['live'] })
      .exactOptional(),
    default_translation: TranslationSchema.exactOptional(),
    translations: z
      .array(TranslationSchema)
      .meta({
        description:
          'An array of translations objects with the localised version of the subscription type in each available locale within your translation settings.',
      })
      .exactOptional(),
    consent_type: z
      .enum(['opt_out', 'opt_in'])
      .meta({ description: 'Describes the type of consent.', examples: ['opt_in'] })
      .exactOptional(),
    content_types: z
      .array(z.enum(['email', 'sms_message']).meta({ examples: ['email'] }))
      .meta({
        description:
          'The message types that this subscription supports - can contain `email` or `sms_message`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "A subscription type lets customers easily opt out of non-essential communications without missing what's important to them.",
  })

export type SubscriptionType = z.infer<typeof SubscriptionTypeSchema>

export const SubscriptionTypeListSchema = z
  .object({
    type: z
      .literal('list')
      .meta({ description: 'The type of the object', examples: ['list'] })
      .exactOptional(),
    data: z
      .array(SubscriptionTypeSchema)
      .meta({ description: 'A list of subscription type objects associated with the workspace .' })
      .exactOptional(),
  })
  .meta({ description: 'A list of subscription type objects.' })

export type SubscriptionTypeList = z.infer<typeof SubscriptionTypeListSchema>

export const TagCreateResponseSchema = z
  .intersection(
    TagBasicSchema,
    z.object({
      users: z
        .array(
          z.object({
            id: z
              .string()
              .meta({
                description: 'The Intercom ID of the user.',
                examples: ['6329e838deab40166d1a53f7'],
              })
              .exactOptional(),
            tagged: z
              .boolean()
              .meta({
                description: 'Whether the user was tagged (true) or untagged (false).',
                examples: [true],
              })
              .exactOptional(),
          }),
        )
        .nullable()
        .meta({ description: 'The users that were tagged or untagged.', examples: [[]] })
        .exactOptional(),
      companies: z
        .array(
          z.object({
            id: z
              .string()
              .meta({
                description: 'The Intercom ID of the company.',
                examples: ['6329e838deab40166d1a5400'],
              })
              .exactOptional(),
            tagged: z
              .boolean()
              .meta({
                description: 'Whether the company was tagged (true) or untagged (false).',
                examples: [true],
              })
              .exactOptional(),
          }),
        )
        .nullable()
        .meta({ description: 'The companies that were tagged or untagged.', examples: [[]] })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'The response for creating or updating a tag, including the entities that were tagged or untagged.',
  })

export type TagCreateResponse = z.infer<typeof TagCreateResponseSchema>

export const TagCompanyRequestSchema = z
  .object({
    name: z
      .string()
      .max(191)
      .meta({
        description:
          'The name of the tag, which will be created if not found. Names can be at most 191 characters long.',
        examples: ['Independent'],
      }),
    companies: z
      .array(
        z.object({
          id: z
            .string()
            .meta({
              description: 'The Intercom defined id representing the company.',
              examples: ['531ee472cce572a6ec000006'],
            })
            .exactOptional(),
          company_id: z
            .string()
            .meta({
              description: 'The company id you have defined for the company.',
              examples: ['6'],
            })
            .exactOptional(),
          name: z
            .string()
            .meta({
              description:
                'The name of the company, used to look it up when neither `id` nor `company_id` is given.',
              examples: ['Intercom'],
            })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'The id, company_id or name of the company can be passed as input parameters. Companies that cannot be found are skipped.',
      }),
  })
  .meta({ description: 'You can tag a single company or a list of companies.' })

export type TagCompanyRequest = z.infer<typeof TagCompanyRequestSchema>

export const TagListSchema = z
  .object({
    type: z
      .literal('list')
      .meta({ description: 'The type of the object', examples: ['list'] })
      .exactOptional(),
    data: z
      .array(TagSchema)
      .meta({ description: 'A list of tags objects associated with the workspace .' })
      .exactOptional(),
  })
  .meta({ description: 'A list of tags objects in the workspace.' })

export type TagList = z.infer<typeof TagListSchema>

export const TagMultipleUsersRequestSchema = z
  .object({
    name: z
      .string()
      .max(191)
      .meta({
        description:
          'The name of the tag, which will be created if not found. Names can be at most 191 characters long.',
        examples: ['Independent'],
      }),
    users: z
      .array(
        z.object({
          id: z
            .string()
            .meta({
              description: 'The Intercom defined id representing the user.',
              examples: ['5f7f0d217289f8d2f4262080'],
            })
            .exactOptional(),
          user_id: z
            .string()
            .meta({
              description:
                'The user id you have defined for the user, used to look it up when `id` is not given.',
              examples: ['25'],
            })
            .exactOptional(),
          email: z
            .string()
            .meta({
              description:
                'The email address of the user, used to look it up when neither `id` nor `user_id` is given.',
              examples: ['jane@example.com'],
            })
            .exactOptional(),
          untag: z
            .boolean()
            .meta({
              description: 'Set to true to remove the tag from this user instead of applying it.',
              examples: [true],
            })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'The id, user_id or email of the user can be passed as input parameters. Users that cannot be found are skipped.',
      }),
  })
  .meta({ description: 'You can tag or untag a list of users.' })

export type TagMultipleUsersRequest = z.infer<typeof TagMultipleUsersRequestSchema>

export const TeamSchema = z
  .object({
    type: z
      .string()
      .meta({ description: 'Value is always "team"', examples: ['team'] })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The id of the team', examples: ['814865'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the team', examples: ['Example Team'] })
      .exactOptional(),
    admin_ids: z
      .array(z.int())
      .meta({
        description: 'The list of admin IDs that are a part of the team.',
        examples: [[493881]],
      })
      .exactOptional(),
    admin_priority_level: AdminPriorityLevelSchema.exactOptional(),
    assignment_limit: z
      .int()
      .nullable()
      .meta({
        description:
          "The assignment limit for the team. This field is only present when the team's distribution type is load balanced.",
        examples: [10],
      })
      .exactOptional(),
    distribution_method: z
      .string()
      .nullable()
      .meta({
        description: 'Describes how assignments are distributed among the team members',
        examples: ['round_robin'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Teams are groups of admins in Intercom.' })

export type Team = z.infer<typeof TeamSchema>

export const TeamListSchema = z
  .object({
    type: z
      .literal('team.list')
      .meta({ description: 'The type of the object', examples: ['team.list'] })
      .exactOptional(),
    teams: z.array(TeamSchema).meta({ description: 'A list of team objects' }).exactOptional(),
  })
  .meta({ description: 'This will return a list of team objects for the App.' })

export type TeamList = z.infer<typeof TeamListSchema>

export const TicketCustomAttributesSchema = z
  .record(
    z.string(),
    z.union([
      z.string().nullable(),
      z.number(),
      z.boolean(),
      z.array(FileAttributeSchema),
      FileAttributeSchema,
    ]),
  )
  .meta({
    description:
      'An object containing the different attributes associated to the ticket as key-value pairs. For the default title and description attributes, the keys are `_default_title_` and `_default_description_`.',
    examples: [
      { _default_title_: 'Found a bug', _default_description_: "The button's not working" },
    ],
  })

export type TicketCustomAttributes = z.infer<typeof TicketCustomAttributesSchema>

export const TicketStateSchema = z
  .object({
    type: z
      .string()
      .meta({
        description: "String representing the object's type. Always has the value `ticket_state`.",
        examples: ['ticket_state'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The id of the ticket state', examples: ['12'] })
      .exactOptional(),
    category: z
      .enum(['submitted', 'in_progress', 'waiting_on_customer', 'resolved'])
      .meta({ description: 'The category of the ticket state', examples: ['in_progress'] })
      .exactOptional(),
    internal_label: z
      .string()
      .meta({
        description:
          'The state the ticket is currently in, in a human readable form - visible in Intercom',
        examples: ['With Dev Team'],
      })
      .exactOptional(),
    external_label: z
      .string()
      .meta({
        description:
          'The state the ticket is currently in, in a human readable form - visible to customers, in the messenger, email and tickets portal.',
        examples: ['In Progress'],
      })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'A ticket state, used to define the state of a ticket.' })

export type TicketState = z.infer<typeof TicketStateSchema>

export const TicketTypeAttributeSchema = z
  .object({
    type: z
      .string()
      .meta({
        description:
          "String representing the object's type. Always has the value `ticket_type_attribute`.",
        examples: ['ticket_type_attribute'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The id representing the ticket type attribute.', examples: ['1'] })
      .exactOptional(),
    workspace_id: z
      .string()
      .meta({
        description: 'The id of the workspace that the ticket type attribute belongs to.',
        examples: ['ecahpwf5'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the ticket type attribute', examples: ['Title'] })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'The description of the ticket type attribute',
        examples: ['Bug title.'],
      })
      .exactOptional(),
    data_type: z
      .string()
      .meta({
        description:
          'The type of the data attribute (allowed values: "string list integer decimal boolean datetime files")',
        examples: ['string'],
      })
      .exactOptional(),
    input_options: z
      .object({})
      .nullable()
      .meta({
        description:
          "Input options for the attribute. For a string attribute this holds `multiline` when it was set; for a list attribute it holds the list's options. When the attribute has no input options, this is `null`, or left out of the create and update ticket type attribute responses.",
        examples: [{ multiline: true }],
      })
      .exactOptional(),
    order: z
      .int()
      .meta({ description: 'The order of the attribute against other attributes', examples: [1] })
      .exactOptional(),
    required_to_create: z
      .boolean()
      .default(false)
      .meta({
        description: 'Whether the attribute is required or not for teammates.',
        examples: [false],
      })
      .exactOptional(),
    required_to_create_for_contacts: z
      .boolean()
      .default(false)
      .meta({
        description: 'Whether the attribute is required or not for contacts.',
        examples: [false],
      })
      .exactOptional(),
    visible_on_create: z
      .boolean()
      .default(true)
      .meta({
        description: 'Whether the attribute is visible or not to teammates.',
        examples: [false],
      })
      .exactOptional(),
    visible_to_contacts: z
      .boolean()
      .default(true)
      .meta({
        description: 'Whether the attribute is visible or not to contacts.',
        examples: [false],
      })
      .exactOptional(),
    default: z
      .boolean()
      .meta({ description: 'Whether the attribute is built in or not.', examples: [true] })
      .exactOptional(),
    ticket_type_id: z
      .int()
      .meta({
        description: 'The id of the ticket type that the attribute belongs to.',
        examples: [42],
      })
      .exactOptional(),
    archived: z
      .boolean()
      .meta({
        description: 'Whether the ticket type attribute is archived or not.',
        examples: [false],
      })
      .exactOptional(),
    created_at: z
      .int()
      .meta({ description: 'The date and time the ticket type attribute was created.' })
      .exactOptional(),
    updated_at: z
      .int()
      .meta({ description: 'The date and time the ticket type attribute was last updated.' })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'Ticket type attribute, used to define each data field to be captured in a ticket.',
  })

export type TicketTypeAttribute = z.infer<typeof TicketTypeAttributeSchema>

export const TicketTypeAttributeListSchema = z
  .object({
    type: z
      .string()
      .meta({
        description: "String representing the object's type. Always has the value `list`.",
        examples: ['list'],
      })
      .exactOptional(),
    data: z
      .array(TicketTypeAttributeSchema)
      .meta({
        description: 'A list of ticket type attributes associated with a given ticket type.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A list of attributes associated with a given ticket type.' })

export type TicketTypeAttributeList = z.infer<typeof TicketTypeAttributeListSchema>

export const TicketTypeSchema = z
  .object({
    type: z
      .string()
      .meta({
        description: "String representing the object's type. Always has the value `ticket_type`.",
        examples: ['ticket_type'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The id representing the ticket type.', examples: ['1295'] })
      .exactOptional(),
    category: z
      .enum(['Customer', 'Back-office', 'Tracker'])
      .meta({ description: 'Category of the Ticket Type.', examples: ['Customer'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the ticket type', examples: ['Bug'] })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'The description of the ticket type',
        examples: ['A bug that has been reported.'],
      })
      .exactOptional(),
    icon: z
      .string()
      .meta({ description: 'The icon of the ticket type', examples: ['🐞'] })
      .exactOptional(),
    workspace_id: z
      .string()
      .meta({
        description: 'The id of the workspace that the ticket type belongs to.',
        examples: ['ecahpwf5'],
      })
      .exactOptional(),
    ticket_type_attributes: TicketTypeAttributeListSchema.exactOptional(),
    ticket_states: z
      .object({
        type: z
          .string()
          .meta({
            description: "String representing the object's type. Always has the value `list`.",
            examples: ['list'],
          })
          .exactOptional(),
        data: z
          .array(TicketStateSchema)
          .meta({ description: 'A list of ticket states associated with a given ticket type.' })
          .exactOptional(),
      })
      .meta({ description: 'A list of ticket states associated with a given ticket type.' })
      .exactOptional(),
    archived: z
      .boolean()
      .meta({ description: 'Whether the ticket type is archived or not.', examples: [false] })
      .exactOptional(),
    is_internal: z
      .boolean()
      .meta({
        description:
          '`true` if tickets of this type are internal only and can never be shared with customers; `false` if they are, or can be, shared.',
        examples: [false],
      })
      .exactOptional(),
    created_at: z
      .int()
      .meta({ description: 'The date and time the ticket type was created.' })
      .exactOptional(),
    updated_at: z
      .int()
      .meta({ description: 'The date and time the ticket type was last updated.' })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description: 'A ticket type, used to define the data fields to be captured in a ticket.',
  })

export type TicketType = z.infer<typeof TicketTypeSchema>

export const TicketContactsSchema = z
  .object({
    type: z
      .literal('contact.list')
      .meta({ description: 'always contact.list', examples: ['contact.list'] })
      .exactOptional(),
    contacts: z
      .array(ContactReferenceSchema)
      .meta({ description: 'The list of contacts affected by this ticket.' })
      .exactOptional(),
  })
  .meta({ description: 'The list of contacts affected by a ticket.' })

export type TicketContacts = z.infer<typeof TicketContactsSchema>

export const TicketPartAuthorSchema = z
  .object({
    type: z
      .enum(['admin', 'bot', 'team', 'user'])
      .meta({ description: 'The type of the author', examples: ['admin'] })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The id of the author', examples: ['274'] })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({ description: 'The name of the author', examples: ['Operator'] })
      .exactOptional(),
    email: z
      .email()
      .meta({ description: 'The email of the author', examples: ['operator+abcd1234@intercom.io'] })
      .exactOptional(),
  })
  .meta({
    description: 'The author that wrote or triggered the part. Can be a bot, admin, team or user.',
  })

export type TicketPartAuthor = z.infer<typeof TicketPartAuthorSchema>

export const TicketPartSchema = z
  .object({
    type: z
      .string()
      .meta({ description: 'Always ticket_part', examples: ['ticket_part'] })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The id representing the ticket part.', examples: ['3'] })
      .exactOptional(),
    part_type: z
      .string()
      .meta({ description: 'The type of ticket part.', examples: ['comment'] })
      .exactOptional(),
    body: z
      .string()
      .nullable()
      .meta({
        description: 'The message body, which may contain HTML.',
        examples: ['<p>Okay!</p>'],
      })
      .exactOptional(),
    previous_ticket_state: z
      .enum(['submitted', 'in_progress', 'waiting_on_customer', 'resolved'])
      .meta({ description: 'The previous state of the ticket.', examples: ['submitted'] })
      .exactOptional(),
    ticket_state: z
      .enum(['submitted', 'in_progress', 'waiting_on_customer', 'resolved'])
      .meta({ description: 'The state of the ticket.', examples: ['submitted'] })
      .exactOptional(),
    created_at: z
      .int()
      .meta({ description: 'The time the ticket part was created.', examples: [1663597223] })
      .exactOptional(),
    updated_at: z
      .int()
      .meta({ description: 'The last time the ticket part was updated.', examples: [1663597260] })
      .exactOptional(),
    assigned_to: ReferenceSchema.nullable()
      .meta({
        description:
          'The assignee this ticket_part assigned the ticket to, as a reference whose `type` is `admin`, `team` or `bot`. When the part unassigned the ticket, `type` is `nobody_admin` and `id` is `null`. Null when the part did not change the assignment, or when the assignee has since been deleted.',
      })
      .exactOptional(),
    admin_assignee_id: z
      .int()
      .nullable()
      .meta({
        description:
          'The id of the teammate that this ticket_part assigned the ticket to, or 0 if the part removed the teammate. Null or absent when the part did not change the teammate, including an unassignment that did not name which assignee it cleared. A bot is reported here, because assignment treats anything that is not a team as a teammate.',
        examples: [991268013],
      })
      .exactOptional(),
    team_assignee_id: z
      .int()
      .nullable()
      .meta({
        description:
          'The id of the team that this ticket_part assigned the ticket to, or 0 if the part removed the team. Null or absent when the part did not change the team, including an unassignment that did not name which assignee it cleared. A part can assign a team and a teammate at the same time, for example when the team uses Round Robin distribution and the teammate is resolved inline. In that case assigned_to reports only the teammate, and these two fields report each assignee separately.',
        examples: [5017691],
      })
      .exactOptional(),
    author: TicketPartAuthorSchema.exactOptional(),
    attachments: z
      .array(PartAttachmentSchema)
      .meta({ description: 'A list of attachments for the part.' })
      .exactOptional(),
    external_id: z
      .string()
      .nullable()
      .meta({ description: 'The external id of the ticket part', examples: ['abcd1234'] })
      .exactOptional(),
    redacted: z
      .boolean()
      .meta({ description: 'Whether or not the ticket part has been redacted.', examples: [false] })
      .exactOptional(),
    app_package_code: z
      .string()
      .meta({
        description:
          "The app package code if this part was created via API. Note this field won't show if the part was not created via API.",
        examples: ['text-integration'],
      })
      .exactOptional(),
    translations: z
      .looseObject({
        original: z
          .string()
          .meta({
            description:
              'The locale code identifying the language the reply was originally written in.',
            examples: ['en'],
          })
          .exactOptional(),
      })
      .refine((val) =>
        Object.entries(val).every(
          ([key, value]) => ['original'].includes(key) || z.string().safeParse(value).success,
        ),
      )
      .nullable()
      .meta({
        description:
          'A map of the reply text keyed by locale code. Backs the `ticket.admin.replied.translated` webhook topic. `original` holds the locale code the reply was written in, when it is known; every other key holds the reply translated into that locale.',
        examples: [{ original: 'en', en: '<p>Hello</p>', fr: '<p>Bonjour</p>' }],
      })
      .exactOptional(),
    updated_attribute_data: z
      .object({
        attribute: z
          .object({
            type: z
              .literal('attribute')
              .meta({
                description: "The type of the object. Always 'attribute'.",
                examples: ['attribute'],
              }),
            id: z
              .string()
              .meta({ description: 'The unique identifier of the attribute.', examples: ['7'] }),
            label: z
              .string()
              .meta({
                description: 'The human-readable name of the attribute.',
                examples: ['Progress'],
              }),
          })
          .meta({ description: 'Information about the attribute that was updated.' }),
        value: z
          .object({
            type: z
              .literal('value')
              .meta({
                description: "The type of the object. Always 'value'.",
                examples: ['value'],
              }),
            id: z.xor([
              z
                .string()
                .nullable()
                .meta({
                  description:
                    'The value for text/number/decimal/boolean/date attributes, or the ID of the list option for list attributes.',
                  examples: ['Fast'],
                }),
              z
                .array(z.int())
                .meta({ description: 'Array of file IDs for file attributes.', examples: [[2]] }),
            ]),
            label: z.xor([
              z
                .string()
                .meta({
                  description:
                    'The display value for text/number/decimal/boolean/date/list attributes.',
                  examples: ['Fast'],
                }),
              z
                .array(z.string())
                .meta({
                  description: 'Array of file names for file attributes.',
                  examples: [['photo.png']],
                }),
            ]),
          })
          .meta({ description: 'The new value of the attribute.' }),
      })
      .nullable()
      .meta({
        description:
          'The updated attribute data of the ticket part. Only present for attribute update parts.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A Ticket Part represents a message in the ticket.' })

export type TicketPart = z.infer<typeof TicketPartSchema>

export const TicketPartsSchema = z
  .object({
    type: z
      .literal('ticket_part.list')
      .meta({ description: '', examples: ['ticket_part.list'] })
      .exactOptional(),
    ticket_parts: z
      .array(TicketPartSchema)
      .meta({
        description:
          'A list of Ticket Part objects for each ticket. There is a limit of 500 parts.',
      })
      .exactOptional(),
    total_count: z
      .int()
      .meta({ description: '', examples: [2] })
      .exactOptional(),
  })
  .meta({
    description:
      'A list of Ticket Part objects for each note and event in the ticket. There is a limit of 500 parts.',
  })

export type TicketParts = z.infer<typeof TicketPartsSchema>

export const TicketSchema = z
  .object({
    type: z
      .literal('ticket')
      .default('ticket')
      .meta({ description: 'Always ticket', examples: ['ticket'] })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the ticket which is given by Intercom.',
        examples: ['1295'],
      })
      .exactOptional(),
    ticket_id: z
      .string()
      .meta({
        description:
          'The ID of the Ticket used in the Intercom Inbox and Messenger. Do not use ticket_id for API queries.',
        examples: ['1390'],
      })
      .exactOptional(),
    category: z
      .enum(['Customer', 'Back-office', 'Tracker'])
      .meta({ description: 'Category of the Ticket.', examples: ['Customer'] })
      .exactOptional(),
    channel: z
      .string()
      .nullable()
      .meta({
        description:
          'The channel the ticket was created through. Defaults to messenger when no channel is specified at creation.',
        examples: ['messenger'],
      })
      .exactOptional(),
    ticket_attributes: TicketCustomAttributesSchema.exactOptional(),
    ticket_state: TicketStateSchema.exactOptional(),
    ticket_type: TicketTypeSchema.exactOptional(),
    contacts: TicketContactsSchema.exactOptional(),
    admin_assignee_id: z
      .int()
      .meta({
        description:
          "The id representing the admin assigned to the ticket. If it's not assigned to an admin it will return 0.",
        examples: [1295],
      })
      .exactOptional(),
    team_assignee_id: z
      .int()
      .meta({
        description:
          "The id representing the team assigned to the ticket. If it's not assigned to a team it will return 0.",
        examples: [1295],
      })
      .exactOptional(),
    created_at: z
      .int()
      .meta({
        description: 'The time the ticket was created as a UTC Unix timestamp.',
        examples: [1663597223],
      })
      .exactOptional(),
    updated_at: z
      .int()
      .meta({
        description: 'The last time the ticket was updated as a UTC Unix timestamp.',
        examples: [1663597260],
      })
      .exactOptional(),
    open: z
      .boolean()
      .meta({
        description: 'Whether or not the ticket is open. If false, the ticket is closed.',
        examples: [true],
      })
      .exactOptional(),
    snoozed_until: z
      .int()
      .meta({
        description:
          'The time the ticket will be snoozed until as a UTC Unix timestamp. If null, the ticket is not currently snoozed.',
        examples: [1663597260],
      })
      .exactOptional(),
    linked_objects: LinkedObjectListSchema.exactOptional(),
    ticket_parts: TicketPartsSchema.exactOptional(),
    is_shared: z
      .boolean()
      .meta({
        description: 'Whether or not the ticket is shared with the customer.',
        examples: [true],
      })
      .exactOptional(),
    company_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The ID of the company the ticket is associated with. Omitted when the ticket has no company.',
        examples: ['531ee472cce572a6ec000006'],
      })
      .exactOptional(),
    previous_ticket_state_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The ID of the previous ticket state from the most recent state change. Returns null if no state change history exists. Useful for tracking state transitions for reporting and compliance.',
        examples: ['7493'],
      })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'Tickets are how you track requests from your users.' })

export type Ticket = z.infer<typeof TicketSchema>

export const TicketDeletedSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the ticket.',
        examples: ['5ba682d23d7cf92bef87bfd4'],
      })
      .exactOptional(),
    object: z
      .literal('ticket')
      .meta({ description: 'always ticket', examples: ['ticket'] })
      .exactOptional(),
    deleted: z
      .boolean()
      .meta({ description: 'Whether the ticket is deleted or not.', examples: [true] })
      .exactOptional(),
  })
  .meta({ description: 'deleted ticket object' })

export type TicketDeleted = z.infer<typeof TicketDeletedSchema>

export const TicketListSchema = z
  .object({
    type: z
      .literal('ticket.list')
      .meta({ description: 'Always ticket.list', examples: ['ticket.list'] })
      .exactOptional(),
    tickets: z
      .array(TicketSchema)
      .meta({ description: 'The list of ticket objects' })
      .exactOptional(),
    total_count: z
      .int()
      .meta({ description: 'A count of the total number of objects.', examples: [12345] })
      .exactOptional(),
    pages: CursorPagesSchema.exactOptional(),
  })
  .meta({ description: 'Tickets are how you track requests from your users.' })

export type TicketList = z.infer<typeof TicketListSchema>

export const TicketReplySchema = z
  .object({
    type: z
      .literal('ticket_part')
      .meta({ description: 'Always ticket_part', examples: ['ticket_part'] })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The id representing the part.', examples: ['3'] })
      .exactOptional(),
    part_type: z
      .enum(['note', 'comment', 'quick_reply'])
      .meta({ description: 'Type of the part', examples: ['note'] })
      .exactOptional(),
    body: z
      .string()
      .nullable()
      .meta({
        description: 'The message body, which may contain HTML.',
        examples: ['<p>Okay!</p>'],
      })
      .exactOptional(),
    created_at: z
      .int()
      .meta({ description: 'The time the note was created.', examples: [1663597223] })
      .exactOptional(),
    updated_at: z
      .int()
      .meta({ description: 'The last time the note was updated.', examples: [1663597260] })
      .exactOptional(),
    author: TicketPartAuthorSchema.exactOptional(),
    attachments: z
      .array(PartAttachmentSchema)
      .meta({ description: 'A list of attachments for the part.' })
      .exactOptional(),
    redacted: z
      .boolean()
      .meta({ description: 'Whether or not the ticket part has been redacted.', examples: [false] })
      .exactOptional(),
    app_package_code: z
      .string()
      .meta({
        description:
          "The app package code if this part was created via API. Note this field won't show if the part was not created via API.",
        examples: ['text-integration'],
      })
      .exactOptional(),
    translations: z
      .looseObject({
        original: z
          .string()
          .meta({
            description:
              'The locale code identifying the language the reply was originally written in.',
            examples: ['en'],
          })
          .exactOptional(),
      })
      .refine((val) =>
        Object.entries(val).every(
          ([key, value]) => ['original'].includes(key) || z.string().safeParse(value).success,
        ),
      )
      .nullable()
      .meta({
        description:
          'A map of the reply text keyed by locale code. Backs the `ticket.admin.replied.translated` webhook topic. `original` holds the locale code the reply was written in, when it is known; every other key holds the reply translated into that locale.',
        examples: [{ original: 'en', en: '<p>Hello</p>', fr: '<p>Bonjour</p>' }],
      })
      .exactOptional(),
  })
  .meta({ description: 'A Ticket Part representing a note, comment, or quick_reply on a ticket' })

export type TicketReply = z.infer<typeof TicketReplySchema>

export const TicketStateDetailedSchema = z
  .object({
    type: z
      .string()
      .meta({
        description: "String representing the object's type. Always has the value `ticket_state`.",
        examples: ['ticket_state'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The id of the ticket state', examples: ['12'] })
      .exactOptional(),
    category: z
      .enum(['submitted', 'in_progress', 'waiting_on_customer', 'resolved'])
      .meta({ description: 'The category of the ticket state', examples: ['in_progress'] })
      .exactOptional(),
    internal_label: z
      .string()
      .meta({
        description:
          'The state the ticket is currently in, in a human readable form - visible in Intercom',
        examples: ['With Dev Team'],
      })
      .exactOptional(),
    external_label: z
      .string()
      .meta({
        description:
          'The state the ticket is currently in, in a human readable form - visible to customers, in the messenger, email and tickets portal.',
        examples: ['In Progress'],
      })
      .exactOptional(),
    archived: z
      .boolean()
      .meta({ description: 'Whether the ticket state is archived', examples: [false] })
      .exactOptional(),
    ticket_types: z
      .object({
        type: z
          .string()
          .meta({
            description: "String representing the object's type. Always has the value `list`.",
            examples: ['list'],
          })
          .exactOptional(),
        data: z
          .array(
            z.object({
              type: z
                .string()
                .meta({
                  description:
                    "String representing the object's type. Always has the value `ticket_type`.",
                  examples: ['ticket_type'],
                })
                .exactOptional(),
              id: z
                .string()
                .meta({ description: 'The id representing the ticket type.', examples: ['1295'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ description: 'The name of the ticket type', examples: ['Bug'] })
                .exactOptional(),
              description: z
                .string()
                .meta({
                  description: 'The description of the ticket type',
                  examples: ['A bug that has been reported.'],
                })
                .exactOptional(),
              icon: z
                .string()
                .meta({ description: 'The icon of the ticket type', examples: ['🐞'] })
                .exactOptional(),
              archived: z
                .boolean()
                .meta({
                  description: 'Whether the ticket type is archived or not.',
                  examples: [false],
                })
                .exactOptional(),
              is_internal: z
                .boolean()
                .meta({
                  description:
                    '`true` if tickets of this type are internal only and can never be shared with customers; `false` if they are, or can be, shared.',
                  examples: [false],
                })
                .exactOptional(),
              category: z
                .enum(['Customer', 'Back-office', 'Tracker'])
                .meta({ description: 'Category of the Ticket Type.', examples: ['Customer'] })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              "A summary of each ticket type that uses this ticket state. It doesn't include the ticket type's attributes or ticket states; retrieve the ticket type for those.",
          })
          .exactOptional(),
      })
      .meta({ description: 'A list of the ticket types that use this ticket state.' })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'A ticket state, used to define the state of a ticket.' })

export type TicketStateDetailed = z.infer<typeof TicketStateDetailedSchema>

export const TicketStateListSchema = z
  .object({
    type: z
      .string()
      .meta({
        description: "String representing the object's type. Always has the value `list`.",
        examples: ['list'],
      })
      .exactOptional(),
    data: z
      .array(TicketStateDetailedSchema)
      .meta({ description: 'A list of ticket states associated with a given ticket type.' })
      .exactOptional(),
  })
  .meta({ description: 'A list of ticket states associated with a given ticket type.' })

export type TicketStateList = z.infer<typeof TicketStateListSchema>

export const TicketTypeListSchema = z
  .object({
    type: z
      .string()
      .meta({
        description: "String representing the object's type. Always has the value `list`.",
        examples: ['list'],
      })
      .exactOptional(),
    data: z
      .array(TicketTypeSchema)
      .meta({ description: 'A list of ticket_types associated with a given workspace.' })
      .exactOptional(),
  })
  .meta({ description: 'A list of ticket types associated with a given workspace.' })

export type TicketTypeList = z.infer<typeof TicketTypeListSchema>

export const UntagCompanyRequestSchema = z
  .object({
    name: z
      .string()
      .max(191)
      .meta({
        description:
          'The name of the tag which will be untagged from the company. Names can be at most 191 characters long.',
        examples: ['Independent'],
      }),
    companies: z
      .array(
        z.object({
          id: z
            .string()
            .meta({
              description: 'The Intercom defined id representing the company.',
              examples: ['531ee472cce572a6ec000006'],
            })
            .exactOptional(),
          company_id: z
            .string()
            .meta({
              description: 'The company id you have defined for the company.',
              examples: ['6'],
            })
            .exactOptional(),
          name: z
            .string()
            .meta({
              description:
                'The name of the company, used to look it up when neither `id` nor `company_id` is given.',
              examples: ['Intercom'],
            })
            .exactOptional(),
          untag: z.boolean().meta({ description: 'Always set to true', examples: [true] }),
        }),
      )
      .meta({
        description:
          'The id, company_id or name of the company can be passed as input parameters. Companies that cannot be found are skipped.',
      }),
  })
  .meta({ description: 'You can tag a single company or a list of companies.' })

export type UntagCompanyRequest = z.infer<typeof UntagCompanyRequestSchema>

export const UpdateAudienceRequestSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'The name of the audience.', examples: ['Enterprise Accounts'] })
      .exactOptional(),
    predicates: z
      .array(PredicateSchema)
      .meta({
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
      })
      .exactOptional(),
    role_predicates: z
      .array(PredicateSchema)
      .meta({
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
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The request payload for updating an audience. All fields are optional — only provided fields will be updated.',
  })

export type UpdateAudienceRequest = z.infer<typeof UpdateAudienceRequestSchema>

export const PublishArticleDraftRequestSchema = z
  .object({
    locales: z
      .array(z.string())
      .meta({
        description:
          'The locales whose staged drafts should be published. Required on\nmultilingual workspaces; each locale must have a pending draft.\n',
        examples: [['en', 'fr']],
      })
      .exactOptional(),
    author_id: z
      .int()
      .meta({
        description:
          'The id of the teammate to publish as. This is only used when the access token is not associated with a teammate, and is then required; omitting it returns 400 `parameter_not_found`. Otherwise the authenticating teammate is used. Must be a teammate on the workspace.',
        examples: [1295],
      })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      "Optional body for publishing a staged article draft. On a single-language\nworkspace the body can be omitted. On a multilingual workspace, `locales`\nis required and lists which locales' drafts to publish.\n",
  })

export type PublishArticleDraftRequest = z.infer<typeof PublishArticleDraftRequestSchema>

export const UpdateArticleRequestSchema = z
  .object({
    title: z
      .string()
      .meta({
        description:
          "The title of the article. For multilingual articles, this will be the title of the default language's content.",
        examples: ['Thanks for everything'],
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          "The description of the article. For multilingual articles, this will be the description of the default language's content.",
        examples: ['Description of the Article'],
      })
      .exactOptional(),
    body: z
      .string()
      .meta({
        description:
          "The content of the article in HTML. For multilingual articles, this will be the body of the default language's content. Mutually exclusive with `body_markdown`.",
        examples: ['<p>This is the body in html</p>'],
      })
      .exactOptional(),
    body_markdown: z
      .string()
      .meta({
        description:
          "The content of the article in markdown. For multilingual articles, this will be the body of the default language's content. An alternative to `body` — you can provide content as markdown instead of HTML. Mutually exclusive with `body`.",
        examples: ['## Updated heading\n\nNew content.\n'],
      })
      .exactOptional(),
    author_id: z
      .int()
      .meta({
        description:
          "The id of the author of the article. For multilingual articles, this will be the id of the author of the default language's content. Must be a teammate on the help center's workspace.",
        examples: [1295],
      })
      .exactOptional(),
    state: z
      .enum(['published', 'draft'])
      .meta({
        description:
          "Whether the article will be `published` or will be a `draft`. Omitting this field leaves the publish state unchanged, so a draft stays a draft and an edit to a published article goes live immediately unless that article already has a pending draft or a scheduled publish time is set in the same request. For multilingual articles, this will be the state of the default language's content.",
        examples: ['draft'],
      })
      .exactOptional(),
    parent_id: z
      .string()
      .nullable()
      .meta({
        description:
          "The id of the collection or section to move the article into. Omitting this field or sending `null` leaves the article's parent unchanged. Send `home` to remove the article from its collection so that it stands alone.",
        examples: ['18'],
      })
      .exactOptional(),
    parent_ids: z
      .array(z.int())
      .meta({
        description:
          'The ids of the parent collections to place this article in. Send an empty array to remove the article from all collections. When provided, this takes precedence over `parent_id`.',
        examples: [[18, 19]],
      })
      .exactOptional(),
    translated_content: ArticleTranslatedContentSchema.exactOptional(),
    folder_id: z
      .int()
      .nullable()
      .meta({
        description:
          'The ID of the folder to place this article in, or null to remove it from its folder.',
        examples: [6],
      })
      .exactOptional(),
    audience_ids: z
      .array(z.int())
      .nullable()
      .meta({
        description:
          'The list of audience IDs to assign to this article for Fin AI Agent targeting. Sending a top-level `audience_ids` broadcasts the same set to every locale. Sending `audience_ids: []` clears all audience memberships from every locale. For per-locale targeting, use `translated_content.<locale>.audience_ids` instead. Sending both top-level and per-locale in the same request causes top-level to win. Unknown audience IDs return a 404 error. No partial commit occurs.',
        examples: [[1, 2]],
      })
      .exactOptional(),
    ai_chatbot_availability: z
      .boolean()
      .meta({
        description:
          "Whether the article should be available for AI Chatbot (Fin). For multilingual articles, this sets the default language's availability.",
        examples: [true],
      })
      .exactOptional(),
    ai_copilot_availability: z
      .boolean()
      .meta({
        description:
          "Whether the article should be available for AI Copilot. For multilingual articles, this sets the default language's availability.",
        examples: [true],
      })
      .exactOptional(),
    ai_sales_agent_availability: z
      .boolean()
      .meta({
        description:
          "Whether the article should be available for AI Sales Agent. For multilingual articles, this sets the default language's availability.",
        examples: [true],
      })
      .exactOptional(),
    scheduled_publish_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'ISO 8601 timestamp at which to schedule a future publish of the article. When set together with `state: "published"`, the article is scheduled instead of published immediately. Setting `null` cancels a pending publish schedule. Timestamps in the past or equal to the current time are rejected with 400 `parameter_invalid` — the value must be strictly in the future. Combining with `state: "draft"` returns 400 `parameter_invalid`. Sending in the same request as `scheduled_unpublish_at` returns 400 — only one pending schedule per article. Empty string returns 400 `parameter_invalid`.',
        examples: ['2026-12-31T09:00:00Z'],
      })
      .exactOptional(),
    scheduled_unpublish_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'ISO 8601 timestamp at which to schedule a future unpublish of the article. The article must already be published; setting `state: "published"` in the same request does not count, and the request returns 400 `parameter_invalid`. Combining with `state: "draft"` also returns 400 `parameter_invalid`. The value must be strictly in the future; timestamps in the past or equal to the current time are rejected with 400 `parameter_invalid`. Setting `null` cancels a pending unpublish schedule. Sending in the same request as `scheduled_publish_at` returns 400 — only one pending schedule per article. Empty string returns 400 `parameter_invalid`.',
        examples: ['2026-12-31T17:00:00Z'],
      })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'You can Update an Article' })

export type UpdateArticleRequest = z.infer<typeof UpdateArticleRequestSchema>

export const UpdateInternalArticleRequestSchema = z
  .object({
    title: z
      .string()
      .meta({ description: 'The title of the article.', examples: ['Thanks for everything'] })
      .exactOptional(),
    body: z
      .string()
      .meta({
        description: 'The content of the article in HTML. Mutually exclusive with `body_markdown`.',
      })
      .exactOptional(),
    body_markdown: z
      .string()
      .meta({
        description:
          'The content of the article in markdown. An alternative to `body` — you can provide content as markdown instead of HTML. Mutually exclusive with `body` and `json_blocks`.',
        examples: ['## Updated\n\nNew content.\n'],
      })
      .exactOptional(),
    json_blocks: z
      .array(z.object({}))
      .meta({
        description:
          'The content of the article as a list of content blocks. Used only when `body` is not provided. Cannot be combined with `body_markdown`. If none of `body`, `body_markdown` and `json_blocks` is provided, the existing content is kept.',
      })
      .exactOptional(),
    locale: z
      .string()
      .meta({
        description: 'The locale of the article. If omitted, the existing locale is kept.',
        examples: ['en'],
      })
      .exactOptional(),
    author_id: z
      .int()
      .meta({ description: 'The id of the author of the article.', examples: [1295] })
      .exactOptional(),
    owner_id: z
      .int()
      .meta({ description: 'The id of the author of the article.', examples: [1295] })
      .exactOptional(),
    folder_id: z
      .int()
      .nullable()
      .meta({
        description:
          'The ID of the folder to place this article in. Pass `null` to remove it from its folder. If omitted, the folder is unchanged.',
        examples: [6],
      })
      .exactOptional(),
    audience_ids: z
      .array(z.int())
      .nullable()
      .meta({
        description:
          'The list of audience IDs to target this internal article to for Fin AI Agent. Omitting the field leaves existing audience memberships unchanged (PATCH semantics). Pass `[]` to clear all audience memberships. Unknown audience IDs return a `404` error with no partial commit.',
        examples: [[1, 2]],
      })
      .exactOptional(),
    ai_chatbot_availability: z
      .boolean()
      .meta({
        description: 'Whether the internal article should be available for AI Chatbot (Fin).',
        examples: [true],
      })
      .exactOptional(),
    ai_copilot_availability: z
      .boolean()
      .meta({
        description: 'Whether the internal article should be available for AI Copilot.',
        examples: [true],
      })
      .exactOptional(),
    ai_sales_agent_availability: z
      .boolean()
      .meta({
        description: 'Whether the internal article should be available for AI Sales Agent.',
        examples: [true],
      })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'You can Update an Internal Article' })

export type UpdateInternalArticleRequest = z.infer<typeof UpdateInternalArticleRequestSchema>

export const UpdateCollectionRequestSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          "The name of the collection. For multilingual collections, this will be the name of the default language's content.",
        examples: ['collection 51'],
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          "The description of the collection. For multilingual collections, this will be the description of the default language's content.",
        examples: ['English description'],
      })
      .exactOptional(),
    icon: z
      .string()
      .meta({
        description:
          "The icon of the collection, for example `book-bookmark`. If you leave out `icon`, or send it empty, the collection's icon is reset to `folder`.",
        examples: ['book-bookmark'],
      })
      .exactOptional(),
    translated_content: GroupTranslatedContentSchema.nullable().exactOptional(),
    parent_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The id of the parent collection to move the collection into. Omitting this field or sending `null` leaves the collection where it is. Send `home` to move it to the first level.',
        examples: ['6871118'],
      })
      .exactOptional(),
    help_center_id: z
      .int()
      .nullable()
      .meta({
        description:
          "Checked against the collection's Help Center but not applied, so it can't move the collection to another Help Center.",
        examples: [123],
      })
      .exactOptional(),
  })
  .meta({ description: 'You can update a collection' })

export type UpdateCollectionRequest = z.infer<typeof UpdateCollectionRequestSchema>

export const UpdateContactRequestSchema = z
  .object({
    role: z
      .string()
      .meta({
        description:
          "The role of the contact, either `user` or `lead`. Any other value is ignored. A user can't be changed to a lead; sending `lead` for a user returns a `400` error.",
      })
      .exactOptional(),
    external_id: z
      .string()
      .meta({ description: 'A unique identifier for the contact which is given to Intercom' })
      .exactOptional(),
    email: z
      .string()
      .meta({ description: 'The contacts email', examples: ['jdoe@example.com'] })
      .exactOptional(),
    email_verified: z
      .boolean()
      .nullable()
      .meta({
        description:
          "Whether the contact has proved they own this email address, for example through a confirmation link or one-time code you sent. Send it together with `email`. `email_verified` without `email` is rejected.\n\nChanging a contact's email resets it to not verified. Intercom reuses leads with a verified email when an inbound email, conversation or ticket matches the address.",
        examples: [true],
      })
      .exactOptional(),
    phone: z
      .string()
      .nullable()
      .meta({ description: 'The contacts phone', examples: ['+353871234567'] })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({ description: 'The contacts name', examples: ['John Doe'] })
      .exactOptional(),
    avatar: z
      .string()
      .nullable()
      .meta({
        description: 'An image URL containing the avatar of a contact',
        examples: ['https://www.example.com/avatar_image.jpg'],
      })
      .exactOptional(),
    signed_up_at: z
      .int()
      .nullable()
      .meta({
        description: '(Unix timestamp in seconds) The time specified for when a contact signed up.',
        examples: [1571672154],
      })
      .exactOptional(),
    last_seen_at: z
      .int()
      .nullable()
      .meta({
        description:
          '(Unix timestamp in seconds) The time when the contact was last seen (either where the Intercom Messenger was installed or when specified manually).',
        examples: [1571672154],
      })
      .exactOptional(),
    owner_id: z
      .string()
      .nullable()
      .meta({
        description: 'The id of an admin that has been assigned account ownership of the contact',
        examples: ['321'],
      })
      .exactOptional(),
    unsubscribed_from_emails: z
      .boolean()
      .nullable()
      .meta({ description: 'Whether the contact is unsubscribed from emails', examples: [true] })
      .exactOptional(),
    sms_consent: z
      .boolean()
      .meta({
        description: 'Whether the contact has consented to receive SMS messages.',
        examples: [false],
      })
      .exactOptional(),
    unsubscribed_from_sms: z
      .boolean()
      .meta({
        description: 'Whether the contact is unsubscribed from SMS messages.',
        examples: [false],
      })
      .exactOptional(),
    language_override: z
      .string()
      .nullable()
      .meta({
        description:
          'A preferred language setting for the contact, used by the Intercom Messenger even if their browser settings change.',
        examples: ['en'],
      })
      .exactOptional(),
    custom_attributes: z
      .object({})
      .nullable()
      .meta({ description: 'The custom attributes which are set for the contact' })
      .exactOptional(),
  })
  .meta({ description: 'You can update a contact' })

export type UpdateContactRequest = z.infer<typeof UpdateContactRequestSchema>

export const UpdateContentImportSourceRequestSchema = z
  .object({
    sync_behavior: z
      .enum(['api', 'automatic', 'manual'])
      .meta({
        description:
          'If you intend to create or update External Pages via the API, this should be set to `api`. You can not change the value to or from api.',
        examples: ['api'],
      }),
    status: z
      .enum(['active', 'deactivated'])
      .default('active')
      .meta({ description: 'The status of the content import source.', examples: ['active'] })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description:
          'The URL of the content import source. It must be an http or https URL whose host is a valid public domain name. This may only be different from the existing value if the sync behavior is API.',
        examples: ['https://help.example.com'],
      }),
    audience_ids: z
      .xor([z.int(), z.array(z.int())])
      .nullable()
      .meta({
        description:
          'The unique identifiers for the audiences to associate with this content import source. Can be a single integer or an array of integers. Set to null or an empty array to remove all audiences.',
        examples: [[5678]],
      })
      .exactOptional(),
    apply_audience_to_existing_content: z
      .boolean()
      .default(false)
      .meta({
        description:
          'When true, the audience will be applied to all existing external pages belonging to this content import source.',
        examples: [false],
      })
      .exactOptional(),
  })
  .meta({ description: 'You can modify a Content Import Source of your Fin Content Library.' })

export type UpdateContentImportSourceRequest = z.infer<
  typeof UpdateContentImportSourceRequestSchema
>

export const UpdateConversationRequestSchema = z
  .object({
    read: z
      .boolean()
      .meta({ description: 'Mark a conversation as read within Intercom.', examples: [true] })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description: 'The title given to the conversation',
        examples: ['Conversation Title'],
      })
      .exactOptional(),
    custom_attributes: CustomAttributesRequestSchema.exactOptional(),
    company_id: z
      .string()
      .meta({
        description:
          'The ID of the company that the conversation is associated with. The unique identifier for the company which is given by Intercom. Set to nil to remove company.',
        examples: ['5f4d3c1c-7b1b-4d7d-a97e-6095715c6632'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Payload of the request to update a conversation' })

export type UpdateConversationRequest = z.infer<typeof UpdateConversationRequestSchema>

export const UpdateDataAttributeRequestSchema = z
  .xor([
    z.object({
      options: z
        .array(z.object({ value: z.string().exactOptional() }))
        .meta({
          description:
            'Array of objects representing the options of the list, with `value` as the key and the option as the value. At least two options are required.',
          examples: [[{ value: '1-10' }, { value: '11-50' }]],
        }),
    }),
    z.any(),
  ])
  .meta({ description: '' })

export type UpdateDataAttributeRequest = z.infer<typeof UpdateDataAttributeRequestSchema>

export const UpdateExternalPageRequestSchema = z
  .object({
    title: z
      .string()
      .meta({
        description: 'The title of the external page.',
        examples: ['Getting started with...'],
      }),
    html: z
      .string()
      .meta({
        description: 'The body of the external page in HTML.',
        examples: ['<p>Hello world!</p>'],
      }),
    url: z
      .string()
      .meta({
        description:
          "The URL of the external page. This will be used by Fin to link end users to the page it based its answer on. If omitted, the page's existing URL is removed.",
        examples: ['https://help.example.com/en/articles/1234-getting-started'],
      })
      .exactOptional(),
    ai_agent_availability: z
      .boolean()
      .meta({
        description: 'Whether the external page should be used to answer questions by AI Agent.',
        examples: [true],
      })
      .exactOptional(),
    ai_copilot_availability: z
      .boolean()
      .meta({
        description: 'Whether the external page should be used to answer questions by AI Copilot.',
        examples: [true],
      })
      .exactOptional(),
    ai_sales_agent_availability: z
      .boolean()
      .meta({
        description:
          'Whether the external page should be used to answer questions by AI Sales Agent.',
        examples: [true],
      })
      .exactOptional(),
    locale: z
      .string()
      .meta({
        description:
          'The language code of the external page, for example `en` or `fr`. It must be a language supported by the workspace.',
        examples: ['en'],
      }),
    source_id: z
      .int()
      .meta({
        description:
          'The unique identifier for the source of the external page which was given by Intercom. Every external page must be associated with a Content Import Source which represents the place it comes from and from which it inherits a default audience (configured in the UI). For a new source, make a POST request to the Content Import Source endpoint and an ID for the source will be returned in the response.',
        examples: [1234],
      }),
    external_id: z
      .string()
      .meta({
        description:
          'The identifier for the external page which was given by the source. Must be unique for the source.',
        examples: ['5678'],
      }),
    audience_ids: z
      .array(z.int())
      .nullable()
      .meta({
        description:
          'The list of audience IDs to target this external page to for Fin AI Agent. Replaces all existing audience memberships. Omitting the field leaves existing audience memberships unchanged. Pass `[]` to clear all audience memberships. Unknown audience IDs return a `404` error.',
        examples: [[1, 2]],
      })
      .exactOptional(),
  })
  .meta({ description: 'You can update an External Page in your Fin Content Library.' })

export type UpdateExternalPageRequest = z.infer<typeof UpdateExternalPageRequestSchema>

export const UpdateTicketRequestSchema = z
  .object({
    ticket_attributes: z
      .object({})
      .meta({
        description: 'The attributes set on the ticket.',
        examples: [{ _default_title_: 'example', _default_description_: 'having a problem' }],
      })
      .exactOptional(),
    ticket_state_id: z
      .string()
      .meta({
        description: 'The ID of the ticket state associated with the ticket type.',
        examples: ['123'],
      })
      .exactOptional(),
    company_id: z
      .string()
      .meta({
        description:
          'The ID of the company that the ticket is associated with. The unique identifier for the company which is given by Intercom. Set to nil to remove company.',
        examples: ['5f4d3c1c-7b1b-4d7d-a97e-6095715c6632'],
      })
      .exactOptional(),
    open: z
      .boolean()
      .meta({
        description:
          'Specify if a ticket is open. Set to false to close a ticket. Closing a ticket will also unsnooze it.',
        examples: [true],
      })
      .exactOptional(),
    is_shared: z
      .boolean()
      .meta({
        description:
          "Set to `true` to share a ticket with the customer. Only a ticket that isn't shared yet can be shared: a Back-office ticket, of a ticket type that isn't internal, that is linked to a conversation with no other shared linked ticket. Sending `false`, or `true` for a ticket that is already shared (Customer tickets are shared by default) or can't be shared (Tracker tickets), returns a `400`.",
        examples: [true],
      })
      .exactOptional(),
    snoozed_until: z
      .int()
      .meta({ description: 'The time you want the ticket to reopen.', examples: [1673609604] })
      .exactOptional(),
    admin_id: z
      .int()
      .meta({
        description:
          'The ID of the admin performing ticket update. Needed for workflows execution and attributing actions to specific admins.',
        examples: [123],
      })
      .exactOptional(),
    assignee_id: z
      .string()
      .meta({
        description:
          'The ID of the admin or team to which the ticket is assigned. Set this 0 to unassign it.',
        examples: ['123'],
      })
      .exactOptional(),
  })
  .meta({ description: 'You can update a Ticket' })

export type UpdateTicketRequest = z.infer<typeof UpdateTicketRequestSchema>

export const UpdateTicketTypeAttributeRequestSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'The name of the ticket type attribute', examples: ['Bug Priority'] })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'The description of the attribute presented to the teammate or contact',
        examples: ['Priority level of the bug'],
      })
      .exactOptional(),
    required_to_create: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether the attribute is required to be filled in when teammates are creating the ticket in Inbox.',
        examples: [false],
      })
      .exactOptional(),
    required_to_create_for_contacts: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether the attribute is required to be filled in when contacts are creating the ticket in Messenger.',
        examples: [false],
      })
      .exactOptional(),
    visible_on_create: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Whether the attribute is visible to teammates when creating a ticket in Inbox.',
        examples: [true],
      })
      .exactOptional(),
    visible_to_contacts: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Whether the attribute is visible to contacts when creating a ticket in Messenger.',
        examples: [true],
      })
      .exactOptional(),
    multiline: z
      .boolean()
      .meta({
        description:
          'Whether the attribute allows multiple lines of text (only applicable to string attributes)',
        examples: [false],
      })
      .exactOptional(),
    list_items: z
      .string()
      .meta({
        description:
          'A comma delimited list of items for the attribute value (only applicable to list attributes)',
        examples: ['Low Priority,Medium Priority,High Priority'],
      })
      .exactOptional(),
    allow_multiple_values: z
      .boolean()
      .meta({
        description:
          'Whether the attribute allows multiple files to be attached to it (only applicable to file attributes)',
        examples: [false],
      })
      .exactOptional(),
    archived: z
      .boolean()
      .meta({
        description:
          'Whether the attribute should be archived and not shown during creation of the ticket (it will still be present on previously created tickets)',
        examples: [false],
      })
      .exactOptional(),
  })
  .meta({ description: 'You can update a Ticket Type Attribute' })

export type UpdateTicketTypeAttributeRequest = z.infer<
  typeof UpdateTicketTypeAttributeRequestSchema
>

export const UpdateTicketTypeRequestSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'The name of the ticket type.', examples: ['Bug'] })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'The description of the ticket type.',
        examples: ['A bug has been occured'],
      })
      .exactOptional(),
    category: z
      .enum(['Customer', 'Back-office', 'Tracker'])
      .meta({ description: 'Category of the Ticket Type.', examples: ['Customer'] })
      .exactOptional(),
    icon: z
      .string()
      .default('🎟️')
      .meta({ description: 'The icon of the ticket type.', examples: ['🐞'] })
      .exactOptional(),
    archived: z
      .boolean()
      .meta({ description: 'The archived status of the ticket type.', examples: [false] })
      .exactOptional(),
    is_internal: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether the tickets associated with this ticket type are intended for internal use only or will be shared with customers. This is currently a limited attribute.',
        examples: [false],
      })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'The request payload for updating a ticket type.\nYou can copy the `icon` property for your ticket type from [Twemoji Cheatsheet](https://twemoji-cheatsheet.vercel.app/)\n',
  })

export type UpdateTicketTypeRequest = z.infer<typeof UpdateTicketTypeRequestSchema>

export const UpdateVisitorRequestSchema = z
  .union([z.any(), z.any()])
  .meta({ description: 'Update an existing visitor.' })

export type UpdateVisitorRequest = z.infer<typeof UpdateVisitorRequestSchema>

export const VisitorSchema = z
  .object({
    type: z
      .string()
      .default('visitor')
      .meta({ description: "Value is 'visitor'", examples: ['visitor'] })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'The Intercom defined id representing the Visitor.',
        examples: ['530370b477ad7120001d'],
      })
      .exactOptional(),
    user_id: z
      .string()
      .meta({
        description: 'Automatically generated identifier for the Visitor.',
        examples: ['8a88a590-e1c3-41e2-a502-e0649dbf721c'],
      })
      .exactOptional(),
    anonymous: z
      .boolean()
      .meta({ description: 'Identifies if this visitor is anonymous.', examples: [false] })
      .exactOptional(),
    email: z
      .email()
      .meta({ description: 'The email of the visitor.', examples: ['jane.doe@example.com'] })
      .exactOptional(),
    phone: z
      .string()
      .nullable()
      .meta({ description: 'The phone number of the visitor.', examples: ['555-555-5555'] })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({ description: 'The name of the visitor.', examples: ['Jane Doe'] })
      .exactOptional(),
    pseudonym: z
      .string()
      .nullable()
      .meta({ description: 'The pseudonym of the visitor.', examples: ['Red Duck from Dublin'] })
      .exactOptional(),
    avatar: z
      .object({
        type: z
          .string()
          .default('avatar')
          .meta({ description: '', examples: ['avatar'] })
          .exactOptional(),
        image_url: z
          .url()
          .nullable()
          .meta({
            description: 'This object represents the avatar associated with the visitor.',
            examples: ['https://example.com/avatar.png'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    app_id: z
      .string()
      .meta({
        description: 'The id of the app the visitor is associated with.',
        examples: ['hfi1bx4l'],
      })
      .exactOptional(),
    companies: z
      .object({
        type: z
          .literal('company.list')
          .meta({ description: 'The type of the object', examples: ['company.list'] })
          .exactOptional(),
        companies: z
          .array(
            z.object({
              type: z
                .literal('company')
                .meta({ description: 'The type of the object', examples: ['company'] })
                .exactOptional(),
              company_id: z
                .string()
                .nullable()
                .meta({
                  description: 'The company id you have defined for the company.',
                  examples: ['625'],
                })
                .exactOptional(),
              id: z
                .string()
                .meta({
                  description: 'The Intercom defined id representing the company.',
                  examples: ['531ee472cce572a6ec000006'],
                })
                .exactOptional(),
              name: z
                .string()
                .meta({ description: 'The name of the company.', examples: ['Blue Sun'] })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'Companies are returned in a reduced form here, with only these four keys.',
          })
          .exactOptional(),
      })
      .exactOptional(),
    location_data: z
      .object({
        type: z
          .string()
          .default('location_data')
          .meta({ description: '', examples: ['location_data'] })
          .exactOptional(),
        city_name: z
          .string()
          .meta({ description: 'The city name of the visitor.', examples: ['Dublin'] })
          .exactOptional(),
        continent_code: z
          .string()
          .meta({ description: 'The continent code of the visitor.', examples: ['EU'] })
          .exactOptional(),
        country_code: z
          .string()
          .meta({ description: 'The country code of the visitor.', examples: ['IRL'] })
          .exactOptional(),
        country_name: z
          .string()
          .meta({ description: 'The country name of the visitor.', examples: ['Ireland'] })
          .exactOptional(),
        postal_code: z
          .string()
          .meta({ description: 'The postal code of the visitor.', examples: ['D02 N960'] })
          .exactOptional(),
        region_name: z
          .string()
          .meta({ description: 'The region name of the visitor.', examples: ['Leinster'] })
          .exactOptional(),
        timezone: z
          .string()
          .meta({ description: 'The timezone of the visitor.', examples: ['Europe/Dublin'] })
          .exactOptional(),
      })
      .exactOptional(),
    last_request_at: z
      .int()
      .meta({
        description: 'The time the Lead last recorded making a request.',
        examples: [1663597260],
      })
      .exactOptional(),
    created_at: z
      .int()
      .meta({ description: 'The time the Visitor was added to Intercom.', examples: [1663597223] })
      .exactOptional(),
    remote_created_at: z
      .int()
      .meta({ description: 'The time the Visitor was added to Intercom.', examples: [1663597223] })
      .exactOptional(),
    signed_up_at: z
      .int()
      .meta({
        description: 'The time the Visitor signed up for your product.',
        examples: [1663597223],
      })
      .exactOptional(),
    updated_at: z
      .int()
      .meta({ description: 'The last time the Visitor was updated.', examples: [1663597260] })
      .exactOptional(),
    session_count: z
      .int()
      .meta({ description: 'The number of sessions the Visitor has had.', examples: [1] })
      .exactOptional(),
    social_profiles: z
      .object({
        type: z
          .literal('social_profile.list')
          .meta({ description: 'The type of the object', examples: ['social_profile.list'] })
          .exactOptional(),
        social_profiles: z.array(z.string()).exactOptional(),
      })
      .exactOptional(),
    owner_id: z
      .string()
      .nullable()
      .meta({ description: 'The id of the admin that owns the Visitor.', examples: ['5169261'] })
      .exactOptional(),
    unsubscribed_from_emails: z
      .boolean()
      .meta({ description: 'Whether the Visitor is unsubscribed from emails.', examples: [false] })
      .exactOptional(),
    marked_email_as_spam: z
      .boolean()
      .meta({
        description: 'Identifies if this visitor has marked an email as spam.',
        examples: [false],
      })
      .exactOptional(),
    has_hard_bounced: z
      .boolean()
      .meta({ description: 'Identifies if this visitor has had a hard bounce.', examples: [false] })
      .exactOptional(),
    tags: z
      .object({
        type: z
          .literal('tag.list')
          .meta({ description: 'The type of the object', examples: ['tag.list'] })
          .exactOptional(),
        tags: z
          .array(
            z.object({
              type: z
                .literal('tag')
                .meta({ description: 'The type of the object', examples: ['tag'] })
                .exactOptional(),
              id: z
                .string()
                .meta({ description: 'The id of the tag.', examples: ['8482'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ description: 'The name of the tag.', examples: ['tag_name'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    segments: z
      .object({
        type: z
          .literal('segment.list')
          .meta({ description: 'The type of the object', examples: ['segment.list'] })
          .exactOptional(),
        segments: z
          .array(
            z.object({
              type: z
                .literal('segment')
                .meta({ description: 'The type of the object', examples: ['segment'] })
                .exactOptional(),
              id: z
                .string()
                .meta({
                  description: 'The Intercom defined id representing the segment.',
                  examples: ['56203d455f71e8285f000020'],
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    custom_attributes: z
      .record(z.string(), z.union([z.string().nullable(), z.int(), z.number(), z.boolean()]))
      .meta({ description: 'The custom attributes you have set on the Visitor.' })
      .exactOptional(),
    referrer: z
      .string()
      .nullable()
      .meta({ description: 'The referer of the visitor.', examples: ['https://www.google.com/'] })
      .exactOptional(),
    utm_campaign: z
      .string()
      .nullable()
      .meta({ description: 'The utm_campaign of the visitor.', examples: ['intercom-link'] })
      .exactOptional(),
    utm_content: z
      .string()
      .nullable()
      .meta({ description: 'The utm_content of the visitor.', examples: ['banner'] })
      .exactOptional(),
    utm_medium: z
      .string()
      .nullable()
      .meta({ description: 'The utm_medium of the visitor.', examples: ['email'] })
      .exactOptional(),
    utm_source: z
      .string()
      .nullable()
      .meta({ description: 'The utm_source of the visitor.', examples: ['Intercom'] })
      .exactOptional(),
    utm_term: z
      .string()
      .nullable()
      .meta({ description: 'The utm_term of the visitor.', examples: ['messenger'] })
      .exactOptional(),
    do_not_track: z
      .boolean()
      .nullable()
      .meta({
        description: 'Identifies if this visitor has do not track enabled.',
        examples: [false],
      })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'Visitors are useful for representing anonymous people that have not yet been identified. They usually represent website visitors. Visitors are not visible in Intercom platform. The Visitors resource provides methods to fetch, update, convert and delete.',
  })

export type Visitor = z.infer<typeof VisitorSchema>

export const VisitorDeletedObjectSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the visitor which is given by Intercom.',
        examples: ['530370b477ad7120001d'],
      })
      .exactOptional(),
    type: z
      .literal('visitor')
      .meta({ description: 'The type of object which was deleted', examples: ['visitor'] })
      .exactOptional(),
    user_id: z
      .string()
      .meta({
        description: 'Automatically generated identifier for the Visitor.',
        examples: ['8a88a590-e1c3-41e2-a502-e0649dbf721c'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Response returned when an object is deleted' })

export type VisitorDeletedObject = z.infer<typeof VisitorDeletedObjectSchema>

export const WorkflowExportSchema = z
  .object({
    export_version: z
      .string()
      .meta({ description: 'The version of the export format.', examples: ['1.0'] })
      .exactOptional(),
    exported_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp when the export was generated.',
        examples: ['2026-01-26T12:00:00Z'],
      })
      .exactOptional(),
    app_id: z
      .int()
      .meta({ description: 'The workspace identifier.', examples: [12345] })
      .exactOptional(),
    workflow: z
      .object({
        id: z
          .string()
          .meta({
            description:
              "The unique identifier for the workflow. This is not the ruleset ID that the export endpoint's `id` path parameter expects.",
            examples: ['67890'],
          })
          .exactOptional(),
        title: z
          .string()
          .meta({ description: 'The title of the workflow.', examples: ['My Workflow'] })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({
            description: 'The description of the workflow.',
            examples: ['A workflow that handles customer inquiries'],
          })
          .exactOptional(),
        trigger_type: z
          .string()
          .meta({
            description: 'The type of trigger that starts this workflow.',
            examples: ['inbound_conversation'],
          })
          .exactOptional(),
        state: z
          .enum(['live', 'draft', 'paused'])
          .meta({ description: 'The current state of the workflow.', examples: ['live'] })
          .exactOptional(),
        target_channels: z
          .array(z.string())
          .meta({ description: 'The channels this workflow targets.', examples: [['chat']] })
          .exactOptional(),
        preferred_devices: z
          .array(z.string())
          .meta({
            description: 'The preferred devices for this workflow.',
            examples: [['desktop', 'mobile']],
          })
          .exactOptional(),
        created_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'When the workflow was created.',
            examples: ['2025-06-15T10:30:00Z'],
          })
          .exactOptional(),
        updated_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'When the workflow was last updated.',
            examples: ['2026-01-20T14:45:00Z'],
          })
          .exactOptional(),
        targeting: z
          .object({})
          .nullable()
          .meta({ description: 'The targeting rules for this workflow.' })
          .exactOptional(),
        snapshot: z
          .object({})
          .nullable()
          .meta({ description: 'The current snapshot of workflow steps and configuration.' })
          .exactOptional(),
        attributes: z
          .array(z.object({}))
          .meta({ description: 'Custom attributes defined for this workflow.' })
          .exactOptional(),
        embedded_rules: z
          .array(z.object({}))
          .meta({ description: 'Rules embedded within the workflow steps.' })
          .exactOptional(),
      })
      .meta({ description: 'The workflow configuration.' })
      .exactOptional(),
  })
  .meta({ description: 'A workflow export containing the complete workflow configuration.' })

export type WorkflowExport = z.infer<typeof WorkflowExportSchema>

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
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: AdminWithAppSchema,
})

export const getMacrosIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: MacroSchema,
})

export const getMacrosHandler = defineHandler({
  query: z.object({
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(150),
      )
      .default(50)
      .exactOptional(),
    starting_after: z.string().exactOptional(),
    updated_since: z.coerce.bigint().pipe(z.int64()).exactOptional(),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: MacroListSchema,
})

export const putAdminsAdminIdAwayHandler = defineHandler({
  param: z.object({
    admin_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: z.object({
    away_mode_enabled: z
      .boolean()
      .meta({
        description:
          'Set to `true` to change the status of the admin to away, or `false` to set them back to active.',
        examples: [true],
      }),
    away_mode_reassign: z
      .boolean()
      .meta({
        description: 'Set to "true" to assign any new conversation replies to your default inbox.',
        examples: [false],
      }),
    away_status_reason_id: z
      .int()
      .meta({
        description:
          "The unique identifier of the away status reason. Only allowed when `away_mode_enabled` is `true`, and the reason can't be archived, unless it is already the admin's current reason. Required if your workspace makes away status reasons mandatory.",
        examples: [12345],
      })
      .exactOptional(),
  }),
  response: AdminSchema,
})

export const getAdminsActivityLogsHandler = defineHandler({
  query: z.object({
    created_at_after: z.string().exactOptional(),
    created_at_before: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .default(20)
      .exactOptional(),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: ActivityLogListSchema,
})

export const postAdminsActivityLogsSearchHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: z.object({
    created_at_after: z
      .int()
      .meta({
        description:
          'The start date that you request data for. It must be formatted as a UNIX timestamp. If you leave it out, it defaults to 30 days before the request.',
        examples: [1677253093],
      })
      .exactOptional(),
    created_at_before: z
      .int()
      .meta({
        description:
          'The end date that you request data for. It must be formatted as a UNIX timestamp. If you leave it out, it defaults to the time of the request.',
        examples: [1677861493],
      })
      .exactOptional(),
    event_types: z
      .array(z.string())
      .meta({
        description:
          'An optional list of event types to filter activity logs by. Use the list all activity log event types endpoint to retrieve available values.',
        examples: [['app_name_change', 'message_state_change']],
      })
      .exactOptional(),
    page: z
      .int()
      .default(1)
      .meta({ description: 'The page number of results to return.', examples: [1] })
      .exactOptional(),
    per_page: z
      .int()
      .min(1)
      .max(250)
      .default(20)
      .meta({
        description: 'The number of results per page. Must be between 1 and 250.',
        examples: [20],
      })
      .exactOptional(),
  }),
  response: ActivityLogListSchema,
})

export const getAdminsActivityLogEventTypesHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: ActivityLogEventTypeListSchema,
})

export const getAdminsHandler = defineHandler({
  query: z.object({ display_avatar: z.stringbool().exactOptional() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: AdminListSchema,
})

export const getAdminsAdminIdHandler = defineHandler({
  param: z.object({
    admin_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: AdminSchema,
})

export const deleteAdminsRemoveHandler = defineHandler({
  query: z.object({
    admin_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    reassign_messages_admin_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    reassign_owner_admin_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    reassign_articles_author_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    reassign_conversations_admin_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    reassign_replies_teams: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            team_id: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({ examples: [789] })
              .exactOptional(),
            assignee_id: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({ examples: [456] })
              .exactOptional(),
          }),
        ),
      )
      .exactOptional(),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: z.object({
    id: z
      .string()
      .meta({ description: 'The unique identifier of the removed admin.', examples: ['123'] })
      .exactOptional(),
    object: z
      .literal('admin')
      .meta({ examples: ['admin'] })
      .exactOptional(),
    removed: z
      .literal('true')
      .meta({
        description: 'Whether the admin was removed. Returned as the string `"true"`.',
        examples: ['true'],
      })
      .exactOptional(),
  }),
})

export const getOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsIdHandler =
  defineHandler({
    param: z.object({ office_hours_schedule_id: z.string(), id: z.string() }),
    header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
    response: OfficeHoursExceptionSchema,
  })

export const putOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsIdHandler =
  defineHandler({
    param: z.object({ office_hours_schedule_id: z.string(), id: z.string() }),
    header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
    json: UpdateOfficeHoursExceptionRequestSchema,
    response: OfficeHoursExceptionSchema,
  })

export const deleteOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsIdHandler =
  defineHandler({
    param: z.object({ office_hours_schedule_id: z.string(), id: z.string() }),
    header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
    response: z.object({
      id: z
        .string()
        .meta({ examples: ['456'] })
        .exactOptional(),
      object: z
        .string()
        .meta({ examples: ['office_hours_exception'] })
        .exactOptional(),
      deleted: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
    }),
  })

export const getOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsHandler =
  defineHandler({
    param: z.object({ office_hours_schedule_id: z.string() }),
    header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
    response: OfficeHoursExceptionListSchema,
  })

export const postOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsHandler =
  defineHandler({
    param: z.object({ office_hours_schedule_id: z.string() }),
    header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
    json: CreateOfficeHoursExceptionRequestSchema,
    response: OfficeHoursExceptionSchema,
  })

export const getOfficeHoursSchedulesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: OfficeHoursScheduleSchema,
})

export const putOfficeHoursSchedulesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: UpdateOfficeHoursScheduleRequestSchema,
  response: OfficeHoursScheduleSchema,
})

export const deleteOfficeHoursSchedulesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: z.object({
    id: z
      .string()
      .meta({ examples: ['123'] })
      .exactOptional(),
    object: z
      .string()
      .meta({ examples: ['office_hours_schedule'] })
      .exactOptional(),
    deleted: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
  }),
})

export const getOfficeHoursSchedulesHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: OfficeHoursScheduleListSchema,
})

export const postOfficeHoursSchedulesHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: CreateOfficeHoursScheduleRequestSchema,
  response: OfficeHoursScheduleSchema,
})

export const getAiContentImportSourcesHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(150),
      )
      .default(50)
      .exactOptional(),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: ContentImportSourcesListSchema,
})

export const postAiContentImportSourcesHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: CreateContentImportSourceRequestSchema,
  response: ContentImportSourceSchema,
})

export const getAiContentImportSourcesSourceIdHandler = defineHandler({
  param: z.object({ source_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: ContentImportSourceSchema,
})

export const putAiContentImportSourcesSourceIdHandler = defineHandler({
  param: z.object({ source_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: UpdateContentImportSourceRequestSchema,
  response: ContentImportSourceSchema,
})

export const deleteAiContentImportSourcesSourceIdHandler = defineHandler({
  param: z.object({ source_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
})

export const getAiExternalPagesHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(150),
      )
      .default(50)
      .exactOptional(),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: ExternalPagesListSchema,
})

export const postAiExternalPagesHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: CreateExternalPageRequestSchema,
  response: ExternalPageSchema,
})

export const getAiExternalPagesPageIdHandler = defineHandler({
  param: z.object({ page_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: ExternalPageSchema,
})

export const putAiExternalPagesPageIdHandler = defineHandler({
  param: z.object({ page_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: UpdateExternalPageRequestSchema,
  response: ExternalPageSchema,
})

export const deleteAiExternalPagesPageIdHandler = defineHandler({
  param: z.object({ page_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: ExternalPageSchema,
})

export const postAiExternalPagesExternalPageIdTagsHandler = defineHandler({
  param: z.object({ external_page_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: z.object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier of the tag to apply, as given by Intercom.',
        examples: ['7522907'],
      }),
    admin_id: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional id of the teammate to attribute the tagging to. Defaults to the authenticating teammate.',
        examples: ['1234'],
      })
      .exactOptional(),
  }),
  response: TagSchema,
})

export const deleteAiExternalPagesExternalPageIdTagsIdHandler = defineHandler({
  param: z.object({ external_page_id: z.string(), id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: TagSchema,
})

export const getArticlesHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(250),
      )
      .exactOptional(),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: ArticleListSchema,
})

export const postArticlesHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: CreateArticleRequestSchema,
  response: ArticleSchema,
})

export const getArticlesArticleIdHandler = defineHandler({
  param: z.object({
    article_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: ArticleSchema,
})

export const putArticlesArticleIdHandler = defineHandler({
  param: z.object({
    article_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: UpdateArticleRequestSchema,
  response: ArticleSchema,
})

export const deleteArticlesArticleIdHandler = defineHandler({
  param: z.object({
    article_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: DeletedArticleObjectSchema,
})

export const getArticlesIdDraftHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: ArticleSchema,
})

export const putArticlesIdDraftHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: UpdateArticleRequestSchema,
  response: ArticleSchema,
})

export const postArticlesIdDraftPublishHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: PublishArticleDraftRequestSchema,
  response: ArticleSchema,
})

export const postArticlesArticleIdTagsHandler = defineHandler({
  param: z.object({
    article_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: z.object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier of the tag to apply, as given by Intercom.',
        examples: ['7522907'],
      }),
    admin_id: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional id of the teammate to attribute the tagging to. Defaults to the authenticating teammate. Does not affect authorization.',
        examples: ['1234'],
      })
      .exactOptional(),
  }),
  response: TagSchema,
})

export const deleteArticlesArticleIdTagsIdHandler = defineHandler({
  param: z.object({
    article_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    id: z.string(),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: TagSchema,
})

export const getArticlesArticleIdVersionsHandler = defineHandler({
  param: z.object({
    article_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    locale: z.string().exactOptional(),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: ArticleVersionListSchema,
})

export const getArticlesArticleIdVersionsIdHandler = defineHandler({
  param: z.object({
    article_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    id: z.string(),
  }),
  query: z.object({ locale: z.string().exactOptional() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: ArticleVersionSchema,
})

export const getArticlesSearchHandler = defineHandler({
  query: z.object({
    phrase: z.string().max(500).exactOptional(),
    state: z.enum(['published', 'draft', 'all']).default('published').exactOptional(),
    help_center_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    highlight: z.stringbool().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: ArticleSearchResponseSchema,
})

export const getAwayStatusReasonsHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: AwayStatusReasonListSchema,
})

export const getAudiencesHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: AudienceListSchema,
})

export const postAudiencesHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: CreateAudienceRequestSchema,
  response: AudienceSchema,
})

export const getAudiencesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: AudienceSchema,
})

export const putAudiencesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: UpdateAudienceRequestSchema,
  response: AudienceSchema,
})

export const deleteAudiencesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
})

export const postExportReportingDataEnqueueHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: z.object({
    dataset_id: z.string().meta({ examples: ['conversation'] }),
    attribute_ids: z
      .array(z.string())
      .meta({
        description:
          'List of attribute identifiers to include in the export. Requires qualified_id format (e.g., "people.Brand", "standard.conversation_id"). Use the qualified_id returned from the get_datasets response.',
        examples: [['standard.conversation_id', 'timestamp.conversation_started_at']],
      }),
    start_time: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          "Start of the export period, as a Unix timestamp in seconds. Must be within your workspace's reporting data retention period, which is 2 years by default (3 years for workspaces with extended retention).",
        examples: [1788220800],
      }),
    end_time: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'End of the export period, as a Unix timestamp in seconds. Must not be earlier than start_time and must also be within the retention period.',
        examples: [1788307200],
      }),
  }),
  response: z.object({
    job_identifier: z
      .string()
      .meta({ examples: ['job1'] })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description: 'The status of the job. A newly enqueued job is `pending`.',
        examples: ['pending'],
      })
      .exactOptional(),
    download_url: z
      .string()
      .meta({ description: 'Empty until the job is complete.' })
      .exactOptional(),
    download_expires_at: z
      .string()
      .meta({ description: 'Empty until the job is complete.' })
      .exactOptional(),
  }),
})

export const getExportReportingDataJobIdentifierHandler = defineHandler({
  param: z.object({ job_identifier: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: z.object({
    job_identifier: z
      .string()
      .meta({ description: 'Unique identifier of the job.' })
      .exactOptional(),
    status: z
      .enum(['pending', 'complete', 'failed'])
      .meta({ description: 'The status of the job.' })
      .exactOptional(),
    download_url: z
      .string()
      .meta({
        description: 'The URL to download the export from. Empty until the job is complete.',
      })
      .exactOptional(),
    download_expires_at: z
      .xor([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string().max(0),
      ])
      .meta({
        description:
          'The time after which the export can no longer be downloaded, as a Unix timestamp in seconds. Empty string until the job is complete.',
      })
      .exactOptional(),
  }),
})

export const getExportReportingDataGetDatasetsHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: z.object({
    type: z
      .string()
      .meta({ examples: ['list'] })
      .exactOptional(),
    data: z
      .array(
        z.object({
          id: z
            .string()
            .meta({ examples: ['conversation'] })
            .exactOptional(),
          name: z
            .string()
            .meta({ examples: ['Conversation'] })
            .exactOptional(),
          description: z
            .string()
            .meta({ examples: ['Conversation-level details: status, channel, assignee.'] })
            .exactOptional(),
          default_time_attribute_id: z
            .string()
            .meta({ examples: ['conversation.conversation_created_at'] })
            .exactOptional(),
          attributes: z
            .array(
              z.object({
                id: z
                  .string()
                  .meta({
                    description:
                      'The simple attribute identifier. Note that this may be ambiguous if the same name exists across different attribute types. Use qualified_id when calling the enqueue endpoint.',
                    examples: ['conversation_id'],
                  })
                  .exactOptional(),
                qualified_id: z
                  .string()
                  .meta({
                    description:
                      'A namespaced identifier that uniquely identifies the attribute across all types. Format is "prefix.name" (e.g., "people.Brand", "conversation.Brand"). Required when calling the enqueue endpoint.',
                    examples: ['standard.conversation_id'],
                  })
                  .exactOptional(),
                name: z
                  .string()
                  .meta({ examples: ['Conversation ID'] })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const postExportContentDataHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: CreateDataExportsRequestSchema,
  response: DataExportSchema,
})

export const getExportContentDataJobIdentifierHandler = defineHandler({
  param: z.object({ job_identifier: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: DataExportSchema,
})

export const postExportCancelJobIdentifierHandler = defineHandler({
  param: z.object({ job_identifier: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: DataExportSchema,
})

export const getExportWorkflowsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ examples: ['12345'] }) }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: WorkflowExportSchema,
})

export const getDownloadReportingDataJobIdentifierHandler = defineHandler({
  param: z.object({ job_identifier: z.string() }),
  header: z.object({
    'intercom-version': IntercomVersionSchema.exactOptional(),
    accept: z.literal('application/octet-stream').meta({ examples: ['application/octet-stream'] }),
  }),
})

export const getDownloadContentDataJobIdentifierHandler = defineHandler({
  param: z.object({ job_identifier: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
})

export const postFinStartHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: z.object({
    conversation_id: z
      .string()
      .meta({
        description: 'The ID of the conversation that is calling Fin via this API.',
        examples: ['ext-123'],
      }),
    message: FinAgentMessageSchema,
    user: FinAgentUserSchema,
    attachments: z
      .array(FinAgentAttachmentSchema)
      .max(10)
      .meta({
        description:
          'An array of attachments to include with the message. Maximum of 10 attachments.',
      })
      .exactOptional(),
    conversation_metadata: FinAgentConversationMetadataSchema.exactOptional(),
    environment: z
      .string()
      .meta({
        description:
          "The identifier of the environment to start the conversation in. Only Fin for Platforms workspaces use it; other workspaces ignore it. Use the same value as `messenger_environment` in your Messenger installation. Defaults to the workspace's default environment. On a Fin for Platforms workspace, an identifier that matches no environment returns a 422 error.",
        examples: ['a1b2c3d4e5'],
      })
      .exactOptional(),
    response_format: z
      .enum(['html', 'markdown'])
      .default('html')
      .meta({
        description:
          "The format of the `body` in Fin's replies. Defaults to `html`. Requesting `markdown` on a workspace where it is not enabled returns a 403 error.",
        examples: ['html'],
      })
      .exactOptional(),
  }),
  response: z.object({
    conversation_id: z
      .string()
      .meta({ description: 'The ID of the conversation.', examples: ['ext-123'] })
      .exactOptional(),
    intercom_conversation_id: z
      .string()
      .meta({
        description:
          'The internal Intercom conversation ID, useful for matching this Agent API session to the conversation in Intercom.',
        examples: ['192837465'],
      })
      .exactOptional(),
    user_id: z
      .string()
      .meta({ description: 'The ID of the user.', examples: ['user-456'] })
      .exactOptional(),
    status: z
      .enum(['thinking', 'replying', 'awaiting_user_reply', 'escalated', 'resolved', 'complete'])
      .meta({
        description:
          "Fin's status when the request was accepted. Always `thinking`; later statuses arrive as events.\n",
        examples: ['thinking'],
      })
      .exactOptional(),
    created_at_ms: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp the response was created at, with millisecond precision.',
        examples: ['2025-01-24T10:00:00.123Z'],
      })
      .exactOptional(),
    errors: FinAgentAttributeErrorsSchema.exactOptional(),
  }),
})

export const postFinReplyHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: z.object({
    conversation_id: z
      .string()
      .meta({ description: 'The ID of the conversation.', examples: ['123456'] }),
    message: FinAgentMessageSchema,
    user: FinAgentUserSchema,
    attachments: z
      .array(FinAgentAttachmentSchema)
      .max(10)
      .meta({
        description:
          'An array of attachments to include with the message. Maximum of 10 attachments.',
      })
      .exactOptional(),
    response_format: z
      .enum(['html', 'markdown'])
      .default('html')
      .meta({
        description:
          "The format of the `body` in Fin's replies. Defaults to `html`. Requesting `markdown` on a workspace where it is not enabled returns a 403 error.",
        examples: ['html'],
      })
      .exactOptional(),
  }),
  response: z.object({
    conversation_id: z
      .string()
      .meta({ description: 'The ID of the conversation.', examples: ['ext-123'] })
      .exactOptional(),
    intercom_conversation_id: z
      .string()
      .meta({
        description:
          'The internal Intercom conversation ID, useful for matching this Agent API session to the conversation in Intercom.',
        examples: ['192837465'],
      })
      .exactOptional(),
    user_id: z
      .string()
      .meta({ description: 'The ID of the user.', examples: ['user-456'] })
      .exactOptional(),
    status: z
      .enum(['thinking', 'replying', 'awaiting_user_reply', 'escalated', 'resolved', 'complete'])
      .meta({
        description:
          "Fin's status when the request was accepted. Always `thinking`; later statuses arrive as events.\n",
        examples: ['thinking'],
      })
      .exactOptional(),
    created_at_ms: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp the response was created at, with millisecond precision.',
        examples: ['2025-01-24T10:00:00.123Z'],
      })
      .exactOptional(),
    errors: FinAgentAttributeErrorsSchema.exactOptional(),
  }),
})

export const postFinCsatHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: z.object({
    conversation_id: z
      .string()
      .meta({
        description:
          'Your external conversation ID — the same ID you started the conversation with, and the one echoed on the `csat_requested` event.',
        examples: ['ext-123'],
      }),
    rating: z
      .enum(['terrible', 'bad', 'ok', 'good', 'amazing'])
      .meta({
        description:
          "The rating the user selected — one of the `key` values from the `csat_requested` event's options.",
        examples: ['amazing'],
      }),
    remark: z
      .string()
      .meta({
        description:
          'Optional free-text comment the user left alongside the rating. Can be added to an already-rated survey, but only once — the rating locks after a remark is recorded.',
        examples: ['Fin solved my problem in seconds.'],
      })
      .exactOptional(),
  }),
  response: z.object({
    conversation_id: z
      .string()
      .meta({ description: 'The external ID of the rated conversation.', examples: ['ext-123'] })
      .exactOptional(),
    rating: z
      .enum(['terrible', 'bad', 'ok', 'good', 'amazing'])
      .meta({ description: 'The rating now recorded on the conversation.', examples: ['amazing'] })
      .exactOptional(),
    status: z
      .literal('rated')
      .meta({ description: 'The result of the submission.', examples: ['rated'] })
      .exactOptional(),
  }),
})

export const postFinCapabilitiesHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: z.object({
    user: z.intersection(
      FinAgentUserSchema,
      z
        .any()
        .meta({
          description:
            'The user to list capabilities for. If no user exists for the id, one is created from the supplied details; if the user already exists, the supplied email and attributes update it.',
        }),
    ),
  }),
  response: z.object({
    version: z
      .string()
      .meta({
        description: 'The API version the capabilities document was generated for.',
        examples: ['2.17'],
      })
      .exactOptional(),
    capabilities: z
      .array(
        z.object({
          name: z
            .string()
            .meta({
              description:
                'The capability name. Procedures are named `run_procedure_<title_slug>_<id>`, with the slug cut to 80 characters, or `run_procedure_<id>` when the title gives no usable slug (for example a blank or non-Latin title); the static actions are named `reply`, `ask`, and `escalate`.',
              examples: ['run_procedure_reset_password_12345'],
            })
            .exactOptional(),
          description: z
            .string()
            .nullable()
            .meta({
              description:
                'A description of the capability. For a procedure, the text is wrapped in `<untrusted-content>` tags, and is null when the procedure has no description.',
              examples: [
                "Send a user reply into an existing Fin conversation and get Fin's next turn. Use this to continue any ongoing conversation — including one opened by a procedure run — whenever its status is `awaiting_user_reply`.",
              ],
            })
            .exactOptional(),
          inputSchema: z
            .any()
            .meta({
              description:
                "A JSON Schema describing the request body to send to the capability's endpoint.",
            })
            .exactOptional(),
          endpoint: z
            .string()
            .meta({
              description: 'The endpoint path to call to use this capability.',
              examples: ['/fin/procedures/12345/run'],
            })
            .exactOptional(),
          method: z
            .string()
            .meta({ description: 'The HTTP method to use.', examples: ['POST'] })
            .exactOptional(),
        }),
      )
      .meta({
        description: 'The list of capabilities available to this user, as tool definitions.',
      })
      .exactOptional(),
    errors: FinAgentAttributeErrorsSchema.exactOptional(),
  }),
})

export const postFinAskHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: z.object({
    conversation_id: z
      .string()
      .meta({
        description:
          'Your external conversation ID. Fin creates a conversation for this ID. If a conversation already exists for it, use `/fin/reply` instead.',
        examples: ['ext-123'],
      }),
    message: FinAgentMessageSchema,
    user: FinAgentUserSchema,
    conversation_metadata: FinAgentConversationMetadataSchema.exactOptional(),
    attachments: z
      .array(FinAgentAttachmentSchema)
      .max(10)
      .meta({
        description:
          'An array of attachments to include with the message. Maximum of 10 attachments.',
      })
      .exactOptional(),
    environment: z
      .string()
      .meta({
        description:
          "The identifier of the environment to start the conversation in. Only Fin for Platforms workspaces use it; other workspaces ignore it. Use the same value as `messenger_environment` in your Messenger installation. Defaults to the workspace's default environment. On a Fin for Platforms workspace, an identifier that matches no environment returns a 422 error.",
        examples: ['a1b2c3d4e5'],
      })
      .exactOptional(),
    response_format: z
      .enum(['html', 'markdown'])
      .default('html')
      .meta({
        description:
          "The format of the `body` in Fin's replies. Defaults to `html`. Requesting `markdown` on a workspace where it is not enabled returns a 403 error.",
        examples: ['html'],
      })
      .exactOptional(),
  }),
  response: z.object({
    conversation_id: z
      .string()
      .meta({ description: 'The external ID of the conversation.', examples: ['ext-123'] })
      .exactOptional(),
    intercom_conversation_id: z
      .string()
      .meta({
        description:
          'The internal Intercom conversation ID, useful for matching this Agent API session to the conversation in Intercom.',
        examples: ['192837465'],
      })
      .exactOptional(),
    user_id: z
      .string()
      .meta({ description: 'The ID of the user.', examples: ['user-456'] })
      .exactOptional(),
    status: z
      .enum(['thinking', 'replying', 'resolved', 'complete'])
      .meta({
        description:
          "Fin's status when the request was accepted. Always `thinking`; later statuses arrive as events.\n",
        examples: ['thinking'],
      })
      .exactOptional(),
    created_at_ms: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp the response was created at, with millisecond precision.',
        examples: ['2025-01-24T10:00:00.123Z'],
      })
      .exactOptional(),
    errors: FinAgentAttributeErrorsSchema.exactOptional(),
  }),
})

export const postFinProceduresProcedureIdRunHandler = defineHandler({
  param: z.object({ procedure_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: z.object({
    conversation_id: z
      .string()
      .meta({
        description:
          'Your external conversation ID. Fin creates a conversation for this ID. If a conversation already exists for it, use `/fin/reply` instead.',
        examples: ['ext-123'],
      }),
    user: FinAgentUserSchema,
    message: z
      .object({
        body: z
          .string()
          .meta({
            description: 'The body of the message.',
            examples: ['Starting your refund request.'],
          }),
        author: z
          .enum(['user', 'agent', 'fin'])
          .meta({
            description:
              'Accepted but has no effect. The trigger message is always posted as an operator message.',
            examples: ['agent'],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Optional message posted to the conversation before the procedure runs. Only `body` is required.',
      })
      .exactOptional(),
    conversation_metadata: z
      .object({
        attributes: z
          .any()
          .meta({
            description: 'A hash of conversation attributes. Limit to 20 attributes.\n',
            examples: [{ order_id: '98765' }],
          })
          .exactOptional(),
      })
      .meta({
        description: 'Metadata about the conversation. Only attributes are accepted (no history).',
      })
      .exactOptional(),
    environment: z
      .string()
      .meta({
        description:
          "The identifier of the environment to start the conversation in. Only Fin for Platforms workspaces use it; other workspaces ignore it. Use the same value as `messenger_environment` in your Messenger installation. Defaults to the workspace's default environment. On a Fin for Platforms workspace, an identifier that matches no environment returns a 422 error.",
        examples: ['a1b2c3d4e5'],
      })
      .exactOptional(),
  }),
  response: z.object({
    conversation_id: z
      .string()
      .meta({ description: 'The ID of the conversation.', examples: ['ext-123'] })
      .exactOptional(),
    intercom_conversation_id: z
      .string()
      .meta({
        description:
          'The internal Intercom conversation ID, useful for matching this Agent API session to the conversation in Intercom.',
        examples: ['192837465'],
      })
      .exactOptional(),
    user_id: z
      .string()
      .meta({ description: 'The ID of the user.', examples: ['user-456'] })
      .exactOptional(),
    procedure_id: z
      .string()
      .meta({ description: 'The ID of the procedure that was run.', examples: ['12345'] })
      .exactOptional(),
    status: z
      .enum(['thinking', 'replying', 'awaiting_user_reply', 'escalated', 'resolved', 'complete'])
      .meta({
        description:
          "Fin's status when the request was accepted. Always `thinking`; later statuses arrive as events.\n",
        examples: ['thinking'],
      })
      .exactOptional(),
    created_at_ms: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp the response was created at, with millisecond precision.',
        examples: ['2025-01-24T10:00:00.123Z'],
      })
      .exactOptional(),
    errors: FinAgentAttributeErrorsSchema.exactOptional(),
  }),
})

export const postFinEscalateHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: z.xor([z.any(), z.any()]),
  response: z.object({
    conversation_id: z
      .string()
      .meta({
        description:
          'The external ID of the conversation. When you escalate an existing conversation by `conversation_id`, this echoes the ID you sent. When you escalate a `user`, Fin creates an agent conversation for the escalation and generates this ID for it.',
        examples: ['ext-123'],
      })
      .exactOptional(),
    intercom_conversation_id: z
      .string()
      .meta({
        description:
          'The internal Intercom ID of the agent conversation created for the escalation. Returned only when escalating on behalf of a `user`. Fin closes this conversation once the handoff completes; the teammate works in a separate Helpdesk conversation.',
        examples: ['987654321'],
      })
      .exactOptional(),
    status: z
      .literal('escalated')
      .meta({ description: 'The resulting status of the conversation.', examples: ['escalated'] })
      .exactOptional(),
  }),
})

export const getHelpCenterHelpCentersHelpCenterIdRedirectsHandler = defineHandler({
  param: z.object({ help_center_id: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: HelpCenterRedirectListSchema,
})

export const postHelpCenterHelpCentersHelpCenterIdRedirectsHandler = defineHandler({
  param: z.object({ help_center_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: CreateHelpCenterRedirectRequestSchema,
  response: HelpCenterRedirectSchema,
})

export const getHelpCenterHelpCentersHelpCenterIdRedirectsIdHandler = defineHandler({
  param: z.object({ help_center_id: z.string(), id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: HelpCenterRedirectSchema,
})

export const deleteHelpCenterHelpCentersHelpCenterIdRedirectsIdHandler = defineHandler({
  param: z.object({ help_center_id: z.string(), id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: DeletedHelpCenterRedirectObjectSchema,
})

export const getHelpCenterCollectionsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(250),
      )
      .exactOptional(),
    help_center_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: CollectionListSchema,
})

export const postHelpCenterCollectionsHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: CreateCollectionRequestSchema,
  response: CollectionSchema,
})

export const getHelpCenterCollectionsCollectionIdHandler = defineHandler({
  param: z.object({
    collection_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: CollectionSchema,
})

export const putHelpCenterCollectionsCollectionIdHandler = defineHandler({
  param: z.object({
    collection_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: UpdateCollectionRequestSchema,
  response: CollectionSchema,
})

export const deleteHelpCenterCollectionsCollectionIdHandler = defineHandler({
  param: z.object({
    collection_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: DeletedCollectionObjectSchema,
})

export const getHelpCenterHelpCentersHelpCenterIdHandler = defineHandler({
  param: z.object({
    help_center_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: HelpCenterSchema,
})

export const getHelpCenterHelpCentersHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: HelpCenterListSchema,
})

export const getInternalArticlesHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [50] })
      .exactOptional(),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: InternalArticleListSchema,
})

export const postInternalArticlesHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: CreateInternalArticleRequestSchema,
  response: InternalArticleSchema,
})

export const getInternalArticlesInternalArticleIdHandler = defineHandler({
  param: z.object({
    internal_article_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: InternalArticleSchema,
})

export const putInternalArticlesInternalArticleIdHandler = defineHandler({
  param: z.object({
    internal_article_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: UpdateInternalArticleRequestSchema,
  response: InternalArticleSchema,
})

export const deleteInternalArticlesInternalArticleIdHandler = defineHandler({
  param: z.object({
    internal_article_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: DeletedInternalArticleObjectSchema,
})

export const postInternalArticlesInternalArticleIdTagsHandler = defineHandler({
  param: z.object({
    internal_article_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: z.object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier of the tag to apply, as given by Intercom.',
        examples: ['7522907'],
      }),
    admin_id: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional id of the teammate to attribute the tagging to. Defaults to the authenticating teammate. Does not affect authorization.',
        examples: ['1234'],
      })
      .exactOptional(),
  }),
  response: TagSchema,
})

export const deleteInternalArticlesInternalArticleIdTagsIdHandler = defineHandler({
  param: z.object({
    internal_article_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    id: z.string(),
  }),
  query: z.object({ admin_id: z.string().exactOptional() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: TagSchema,
})

export const getInternalArticlesSearchHandler = defineHandler({
  query: z.object({
    folder_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [10] })
      .exactOptional(),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: InternalArticleSearchResponseSchema,
})

export const getFoldersHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [50] })
      .exactOptional(),
    parent_folder_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: z.object({
    type: z
      .literal('list')
      .meta({ examples: ['list'] })
      .exactOptional(),
    data: z
      .array(FolderSchema)
      .meta({
        description:
          'The folders on this page. Unlike when you retrieve a single folder, the keys `description`, `emoji` and `parent_folder_id` are omitted when they are `null`.',
      })
      .exactOptional(),
    total_count: z
      .int()
      .meta({ description: 'Total number of folders', examples: [2] })
      .exactOptional(),
    pages: PagesLinkSchema.exactOptional(),
  }),
})

export const postFoldersHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: z.object({
    folder: z.object({
      name: z
        .string()
        .meta({ description: 'The name of the folder', examples: ['Product Documentation'] }),
      description: z
        .string()
        .meta({
          description: 'The description of the folder',
          examples: ['Internal product documentation'],
        })
        .exactOptional(),
      emoji: z
        .string()
        .meta({ description: 'An emoji for the folder', examples: ['📚'] })
        .exactOptional(),
      parent_folder_id: z
        .int()
        .nullable()
        .meta({ description: 'The ID of the parent folder', examples: [null] })
        .exactOptional(),
    }),
  }),
  response: FolderSchema,
})

export const getFoldersIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: FolderSchema,
})

export const putFoldersIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: z.object({
    folder: z.object({
      name: z
        .string()
        .meta({
          description: 'The name of the folder',
          examples: ['Updated Product Documentation'],
        })
        .exactOptional(),
      description: z
        .string()
        .meta({
          description: 'The description of the folder',
          examples: ['Updated internal product documentation'],
        })
        .exactOptional(),
      emoji: z
        .string()
        .meta({ description: 'An emoji for the folder', examples: ['📖'] })
        .exactOptional(),
      parent_folder_id: z
        .int()
        .nullable()
        .meta({
          description:
            'The ID of the parent folder. Send `null` to move the folder to the top level. If omitted, the parent folder is unchanged.',
          examples: [null],
        })
        .exactOptional(),
    }),
  }),
  response: FolderSchema,
})

export const deleteFoldersIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: DeletedFolderObjectSchema,
})

export const getIpAllowlistHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: IpAllowlistSchema,
})

export const putIpAllowlistHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: IpAllowlistSchema,
  response: IpAllowlistSchema,
})

export const getCompaniesHandler = defineHandler({
  query: z.object({
    name: z.string().exactOptional(),
    company_id: z.string().exactOptional(),
    tag_id: z.string().exactOptional(),
    segment_id: z.string().exactOptional(),
    type: z.enum(['user', 'users']).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(60),
      )
      .exactOptional(),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: z.xor([CompanySchema, CompanyListSchema, CompanyUserListSchema]),
})

export const postCompaniesHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: CreateOrUpdateCompanyRequestSchema,
  response: CompanySchema,
})

export const getCompaniesCompanyIdHandler = defineHandler({
  param: z.object({ company_id: z.string() }),
  query: z.object({
    type: z.enum(['user', 'users']).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(60),
      )
      .exactOptional(),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: z.xor([CompanySchema, CompanyUserListSchema]),
})

export const putCompaniesCompanyIdHandler = defineHandler({
  param: z.object({ company_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: UpdateCompanyRequestSchema,
  response: CompanySchema,
})

export const deleteCompaniesCompanyIdHandler = defineHandler({
  param: z.object({ company_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: DeletedCompanyObjectSchema,
})

export const getCompaniesCompanyIdContactsHandler = defineHandler({
  param: z.object({ company_id: z.string() }),
  query: z.object({
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    starting_after: z.string().exactOptional(),
    include_merge_history: z.string().exactOptional(),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: CompanyAttachedContactsSchema,
})

export const getCompaniesCompanyIdSegmentsHandler = defineHandler({
  param: z.object({ company_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: CompanyAttachedSegmentsSchema,
})

export const getCompaniesCompanyIdNotesHandler = defineHandler({
  param: z.object({ company_id: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    order: z.enum(['asc', 'desc']).exactOptional(),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: NoteListSchema,
})

export const postCompaniesCompanyIdNotesHandler = defineHandler({
  param: z.object({ company_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: z.object({
    body: z.string().meta({ description: 'The text of the note.', examples: ['New note'] }),
    admin_id: z
      .string()
      .meta({
        description:
          'The unique identifier of the admin creating the note. If not provided, defaults to the admin associated with the access token.',
        examples: ['991267583'],
      })
      .exactOptional(),
  }),
  response: NoteSchema,
})

export const postCompaniesSearchHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: CompanySearchRequestSchema,
  response: CompanySearchResponseSchema,
})

export const postCompaniesListHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(60),
      )
      .exactOptional(),
    order: z.enum(['asc', 'desc']).exactOptional(),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: CompanyListSchema,
})

export const getCompaniesScrollHandler = defineHandler({
  query: z.object({ scroll_param: z.string().exactOptional() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: CompanyScrollSchema,
})

export const getContactsContactIdCompaniesHandler = defineHandler({
  param: z.object({ contact_id: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .meta({ examples: [1] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(60),
      )
      .default(50)
      .meta({ examples: [50] })
      .exactOptional(),
    order: z
      .enum(['asc', 'desc'])
      .default('desc')
      .meta({ examples: ['desc'] })
      .exactOptional(),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: ContactAttachedCompaniesSchema,
})

export const postContactsContactIdCompaniesHandler = defineHandler({
  param: z.object({ contact_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: z.object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the company which is given by Intercom',
        examples: ['58a430d35458202d41b1e65b'],
      }),
  }),
  response: CompanySchema,
})

export const deleteContactsContactIdCompaniesCompanyIdHandler = defineHandler({
  param: z.object({ contact_id: z.string(), company_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: CompanySchema,
})

export const getContactsContactIdNotesHandler = defineHandler({
  param: z.object({ contact_id: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    order: z.enum(['asc', 'desc']).exactOptional(),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: NoteListSchema,
})

export const postContactsContactIdNotesHandler = defineHandler({
  param: z.object({ contact_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: z.object({
    body: z.string().meta({ description: 'The text of the note.', examples: ['New note'] }),
    admin_id: z
      .string()
      .meta({ description: 'The unique identifier of a given admin.', examples: ['123'] })
      .exactOptional(),
  }),
  response: NoteSchema,
})

export const getContactsContactIdSegmentsHandler = defineHandler({
  param: z.object({ contact_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: ContactSegmentsSchema,
})

export const getContactsContactIdSubscriptionsHandler = defineHandler({
  param: z.object({ contact_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: SubscriptionTypeListSchema,
})

export const postContactsContactIdSubscriptionsHandler = defineHandler({
  param: z.object({ contact_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: z.object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the subscription which is given by Intercom',
        examples: ['37846'],
      }),
    consent_type: z
      .string()
      .meta({
        description:
          "Ignored. Whether the contact is opted in or out is decided by the subscription type's own `consent_type`, not by this value.",
        examples: ['opt_in'],
      })
      .exactOptional(),
  }),
  response: SubscriptionTypeSchema,
})

export const deleteContactsContactIdSubscriptionsSubscriptionIdHandler = defineHandler({
  param: z.object({ contact_id: z.string(), subscription_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: SubscriptionTypeSchema,
})

export const getContactsContactIdTagsHandler = defineHandler({
  param: z.object({ contact_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: TagListSchema,
})

export const postContactsContactIdTagsHandler = defineHandler({
  param: z.object({ contact_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: z.object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the tag which is given by Intercom',
        examples: ['7522907'],
      }),
  }),
  response: TagSchema,
})

export const deleteContactsContactIdTagsTagIdHandler = defineHandler({
  param: z.object({ contact_id: z.string(), tag_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: TagSchema,
})

export const getContactsDeletedHandler = defineHandler({
  query: z.object({
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(150),
      )
      .default(10)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    escape_identity: z.stringbool().default(true).exactOptional(),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: DeletedContactListSchema,
})

export const getContactsContactIdHandler = defineHandler({
  param: z.object({ contact_id: z.string() }),
  query: z.object({
    include_merge_history: z.stringbool().default(false).exactOptional(),
    escape_identity: z.stringbool().default(true).exactOptional(),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: ContactSchema,
})

export const putContactsContactIdHandler = defineHandler({
  param: z.object({ contact_id: z.string() }),
  query: z.object({ include_merge_history: z.stringbool().default(false).exactOptional() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: z.xor([UpdateContactRequestSchema]),
  response: ContactSchema,
})

export const deleteContactsContactIdHandler = defineHandler({
  param: z.object({ contact_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: ContactDeletedSchema,
})

export const postContactsMergeHandler = defineHandler({
  query: z.object({ include_merge_history: z.stringbool().default(false).exactOptional() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: MergeContactsRequestSchema,
  response: ContactSchema,
})

export const postContactsMergePreviewHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: MergePreviewRequestSchema,
  response: MergePreviewResponseSchema,
})

export const postContactsSearchHandler = defineHandler({
  query: z.object({
    include_merge_history: z.stringbool().default(false).exactOptional(),
    escape_identity: z.stringbool().default(true).exactOptional(),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: ContactSearchRequestSchema,
  response: ContactListSchema,
})

export const getContactsActivitiesHandler = defineHandler({
  query: z.object({
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(150),
      )
      .default(50)
      .exactOptional(),
    starting_after: z.string().exactOptional(),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: ContactActivityListSchema,
})

export const getContactsHandler = defineHandler({
  query: z.object({
    include_merge_history: z.stringbool().default(false).exactOptional(),
    escape_identity: z.stringbool().default(true).exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(150),
      )
      .default(10)
      .exactOptional(),
    starting_after: z.string().exactOptional(),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: ContactListSchema,
})

export const postContactsHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: CreateContactRequestSchema,
  response: ContactSchema,
})

export const getContactsFindByExternalIdExternalIdHandler = defineHandler({
  param: z.object({ external_id: z.string() }),
  query: z.object({
    include_merge_history: z.stringbool().default(false).exactOptional(),
    escape_identity: z.stringbool().default(true).exactOptional(),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: ContactSchema,
})

export const postContactsContactIdArchiveHandler = defineHandler({
  param: z.object({ contact_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: ContactArchivedSchema,
})

export const postContactsContactIdUnarchiveHandler = defineHandler({
  param: z.object({ contact_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: ContactUnarchivedSchema,
})

export const getContactsIdBannersHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: BannerListSchema,
})

export const postContactsIdBannersViewIdDismissHandler = defineHandler({
  param: z.object({ id: z.string(), view_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: BannerDismissSchema,
})

export const postContactsContactIdBlockHandler = defineHandler({
  param: z.object({ contact_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: ContactBlockedSchema,
})

export const getContactsIdMergeHistoriesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(150),
      )
      .default(50)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).exactOptional(),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: MergeHistoryListSchema,
})

export const putContactsBulkHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: BulkUpdateContactsRequestSchema,
  response: ContactsBulkJobSchema,
})

export const postContactsBulkHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: BulkCreateContactsRequestSchema,
  response: ContactsBulkJobSchema,
})

export const postContactsBulkDeleteHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: BulkDeleteContactsRequestSchema,
  response: ContactsBulkJobSchema,
})

export const getContactsBulkIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: ContactsBulkJobSchema,
})

export const postContentBulkActionsHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: ContentBulkActionRequestSchema,
  response: ContentBulkActionResponseSchema,
})

export const getContentSearchHandler = defineHandler({
  query: z.object({
    query: z.string().max(500).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50),
      )
      .default(10)
      .exactOptional(),
    states: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['published', 'draft'])),
      )
      .exactOptional(),
    locales: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    tag_ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ),
      )
      .exactOptional(),
    tag_operator: z.enum(['IN', 'NIN']).exactOptional(),
    any_tag_ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ),
      )
      .exactOptional(),
    folder_ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ),
      )
      .exactOptional(),
    folder_entity_type: z.literal('folder').exactOptional(),
    content_types: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'snippet',
            'external_content',
            'file_source_content',
            'internal_article',
            'article',
          ]),
        ),
      )
      .exactOptional(),
    copilot_state: z.enum(['on', 'off']).exactOptional(),
    fin_service_state: z.enum(['on', 'off']).exactOptional(),
    fin_sales_state: z.enum(['on', 'off']).exactOptional(),
    created_by_ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ),
      )
      .exactOptional(),
    last_updated_by_ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ),
      )
      .exactOptional(),
    created_at_after: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    created_at_before: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    updated_at_after: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    updated_at_before: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: ContentSearchResponseSchema,
})

export const getContentSnippetsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: ContentSnippetListSchema,
})

export const postContentSnippetsHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: ContentSnippetCreateRequestSchema,
  response: ContentSnippetSchema,
})

export const getContentSnippetsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ examples: ['123'] }) }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: ContentSnippetSchema,
})

export const putContentSnippetsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ examples: ['123'] }) }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: ContentSnippetUpdateRequestSchema,
  response: ContentSnippetSchema,
})

export const deleteContentSnippetsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ examples: ['123'] }) }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
})

export const postContentSnippetsContentSnippetIdTagsHandler = defineHandler({
  param: z.object({ content_snippet_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: z.object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier of the tag to apply, as given by Intercom.',
        examples: ['7522907'],
      }),
    admin_id: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional id of the teammate to attribute the tagging to. Defaults to the authenticating teammate. Does not affect authorization.',
        examples: ['1234'],
      })
      .exactOptional(),
  }),
  response: TagSchema,
})

export const deleteContentSnippetsContentSnippetIdTagsIdHandler = defineHandler({
  param: z.object({ content_snippet_id: z.string(), id: z.string() }),
  query: z.object({ admin_id: z.string().exactOptional() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: TagSchema,
})

export const getDynamicContentsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: DynamicContentListSchema,
})

export const postDynamicContentsHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: DynamicContentCreateRequestSchema,
  response: DynamicContentSchema,
})

export const getDynamicContentsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ examples: ['123'] }) }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: DynamicContentSchema,
})

export const putDynamicContentsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ examples: ['123'] }) }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: DynamicContentUpdateRequestSchema,
  response: DynamicContentSchema,
})

export const deleteDynamicContentsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ examples: ['123'] }) }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
})

export const postConversationsConversationIdTagsHandler = defineHandler({
  param: z.object({ conversation_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: z.object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the tag which is given by Intercom',
        examples: ['7522907'],
      }),
    admin_id: z
      .string()
      .meta({
        description: 'The unique identifier for the admin which is given by Intercom.',
        examples: ['780'],
      }),
  }),
  response: TagSchema,
})

export const deleteConversationsConversationIdTagsTagIdHandler = defineHandler({
  param: z.object({ conversation_id: z.string(), tag_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: z.object({
    admin_id: z
      .string()
      .meta({
        description: 'The unique identifier for the admin which is given by Intercom.',
        examples: ['123'],
      }),
  }),
  response: TagSchema,
})

export const getConversationsHandler = defineHandler({
  query: z.object({
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(150),
      )
      .default(20)
      .exactOptional(),
    starting_after: z.string().exactOptional(),
    include_monitors: z.stringbool().default(false).exactOptional(),
    include_scorecards: z.stringbool().default(false).exactOptional(),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: ConversationListSchema,
})

export const postConversationsHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: CreateConversationRequestSchema,
  response: MessageSchema,
})

export const getConversationsConversationIdHandler = defineHandler({
  param: z.object({
    conversation_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    display_as: z.string().exactOptional(),
    include_translations: z.stringbool().exactOptional(),
    include_email_history: z.stringbool().exactOptional(),
    parts_created_after: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    parts_created_before: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    include_monitors: z.stringbool().default(false).exactOptional(),
    include_scorecards: z.stringbool().default(false).exactOptional(),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: ConversationSchema,
})

export const putConversationsConversationIdHandler = defineHandler({
  param: z.object({
    conversation_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ display_as: z.string().exactOptional() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: UpdateConversationRequestSchema,
  response: ConversationSchema,
})

export const deleteConversationsConversationIdHandler = defineHandler({
  param: z.object({
    conversation_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ retain_metrics: z.stringbool().exactOptional() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: ConversationDeletedSchema,
})

export const postConversationsSearchHandler = defineHandler({
  query: z.object({
    include_monitors: z.stringbool().default(false).exactOptional(),
    include_scorecards: z.stringbool().default(false).exactOptional(),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: SearchRequestSchema,
  response: ConversationListSchema,
})

export const postConversationsConversationIdReplyHandler = defineHandler({
  param: z.object({ conversation_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: ReplyConversationRequestSchema,
  response: ConversationSchema,
})

export const postConversationsConversationIdPartsHandler = defineHandler({
  param: z.object({ conversation_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: z.xor([
    CloseConversationRequestSchema,
    SnoozeConversationRequestSchema,
    OpenConversationRequestSchema,
    AssignConversationRequestSchema,
  ]),
  response: ConversationSchema,
})

export const postConversationsConversationIdCustomersHandler = defineHandler({
  param: z.object({ conversation_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: AttachContactToConversationRequestSchema,
  response: ConversationParticipantsResponseSchema,
})

export const deleteConversationsConversationIdCustomersContactIdHandler = defineHandler({
  param: z.object({ conversation_id: z.string(), contact_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: DetachContactFromConversationRequestSchema,
  response: ConversationParticipantsResponseSchema,
})

export const getConversationsIdHandlingEventsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: HandlingEventListSchema,
})

export const getConversationsIdHitlEventsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: HitlEventListSchema,
})

export const getConversationsIdSideConversationsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .default(25)
      .exactOptional(),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: SideConversationListSchema,
})

export const postConversationsConversationIdRatingHandler = defineHandler({
  param: z.object({ conversation_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: RateConversationRequestSchema,
  response: RatedConversationSchema,
})

export const postConversationsRedactHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: RedactConversationRequestSchema,
  response: ConversationSchema,
})

export const postConversationsIdMergeHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: MergeConversationsRequestSchema,
  response: ConversationSchema,
})

export const postConversationsConversationIdConvertHandler = defineHandler({
  param: z.object({
    conversation_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: ConvertConversationToTicketRequestSchema,
  response: TicketSchema,
})

export const getConversationsDeletedHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(60),
      )
      .default(20)
      .exactOptional(),
    order: z.string().exactOptional(),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: DeletedConversationListSchema,
})

export const postConversationsStreamTokenHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: CreateConversationStreamTokenRequestSchema,
  response: ConversationStreamTokenSchema,
})

export const deleteConversationsStreamTokenHandler = defineHandler({
  query: z.object({ external_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
})

export const getConversationsAttributesHandler = defineHandler({
  query: z.object({ include_archived: z.stringbool().exactOptional() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: ConversationAttributeListSchema,
})

export const postConversationsAttributesHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: CreateConversationAttributeRequestSchema,
  response: ConversationAttributeSchema,
})

export const getConversationsAttributesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: ConversationAttributeSchema,
})

export const putConversationsAttributesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: UpdateConversationAttributeRequestSchema,
  response: ConversationAttributeSchema,
})

export const deleteConversationsAttributesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: ConversationAttributeSchema,
})

export const postConversationsAttributesIdOptionsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: CreateConversationAttributeOptionRequestSchema,
  response: ConversationAttributeSchema,
})

export const putConversationsAttributesIdOptionsOptionIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    option_id: z.string(),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: UpdateConversationAttributeOptionRequestSchema,
  response: ConversationAttributeSchema,
})

export const deleteConversationsAttributesIdOptionsOptionIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    option_id: z.string(),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: ConversationAttributeSchema,
})

export const getCustomObjectInstancesCustomObjectTypeIdentifierHandler = defineHandler({
  param: z.object({ custom_object_type_identifier: z.string() }),
  query: z.object({
    references_contact_id: z.string().exactOptional(),
    references_conversation_id: z.string().exactOptional(),
    external_id: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(150),
      )
      .exactOptional(),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: z.union([
    CustomObjectInstancesPaginatedListSchema,
    CustomObjectInstanceSchema,
    CustomObjectInstanceNotFoundSchema,
  ]),
})

export const postCustomObjectInstancesCustomObjectTypeIdentifierHandler = defineHandler({
  param: z.object({ custom_object_type_identifier: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: CreateOrUpdateCustomObjectInstanceRequestSchema,
  response: CustomObjectInstanceSchema,
})

export const deleteCustomObjectInstancesCustomObjectTypeIdentifierHandler = defineHandler({
  param: z.object({ custom_object_type_identifier: z.string() }),
  query: z.object({
    external_id: z
      .object({ external_id: z.string() })
      .meta({
        description:
          'The unique identifier for the instance in the external system it originated from.',
      }),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: CustomObjectInstanceDeletedSchema,
})

export const getCustomObjectInstancesCustomObjectTypeIdentifierCustomObjectInstanceIdHandler =
  defineHandler({
    param: z.object({
      custom_object_type_identifier: z.string(),
      custom_object_instance_id: z.string(),
    }),
    header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
    response: z.xor([CustomObjectInstanceSchema, CustomObjectInstanceNotFoundSchema]),
  })

export const deleteCustomObjectInstancesCustomObjectTypeIdentifierCustomObjectInstanceIdHandler =
  defineHandler({
    param: z.object({
      custom_object_type_identifier: z.string(),
      custom_object_instance_id: z.string(),
    }),
    header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
    response: CustomObjectInstanceDeletedSchema,
  })

export const getDataAttributesHandler = defineHandler({
  query: z.object({
    model: z.enum(['contact', 'company']).exactOptional(),
    include_archived: z.stringbool().exactOptional(),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: DataAttributeListSchema,
})

export const postDataAttributesHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: CreateDataAttributeRequestSchema,
  response: DataAttributeSchema,
})

export const putDataAttributesDataAttributeIdHandler = defineHandler({
  param: z.object({
    data_attribute_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: UpdateDataAttributeRequestSchema,
  response: DataAttributeSchema,
})

export const getDataConnectorsHandler = defineHandler({
  query: z.object({
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50),
      )
      .default(20)
      .exactOptional(),
    starting_after: z.string().exactOptional(),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: DataConnectorListSchema,
})

export const postDataConnectorsHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: CreateDataConnectorRequestSchema,
  response: DataConnectorDetailSchema,
})

export const getDataConnectorsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ state_version: z.enum(['draft', 'live']).default('live').exactOptional() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: DataConnectorDetailSchema,
})

export const deleteDataConnectorsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: DeletedDataConnectorObjectSchema,
})

export const patchDataConnectorsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: UpdateDataConnectorRequestSchema,
  response: DataConnectorDetailSchema,
})

export const getDataConnectorsDataConnectorIdExecutionResultsHandler = defineHandler({
  param: z.object({ data_connector_id: z.string().meta({ examples: ['12345'] }) }),
  query: z.object({
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(30),
      )
      .default(10)
      .exactOptional(),
    starting_after: z.string().exactOptional(),
    success: z.enum(['true', 'false']).exactOptional(),
    error_type: z
      .enum([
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
      ])
      .exactOptional(),
    start_ts: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    end_ts: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    include_bodies: z.enum(['true', 'false']).exactOptional(),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: DataConnectorExecutionResultListSchema,
})

export const getDataConnectorsDataConnectorIdExecutionResultsIdHandler = defineHandler({
  param: z.object({
    data_connector_id: z.string().meta({ examples: ['12345'] }),
    id: z.string().meta({ examples: ['99001'] }),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: DataConnectorExecutionResultSchema,
})

export const getDataConnectorsIdVersionsHandler = defineHandler({
  param: z.object({ id: z.string().meta({ examples: ['12345'] }) }),
  query: z.object({
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50),
      )
      .default(20)
      .exactOptional(),
    starting_after: z.string().exactOptional(),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: DataConnectorVersionListSchema,
})

export const getDataConnectorsIdVersionsVersionIdHandler = defineHandler({
  param: z.object({
    id: z.string().meta({ examples: ['12345'] }),
    version_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [9821] }),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: DataConnectorVersionSchema,
})

export const patchDataConnectorsIdVersionsVersionIdHandler = defineHandler({
  param: z.object({
    id: z.string().meta({ examples: ['12345'] }),
    version_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [9821] }),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: UpdateDataConnectorVersionRequestSchema,
  response: DataConnectorVersionSchema,
})

export const getEventsHandler = defineHandler({
  query: z.object({
    filter: z.union([
      z.strictObject({ user_id: z.string() }),
      z.strictObject({ intercom_user_id: z.string() }),
      z.strictObject({ email: z.string() }),
      z.strictObject({ anonymous_id: z.string() }),
    ]),
    type: z.enum(['user', 'lead']),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    since: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    before: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    summary: z.stringbool().exactOptional(),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: z.xor([DataEventListSchema, DataEventSummarySchema]),
})

export const postEventsHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: CreateDataEventRequestSchema,
})

export const postEventsSummariesHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: CreateDataEventSummariesRequestSchema,
})

export const getJobsStatusJobIdHandler = defineHandler({
  param: z.object({ job_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: JobsSchema,
})

export const postMessagesHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: CreateMessageRequestSchema,
  response: MessageSchema,
})

export const getMessagesWhatsappStatusHandler = defineHandler({
  query: z.object({ message_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: WhatsappMessageStatusSchema,
})

export const getMessagesStatusHandler = defineHandler({
  query: z.object({
    ruleset_id: z.string(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(100),
      )
      .default(50)
      .exactOptional(),
    starting_after: z.string().exactOptional(),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: WhatsappMessageStatusListSchema,
})

export const getNewsNewsItemsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .meta({ examples: [1] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(20),
      )
      .default(10)
      .meta({ examples: [10] })
      .exactOptional(),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: PaginatedResponseSchema,
})

export const postNewsNewsItemsHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: NewsItemRequestSchema,
  response: NewsItemSchema,
})

export const getNewsNewsItemsNewsItemIdHandler = defineHandler({
  param: z.object({
    news_item_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: NewsItemSchema,
})

export const putNewsNewsItemsNewsItemIdHandler = defineHandler({
  param: z.object({
    news_item_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: UpdateNewsItemRequestSchema,
  response: NewsItemSchema,
})

export const deleteNewsNewsItemsNewsItemIdHandler = defineHandler({
  param: z.object({
    news_item_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: DeletedObjectSchema,
})

export const getNewsNewsfeedsNewsfeedIdItemsHandler = defineHandler({
  param: z.object({ newsfeed_id: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .meta({ examples: [1] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(20),
      )
      .default(20)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: PaginatedResponseSchema,
})

export const getNewsNewsfeedsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .meta({ examples: [1] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(20),
      )
      .default(10)
      .meta({ examples: [10] })
      .exactOptional(),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: PaginatedResponseSchema,
})

export const getNewsNewsfeedsNewsfeedIdHandler = defineHandler({
  param: z.object({ newsfeed_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: NewsfeedSchema,
})

export const getNotesNoteIdHandler = defineHandler({
  param: z.object({ note_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: NoteSchema,
})

export const deleteNotesNoteIdHandler = defineHandler({
  param: z.object({ note_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: DeletedNoteObjectSchema,
})

export const getSegmentsHandler = defineHandler({
  query: z.object({
    include_count: z.stringbool().exactOptional(),
    type: z.string().exactOptional(),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: SegmentListSchema,
})

export const getSegmentsSegmentIdHandler = defineHandler({
  param: z.object({ segment_id: z.string() }),
  query: z.object({ include_count: z.stringbool().exactOptional() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: SegmentSchema,
})

export const getSubscriptionTypesHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: SubscriptionTypeListSchema,
})

export const getSubscriptionTypesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: SubscriptionTypeSchema,
})

export const postPhoneCallRedirectsHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: CreatePhoneSwitchRequestSchema,
  response: PhoneSwitchSchema,
})

export const getCallsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(25),
      )
      .exactOptional(),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: CallListSchema,
})

export const getCallsCallIdHandler = defineHandler({
  param: z.object({ call_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: CallSchema,
})

export const getCallsCallIdRecordingHandler = defineHandler({
  param: z.object({ call_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
})

export const getCallsIdTranscriptHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: z.array(CallTranscriptTurnSchema),
})

export const postCallsSearchHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: z.object({
    conversation_ids: z
      .array(z.string())
      .min(1)
      .max(20)
      .meta({ description: 'A list of conversation ids to fetch calls for. Maximum 20.' }),
  }),
  response: z.object({
    type: z
      .string()
      .meta({ examples: ['list'] })
      .exactOptional(),
    data: z
      .array(
        z.intersection(
          CallSchema,
          z.object({
            transcript: z
              .array(z.any())
              .meta({ description: 'The call transcript if available, otherwise an empty array.' })
              .exactOptional(),
            transcript_status: z
              .string()
              .nullable()
              .meta({ description: 'The status of the transcript if available.' })
              .exactOptional(),
          }),
        ),
      )
      .exactOptional(),
  }),
})

export const getTagsHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    taggable_type: z.enum(['user', 'company']).exactOptional(),
    taggable_id: z.string().exactOptional(),
    user_id: z.string().exactOptional(),
    email: z.string().exactOptional(),
    company_id: z.string().exactOptional(),
    name: z.string().exactOptional(),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: z.union([TagListSchema, TagBasicSchema]),
})

export const postTagsHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: z.union([
    CreateOrUpdateTagRequestSchema,
    TagCompanyRequestSchema,
    UntagCompanyRequestSchema,
    TagMultipleUsersRequestSchema,
  ]),
  response: TagCreateResponseSchema,
})

export const getTagsTagIdHandler = defineHandler({
  param: z.object({ tag_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: TagBasicSchema,
})

export const deleteTagsTagIdHandler = defineHandler({
  param: z.object({ tag_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
})

export const getTeamsHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: TeamListSchema,
})

export const getTeamsTeamIdHandler = defineHandler({
  param: z.object({ team_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: TeamSchema,
})

export const getTeamsTeamIdMetricsHandler = defineHandler({
  param: z.object({ team_id: z.string() }),
  query: z.object({
    idle_threshold: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1800)
      .meta({ examples: [1800] })
      .exactOptional(),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: TeamMetricListSchema,
})

export const getTicketStatesHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: TicketStateListSchema,
})

export const postTicketTypesTicketTypeIdAttributesHandler = defineHandler({
  param: z.object({ ticket_type_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: CreateTicketTypeAttributeRequestSchema,
  response: TicketTypeAttributeSchema,
})

export const putTicketTypesTicketTypeIdAttributesAttributeIdHandler = defineHandler({
  param: z.object({ ticket_type_id: z.string(), attribute_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: UpdateTicketTypeAttributeRequestSchema,
  response: TicketTypeAttributeSchema,
})

export const getTicketTypesHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: TicketTypeListSchema,
})

export const postTicketTypesHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: CreateTicketTypeRequestSchema,
  response: TicketTypeSchema,
})

export const getTicketTypesTicketTypeIdHandler = defineHandler({
  param: z.object({ ticket_type_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: TicketTypeSchema,
})

export const putTicketTypesTicketTypeIdHandler = defineHandler({
  param: z.object({ ticket_type_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: UpdateTicketTypeRequestSchema,
  response: TicketTypeSchema,
})

export const postTicketsTicketIdReplyHandler = defineHandler({
  param: z.object({
    ticket_id: z
      .string()
      .meta({
        description:
          'The id of the ticket to target.\n{% admonition type="info" name="Not the Inbox ticket ID" %}\nThis is the internal `id` field from the API response, not the `ticket_id` displayed in the Intercom Inbox (e.g., #12345). Use the `id` value from the ticket object returned by the API.\n{% /admonition %}\n',
        examples: ['123'],
      }),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: z.xor([ContactReplyTicketRequestSchema, AdminReplyTicketRequestSchema]),
  response: TicketReplySchema,
})

export const postTicketsTicketIdTagsHandler = defineHandler({
  param: z.object({ ticket_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: z.object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the tag which is given by Intercom',
        examples: ['7522907'],
      }),
    admin_id: z
      .string()
      .meta({
        description: 'The unique identifier for the admin which is given by Intercom.',
        examples: ['780'],
      }),
  }),
  response: TagSchema,
})

export const deleteTicketsTicketIdTagsTagIdHandler = defineHandler({
  param: z.object({ ticket_id: z.string(), tag_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: z.object({
    admin_id: z
      .string()
      .meta({
        description: 'The unique identifier for the admin which is given by Intercom.',
        examples: ['123'],
      }),
  }),
  response: TagSchema,
})

export const postTicketsTicketIdLinkedConversationsHandler = defineHandler({
  param: z.object({ ticket_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: z.object({
    conversation_id: z
      .string()
      .meta({
        description:
          'The unique identifier (given by Intercom) for the conversation or customer ticket to link to the tracker ticket.',
        examples: ['204'],
      }),
  }),
  response: ConversationSchema,
})

export const deleteTicketsTicketIdLinkedConversationsIdHandler = defineHandler({
  param: z.object({ ticket_id: z.string(), id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: ConversationSchema,
})

export const postTicketsHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: CreateTicketRequestSchema,
  response: TicketSchema,
})

export const postTicketsEnqueueHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: CreateTicketRequestSchema,
  response: JobsSchema,
})

export const getTicketsTicketIdHandler = defineHandler({
  param: z.object({ ticket_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: TicketSchema,
})

export const putTicketsTicketIdHandler = defineHandler({
  param: z.object({ ticket_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: UpdateTicketRequestSchema,
  response: TicketSchema,
})

export const deleteTicketsTicketIdHandler = defineHandler({
  param: z.object({ ticket_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: TicketDeletedSchema,
})

export const postTicketsTicketIdChangeTypeHandler = defineHandler({
  param: z.object({ ticket_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: ChangeTicketTypeRequestSchema,
  response: TicketSchema,
})

export const postTicketsSearchHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: SearchRequestSchema,
  response: TicketListSchema,
})

export const getVisitorsHandler = defineHandler({
  query: z.object({ user_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: VisitorSchema,
})

export const putVisitorsHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: UpdateVisitorRequestSchema,
  response: VisitorSchema,
})

export const postVisitorsConvertHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: ConvertVisitorRequestSchema,
  response: ContactSchema,
})

export const getBrandsHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: BrandListSchema,
})

export const getBrandsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: BrandSchema,
})

export const getEmailsHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: EmailListSchema,
})

export const getEmailsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: EmailSettingSchema,
})

export const postFinVoiceRegisterHandler = defineHandler({
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  json: RegisterFinVoiceCallRequestSchema,
  response: AiCallResponseSchema,
})

export const getFinVoiceCollectIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: AiCallResponseSchema,
})

export const getFinVoiceExternalIdExternalIdHandler = defineHandler({
  param: z.object({ external_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: AiCallResponseSchema,
})

export const getFinVoicePhoneNumberPhoneNumberHandler = defineHandler({
  param: z.object({ phone_number: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: AiCallResponseSchema,
})

export const getFinVoiceConversationConversationIdHandler = defineHandler({
  param: z.object({ conversation_id: z.string() }),
  header: z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() }),
  response: z.array(AiCallResponseSchema),
})
