import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const OfficeHoursTimeIntervalSchema = type({
  'start_minute?': type('number.integer').describe(
    'Minute the interval starts. For schedules, offset from the start of the week (Monday 00:00 = 0); for exceptions, offset from midnight on `exception_date`.',
  ),
  'end_minute?': type('number.integer').describe(
    'Minute the interval ends. For schedules, offset from the start of the week (Monday 00:00 = 0); for exceptions, offset from midnight on `exception_date`.',
  ),
  'day_of_week?': type('number.integer').describe(
    'Derived day of the week the interval falls on (0 = Monday … 6 = Sunday). For exceptions, this is derived from `exception_date`. It is returned in responses only; a request that includes it is rejected with a 400 error.',
  ),
}).describe(
  "A single open interval. For schedules, `start_minute` and `end_minute` are minute offsets from the start of the week (Monday 00:00 = 0), in the range 0 to 10080. For exceptions, they are minute offsets from midnight on `exception_date`, in the range 0 to 1440.\n\nIn requests, `start_minute` and `end_minute` must be multiples of 15. The one exception is a schedule's whole-week interval, `0` to `10079`, which makes the schedule open 24/7. A request interval can contain only `start_minute` and `end_minute`; any other field, including the read-only `day_of_week`, is rejected with a 400 error.\n",
)

export type OfficeHoursTimeInterval = typeof OfficeHoursTimeIntervalSchema.infer

export const OfficeHoursScheduleSchema = type({
  'type?': type('string').describe('The type of the object - always `office_hours_schedule`.'),
  'id?': type('string').describe('The unique identifier for the office hours schedule.'),
  'name?': type('string').describe('The name of the office hours schedule.'),
  'time_zone_name?': type('string').describe(
    "The IANA time zone the schedule's hours are evaluated in.",
  ),
  'time_intervals?': type(OfficeHoursTimeIntervalSchema)
    .array()
    .describe('The open intervals that make up the weekly schedule.'),
  'twenty_four_seven?': type('boolean').describe('Whether the schedule is open 24/7.'),
  'created_at?': type('number.integer').describe(
    'The time the schedule was created as a Unix timestamp.',
  ),
  'updated_at?': type('number.integer').describe(
    'The time the schedule was last updated as a Unix timestamp.',
  ),
}).describe(
  'An office hours schedule defines the recurring weekly hours during which the workspace is open.',
)

export type OfficeHoursSchedule = typeof OfficeHoursScheduleSchema.infer

export const OfficeHoursScheduleListSchema = type({
  'type?': type('string').describe('The type of the object - always `office_hours_schedule.list`.'),
  'data?': type(OfficeHoursScheduleSchema).array().describe('An array of office hours schedules.'),
}).describe('A list of office hours schedules.')

export type OfficeHoursScheduleList = typeof OfficeHoursScheduleListSchema.infer

export const CreateOfficeHoursScheduleRequestSchema = type({
  name: type('string').describe(
    "The name of the office hours schedule. It must be unique among the workspace's schedules; a duplicate name returns a 422 error.",
  ),
  'time_zone_name?': type('string').describe(
    "The IANA time zone the schedule's hours are evaluated in. Optional; defaults to the workspace's time zone.",
  ),
  time_intervals: type(OfficeHoursTimeIntervalSchema)
    .array()
    .describe(
      "The open intervals for the schedule. `start_minute` and `end_minute` must be on a 15-minute boundary, except for the whole-week interval `0` to `10079`. Don't send `day_of_week`; it is read-only and a request that includes it is rejected with a 400 error.",
    ),
}).describe(
  'The request payload for creating an office hours schedule. Any other field, apart from `id`, is rejected with a 400 error.',
)

export type CreateOfficeHoursScheduleRequest = typeof CreateOfficeHoursScheduleRequestSchema.infer

export const UpdateOfficeHoursScheduleRequestSchema = type({
  'name?': type('string').describe(
    "The name of the office hours schedule. It must be unique among the workspace's schedules; a duplicate name returns a 422 error.",
  ),
  'time_zone_name?': type('string').describe(
    "The IANA time zone the schedule's hours are evaluated in.",
  ),
  'time_intervals?': type(OfficeHoursTimeIntervalSchema)
    .array()
    .describe(
      "The open intervals for the schedule. `start_minute` and `end_minute` must be on a 15-minute boundary, except for the whole-week interval `0` to `10079`. Don't send `day_of_week`; it is read-only and a request that includes it is rejected with a 400 error. When provided, the intervals replace all of the schedule's existing intervals.",
    ),
}).describe(
  'The request payload for updating an office hours schedule. Only the provided fields are updated. Any other field, apart from `id`, is rejected with a 400 error.',
)

export type UpdateOfficeHoursScheduleRequest = typeof UpdateOfficeHoursScheduleRequestSchema.infer

export const OfficeHoursExceptionSchema = type({
  'type?': type('string').describe('The type of the object - always `office_hours_exception`.'),
  'id?': type('string').describe('The unique identifier for the office hours exception.'),
  'office_hours_schedule_id?': type('string').describe(
    'The unique identifier for the schedule this exception belongs to.',
  ),
  'exception_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The date the exception applies to, in `YYYY-MM-DD` format.'),
  'exception_type?': type("'closed' | 'custom_hours'").describe(
    '`closed` means the workspace is closed all day; `custom_hours` replaces the regular hours with `time_intervals`.',
  ),
  'name?': type('string | null').describe('An optional name for the exception.'),
  'time_intervals?': type(type(OfficeHoursTimeIntervalSchema).array())
    .or('null')
    .describe(
      'The open intervals for the exception date. `null` when `exception_type` is `closed`.',
    ),
  'recurring_annually?': type('boolean').describe(
    'Whether the exception repeats every year on the same date.',
  ),
  'created_at?': type('number.integer').describe(
    'The time the exception was created as a Unix timestamp.',
  ),
  'updated_at?': type('number.integer').describe(
    'The time the exception was last updated as a Unix timestamp.',
  ),
}).describe(
  "An exception overrides a schedule's regular hours on a specific date, such as a public holiday.",
)

export type OfficeHoursException = typeof OfficeHoursExceptionSchema.infer

export const OfficeHoursExceptionListSchema = type({
  'type?': type('string').describe(
    'The type of the object - always `office_hours_exception.list`.',
  ),
  'data?': type(OfficeHoursExceptionSchema)
    .array()
    .describe('An array of office hours exceptions.'),
}).describe('A list of office hours exceptions.')

export type OfficeHoursExceptionList = typeof OfficeHoursExceptionListSchema.infer

export const CreateOfficeHoursExceptionRequestSchema = type({
  exception_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The date the exception applies to, in `YYYY-MM-DD` format. A schedule can have only one exception for each date; a second one returns a 422 error.',
  ),
  exception_type: type("'closed' | 'custom_hours'").describe('The type of exception.'),
  'name?': type('string').describe('An optional name for the exception.'),
  'time_intervals?': type(type(OfficeHoursTimeIntervalSchema).array())
    .or('null')
    .describe(
      "The open intervals for the exception date. Required for `custom_hours`; omit for `closed`, which returns a 422 error if intervals are sent. `start_minute` and `end_minute` must be on a 15-minute boundary. Don't send `day_of_week`; it is read-only and a request that includes it is rejected with a 400 error.",
    ),
  'recurring_annually?': type('boolean').describe(
    'Whether the exception repeats every year on the same date.',
  ),
}).describe(
  'The request payload for creating an office hours exception. Omit `time_intervals` when `exception_type` is `closed`. Any other field, apart from `id` and `office_hours_schedule_id`, is rejected with a 400 error.',
)

export type CreateOfficeHoursExceptionRequest = typeof CreateOfficeHoursExceptionRequestSchema.infer

export const UpdateOfficeHoursExceptionRequestSchema = type({
  'exception_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The date the exception applies to, in `YYYY-MM-DD` format. A schedule can have only one exception for each date.',
  ),
  'exception_type?': type("'closed' | 'custom_hours'").describe('The type of exception.'),
  'name?': type('string').describe('An optional name for the exception.'),
  'time_intervals?': type(type(OfficeHoursTimeIntervalSchema).array())
    .or('null')
    .describe(
      "The open intervals for the exception date. Required for `custom_hours`; omit for `closed`, which returns a 422 error if intervals are sent. `start_minute` and `end_minute` must be on a 15-minute boundary. Don't send `day_of_week`; it is read-only and a request that includes it is rejected with a 400 error.",
    ),
  'recurring_annually?': type('boolean').describe(
    'Whether the exception repeats every year on the same date.',
  ),
}).describe(
  'The request payload for updating an office hours exception. Only the provided fields are updated. Any other field, apart from `id` and `office_hours_schedule_id`, is rejected with a 400 error.',
)

export type UpdateOfficeHoursExceptionRequest = typeof UpdateOfficeHoursExceptionRequestSchema.infer

export const DatetimeSchema = type(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('A date and time following the ISO8601 notation.'),
).or(type('number.integer').describe('A date and time as UNIX timestamp notation.'))

export type Datetime = typeof DatetimeSchema.infer

export const ActivityLogMetadataSchema = type(
  type({
    'sign_in_method?': type('string | null').describe('The way the admin signed in.'),
    'external_id?': type('string | null').describe(
      'The unique identifier for the contact which is provided by the Client.',
    ),
    'away_mode?': type('boolean | null').describe(
      'The away mode status which is set to true when away and false when returned.',
    ),
    'away_status_reason?': type('string | null').describe('The reason the Admin is away.'),
    'reassign_conversations?': type('boolean | null').describe(
      'Indicates if conversations should be reassigned while an Admin is away.',
    ),
    'source?': type('string | null').describe('The action that initiated the status change.'),
    'auto_changed?': type('string | null').describe(
      'Indicates if the status was changed automatically or manually.',
    ),
    'update_by?': type('number.integer | null').describe(
      'The ID of the Admin who initiated the activity.',
    ),
    'update_by_name?': type('string | null').describe(
      'The name of the Admin who initiated the activity.',
    ),
    'previous_state?': type('string | null').describe(
      'The state before the change. `idle` or `occupied` for an occupancy change, and null when the Admin had not been classified yet; `enabled` or `disabled` for an IP allowlist change.',
    ),
    'new_state?': type('string | null').describe(
      'The state after the change. `idle` or `occupied` for an occupancy change; `enabled` or `disabled` for an IP allowlist change.',
    ),
    'threshold_minutes?': type('number.integer | null').describe(
      'The inactivity window, in minutes, used to classify the Admin.',
    ),
    'last_activity_at?': type('number.integer | null').describe(
      "The time of the Admin's last recorded activity.",
    ),
    'auto?': type('boolean | null').describe(
      'Indicates the state was derived automatically rather than set by an Admin.',
    ),
    'setting_type?': type('string | null').describe(
      'The group of workspace settings the change belongs to, for example `teammate_occupancy` or `automatic_away_mode`.',
    ),
    'changes?': type(
      type({
        '[string]': type({
          'before?': type('unknown').describe('The value before the change.'),
          'after?': type('unknown').describe('The value after the change.'),
        }),
      }),
    )
      .or('null')
      .describe(
        'The settings altered by the change, keyed by setting name. Only settings whose value actually moved are included, so an unchanged setting is absent rather than present with equal values.',
      ),
    'conversation_assignment_limit?': type('number.integer | null').describe(
      'The conversation assignment limit value for an admin.',
    ),
    'ticket_assignment_limit?': type('number.integer | null').describe(
      'The ticket assignment limit value for an admin.',
    ),
    'team?': type(
      type({
        'id?': type('number.integer').describe('The ID of the team.'),
        'name?': type('string').describe('The name of the team.'),
      }),
    )
      .or('null')
      .describe('Details about the team whose assignment limit was changed.'),
    'team_assignment_limit?': type('number.integer | null').describe(
      'The team assignment limit value (null if limit was removed).',
    ),
    'enabled?': type('boolean | null').describe('Indicates if the setting is enabled or disabled.'),
    'mode?': type('string | null').describe(
      'The mode of the setting (e.g., when_away_only, when_away_and_reassign).',
    ),
    'consent_id?': type('number.integer | null').describe('The ID of the impersonation consent.'),
    'expired_at?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe('The timestamp when the impersonation consent expires.'),
    'before?': type(type({}))
      .or('null')
      .describe(
        'The state of settings or values before the change. Structure varies by activity type.',
      ),
    'after?': type(type({}))
      .or('null')
      .describe(
        'The state of settings or values after the change. Structure varies by activity type.',
      ),
  }),
)
  .or('null')
  .describe('Additional data provided about Admin activity.')

export type ActivityLogMetadata = typeof ActivityLogMetadataSchema.infer

export const ActivityLogSchema = type(
  type({
    'type?': type('string').describe(
      "String representing the object's type. Always has the value `admin_activity_log_event`.",
    ),
    'id?': type('string').describe('The id representing the activity.'),
    'performed_by?': type(
      type({
        'type?': type('string').describe(
          "String representing the object's type. Always has the value `admin`.",
        ),
        'id?': type('string').describe('The id representing the admin.'),
        'email?': type('string').describe('The email of the admin.'),
        'ip?': type('string').describe('The IP address of the admin.'),
      }),
    )
      .or('null')
      .describe(
        "Details about the Admin involved in the activity. `null` when the admin who performed the activity isn't available.",
      ),
    'metadata?': ActivityLogMetadataSchema,
    'created_at?': type('number.integer').describe('The time the activity was created.'),
    'activity_type?': type.enumerated(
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
    ),
    'activity_description?': type('string | null').describe(
      "A sentence or two describing the activity. `null` when the admin who performed the activity isn't available.",
    ),
  }),
)
  .or('null')
  .describe('Activities performed by Admins.')

export type ActivityLog = typeof ActivityLogSchema.infer

export const ActivityLogEventTypeListSchema = type({
  'type?': type('string').describe(
    "String representing the object's type. Always has the value `activity_log_event_type.list`.",
  ),
  'event_types?': type('string[]').describe('An array of activity log event type strings.'),
}).describe('A list of all activity log event types.')

export type ActivityLogEventTypeList = typeof ActivityLogEventTypeListSchema.infer

export const PagesLinkSchema = type({
  'type?': "'pages'",
  'page?': 'number.integer',
  'next?': type('string.url | null').describe(
    'A link to the next page of results. Omitted or `null` on the last page, depending on the list. Some lists never include `next` or `prev`, so compare `page` with `total_pages` to tell whether more pages remain.',
  ),
  'prev?': type('string.url | null').describe(
    'A link to the previous page of results. Omitted on the first page.',
  ),
  'per_page?': 'number.integer',
  'total_pages?': 'number.integer',
}).describe(
  'The majority of list resources in the API are paginated to allow clients to traverse data over multiple requests.\n\nTheir responses are likely to contain a pages object that hosts pagination links which a client can use to paginate through the data without having to construct a query. The link relations for the pages field are as follows.\n',
)

export type PagesLink = typeof PagesLinkSchema.infer

export const ActivityLogListSchema = type({
  'type?': type('string').describe(
    "String representing the object's type. Always has the value `activity_log.list`.",
  ),
  'pages?': PagesLinkSchema,
  'activity_logs?': type(ActivityLogSchema).array().describe('An array of activity logs'),
}).describe('A paginated list of activity logs.')

export type ActivityLogList = typeof ActivityLogListSchema.infer

export const AddressableListSchema = type({
  'type?': type('string.url').describe('The addressable object type'),
  'id?': type('string').describe('The id of the addressable object'),
  'url?': type('string.url').describe('Url to get more company resources for this contact'),
}).describe('A list used to access other resources from a parent model.')

export type AddressableList = typeof AddressableListSchema.infer

export const TeamPriorityLevelSchema = type(
  type({
    'primary_team_ids?': type('number.integer[] | null').describe(
      'The primary team ids for the team',
    ),
    'secondary_team_ids?': type('number.integer[] | null').describe(
      'The secondary team ids for the team',
    ),
  }),
)
  .or('null')
  .describe('Admin priority levels for teams')

export type TeamPriorityLevel = typeof TeamPriorityLevelSchema.infer

export const AdminSchema = type(
  type({
    'type?': type('string').describe(
      "String representing the object's type. Always has the value `admin`.",
    ),
    'id?': type('string').describe('The id representing the admin.'),
    'name?': type('string').describe('The name of the admin.'),
    'email?': type('string').describe('The email of the admin.'),
    'job_title?': type('string').describe('The job title of the admin.'),
    'away_mode_enabled?': type('boolean').describe(
      'Identifies if this admin is currently set in away mode.',
    ),
    'away_mode_reassign?': type('boolean').describe(
      'Identifies if this admin is set to automatically reassign new conversations to the apps default inbox.',
    ),
    'away_status_reason_id?': type('number.integer | null').describe(
      'The unique identifier of the away status reason. Not returned by List all admins.',
    ),
    'has_inbox_seat?': type('boolean').describe(
      'Identifies if this admin has a paid inbox seat to restrict/allow features that require them.',
    ),
    'team_ids?': type('number.integer[]').describe(
      'The ids of the teams the admin belongs to. When the workspace has a default team, its id is the last item.',
    ),
    'avatar?': type(
      type({
        'type?': type('string').describe('Value is `avatar`. Returned by List all admins only.'),
        'image_url?': type('string.url | null').describe('The URL of the avatar image.'),
      }),
    )
      .or('null')
      .describe(
        "The teammate's avatar image. On List all admins it is only included when `display_avatar` is `true`. Elsewhere it is left out when the teammate has neither an uploaded avatar nor a gravatar.",
      ),
    'team_priority_level?': TeamPriorityLevelSchema,
    'role?': type(
      type({
        'type?': type('string').describe(
          "String representing the object's type. Always has the value `role`.",
        ),
        'id?': type('string').describe('The id of the role.'),
        'name?': type('string').describe('The name of the role.'),
      }),
    )
      .or('null')
      .describe('The role assigned to this admin. Only present if the admin has a role assigned.'),
  }),
)
  .or('null')
  .describe('Admins are teammate accounts that have access to a workspace.')

export type Admin = typeof AdminSchema.infer

export const AdminListSchema = type({
  'type?': type('string').describe(
    "String representing the object's type. Always has the value `admin.list`.",
  ),
  'admins?': type(AdminSchema)
    .array()
    .describe('A list of admins associated with a given workspace.'),
}).describe('A list of admins associated with a given workspace.')

export type AdminList = typeof AdminListSchema.infer

export const AdminPriorityLevelSchema = type(
  type({
    'primary_admin_ids?': type('number.integer[] | null').describe(
      'The primary admin ids for the team',
    ),
    'secondary_admin_ids?': type('number.integer[] | null').describe(
      'The secondary admin ids for the team',
    ),
  }),
)
  .or('null')
  .describe('Admin priority levels for the team')

export type AdminPriorityLevel = typeof AdminPriorityLevelSchema.infer

export const QuickReplyOptionSchema = type({
  text: type('string').describe('The text to display in this quick reply option.'),
  uuid: type('string.uuid').describe(
    'A unique identifier for this quick reply option. This value will be available within the metadata of the comment conversation part that is created when a user clicks on this reply option.',
  ),
})

export type QuickReplyOption = typeof QuickReplyOptionSchema.infer

export const ConversationAttachmentFilesSchema = type({
  'content_type?': type('string').describe('The content type of the file'),
  'data?': type('string').describe('The base64 encoded file data.'),
  'name?': type('string').describe('The name of the file.'),
}).describe('Properties of the attachment files in a conversation part')

export type ConversationAttachmentFiles = typeof ConversationAttachmentFilesSchema.infer

export const AdminReplyConversationRequestSchema = type({
  message_type: "'comment' | 'note' | 'quick_reply'",
  type: "'admin'",
  'body?': type('string').describe(
    'The text body of the reply. Notes accept some HTML formatting. Must be present for comment and note message types.',
  ),
  admin_id: type('string').describe('The id of the admin who is authoring the comment.'),
  'created_at?': type('number.integer').describe(
    'The time the reply was created. If not provided, the current time will be used.',
  ),
  'reply_options?': type(QuickReplyOptionSchema)
    .array()
    .describe(
      'The quick reply options to display to the end user. Must be present for quick_reply message types.',
    ),
  'attachment_urls?': type('string.url[]')
    .and(type('unknown[] <= 10'))
    .describe(
      'A list of image URLs that will be added as attachments. You can include up to 10 URLs.',
    ),
  'attachment_files?': type(type(ConversationAttachmentFilesSchema).array())
    .and(type('unknown[] <= 10'))
    .describe('A list of files that will be added as attachments. You can include up to 10 files'),
  'skip_notifications?': type('boolean').describe(
    'Option to disable notifications when replying to a conversation.',
  ),
  'assignee_id?': type('string').describe(
    'The `id` of the admin or team to assign the conversation to with this reply.',
  ),
  'skip_reopen?': type('boolean').describe(
    "When true, a reply that assigns the conversation (a `comment` with `assignee_id`) doesn't reopen or unsnooze it. A plain `comment` still reopens a closed conversation. Available from API version 2.17.",
  ),
}).describe('Payload of the request to reply on behalf of an admin')

export type AdminReplyConversationRequest = typeof AdminReplyConversationRequestSchema.infer

export const BotReplyConversationRequestSchema = type({
  message_type: "'comment' | 'note' | 'quick_reply'",
  type: "'bot'",
  bot_id: type('string').describe(
    "The id of the bot that is authoring the reply. A bot that doesn't exist returns a `404` error.",
  ),
  'body?': type('string').describe(
    'The text body of the reply. Must be present for comment and note message types.',
  ),
  'created_at?': type('number.integer').describe(
    'The time the reply was created. If not provided, the current time will be used.',
  ),
  'reply_options?': type(QuickReplyOptionSchema)
    .array()
    .describe(
      'The quick reply options to display to the end user. Must be present for quick_reply message types.',
    ),
  'attachment_urls?': type('string.url[]')
    .and(type('unknown[] <= 10'))
    .describe(
      'A list of image URLs that will be added as attachments. You can include up to 10 URLs.',
    ),
  'skip_notifications?': type('boolean').describe(
    'Option to disable notifications when replying to a conversation. Available from API version 2.15.',
  ),
}).describe('Payload of the request to reply on behalf of a bot')

export type BotReplyConversationRequest = typeof BotReplyConversationRequestSchema.infer

export const AdminReplyTicketRequestSchema = type({
  message_type: type("'comment' | 'note' | 'quick_reply'").describe(
    'The type of reply. Tracker tickets and back-office tickets that are not shared with the customer do not support `comment`; use `note` instead.',
  ),
  type: "'admin'",
  'body?': type('string').describe(
    'The text body of the reply. Notes accept some HTML formatting. Must be present for comment and note message types.',
  ),
  admin_id: type('string').describe('The id of the admin who is authoring the comment.'),
  'created_at?': type('number.integer').describe(
    'The time the reply was created. If not provided, the current time will be used.',
  ),
  'reply_options?': type(
    type({
      text: type('string').describe('The text to display in this quick reply option.'),
      uuid: type('string.uuid').describe(
        'A unique identifier for this quick reply option. This value will be available within the metadata of the comment ticket part that is created when a user clicks on this reply option.',
      ),
    }),
  )
    .array()
    .describe('The quick reply options to display. Must be present for quick_reply message types.'),
  'attachment_urls?': type('string.url[]')
    .and(type('unknown[] <= 10'))
    .describe(
      'A list of image URLs that will be added as attachments. You can include up to 10 URLs.',
    ),
  'attachment_files?': type(type(ConversationAttachmentFilesSchema).array())
    .and(type('unknown[] <= 10'))
    .describe(
      'A list of files that will be added as attachments. You can include up to 10 files. If both attachment_files and attachment_urls are provided, attachment_files takes precedence.',
    ),
  'cross_post?': type('boolean').describe(
    'If set to true, the note will be cross-posted to all linked conversations. Only applicable to note message types on back-office tickets.',
  ),
}).describe('Payload of the request to reply on behalf of an admin')

export type AdminReplyTicketRequest = typeof AdminReplyTicketRequestSchema.infer

export const AppSchema = type(
  type({
    'type?': type('string').describe(''),
    'id_code?': type('string').describe('The id of the app.'),
    'name?': type('string').describe('The name of the app.'),
    'region?': type('string').describe('The Intercom region the app is located in.'),
    'timezone?': type('string').describe('The timezone of the region where the app is located.'),
    'created_at?': type('number.integer').describe('When the app was created.'),
    'identity_verification?': type('boolean').describe(
      'Whether or not the app uses identity verification.',
    ),
    'secure?': type('boolean').describe(
      'Whether or not the app uses identity verification. Same value as `identity_verification`.',
    ),
  }),
)
  .or('null')
  .describe('App is a workspace on Intercom')

export type App = typeof AppSchema.infer

export const AdminWithAppSchema = type(
  type({
    'type?': type('string').describe(
      "String representing the object's type. Always has the value `admin`.",
    ),
    'id?': type('string').describe('The id representing the admin.'),
    'name?': type('string').describe('The name of the admin.'),
    'email?': type('string').describe('The email of the admin.'),
    'job_title?': type('string').describe('The job title of the admin.'),
    'away_mode_enabled?': type('boolean').describe(
      'Identifies if this admin is currently set in away mode.',
    ),
    'away_mode_reassign?': type('boolean').describe(
      'Identifies if this admin is set to automatically reassign new conversations to the apps default inbox.',
    ),
    'has_inbox_seat?': type('boolean').describe(
      'Identifies if this admin has a paid inbox seat to restrict/allow features that require them.',
    ),
    'team_ids?': type('number.integer[]').describe(
      'This is a list of ids of the teams that this admin is part of.',
    ),
    'avatar?': type({
      'type?': type('string').describe(
        'This is a string that identifies the type of the object. It will always have the value `avatar`.',
      ),
      'image_url?': type('string.url | null').describe(
        'This object represents the avatar associated with the admin.',
      ),
    }).describe('This object represents the avatar associated with the admin.'),
    'email_verified?': type('boolean | null').describe(
      "Identifies if this admin's email is verified.",
    ),
    'role?': type(
      type({
        'type?': type('string').describe(
          "String representing the object's type. Always has the value `role`.",
        ),
        'id?': type('string').describe('The id of the role.'),
        'name?': type('string').describe('The name of the role.'),
      }),
    )
      .or('null')
      .describe('The role assigned to this admin. Only present if the admin has a role assigned.'),
    'app?': type(AppSchema).or('null').describe('App that the admin belongs to.'),
  }),
)
  .or('null')
  .describe('Admins are the teammate accounts that have access to a workspace')

export type AdminWithApp = typeof AdminWithAppSchema.infer

export const ContentSourceSchema = type({
  'content_type?': type(
    "'file' | 'article' | 'external_content' | 'content_snippet' | 'workflow_connector_action' | 'internal_article'",
  ).describe('The type of the content source.'),
  'url?': type('string').describe('The internal URL linking to the content source for teammates.'),
  'title?': type('string').describe('The title of the content source.'),
  'locale?': type('string').describe('The ISO 639 language code of the content source.'),
}).describe('The content source used by AI Agent in the conversation.')

export type ContentSource = typeof ContentSourceSchema.infer

export const ContentSourcesListSchema = type({
  'type?': "'content_source.list'",
  'total_count?': type('number.integer').describe(
    'The total number of content sources used by AI Agent in the conversation.',
  ),
  'content_sources?': type(ContentSourceSchema)
    .array()
    .describe('The content sources used by AI Agent in the conversation.'),
})

export type ContentSourcesList = typeof ContentSourcesListSchema.infer

export const AiAgentSchema = type({
  'source_type?': type(
    "'essentials_plan_setup' | 'profile' | 'workflow' | 'workflow_preview' | 'fin_preview' | null",
  ).describe('The type of the source that triggered AI Agent involvement in the conversation.'),
  'source_title?': type('string | null').describe(
    'The title of the source that triggered AI Agent involvement in the conversation. If this is `essentials_plan_setup` then it will return `null`.',
  ),
  'last_answer_type?': type("'ai_answer' | 'custom_answer' | null").describe(
    'The type of the last answer delivered by AI Agent. If no answer was delivered then this will return `null`',
  ),
  'resolution_state?': type(
    "'assumed_resolution' | 'confirmed_resolution' | 'escalated' | 'negative_feedback' | 'procedure_handoff' | null",
  ).describe(
    'The resolution state of AI Agent. If no AI or custom answer has been delivered then this will return `null`.',
  ),
  'rating?': type('number.integer | null').describe(
    'The customer satisfaction rating given to AI Agent, from 1-5.',
  ),
  'rating_remark?': type('string | null').describe(
    'The customer satisfaction rating remark given to AI Agent.',
  ),
  'created_at?': type('number.integer | null').describe(
    'The time when the AI agent rating was created.',
  ),
  'updated_at?': type('number.integer | null').describe(
    'The time when the AI agent rating was last updated.',
  ),
  'content_sources?': ContentSourcesListSchema,
}).describe('Data related to AI Agent involvement in the conversation.')

export type AiAgent = typeof AiAgentSchema.infer

export const SalesAgentSchema = type({
  'outcome?': type(
    "'qualified' | 'disqualified' | 'product_discovery' | 'escalated_to_support' | 'spam' | null",
  ).describe('The fixed outcome of the sales agent interaction, used for billing and tracking.'),
  'routing_outcome?': type('string | null').describe(
    'The identifier of the user-defined routing outcome selected by the sales agent.',
  ),
  'collected_data?': type(type({ '[string]': 'string' }))
    .or('null')
    .describe(
      'A flat key-value map of memory fields collected by the sales agent during the conversation.',
    ),
}).describe('Data related to Sales Agent involvement in the conversation.')

export type SalesAgent = typeof SalesAgentSchema.infer

export const AiCallResponseSchema = type({
  'id?': type('number.integer').describe('The unique identifier for the external reference'),
  'app_id?': type('number.integer').describe('The workspace identifier'),
  'user_phone_number?': type('string').describe('Phone number in E.164 format for the call'),
  'status?': type('string').describe(
    'Status of the call. Can be "registered", "in-progress", or a resolution state',
  ),
  'intercom_call_id?': type('string | null').describe(
    'The Intercom call identifier, if the call has been matched',
  ),
  'external_call_id?': type('string').describe(
    'The external call identifier from the call provider',
  ),
  'vendor_internal_id?': type('string | null').describe(
    "Vendor-supplied identifier provided at registration time, for linking the Fin Voice session to records in the vendor's own systems. Null when the vendor did not supply one.",
  ),
  'intercom_conversation_id?': type('number.integer | null').describe(
    'The Intercom conversation identifier, if a conversation has been created',
  ),
  'call_transcript?': type(type({})).array().describe('Array of transcript entries for the call'),
  'call_summary?': type('string').describe(
    'Summary of the call conversation, truncated to 256 characters. Empty string if no summary available.',
  ),
  'intent?': type(type({})).array().describe('Array of intent classifications for the call'),
  'fin_call_duration?': type('string | null').describe(
    'How long the most recent AI Agent (Fin) part of the call lasted, in seconds, returned as a string. Null until the call is matched and that part has ended, or when the call has no AI Agent part.',
  ),
  'data?': type(type({}))
    .or('string')
    .describe(
      'The customer-defined data supplied when the call was registered, returned unchanged as an object or a string. Empty object when none was supplied.',
    ),
  'language?': type('string | null').describe(
    "The language of the call's conversation, as a locale code. Null until the call is matched to a conversation or while no language has been set.",
  ),
}).describe('Response containing information about a Fin Voice call')

export type AiCallResponse = typeof AiCallResponseSchema.infer

export const PredicateSchema = scope({
  PredicateSchema: [
    {
      'attribute?': [
        'string',
        '@',
        'The attribute to filter on. Required on an attribute predicate.',
      ],
      'type?': [
        'string',
        '@',
        'The type of the attribute, or `and`, `or` or `not` on a logical predicate.',
      ],
      'comparison?': [
        'string',
        '@',
        'The comparison operator. Required on an attribute predicate.',
      ],
      'value?': [
        'unknown',
        '@',
        'The value to compare against. The accepted value depends on the attribute and the comparison, and can be a string, a number, a boolean, an array or `null`.',
      ],
      'predicates?': [
        'PredicateSchema[]',
        '@',
        'The predicates grouped by a logical predicate. Only used when `type` is `and`, `or` or `not`.',
      ],
    },
    '@',
    'A condition used to filter contacts in an audience. An attribute predicate compares one attribute. A logical predicate has a `type` of `and`, `or` or `not` and groups other predicates instead.',
  ],
}).export().PredicateSchema

export type Predicate = typeof PredicateSchema.infer

export const AudienceSchema = type({
  'type?': type("'audience'").describe('The type of object.'),
  'id?': type('string').describe('The unique identifier representing the audience.'),
  'name?': type('string').describe(
    'The name of the audience. Returned HTML-escaped, for example `&` as `&amp;`.',
  ),
  'predicates?': type(PredicateSchema)
    .array()
    .describe('The predicates that define which contacts belong to the audience.'),
  'role_predicates?': type(PredicateSchema)
    .array()
    .describe('Role-based predicates that further filter audience membership by contact role.'),
  'created_at?': type('number.integer').describe(
    'The time the audience was created as a Unix timestamp.',
  ),
  'updated_at?': type('number.integer').describe(
    'The time the audience was last updated as a Unix timestamp.',
  ),
}).describe('An audience represents a group of contacts that can be targeted by Fin.')

export type Audience = typeof AudienceSchema.infer

export const AudienceListSchema = type({
  'type?': type("'list'").describe('The type of the object.'),
  'data?': type(AudienceSchema).array().describe('A list of audience objects.'),
  'total_count?': type('number.integer').describe('The total number of audiences.'),
  'page?': type('number.integer').describe('The current page number.'),
  'per_page?': type('number.integer').describe('The number of results per page.'),
  'total_pages?': type('number.integer').describe('The total number of pages.'),
}).describe('A paginated list of audience objects.')

export type AudienceList = typeof AudienceListSchema.infer

export const ArticleStatisticsSchema = type(
  type({
    'type?': type("'article_statistics'").describe('The type of object - `article_statistics`.'),
    'views?': type('number.integer').describe(
      'The number of total views the article has received.',
    ),
    'conversations?': type('number.integer').describe(
      'The number of conversations started from the article.',
    ),
    'reactions?': type('number.integer').describe(
      'The number of total reactions the article has received.',
    ),
    'happy_reaction_percentage?': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .describe(
        'The percentage of happy reactions the article has received against other types of reaction.',
      ),
    'neutral_reaction_percentage?': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .describe(
        'The percentage of neutral reactions the article has received against other types of reaction.',
      ),
    'sad_reaction_percentage?': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .describe('The percentage of sad reactions the article has received against'),
    'fin_involvements?': type('number.integer').describe(
      "The number of conversations in which Fin AI Agent used this article, summed across all of the article's locales.",
    ),
    'fin_resolutions?': type('number.integer').describe(
      "The number of conversations Fin AI Agent resolved using this article, summed across all of the article's locales.",
    ),
    'fin_resolution_rate?': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .describe(
        'The percentage of Fin AI Agent involvements that resulted in a resolution (fin_resolutions / fin_involvements * 100).',
      ),
  }),
)
  .or('null')
  .describe('The statistics of an article.')

export type ArticleStatistics = typeof ArticleStatisticsSchema.infer

export const ArticleContentSchema = type(
  type({
    'type?': type("'article_content' | null").describe('The type of object - `article_content` .'),
    'content_id?': type('string').describe(
      "The unique identifier for the article's content in this locale.",
    ),
    'title?': type('string').describe('The title of the article.'),
    'description?': type('string').describe('The description of the article.'),
    'body?': type('string').describe('The body of the article in HTML.'),
    'body_markdown?': type('string | null').describe('The body of the article in markdown.'),
    'author_id?': type('number.integer').describe('The ID of the author of the article.'),
    'state?': type("'published' | 'draft'").describe(
      'Whether the article is `published` or is a `draft` .',
    ),
    'created_at?': type('number.integer').describe(
      'The time when the article was created (seconds).',
    ),
    'updated_at?': type('number.integer').describe(
      'The time when the article was last updated (seconds).',
    ),
    'has_unpublished_changes?': type('boolean').describe(
      "Whether this locale's published content has unpublished changes staged as a draft on top of its live content.",
    ),
    'draft_updated_at?': type('number.integer | null').describe(
      "The time, in seconds, when this locale's staged draft was last edited, or `null` when there is no staged draft.",
    ),
    'url?': type('string').describe('The URL of the article.'),
    'audience_ids?': type('number.integer[] | null').describe(
      'The list of audience IDs this article content is targeted to for Fin AI Agent. On multilingual help centers this field appears per-locale inside `translated_content`. On single-language help centers it appears at the article root level. Empty array means no audience targeting is set.',
    ),
    'ai_chatbot_availability?': type('boolean').describe(
      'Whether the article is available for AI Chatbot.',
    ),
    'ai_copilot_availability?': type('boolean').describe(
      'Whether the article is available for AI Copilot.',
    ),
    'ai_sales_agent_availability?': type('boolean').describe(
      'Whether the article is available for AI Sales Agent.',
    ),
    'created_by_id?': type('number.integer | null').describe(
      'The ID of the teammate who created this content version.',
    ),
    'updated_by_id?': type('number.integer | null').describe(
      'The ID of the teammate who last updated this content version.',
    ),
  }),
)
  .or('null')
  .describe('The Content of an Article.')

export type ArticleContent = typeof ArticleContentSchema.infer

export const ArticleTranslatedContentSchema = type(
  type({
    'type?': type("'article_translated_content' | null").describe(
      'The type of object - article_translated_content.',
    ),
    'ar?': ArticleContentSchema.describe('The content of the article in Arabic'),
    'bg?': ArticleContentSchema.describe('The content of the article in Bulgarian'),
    'bs?': ArticleContentSchema.describe('The content of the article in Bosnian'),
    'ca?': ArticleContentSchema.describe('The content of the article in Catalan'),
    'cs?': ArticleContentSchema.describe('The content of the article in Czech'),
    'da?': ArticleContentSchema.describe('The content of the article in Danish'),
    'de?': ArticleContentSchema.describe('The content of the article in German'),
    'el?': ArticleContentSchema.describe('The content of the article in Greek'),
    'en?': ArticleContentSchema.describe('The content of the article in English'),
    'es?': ArticleContentSchema.describe('The content of the article in Spanish'),
    'et?': ArticleContentSchema.describe('The content of the article in Estonian'),
    'fi?': ArticleContentSchema.describe('The content of the article in Finnish'),
    'fr?': ArticleContentSchema.describe('The content of the article in French'),
    'he?': ArticleContentSchema.describe('The content of the article in Hebrew'),
    'hr?': ArticleContentSchema.describe('The content of the article in Croatian'),
    'hu?': ArticleContentSchema.describe('The content of the article in Hungarian'),
    'id?': ArticleContentSchema.describe('The content of the article in Indonesian'),
    'it?': ArticleContentSchema.describe('The content of the article in Italian'),
    'ja?': ArticleContentSchema.describe('The content of the article in Japanese'),
    'ko?': ArticleContentSchema.describe('The content of the article in Korean'),
    'lt?': ArticleContentSchema.describe('The content of the article in Lithuanian'),
    'lv?': ArticleContentSchema.describe('The content of the article in Latvian'),
    'mn?': ArticleContentSchema.describe('The content of the article in Mongolian'),
    'nb?': ArticleContentSchema.describe('The content of the article in Norwegian'),
    'nl?': ArticleContentSchema.describe('The content of the article in Dutch'),
    'pl?': ArticleContentSchema.describe('The content of the article in Polish'),
    'pt?': ArticleContentSchema.describe('The content of the article in Portuguese (Portugal)'),
    'ro?': ArticleContentSchema.describe('The content of the article in Romanian'),
    'ru?': ArticleContentSchema.describe('The content of the article in Russian'),
    'sl?': ArticleContentSchema.describe('The content of the article in Slovenian'),
    'sr?': ArticleContentSchema.describe('The content of the article in Serbian'),
    'sv?': ArticleContentSchema.describe('The content of the article in Swedish'),
    'tr?': ArticleContentSchema.describe('The content of the article in Turkish'),
    'vi?': ArticleContentSchema.describe('The content of the article in Vietnamese'),
    'pt-BR?': ArticleContentSchema.describe('The content of the article in Portuguese (Brazil)'),
    'zh-CN?': ArticleContentSchema.describe('The content of the article in Chinese (China)'),
    'zh-TW?': ArticleContentSchema.describe('The content of the article in Chinese (Taiwan)'),
  }),
)
  .or('null')
  .describe(
    'The Translated Content of an Article. The keys are the locale codes and the values are the translated content of the article.',
  )

export type ArticleTranslatedContent = typeof ArticleTranslatedContentSchema.infer

export const ReferenceSchema = type({
  'type?': type('string').describe(''),
  'id?': type('string | null').describe(''),
}).describe('reference to another object')

export type Reference = typeof ReferenceSchema.infer

export const TagSchema = type({
  'type?': type('string').describe('value is "tag"'),
  'id?': type('string').describe('The id of the tag'),
  'name?': type('string').describe('The name of the tag'),
  'applied_at?': type('number.integer | null').describe(
    'The time when the tag was applied to the object. Only present when the tag is returned as part of a tagging operation on a contact, conversation, ticket, article, internal article, content snippet, or external page, when listing the tags on a contact, or when it is returned as part of an external page. `null` when the tag has just been removed from an article, internal article, content snippet or external page. Removing a tag from a contact, conversation or ticket returns the original value.',
  ),
  'applied_by?': type(ReferenceSchema)
    .or('null')
    .describe(
      'The admin who applied the tag. Only present when the tag is returned as part of a tagging operation on a contact, conversation, ticket, article, internal article, content snippet, or external page, when listing the tags on a contact, or when it is returned as part of an external page. `null` when the tag has just been removed from an article, internal article, content snippet or external page. Removing a tag from a contact, conversation or ticket returns the original value. When no admin is recorded, `type` is `nobody_admin` and `id` is `null`.',
    ),
}).describe(
  'A tag allows you to label your contacts, companies, conversations, tickets, articles, internal articles, content snippets and external pages, and list them using that tag.',
)

export type Tag = typeof TagSchema.infer

export const TagsSchema = type({
  'type?': type("'tag.list'").describe('The type of the object'),
  'tags?': type(TagSchema).array().describe('A list of tags objects associated with the object.'),
}).describe('A list of tags objects associated with a conversation, article or internal article')

export type Tags = typeof TagsSchema.infer

export const ArticleListItemSchema = type({
  'type?': type("'article'").describe('The type of object - `article`.'),
  'id?': type('string').describe(
    'The unique identifier for the article which is given by Intercom.',
  ),
  'workspace_id?': type('string').describe('The id of the workspace which the article belongs to.'),
  'content_id?': type('string').describe(
    "The unique identifier for the article's content. For multilingual articles, this will be the identifier of the default language's content.",
  ),
  'title?': type('string').describe(
    "The title of the article. For multilingual articles, this will be the title of the default language's content.",
  ),
  'description?': type('string | null').describe(
    "The description of the article. For multilingual articles, this will be the description of the default language's content.",
  ),
  'body?': type('string | null').describe(
    "The body of the article in HTML. For multilingual articles, this will be the body of the default language's content.",
  ),
  'body_markdown?': type('string | null').describe(
    "The body of the article in markdown. For multilingual articles, this will be the body of the default language's content.",
  ),
  'author_id?': type('number.integer').describe(
    "The id of the author of the article. For multilingual articles, this will be the id of the author of the default language's content. Must be a teammate on the help center's workspace.",
  ),
  'state?': type("'published' | 'draft'").describe(
    "Whether the article is `published` or is a `draft`. For multilingual articles, this will be the state of the default language's content.",
  ),
  'created_at?': type('number.integer').describe(
    "The time when the article was created. For multilingual articles, this will be the timestamp of creation of the default language's content in seconds.",
  ),
  'updated_at?': type('number.integer').describe(
    "The time when the article was last updated. For multilingual articles, this will be the timestamp of last update of the default language's content in seconds.",
  ),
  'has_unpublished_changes?': type('boolean').describe(
    "Whether the published article has unpublished changes staged as a draft on top of its live content. For multilingual articles this reflects the default language's content; a pure draft (never published) reports `false`.",
  ),
  'draft_updated_at?': type('number.integer | null').describe(
    'The time, in seconds, when the staged draft was last edited, or `null` when there is no staged draft.',
  ),
  'url?': type('string | null').describe(
    "The URL of the article. For multilingual articles, this will be the URL of the default language's content.",
  ),
  'parent_ids?': type('number.integer[]').describe(
    "The ids of the article's parent collections or sections. An article without this field stands alone.",
  ),
  'audience_ids?': type('number.integer[] | null').describe(
    'The list of audience IDs this article is targeted to for Fin AI Agent. This field is only returned for single-language help centers. For multilingual help centers it appears per locale inside `translated_content`. Empty array means no audience targeting is set.',
  ),
  'ai_chatbot_availability?': type('boolean').describe(
    "Whether the article is available for AI Chatbot. For multilingual articles, this will be the value of the default language's content.",
  ),
  'ai_copilot_availability?': type('boolean').describe(
    "Whether the article is available for AI Copilot. For multilingual articles, this will be the value of the default language's content.",
  ),
  'ai_sales_agent_availability?': type('boolean').describe(
    "Whether the article is available for AI Sales Agent. For multilingual articles, this will be the value of the default language's content.",
  ),
  'created_by_id?': type('number.integer | null').describe(
    "The ID of the teammate who created the article. For multilingual articles, this will be the creator of the default language's content.",
  ),
  'updated_by_id?': type('number.integer | null').describe(
    "The ID of the teammate who last updated the article. For multilingual articles, this will be the last editor of the default language's content.",
  ),
  'exclude_from_article_suggestions?': type('boolean').describe(
    'Whether the article is excluded from Fin AI Agent article suggestions.',
  ),
  'help_center_audience?': type(
    "'everyone' | 'all_users' | 'all_visitors' | 'all_leads' | 'all_visitors_and_leads' | 'restricted' | null",
  ).describe(
    'The audience that can view this article in the Help Center. `everyone` means all users and visitors can view it; `restricted` indicates a custom audience ruleset. For multilingual articles, this is the article-level audience.',
  ),
  'scheduled_publish_at?': type('number.integer | null').describe(
    'The Unix timestamp (in seconds) at which the article is scheduled to be published. `null` when no publish is scheduled. Mutually exclusive with `scheduled_unpublish_at` — at most one pending schedule exists per article.',
  ),
  'scheduled_unpublish_at?': type('number.integer | null').describe(
    'The Unix timestamp (in seconds) at which the article is scheduled to be unpublished. `null` when no unpublish is scheduled. Mutually exclusive with `scheduled_publish_at` — at most one pending schedule exists per article.',
  ),
  'default_locale?': type('string').describe(
    'The default locale of the help center. This field is only returned for multilingual help centers.',
  ),
  'translated_content?': type(ArticleTranslatedContentSchema).or('null'),
  'tags?': TagsSchema,
  'folder_id?': type('number.integer | null').describe(
    'The ID of the folder this article belongs to, or null if not in a folder.',
  ),
}).describe('The data returned about your articles when you list them.')

export type ArticleListItem = typeof ArticleListItemSchema.infer

export const ArticleSchema = ArticleListItemSchema.describe(
  'The Articles API is a central place to gather all information and take actions on your articles. Articles can live within collections and sections, or alternatively they can stand alone.',
)

export type Article = typeof ArticleSchema.infer

export const InternalArticleListItemSchema = type({
  'id?': type('number.integer').describe(
    'The unique identifier for the article which is given by Intercom.',
  ),
  'title?': type('string').describe('The title of the article.'),
  'body?': type('string | null').describe('The body of the article in HTML.'),
  'body_markdown?': type('string | null').describe('The body of the article in markdown.'),
  'owner_id?': type('number.integer').describe('The id of the owner of the article.'),
  'author_id?': type('number.integer').describe('The id of the author of the article.'),
  'created_at?': type('number.integer').describe('The time when the article was created.'),
  'updated_at?': type('number.integer').describe('The time when the article was last updated.'),
  'locale?': type('string').describe('The default locale of the article.'),
  'folder_id?': type('number.integer | null').describe(
    'The ID of the folder this article belongs to, or null if not in a folder.',
  ),
  'audience_ids?': type('number.integer[] | null').describe(
    'The list of audience IDs this internal article is targeted to for Fin AI Agent. Empty array means no audience targeting is set.',
  ),
  'ai_chatbot_availability?': type('boolean').describe(
    'Whether the internal article is available for AI Chatbot (Fin).',
  ),
  'ai_copilot_availability?': type('boolean').describe(
    'Whether the internal article is available for AI Copilot.',
  ),
  'ai_sales_agent_availability?': type('boolean').describe(
    'Whether the internal article is available for AI Sales Agent.',
  ),
  'tags?': TagsSchema,
}).describe('The data returned about your internal articles when you list them.')

export type InternalArticleListItem = typeof InternalArticleListItemSchema.infer

export const InternalArticleSchema = InternalArticleListItemSchema.describe(
  'The Internal Articles API is a central place to gather all information and take actions on your internal articles.',
)

export type InternalArticle = typeof InternalArticleSchema.infer

export const InternalArticleListSchema = type({
  'type?': type("'list'").describe('The type of the object - `list`.'),
  'pages?': PagesLinkSchema,
  'total_count?': type('number.integer').describe(
    'A count of the total number of internal articles.',
  ),
  'data?': type(InternalArticleListItemSchema)
    .array()
    .describe('An array of Internal Article objects'),
}).describe('This will return a list of internal articles for the App.')

export type InternalArticleList = typeof InternalArticleListSchema.infer

export const FolderSchema = type({
  'id?': type('number.integer').describe('The unique identifier for the folder'),
  'name?': type('string').describe(
    'The name of the folder. Returned HTML-escaped, for example `&` as `&amp;`.',
  ),
  'description?': type('string | null').describe('The description of the folder'),
  'emoji?': type('string | null').describe('An emoji associated with the folder'),
  'parent_folder_id?': type('number.integer | null').describe(
    'The ID of the parent folder, or null if this is a root folder',
  ),
  'content_count?': type('number.integer').describe('The number of content items in this folder'),
  'created_at?': type('number.integer').describe('The time when the folder was created (seconds)'),
  'updated_at?': type('number.integer').describe(
    'The time when the folder was last updated (seconds)',
  ),
}).describe('A folder for organizing content')

export type Folder = typeof FolderSchema.infer

export const DeletedFolderObjectSchema = type({
  'id?': type('string').describe('The unique identifier for the deleted folder'),
  'object?': type("'folder'").describe('The type of object - `folder`.'),
  'deleted?': type('boolean').describe('Whether the folder was successfully deleted.'),
}).describe('Response returned when a folder is deleted')

export type DeletedFolderObject = typeof DeletedFolderObjectSchema.infer

export const ArticleListSchema = type({
  'type?': type("'list'").describe('The type of the object - `list`.'),
  'pages?': PagesLinkSchema,
  'total_count?': type('number.integer').describe('A count of the total number of articles.'),
  'data?': type(ArticleListItemSchema).array().describe('An array of Article objects'),
}).describe('This will return a list of articles for the App.')

export type ArticleList = typeof ArticleListSchema.infer

export const ArticleSearchHighlightsSchema = type({
  'article_id?': type('string').describe('The ID of the corresponding article.'),
  'highlighted_title?': type(
    type({
      'type?': type("'highlight' | 'plain'").describe('The type of text - `highlight` or `plain`.'),
      'text?': type('string').describe('The text of the title.'),
    }).describe('A highlighted article title.'),
  )
    .array()
    .describe('An Article title highlighted.'),
  'highlighted_summary?': type(
    type(
      type({
        'type?': type("'highlight' | 'plain'").describe(
          'The type of text - `highlight` or `plain`.',
        ),
        'text?': type('string').describe('The text of the title.'),
      }).describe('An instance of highlighted summary text.'),
    )
      .array()
      .describe(
        'An array containing the highlighted summary text split into chunks of plain and highlighted text.',
      ),
  )
    .array()
    .describe('An Article description and body text highlighted.'),
}).describe(
  'The highlighted results of an Article search. In the examples provided my search query is always "my query".',
)

export type ArticleSearchHighlights = typeof ArticleSearchHighlightsSchema.infer

export const ArticleSearchResponseSchema = type({
  'type?': type("'list'").describe('The type of the object - `list`.'),
  'total_count?': type('number.integer').describe(
    'The total number of Articles matching the search query',
  ),
  'data?': type({
    'articles?': type(ArticleSchema).array().describe('An array of Article objects'),
    'highlights?': type(ArticleSearchHighlightsSchema)
      .array()
      .describe('A corresponding array of highlighted Article content'),
  }).describe(
    'An object containing the results of the search. When no articles match, this is an empty array instead.',
  ),
  'pages?': PagesLinkSchema,
}).describe('The results of an Article search')

export type ArticleSearchResponse = typeof ArticleSearchResponseSchema.infer

export const InternalArticleSearchResponseSchema = type({
  'type?': type("'list'").describe('The type of the object - `list`.'),
  'total_count?': type('number.integer').describe(
    'The total number of Internal Articles matching the search query',
  ),
  'internal_articles?': type(InternalArticleSchema)
    .array()
    .describe('An array of Internal Article objects'),
  'pages?': PagesLinkSchema,
}).describe('The results of an Internal Article search')

export type InternalArticleSearchResponse = typeof InternalArticleSearchResponseSchema.infer

export const ArticleVersionSchema = type({
  'type?': type("'article_version'").describe(
    "String representing the object's type. Always has the value `article_version`.",
  ),
  'id?': type('string').describe('The unique identifier for the version.'),
  'article_id?': type('string').describe(
    'The unique identifier of the article this version belongs to.',
  ),
  'title?': type('string').describe('The title of the article at this version.'),
  'description?': type('string | null').describe('The description of the article at this version.'),
  'body?': type('string | null').describe('The HTML body of the article at this version.'),
  'body_markdown?': type('string | null').describe(
    'The Markdown body of the article at this version.',
  ),
  'author_id?': type('string').describe(
    "The id of the teammate listed as the article's author at this version.",
  ),
  'created_by_id?': type('string | null').describe(
    'The id of the teammate who created this version.',
  ),
  'created_via?': type('string').describe(
    'How this version was created (for example `web`, `api`).',
  ),
  'from_version_id?': type('string | null').describe(
    'The id of the version this version was created from, or `null` if this is the first version.',
  ),
  'state?': type("'published' | 'draft'").describe(
    '`published` if this is the version that is currently live; `draft` for every other version, including earlier versions that are no longer live and staged changes that have not been published.',
  ),
  'created_at?': type('number.integer').describe(
    'The time the version was created, as a UTC Unix timestamp.',
  ),
  'updated_at?': type('number.integer').describe(
    'The time the version was last updated, as a UTC Unix timestamp.',
  ),
}).describe('A historical version of an article, including its content.')

export type ArticleVersion = typeof ArticleVersionSchema.infer

export const ArticleVersionSummarySchema = type({
  'type?': type("'article_version'").describe(
    "String representing the object's type. Always has the value `article_version`.",
  ),
  'id?': type('string').describe('The unique identifier for the version.'),
  'article_id?': type('string').describe(
    'The unique identifier of the article this version belongs to.',
  ),
  'title?': type('string').describe('The title of the article at this version.'),
  'description?': type('string | null').describe('The description of the article at this version.'),
  'author_id?': type('string').describe(
    "The id of the teammate listed as the article's author at this version.",
  ),
  'created_by_id?': type('string | null').describe(
    'The id of the teammate who created this version.',
  ),
  'created_via?': type('string').describe(
    'How this version was created (for example `web`, `api`).',
  ),
  'from_version_id?': type('string | null').describe(
    'The id of the version this version was created from, or `null` if this is the first version.',
  ),
  'state?': type("'published' | 'draft'").describe(
    '`published` if this is the version that is currently live; `draft` for every other version, including earlier versions that are no longer live and staged changes that have not been published.',
  ),
  'created_at?': type('number.integer').describe(
    'The time the version was created, as a UTC Unix timestamp.',
  ),
}).describe(
  "A metadata summary of an article version, as returned by the version-history list endpoint. Omits the version's body content - fetch a single version to retrieve its `body` and `body_markdown`.",
)

export type ArticleVersionSummary = typeof ArticleVersionSummarySchema.infer

export const ArticleVersionListSchema = type({
  'type?': type("'list'").describe('The type of the object - `list`.'),
  'pages?': PagesLinkSchema,
  'total_count?': type('number.integer').describe('A count of the total number of versions.'),
  'data?': type(ArticleVersionSummarySchema)
    .array()
    .describe('An array of Article version summary objects.'),
}).describe('A paginated list of versions of an article.')

export type ArticleVersionList = typeof ArticleVersionListSchema.infer

export const AssignConversationRequestSchema = type({
  message_type: "'assignment'",
  type: "'admin' | 'team'",
  admin_id: type('string').describe('The id of the admin who is performing the action.'),
  assignee_id: type('string').describe(
    'The `id` of the `admin` or `team` which will be assigned the conversation. A conversation can be assigned both an admin and a team.\\nSet `0` if you want this assign to no admin or team (ie. Unassigned).',
  ),
  'body?': type('string').describe(
    'Optionally you can send a response in the conversation when it is assigned.',
  ),
  'skip_reopen?': type('boolean').describe(
    'When true, assigning a closed conversation leaves it closed instead of reopening it. No reopen event is recorded, so the conversation keeps its original close timestamp and the assignment does not count as a new closure in reporting.',
  ),
  'skip_notifications?': type('boolean').describe(
    'Option to disable notifications when assigning a conversation. Available from API version 2.15.',
  ),
}).describe('Payload of the request to assign a conversation')

export type AssignConversationRequest = typeof AssignConversationRequestSchema.infer

export const CustomerRequestSchema = type(
  type(
    type(
      type({
        intercom_user_id: type('string').describe(
          'The identifier for the contact as given by Intercom.',
        ),
      }),
    ).or(
      type({
        user_id: type('string').describe(
          'The external_id you have defined for the contact who is being added as a participant.',
        ),
      }),
    ),
  ).or(
    type({
      email: type('string').describe(
        'The email you have defined for the contact who is being added as a participant.',
      ),
    }),
  ),
).or('null')

export type CustomerRequest = typeof CustomerRequestSchema.infer

export const AttachContactToConversationRequestSchema = type({
  'admin_id?': type('string').describe(
    'The `id` of the admin who is adding the new participant. Send this to act as an admin.',
  ),
  'intercom_user_id?': type('string').describe(
    'The identifier, as given by Intercom, of the contact who is adding the new participant. Send this, `user_id` or `email` to act as a contact.',
  ),
  'user_id?': type('string').describe(
    'The `external_id` you have defined for the contact who is adding the new participant.',
  ),
  'email?': type('string').describe('The email of the contact who is adding the new participant.'),
  customer: CustomerRequestSchema.describe(
    'The contact to add as a participant. Identify them with exactly one of `intercom_user_id`, `user_id` or `email`.',
  ),
}).describe(
  'Payload of the request to add a contact to a conversation. Say who is adding the contact in one of two ways: send `admin_id` to act as an admin, or send one of `intercom_user_id`, `user_id` or `email` to act as a contact. Sending both, or neither, returns a `422` error. Use `customer` to identify the contact to add.',
)

export type AttachContactToConversationRequest =
  typeof AttachContactToConversationRequestSchema.infer

export const ConversationParticipantsResponseSchema = type({
  customers: type(
    type({
      type: type('string').describe('The role of the participant. Can be "user" or "lead"'),
      id: type('string').describe('The unique identifier for the participant'),
    }),
  )
    .array()
    .describe('The conversation participants after the change'),
}).describe('The participants of the conversation, returned after attaching or detaching a contact')

export type ConversationParticipantsResponse = typeof ConversationParticipantsResponseSchema.infer

export const BrandSchema = type({
  'type?': type('string').describe('The type of object'),
  'id?': type('string').describe(
    'Unique brand identifier. For default brand, matches the workspace ID',
  ),
  'name?': type('string').describe('Display name of the brand'),
  'is_default?': type('boolean').describe("Whether this is the workspace's default brand"),
  'created_at?': type('number.integer').describe('Unix timestamp of brand creation'),
  'updated_at?': type('number.integer').describe('Unix timestamp of last modification'),
  'help_center_id?': type('string').describe('Associated help center identifier'),
  'default_address_settings_id?': type('string').describe(
    'Default email settings ID for this brand',
  ),
}).describe('Represents a branding configuration for the workspace')

export type Brand = typeof BrandSchema.infer

export const BrandListSchema = type({
  'type?': type('string').describe('The type of object'),
  'data?': type(BrandSchema).array(),
}).describe('A list of brands')

export type BrandList = typeof BrandListSchema.infer

export const TeamMetricSchema = type({
  'type?': 'string',
  'admin_id?': type('string').describe('The unique identifier for the admin.'),
  'open?': type('number.integer').describe(
    'The number of open conversations assigned to the admin.',
  ),
  'idle?': type('number.integer').describe(
    'The number of idle conversations assigned to the admin. A conversation is idle when it has been open and waiting for an admin reply longer than the idle_threshold.',
  ),
  'snoozed?': type('number.integer').describe(
    'The number of snoozed conversations assigned to the admin.',
  ),
}).describe('Per-admin activity metrics within a team.')

export type TeamMetric = typeof TeamMetricSchema.infer

export const TeamMetricListSchema = type({
  'type?': 'string',
  'data?': type(TeamMetricSchema).array(),
}).describe('A list of team metrics.')

export type TeamMetricList = typeof TeamMetricListSchema.infer

export const AwayStatusReasonSchema = type({
  'type?': 'string',
  'id?': type('string').describe('The unique identifier for the away status reason'),
  'label?': type('string').describe('The display text for the away status reason'),
  'emoji?': type('string').describe('The emoji associated with the status reason'),
  'order?': type('number.integer').describe('The display order of the status reason'),
  'deleted?': type('boolean').describe('Whether the status reason has been soft deleted'),
  'associated_to_phone_status?': type("'wrap_up' | 'on_a_call' | 'coaching' | null").describe(
    'The phone status this away status reason is configured for, or null if it is not associated with one.',
  ),
})

export type AwayStatusReason = typeof AwayStatusReasonSchema.infer

export const AwayStatusReasonListSchema = type({
  'type?': type("'list'").describe('The type of the object'),
  'data?': type(AwayStatusReasonSchema).array().describe('A list of away status reason objects.'),
}).describe('A list of away status reasons.')

export type AwayStatusReasonList = typeof AwayStatusReasonListSchema.infer

export const BannerSchema = type({
  'type?': type('string').describe(
    "String representing the object's type. Always has the value `banner`.",
  ),
  'id?': type('string').describe('The id of the banner.'),
  'view_id?': type('string').describe(
    "The id of the contact's view of this banner. Pass this to the dismiss endpoint to record a dismissal.",
  ),
  'title?': type('string | null').describe(
    "The banner's title. `null` when the banner has no title.",
  ),
  'body?': type('string | null').describe("The banner's body content as HTML."),
  'style?': type('string').describe('How the banner is displayed.'),
  'position?': type('string').describe('Where the banner is positioned.'),
  'show_dismiss_button?': type('boolean').describe(
    'Whether the banner should display a dismiss control.',
  ),
  'action?': type(
    type({
      'type?': type('string').describe(
        'The kind of action. One of `url`, `reaction`, `email_collector`, or `product_tour`.',
      ),
      'label?': type('string | null').describe(
        'For `url` actions, the label shown on the action link or button.',
      ),
      'target?': type('string | null').describe(
        'For `url` actions, the URL the contact is sent to.',
      ),
      'reaction_set?': type(
        type({
          'index?': type('number.integer').describe("The reaction's position in the set."),
          'unicode_emoticon?': type('string').describe("The reaction's unicode emoji."),
        }),
      )
        .array()
        .describe('For `reaction` actions, the reactions a contact can choose from.'),
      'tour_id?': type('string | null').describe(
        'For `product_tour` actions, the id of the product tour to launch.',
      ),
      'tour_url?': type('string | null').describe(
        'For `product_tour` actions, the URL that launches the product tour.',
      ),
    }),
  )
    .or('null')
    .describe(
      'The action a contact can take on the banner, or `null` when the banner has\nno action. The fields present depend on `type`:\n`url` (`label`, `target`), `reaction` (`reaction_set`),\n`email_collector`, or `product_tour` (`tour_id`, `tour_url`).\n',
    ),
  'client_targeting?': type(type(type({})).array())
    .or('null')
    .describe(
      'Reserved for future use. Always `null` in the current version — banners\nthat depend on client-side targeting rules (such as page URL or time on\npage) are not returned by this endpoint.\n',
    ),
  'created_at?': type('number.integer').describe(
    "The time the contact's view of this banner was created.",
  ),
}).describe(
  'A banner the contact currently matches, with the content and view identifier needed to display and dismiss it.',
)

export type Banner = typeof BannerSchema.infer

export const BannerListSchema = type({
  'type?': type('string').describe(
    "String representing the object's type. Always has the value `list`.",
  ),
  'data?': type(BannerSchema).array().describe('An array of banners.'),
}).describe('A list of banners a contact currently matches.')

export type BannerList = typeof BannerListSchema.infer

export const BannerDismissSchema = type({
  'type?': type('string').describe(
    "String representing the object's type. Always has the value `banner_dismiss`.",
  ),
  'view_id?': type('string').describe('The id of the dismissed banner view.'),
  'dismissed?': type('boolean').describe('Whether the banner view is dismissed.'),
}).describe('The result of dismissing a banner for a contact.')

export type BannerDismiss = typeof BannerDismissSchema.infer

export const ChangeTicketTypeRequestSchema = type({
  ticket_type_id: type('string').describe(
    'The ID of the new ticket type. Must be in the same category as the current type.',
  ),
  ticket_state_id: type('string').describe('The ID of the ticket state for the new ticket type.'),
  'ticket_attributes?': type({}).describe(
    'The attributes to set on the ticket for the new type. Attributes matching by name and type are transferred automatically from the old type; values provided here override the transferred values.',
  ),
}).describe('You can change the type of a Ticket')

export type ChangeTicketTypeRequest = typeof ChangeTicketTypeRequestSchema.infer

export const CloseConversationRequestSchema = type({
  message_type: "'close'",
  type: "'admin'",
  admin_id: type('string').describe('The id of the admin who is performing the action.'),
  'body?': type('string').describe(
    'Optionally you can leave a message in the conversation to provide additional context to the user and other teammates.',
  ),
  'assignee_id?': type('string').describe(
    'The `id` of the `admin` or `team` to assign the conversation to when it is closed. Set `0` to unassign it, which clears both the teammate and the team assignee.',
  ),
  'skip_notifications?': type('boolean').describe(
    'Option to disable notifications when closing a conversation. Available from API version 2.15.',
  ),
}).describe('Payload of the request to close a conversation')

export type CloseConversationRequest = typeof CloseConversationRequestSchema.infer

export const GroupContentSchema = type(
  type({
    'type?': type("'group_content' | null").describe('The type of object - `group_content` .'),
    'name?': type('string').describe('The name of the collection or section.'),
    'description?': type('string').describe(
      'The description of the collection. Only available for collections.',
    ),
  }),
)
  .or('null')
  .describe('The Content of a Group.')

export type GroupContent = typeof GroupContentSchema.infer

export const GroupTranslatedContentSchema = type(
  type({
    'type?': type("'group_translated_content' | null").describe(
      'The type of object - group_translated_content.',
    ),
    'ar?': GroupContentSchema.describe('The content of the group in Arabic'),
    'bg?': GroupContentSchema.describe('The content of the group in Bulgarian'),
    'bs?': GroupContentSchema.describe('The content of the group in Bosnian'),
    'ca?': GroupContentSchema.describe('The content of the group in Catalan'),
    'cs?': GroupContentSchema.describe('The content of the group in Czech'),
    'da?': GroupContentSchema.describe('The content of the group in Danish'),
    'de?': GroupContentSchema.describe('The content of the group in German'),
    'el?': GroupContentSchema.describe('The content of the group in Greek'),
    'en?': GroupContentSchema.describe('The content of the group in English'),
    'es?': GroupContentSchema.describe('The content of the group in Spanish'),
    'et?': GroupContentSchema.describe('The content of the group in Estonian'),
    'fi?': GroupContentSchema.describe('The content of the group in Finnish'),
    'fr?': GroupContentSchema.describe('The content of the group in French'),
    'he?': GroupContentSchema.describe('The content of the group in Hebrew'),
    'hr?': GroupContentSchema.describe('The content of the group in Croatian'),
    'hu?': GroupContentSchema.describe('The content of the group in Hungarian'),
    'id?': GroupContentSchema.describe('The content of the group in Indonesian'),
    'it?': GroupContentSchema.describe('The content of the group in Italian'),
    'ja?': GroupContentSchema.describe('The content of the group in Japanese'),
    'ko?': GroupContentSchema.describe('The content of the group in Korean'),
    'lt?': GroupContentSchema.describe('The content of the group in Lithuanian'),
    'lv?': GroupContentSchema.describe('The content of the group in Latvian'),
    'mn?': GroupContentSchema.describe('The content of the group in Mongolian'),
    'nb?': GroupContentSchema.describe('The content of the group in Norwegian'),
    'nl?': GroupContentSchema.describe('The content of the group in Dutch'),
    'pl?': GroupContentSchema.describe('The content of the group in Polish'),
    'pt?': GroupContentSchema.describe('The content of the group in Portuguese (Portugal)'),
    'ro?': GroupContentSchema.describe('The content of the group in Romanian'),
    'ru?': GroupContentSchema.describe('The content of the group in Russian'),
    'sl?': GroupContentSchema.describe('The content of the group in Slovenian'),
    'sr?': GroupContentSchema.describe('The content of the group in Serbian'),
    'sv?': GroupContentSchema.describe('The content of the group in Swedish'),
    'tr?': GroupContentSchema.describe('The content of the group in Turkish'),
    'vi?': GroupContentSchema.describe('The content of the group in Vietnamese'),
    'pt-BR?': GroupContentSchema.describe('The content of the group in Portuguese (Brazil)'),
    'zh-CN?': GroupContentSchema.describe('The content of the group in Chinese (China)'),
    'zh-TW?': GroupContentSchema.describe('The content of the group in Chinese (Taiwan)'),
  }),
)
  .or('null')
  .describe(
    'The Translated Content of an Group. The keys are the locale codes and the values are the translated content of the Group.',
  )

export type GroupTranslatedContent = typeof GroupTranslatedContentSchema.infer

export const CollectionSchema = type({
  'type?': type("'collection'").describe('The type of object - `collection`.'),
  'id?': type('string').describe(
    'The unique identifier for the collection which is given by Intercom.',
  ),
  'workspace_id?': type('string').describe(
    'The id of the workspace which the collection belongs to.',
  ),
  'name?': type('string').describe(
    "The name of the collection. For multilingual collections, this will be the name of the default language's content.",
  ),
  'description?': type('string | null').describe(
    'The description of the collection. For multilingual help centers, this will be the description of the collection for the default language.',
  ),
  'created_at?': type('number.integer').describe(
    "The time when the article was created (seconds). For multilingual articles, this will be the timestamp of creation of the default language's content.",
  ),
  'updated_at?': type('number.integer').describe(
    "The time when the article was last updated (seconds). For multilingual articles, this will be the timestamp of last update of the default language's content.",
  ),
  'url?': type('string | null').describe(
    'The URL of the collection. For multilingual help centers, this will be the URL of the collection for the default language.',
  ),
  'icon?': type('string | null').describe('The icon of the collection.'),
  'order?': type('number.integer').describe(
    "The order of the section in relation to others sections within a collection. Values go from `0` upwards. `0` is the default if there's no order.",
  ),
  'default_locale?': type('string').describe(
    'The default locale of the help center. This field is only returned for multilingual help centers.',
  ),
  'translated_content?': type(GroupTranslatedContentSchema).or('null'),
  'parent_id?': type('string | null').describe(
    'The id of the parent collection. If `null` then it is the first level collection.',
  ),
  'help_center_id?': type('number.integer | null').describe(
    'The id of the help center the collection is in.',
  ),
}).describe('Collections are top level containers for Articles within the Help Center.')

export type Collection = typeof CollectionSchema.infer

export const HelpCenterRedirectSchema = type({
  'id?': type('string').describe('The unique identifier for the redirect.'),
  'type?': type("'help_center_redirect'").describe(
    'The type of the object - `help_center_redirect`.',
  ),
  'from_url?': type('string').describe(
    "The source URL that is redirected. This is an absolute URL within the help center's URL space, or a relative path such as `/old-page` for some existing redirects.",
  ),
  'locale?': type('string').describe(
    "The locale of the redirect's target. For article targets this is the bound translation's locale, which may differ from the requested locale if no translation exists in that locale.",
  ),
  'help_center_id?': type('string').describe(
    'The unique identifier for the help center the redirect belongs to.',
  ),
  'target_type?': type("'article' | 'collection'").describe('The type of the redirect target.'),
  'target_id?': type('string').describe(
    'The unique identifier of the target article or collection. For article targets this is the Article ID.',
  ),
  'created_at?': type('number.integer').describe(
    'The time the redirect was created as a UTC Unix timestamp.',
  ),
  'updated_at?': type('number.integer').describe(
    'The time the redirect was last updated as a UTC Unix timestamp.',
  ),
}).describe(
  'A redirect maps a source URL (`from_url`) to an article or collection within a\nhelp center, so that links to old or external URLs resolve to live content.\n',
)

export type HelpCenterRedirect = typeof HelpCenterRedirectSchema.infer

export const HelpCenterRedirectListSchema = type({
  'type?': type("'list'").describe('The type of the object - `list`.'),
  'pages?': PagesLinkSchema,
  'total_count?': type('number.integer').describe('A count of the total number of redirects.'),
  'data?': type(HelpCenterRedirectSchema)
    .array()
    .describe('An array of help center redirect objects.'),
}).describe('This will return a list of redirects for the help center.')

export type HelpCenterRedirectList = typeof HelpCenterRedirectListSchema.infer

export const CreateHelpCenterRedirectRequestSchema = type({
  from_url: type('string').describe(
    "The source URL to redirect. Must be an absolute URL within the help center's URL space.",
  ),
  locale: type('string').describe(
    'The locale of the target translation (e.g. `en`, `fr`). For article targets this selects the ArticleContent variant.',
  ),
  target_type: type("'article' | 'collection'").describe('The type of the redirect target.'),
  target_id: type('string').describe(
    'The unique identifier of the target article or collection. The target must be a member of the help center.',
  ),
}).describe('You can create a help center redirect.')

export type CreateHelpCenterRedirectRequest = typeof CreateHelpCenterRedirectRequestSchema.infer

export const DeletedHelpCenterRedirectObjectSchema = type({
  'id?': type('string').describe(
    'The unique identifier for the redirect which you provided in the URL.',
  ),
  'object?': type("'help_center_redirect'").describe(
    'The type of object which was deleted. - `help_center_redirect`',
  ),
  'deleted?': type('boolean').describe('Whether the redirect was deleted successfully or not.'),
}).describe('Response returned when a redirect is deleted.')

export type DeletedHelpCenterRedirectObject = typeof DeletedHelpCenterRedirectObjectSchema.infer

export const CollectionListSchema = type({
  'type?': type("'list'").describe('The type of the object - `list`.'),
  'pages?': PagesLinkSchema,
  'total_count?': type('number.integer').describe('A count of the total number of collections.'),
  'data?': type(CollectionSchema).array().describe('An array of collection objects'),
}).describe('This will return a list of Collections for the App.')

export type CollectionList = typeof CollectionListSchema.infer

export const BulkCreateContactsRequestSchema = type({
  contacts: type(
    type(
      type({
        'external_id?': type('string').describe(
          'A unique identifier for the contact which you have defined.',
        ),
        'email?': type('string').describe("The contact's email address."),
        'email_verified?': type('boolean | null').describe(
          "Whether the contact has proved they own this email address, for example through a confirmation link or one-time code you sent. Send it together with `email`. `email_verified` without `email` is rejected.\n\nChanging a contact's email resets it to not verified. Intercom reuses leads with a verified email when an inbound email, conversation or ticket matches the address.",
        ),
        'name?': type('string').describe("The contact's name."),
        'role?': type('string').describe(
          "The contact's role. One of `user` or `lead`. Leads are exempt from the uniqueness check described above.",
        ),
        'phone?': type('string').describe("The contact's phone number."),
        'avatar?': type('string').describe('An image URL containing the avatar of the contact.'),
        'language_override?': type('string').describe(
          'A preferred language setting for the contact, used by the Intercom Messenger.',
        ),
        'custom_attributes?': type({}).describe('Custom attributes to set on the contact.'),
        'signed_up_at?': type('number.integer').describe(
          'The time the contact signed up, in Unix timestamp format.',
        ),
        'last_seen_at?': type('number.integer').describe(
          'The time the contact was last seen, in Unix timestamp format.',
        ),
        'owner_id?': type('string').describe(
          'The ID of an admin that has been assigned account ownership of the contact.',
        ),
        'unsubscribed_from_emails?': type('boolean').describe(
          'Whether the contact is unsubscribed from emails.',
        ),
        'companies?': type(
          type({
            company_id: type('string').describe('The company ID you have defined for the company.'),
            'name?': type('string').describe('The name of the company.'),
          }),
        )
          .array()
          .describe(
            'A list of companies to associate with the contact. Each company is identified by the `company_id` you have defined. A company that does not exist is created, and one that already exists has the supplied attributes applied to it.',
          ),
        'tags?': type({
          'add?': type(
            type({
              id: type('string').describe('The ID of an existing tag to add to the contact.'),
            }),
          )
            .array()
            .describe('Tags to add to the contact.'),
        }).describe(
          'Tags to add to the contact. Each tag is identified by its `id`, which must be a positive integer for a tag that already exists in your workspace. Tag application is best-effort: unknown tag IDs are skipped while the rest of the contact create still applies. Per-tag results are not yet returned in the job status.\n',
        ),
      }),
    ).array(),
  )
    .and(type('unknown[] <= 100'))
    .describe('An array of contact objects to create. Maximum 100 contacts per request.'),
  'job?': type({
    'id?': type('string').describe('The ID of an existing bulk job to append to.'),
  }).describe('Optional. Include to append tasks to an existing job.'),
}).describe('Request body for bulk creating contacts.')

export type BulkCreateContactsRequest = typeof BulkCreateContactsRequestSchema.infer

export const BulkDeleteContactsRequestSchema = type({
  contacts: type(
    type(type({ id: type('string').describe('The unique identifier for the contact.') })).array(),
  )
    .and(type('unknown[] <= 1000'))
    .describe(
      'An array of contacts to delete, each identified by `id`. Maximum 1,000 contacts per request.',
    ),
  'job?': type({
    'id?': type('string').describe('The ID of an existing bulk job to append to.'),
  }).describe('Optional. Include to append tasks to an existing job.'),
}).describe('Request body for permanently bulk deleting contacts.')

export type BulkDeleteContactsRequest = typeof BulkDeleteContactsRequestSchema.infer

export const BulkUpdateContactsRequestSchema = type({
  contacts: type(
    type(
      type({
        id: type('string').describe('The unique identifier for the contact.'),
        'external_id?': type('string').describe(
          'A unique identifier for the contact which you have defined.',
        ),
        'email?': type('string').describe("The contact's email address."),
        'email_verified?': type('boolean | null').describe(
          "Whether the contact has proved they own this email address, for example through a confirmation link or one-time code you sent. Send it together with `email`. `email_verified` without `email` is rejected.\n\nChanging a contact's email resets it to not verified. Intercom reuses leads with a verified email when an inbound email, conversation or ticket matches the address.",
        ),
        'name?': type('string').describe("The contact's name."),
        'phone?': type('string').describe("The contact's phone number."),
        'avatar?': type('string').describe('An image URL containing the avatar of the contact.'),
        'owner_id?': type('string').describe(
          'The ID of an admin that has been assigned account ownership of the contact.',
        ),
        'unsubscribed_from_emails?': type('boolean').describe(
          'Whether the contact is unsubscribed from emails.',
        ),
        'language_override?': type('string').describe(
          'A preferred language setting for the contact, used by the Intercom Messenger.',
        ),
        'custom_attributes?': type({}).describe('Custom attributes to update on the contact.'),
        'companies?': type(
          type({
            company_id: type('string').describe('The company ID you have defined for the company.'),
            'name?': type('string').describe('The name of the company.'),
            'remove?': type('boolean').describe(
              'Set to true to detach this company from the contact instead of attaching it.',
            ),
          }),
        )
          .array()
          .describe(
            'A list of companies to associate with the contact. Each company is identified by the `company_id` you have defined. A company that does not exist is created, and one that already exists has the supplied attributes applied to it.',
          ),
        'tags?': type({
          'add?': type(
            type({
              id: type('string').describe('The ID of an existing tag to add to the contact.'),
            }),
          )
            .array()
            .describe('Tags to add to the contact.'),
          'remove?': type(
            type({
              id: type('string').describe('The ID of an existing tag to remove from the contact.'),
            }),
          )
            .array()
            .describe('Tags to remove from the contact.'),
        }).describe(
          'Tags to add to or remove from the contact. Each tag is identified by its `id`, which must be a positive integer for a tag that already exists in your workspace. Tag application is best-effort: unknown tag IDs are skipped while the rest of the contact update still applies. Per-tag results are not yet returned in the job status.\n',
        ),
      }),
    ).array(),
  )
    .and(type('unknown[] <= 100'))
    .describe(
      'An array of contact objects to update. Each must include an `id` and the fields to update. Maximum 100 contacts per request.',
    ),
  'job?': type({
    'id?': type('string').describe('The ID of an existing bulk job to append to.'),
  }).describe('Optional. Include to append tasks to an existing job.'),
}).describe('Request body for bulk updating contacts.')

export type BulkUpdateContactsRequest = typeof BulkUpdateContactsRequestSchema.infer

export const TagBasicSchema = type({
  'type?': type('string').describe('value is "tag"'),
  'id?': type('string').describe('The id of the tag'),
  'name?': type('string').describe('The name of the tag'),
}).describe(
  'A tag allows you to label your contacts, companies, and conversations and list them using that tag.',
)

export type TagBasic = typeof TagBasicSchema.infer

export const SegmentSchema = type({
  'type?': type("'segment'").describe('The type of object.'),
  'id?': type('string').describe('The unique identifier representing the segment.'),
  'name?': type('string').describe('The name of the segment.'),
  'created_at?': type('number.integer').describe('The time the segment was created.'),
  'updated_at?': type('number.integer').describe('The time the segment was updated.'),
  'person_type?': type("'contact' | 'user'").describe(
    'Type of the contact: contact (lead) or user.',
  ),
  'count?': type('number.integer | null').describe(
    "The number of items in the user segment. It's returned when the request has `include_count` with a value. A company segment only gets a count when a contact segment has the same name, and it shows that segment's count.",
  ),
}).describe('A segment is a group of your contacts defined by the rules that you set.')

export type Segment = typeof SegmentSchema.infer

export const CompanyNoteSchema = type({
  'type?': type('string').describe(
    "String representing the object's type. Always has the value `note`.",
  ),
  'id?': type('string').describe('The id of the note.'),
  'url?': type('string').describe('The relative URL of the note.'),
  'body?': type('string').describe('The body text of the note.'),
}).describe(
  "A note as it appears inside a company's `notes` list. Fetch the full note with the retrieve note endpoint.",
)

export type CompanyNote = typeof CompanyNoteSchema.infer

export const CompanySchema = type({
  'type?': type("'company'").describe('Value is `company`'),
  'id?': type('string').describe('The Intercom defined id representing the company.'),
  'name?': type('string').describe(
    'The name of the company. Returned HTML-escaped, for example `&` as `&amp;`.',
  ),
  'app_id?': type('string').describe(
    'The Intercom defined code of the workspace the company is associated to.',
  ),
  'plan?': type({
    'type?': type('string').describe('Value is always "plan"'),
    'id?': type('string').describe('The id of the plan'),
    'name?': type('string').describe('The name of the plan'),
  }),
  'company_id?': type('string').describe(
    'The company id you have defined for the company. Returned HTML-escaped, for example `&` as `&amp;`.',
  ),
  'remote_created_at?': type('number.integer').describe('The time the company was created by you.'),
  'created_at?': type('number.integer').describe('The time the company was added in Intercom.'),
  'updated_at?': type('number.integer').describe('The last time the company was updated.'),
  'last_request_at?': type('number.integer').describe(
    'The time the company last recorded making a request.',
  ),
  'size?': type('number.integer').describe('The number of employees in the company.'),
  'website?': type('string').describe('The URL for the company website.'),
  'industry?': type('string').describe('The industry that the company operates in.'),
  'monthly_spend?': type('number.integer').describe(
    'How much revenue the company generates for your business.',
  ),
  'session_count?': type('number.integer').describe('How many sessions the company has recorded.'),
  'user_count?': type('number.integer').describe('The number of users in the company.'),
  'custom_attributes?': type({
    '[string]': 'string | null | number.integer | number | boolean',
  }).describe('The custom attributes you have set on the company.'),
  'tags?': type({
    'type?': type("'tag.list'").describe('The type of the object'),
    'tags?': type(TagBasicSchema).array(),
  }).describe('The list of tags associated with the company'),
  'segments?': type({
    'type?': type("'segment.list'").describe('The type of the object'),
    'segments?': type(SegmentSchema).array(),
  }).describe(
    "Always returned empty. Fetch a company's segments with the list attached segments endpoint.",
  ),
  'notes?': type({
    'type?': type("'note.list'").describe('The type of the object'),
    'data?': type(CompanyNoteSchema).array().describe('The notes on the company, newest first.'),
    'url?': type('string').describe("The relative URL of the company's notes."),
    'total_count?': type('number.integer').describe('The number of notes in `data`.'),
    'has_more?': type('boolean').describe(
      'Always `false`. Every note on the company is returned in `data`.',
    ),
  }).describe('The list of notes associated with the company'),
}).describe(
  'Companies allow you to represent organizations using your product. Each company will have its own description and be associated with contacts. You can fetch, create, update and list companies.',
)

export type Company = typeof CompanySchema.infer

export const ContactTagsSchema = type(
  type({
    'data?': type(AddressableListSchema)
      .array()
      .describe('This object represents the tags attached to a contact.'),
    'url?': type('string.url').describe('url to get more tag resources for this contact'),
    'total_count?': type('number.integer').describe(
      'Int representing the total number of tags attached to this contact',
    ),
    'has_more?': type('boolean').describe(
      "Whether there's more Addressable Objects to be viewed. If true, use the url to view all",
    ),
  }),
)
  .or('null')
  .describe(
    'An object containing tags meta data about the tags that a contact has. Up to 10 will be displayed here. Use the url to get more.',
  )

export type ContactTags = typeof ContactTagsSchema.infer

export const ContactNotesSchema = type({
  'data?': type(AddressableListSchema)
    .array()
    .describe('This object represents the notes attached to a contact.'),
  'url?': type('string.url').describe('Url to get more company resources for this contact'),
  'total_count?': type('number.integer').describe(
    'Int representing the total number of companyies attached to this contact',
  ),
  'has_more?': type('boolean').describe(
    "Whether there's more Addressable Objects to be viewed. If true, use the url to view all",
  ),
}).describe(
  'An object containing notes meta data about the notes that a contact has. Up to 10 will be displayed here. Use the url to get more.',
)

export type ContactNotes = typeof ContactNotesSchema.infer

export const CompanyDataSchema = type({
  'id?': type('string').describe(
    'The unique identifier for the company which is given by Intercom.',
  ),
  'type?': type("'company'").describe('The type of the object. Always company.'),
  'url?': type('string.url').describe('The relative URL of the company.'),
}).describe('An object containing data about the companies that a contact is associated with.')

export type CompanyData = typeof CompanyDataSchema.infer

export const ContactCompaniesSchema = type({
  'data?': type(CompanyDataSchema)
    .array()
    .describe('An array of company data objects attached to the contact.'),
  'url?': type('string.url').describe('Url to get more company resources for this contact'),
  'total_count?': type('number.integer').describe(
    'Integer representing the total number of companies attached to this contact',
  ),
  'has_more?': type('boolean').describe(
    "Whether there's more Addressable Objects to be viewed. If true, use the url to view all",
  ),
}).describe(
  'An object with metadata about companies attached to a contact . Up to 10 will be displayed here. Use the url to get more.',
)

export type ContactCompanies = typeof ContactCompaniesSchema.infer

export const ContactLocationSchema = type({
  'type?': type('string | null').describe('Always location'),
  'country?': type('string | null').describe('The country that the contact is located in'),
  'region?': type('string | null').describe('The overal region that the contact is located in'),
  'city?': type('string | null').describe('The city that the contact is located in'),
  'country_code?': type('string | null').describe(
    'The ISO 3166-1 alpha-3 code of the country that the contact is located in',
  ),
  'continent_code?': type('string | null').describe(
    'The code of the continent that the contact is located in',
  ),
}).describe('An object containing location meta data about a Intercom contact.')

export type ContactLocation = typeof ContactLocationSchema.infer

export const SocialProfileSchema = type({
  'type?': type('string').describe('value is "social_profile"'),
  'name?': type('string').describe('The name of the Social media profile'),
  'url?': type('string.url').describe('The name of the Social media profile'),
}).describe(
  'A Social Profile allows you to label your contacts, companies, and conversations and list them using that Social Profile.',
)

export type SocialProfile = typeof SocialProfileSchema.infer

export const ContactSocialProfilesSchema = type({
  'data?': type(SocialProfileSchema)
    .array()
    .describe('A list of social profiles objects associated with the contact.'),
}).describe('An object containing social profiles that a contact has.')

export type ContactSocialProfiles = typeof ContactSocialProfilesSchema.infer

export const ContactSubscriptionTypesSchema = type({
  'type?': type("'list'").describe('The type of the object'),
  'data?': type(AddressableListSchema)
    .array()
    .describe('This object represents the subscriptions attached to a contact.'),
  'url?': type('string.url').describe(
    'Url to get more subscription type resources for this contact',
  ),
  'total_count?': type('number.integer').describe(
    'Int representing the total number of subscription types attached to this contact',
  ),
  'has_more?': type('boolean').describe(
    "Whether there's more Addressable Objects to be viewed. If true, use the url to view all",
  ),
}).describe(
  'An object containing Subscription Types meta data about the SubscriptionTypes that a contact has.',
)

export type ContactSubscriptionTypes = typeof ContactSubscriptionTypesSchema.infer

export const MergeHistoryItemSchema = type({
  'type?': type('string').describe('The type of object.'),
  'source_contact_id?': type('string').describe(
    'The Intercom ID of the contact that was merged into this contact.',
  ),
  'source_contact_role?': type("'lead' | 'user'").describe(
    'The role of the contact that was merged in.',
  ),
  'merged_at?': type('number.integer | null').describe(
    '(Unix timestamp in seconds) The time when the merge occurred.',
  ),
}).describe('A record of a contact that was merged into another contact.')

export type MergeHistoryItem = typeof MergeHistoryItemSchema.infer

export const ContactSchema = type({
  'type?': type('string').describe('The type of object.'),
  'id?': type('string').describe(
    'The unique identifier for the contact which is given by Intercom.',
  ),
  'external_id?': type('string | null').describe(
    'The unique identifier for the contact which is provided by the Client.',
  ),
  'workspace_id?': type('string').describe('The id of the workspace which the contact belongs to.'),
  'role?': type('string').describe('The role of the contact.'),
  'email?': type('string').describe("The contact's email."),
  'email_domain?': type('string').describe("The contact's email domain."),
  'email_verified?': type('boolean').describe(
    "Whether the contact has proved they own their current email address. `true` only when this address was marked verified through the Contacts API (`email_verified: true` on create or update) and has not changed since; it becomes `false` again if the contact's email changes, until the new address is verified. Intercom reuses a lead with a verified email when it later matches an inbound email, or an outbound conversation or ticket, to that address, instead of creating a new lead. In List contacts and Search contacts responses it is left out only if the contact can't be loaded, for example when it is deleted while the request runs.",
  ),
  'phone?': type('string | null').describe('The contacts phone.'),
  'name?': type('string | null').describe('The contacts name.'),
  'owner_id?': type('string | null').describe(
    'The id of an admin that has been assigned account ownership of the contact.',
  ),
  'has_hard_bounced?': type('boolean').describe(
    'Whether the contact has had an email sent to them hard bounce.',
  ),
  'marked_email_as_spam?': type('boolean').describe(
    'Whether the contact has marked an email sent to them as spam.',
  ),
  'unsubscribed_from_emails?': type('boolean').describe(
    'Whether the contact is unsubscribed from emails.',
  ),
  'created_at?': type('number.integer').describe(
    '(Unix timestamp in seconds) The time when the contact was created.',
  ),
  'updated_at?': type('number.integer').describe(
    '(Unix timestamp in seconds) The time when the contact was last updated.',
  ),
  'signed_up_at?': type('number.integer | null').describe(
    '(Unix timestamp in seconds) The time specified for when a contact signed up.',
  ),
  'last_seen_at?': type('number.integer | null').describe(
    '(Unix timestamp in seconds) The time when the contact was last seen (either where the Intercom Messenger was installed or when specified manually).',
  ),
  'last_replied_at?': type('number.integer | null').describe(
    '(Unix timestamp in seconds) The time when the contact last messaged in.',
  ),
  'last_contacted_at?': type('number.integer | null').describe(
    '(Unix timestamp in seconds) The time when the contact was last messaged.',
  ),
  'last_email_opened_at?': type('number.integer | null').describe(
    '(Unix timestamp in seconds) The time when the contact last opened an email.',
  ),
  'last_email_clicked_at?': type('number.integer | null').describe(
    '(Unix timestamp in seconds) The time when the contact last clicked a link in an email.',
  ),
  'language_override?': type('string | null').describe(
    'A preferred language setting for the contact, used by the Intercom Messenger even if their browser settings change.',
  ),
  'browser?': type('string | null').describe('The name of the browser which the contact is using.'),
  'browser_version?': type('string | null').describe(
    'The version of the browser which the contact is using.',
  ),
  'browser_language?': type('string | null').describe(
    'The language set by the browser which the contact is using.',
  ),
  'os?': type('string | null').describe('The operating system which the contact is using.'),
  'android_app_name?': type('string | null').describe(
    'The name of the Android app which the contact is using.',
  ),
  'android_app_version?': type('string | null').describe(
    'The version of the Android app which the contact is using.',
  ),
  'android_device?': type('string | null').describe(
    'The Android device which the contact is using.',
  ),
  'android_os_version?': type('string | null').describe(
    'The version of the Android OS which the contact is using.',
  ),
  'android_sdk_version?': type('string | null').describe(
    'The version of the Android SDK which the contact is using.',
  ),
  'android_last_seen_at?': type('number.integer | null').describe(
    '(Unix timestamp in seconds) The time when the contact was last seen on an Android device.',
  ),
  'ios_app_name?': type('string | null').describe(
    'The name of the iOS app which the contact is using.',
  ),
  'ios_app_version?': type('string | null').describe(
    'The version of the iOS app which the contact is using.',
  ),
  'ios_device?': type('string | null').describe('The iOS device which the contact is using.'),
  'ios_os_version?': type('string | null').describe(
    'The version of iOS which the contact is using.',
  ),
  'ios_sdk_version?': type('string | null').describe(
    'The version of the iOS SDK which the contact is using.',
  ),
  'ios_last_seen_at?': type('number.integer | null').describe(
    '(Unix timestamp in seconds) The last time the contact used the iOS app.',
  ),
  'custom_attributes?': type({}).describe('The custom attributes which are set for the contact.'),
  'avatar?': type('string.url | null').describe('An image URL containing the avatar of a contact.'),
  'tags?': ContactTagsSchema,
  'notes?': ContactNotesSchema,
  'companies?': ContactCompaniesSchema,
  'location?': ContactLocationSchema,
  'social_profiles?': ContactSocialProfilesSchema,
  'opted_out_subscription_types?': ContactSubscriptionTypesSchema,
  'opted_in_subscription_types?': ContactSubscriptionTypesSchema,
  'utm_campaign?': type('string | null').describe(
    'The `utm_campaign` value recorded for the contact.',
  ),
  'utm_content?': type('string | null').describe(
    'The `utm_content` value recorded for the contact.',
  ),
  'utm_medium?': type('string | null').describe('The `utm_medium` value recorded for the contact.'),
  'utm_source?': type('string | null').describe('The `utm_source` value recorded for the contact.'),
  'utm_term?': type('string | null').describe('The `utm_term` value recorded for the contact.'),
  'referrer?': type('string | null').describe(
    'The URL of the page the contact came from, as recorded by the Messenger.',
  ),
  'sms_consent?': type('boolean').describe(
    'Whether the contact has consented to receive SMS messages.',
  ),
  'unsubscribed_from_sms?': type('boolean').describe(
    'Whether the contact is unsubscribed from SMS messages.',
  ),
  'enabled_push_messaging?': type('boolean | null').describe(
    'Whether the contact has a mobile device registered to receive push messages.',
  ),
  'merge_history?': type(type(MergeHistoryItemSchema).array())
    .or('null')
    .describe(
      'A list of contacts that were merged into this contact, most recent first, capped at 10. Only included in the response when `include_merge_history=true` is passed as a query parameter.',
    ),
}).describe('Contacts represent your leads and users in Intercom.')

export type Contact = typeof ContactSchema.infer

export const CursorPagesSchema = type(
  type({
    'type?': type("'pages'").describe('the type of object `pages`.'),
    'page?': type('number.integer').describe('The current page'),
    'next?': type(
      type({
        'page?': type('number.integer').describe('The number of the next page'),
        'starting_after?': type('string').describe(
          'The cursor to send in the next request to get the next page of results.',
        ),
      }),
    )
      .or('null')
      .describe(
        'Fetch the next page by sending this `starting_after` cursor. Omitted on the last page.',
      ),
    'per_page?': type('number.integer').describe('Number of results per page'),
    'total_pages?': type('number.integer').describe('Total number of pages'),
  }),
)
  .or('null')
  .describe(
    'Cursor-based pagination is a technique used in the Intercom API to navigate through large amounts of data.\nA "cursor" or pointer is used to keep track of the current position in the result set, allowing the API to return the data in small chunks or "pages" as needed.\n',
  )

export type CursorPages = typeof CursorPagesSchema.infer

export const CompanyAttachedContactsSchema = type({
  'type?': type("'list'").describe('The type of object - `list`'),
  'data?': type(ContactSchema).array().describe('An array containing Contact Objects'),
  'total_count?': type('number.integer').describe('The total number of contacts'),
  'pages?': CursorPagesSchema,
}).describe('A list of Contact Objects')

export type CompanyAttachedContacts = typeof CompanyAttachedContactsSchema.infer

export const CompanyAttachedSegmentsSchema = type({
  'type?': type("'list'").describe('The type of object - `list`'),
  'data?': type(SegmentSchema).array().describe('An array containing Segment Objects'),
}).describe('A list of Segment Objects')

export type CompanyAttachedSegments = typeof CompanyAttachedSegmentsSchema.infer

export const CompanyListSchema = type({
  'type?': type("'list'").describe('The type of object - `list`.'),
  'pages?': PagesLinkSchema,
  'total_count?': type('number.integer').describe('The total number of companies.'),
  'data?': type(CompanySchema).array().describe('An array containing Company Objects.'),
}).describe(
  'This will return a list of companies for the App. On the last page, `pages.next` is `null`.',
)

export type CompanyList = typeof CompanyListSchema.infer

export const CompanySearchResponseSchema = type({
  'type?': type("'list'").describe('The type of object - `list`.'),
  'pages?': CursorPagesSchema,
  'total_count?': type('number.integer').describe('The total number of companies.'),
  'data?': type(CompanySchema).array().describe('An array containing Company Objects.'),
}).describe('This will return a list of companies matching a search query.')

export type CompanySearchResponse = typeof CompanySearchResponseSchema.infer

export const CompanyScrollSchema = type(
  type({
    'type?': type("'list'").describe('The type of object - `list`'),
    'data?': type(CompanySchema).array(),
    'pages?': type(type({}))
      .or('null')
      .describe('Always `null`. Page through a scroll with `scroll_param` instead.'),
    'total_count?': type('number.integer | null').describe(
      'Always `null`. The scroll endpoint does not count the companies it returns.',
    ),
    'scroll_param?': type('string').describe(
      'The scroll parameter to use in the next request to fetch the next page of results.',
    ),
  }),
)
  .or('null')
  .describe(
    'Companies allow you to represent organizations using your product. Each company will have its own description and be associated with contacts. You can fetch, create, update and list companies.',
  )

export type CompanyScroll = typeof CompanyScrollSchema.infer

export const CompanyUserListSchema = type({
  'type?': type("'user.list'").describe('The type of object - `user.list`.'),
  'users?': type(type({}))
    .array()
    .describe('The contacts attached to the company, in the legacy user format.'),
  'pages?': PagesLinkSchema,
  'total_count?': type('number.integer').describe(
    'The total number of contacts attached to the company.',
  ),
  'limited?': type('boolean').describe('Always `false` for this list.'),
}).describe(
  'The contacts attached to one company, returned when `type` is `user` or `users` and the request names a single company. Contacts are in the legacy user format. On the last page, `pages.next` is `null`.',
)

export type CompanyUserList = typeof CompanyUserListSchema.infer

export const ContactAttachedCompaniesSchema = type({
  'type?': type("'list'").describe('The type of object'),
  'data?': type(CompanySchema).array().describe('An array containing Company Objects'),
  'total_count?': type('number.integer').describe(
    'The total number of companies associated to this contact',
  ),
  'pages?': PagesLinkSchema,
}).describe('A list of Company Objects')

export type ContactAttachedCompanies = typeof ContactAttachedCompaniesSchema.infer

export const ContactReferenceSchema = type({
  'type?': type("'contact'").describe('always contact'),
  'id?': type('string').describe(
    'The unique identifier for the contact which is given by Intercom.',
  ),
  'external_id?': type('string | null').describe(
    'The unique identifier for the contact which is provided by the Client.',
  ),
}).describe('reference to contact object')

export type ContactReference = typeof ContactReferenceSchema.infer

export const ContactDeletedSchema = ContactReferenceSchema.describe('deleted contact object')

export type ContactDeleted = typeof ContactDeletedSchema.infer

export const ContactActivitySchema = type({
  'type?': type("'contact_activity'").describe('Always contact_activity'),
  'id?': type('string').describe('The unique identifier for the activity event.'),
  'event_type?': type(
    "'contact.created' | 'contact.role_updated' | 'contact.deleted' | 'contact.merged' | 'contact.merge_failed'",
  ).describe('The type of activity event.'),
  'contact_id?': type('string').describe(
    'The unique identifier for the contact the event relates to.',
  ),
  'external_id?': type('string').describe(
    'The external identifier of the contact. Omitted when not set.',
  ),
  'role?': type('string').describe(
    'The role of the contact at the time of the event, either user, lead, or visitor. Omitted when not recorded.',
  ),
  'merge_source_id?': type('string').describe(
    'For merge events, the identifier of the contact that was merged away. Omitted on other events.',
  ),
  'merge_target_id?': type('string').describe(
    'For merge events, the identifier of the contact that was merged into. Omitted on other events.',
  ),
  'failure_reason?': type('string').describe(
    'For failed events, the reason the activity did not succeed. Omitted on other events.',
  ),
  'created_at?': type('number.integer').describe(
    'The time the activity event occurred, as a Unix timestamp in seconds.',
  ),
}).describe('An activity event that occurred for a contact, such as creation, merge, or deletion.')

export type ContactActivity = typeof ContactActivitySchema.infer

export const ContactActivityListSchema = type({
  'type?': type("'list'").describe('Always list'),
  'data?': type(ContactActivitySchema).array().describe('The list of contact activity objects.'),
  'pages?': type({
    'type?': "'pages'",
    'per_page?': type('number.integer').describe('The number of results per page.'),
    'next?': type({
      'starting_after?': type('string').describe('The cursor value to use for the next page.'),
    }).describe('Cursor for the next page of results. Omitted on the last page.'),
  }).describe('Pagination information.'),
}).describe('A paginated list of contact activity events.')

export type ContactActivityList = typeof ContactActivityListSchema.infer

export const ContactListSchema = type({
  'type?': type("'list'").describe('Always list'),
  'data?': type(ContactSchema).array().describe('The list of contact objects'),
  'total_count?': type('number.integer').describe('A count of the total number of objects.'),
  'pages?': CursorPagesSchema,
}).describe('Contacts are your users in Intercom.')

export type ContactList = typeof ContactListSchema.infer

export const ContactsBulkJobSchema = type({
  'id?': type('string').describe('The unique identifier for the bulk job.'),
  'type?': type("'contacts.bulk.job'").describe('The type of the object.'),
  'state?': type("'running' | 'completed' | 'completed_with_errors'").describe(
    'The current state of the job.',
  ),
  'created_at?': type('number.integer').describe(
    'The time the job was created as a Unix timestamp.',
  ),
  'updated_at?': type('number.integer').describe(
    'The time the job was last updated as a Unix timestamp.',
  ),
  'completed_at?': type('number.integer | null').describe(
    'The time the most recent task completed as a Unix timestamp. Set as soon as any task completes, so check `state` to know whether the whole job has finished. Null until a task completes.',
  ),
  'tasks?': type(
    type({
      'id?': type('string').describe('The unique identifier for the task.'),
      'item_count?': type('number.integer').describe('The number of items in this task.'),
      'state?': type("'pending' | 'running' | 'completed' | 'completed_with_errors'").describe(
        'The current state of the task.',
      ),
      'created_at?': type('number.integer').describe(
        'The time the task was created as a Unix timestamp.',
      ),
      'started_at?': type('number.integer | null').describe(
        'The time the task started as a Unix timestamp. Null if not yet started.',
      ),
      'completed_at?': type('number.integer | null').describe(
        'The time the task completed as a Unix timestamp. Null if not yet completed.',
      ),
    }),
  )
    .array()
    .describe('The tasks that make up this bulk job.'),
  'url?': type('string').describe('The URL to check the job status.'),
}).describe(
  'A bulk job for updating contacts asynchronously. Track the job status using the `state` field.',
)

export type ContactsBulkJob = typeof ContactsBulkJobSchema.infer

export const ContactReplyBaseRequestSchema = type({
  message_type: "'comment'",
  type: "'user'",
  'body?': type('string').describe(
    'The text body of the comment. Required unless the reply includes attachments. Always required when replying to a ticket.',
  ),
  'created_at?': type('number.integer').describe(
    'The time the reply was created. If not provided, the current time will be used.',
  ),
  'attachment_urls?': type('string.url[]')
    .and(type('unknown[] <= 10'))
    .describe(
      'A list of image URLs that will be added as attachments. You can include up to 10 URLs.',
    ),
  'reply_options?': type(
    type({
      text: type('string').describe('The text of the chosen reply option.'),
      uuid: type('string.uuid').describe(
        'The unique identifier for the quick reply option selected.',
      ),
    }),
  )
    .array()
    .describe(
      'The quick reply selection the contact wishes to respond with. These map to buttons displayed in the Messenger UI if sent by a bot, or the reply options sent by an Admin via the API.',
    ),
})

export type ContactReplyBaseRequest = typeof ContactReplyBaseRequestSchema.infer

export const ContactReplyIntercomUserIdRequestSchema = ContactReplyBaseRequestSchema.describe(
  'Payload of the request to reply on behalf of a contact using their `intercom_user_id`',
)

export type ContactReplyIntercomUserIdRequest = typeof ContactReplyIntercomUserIdRequestSchema.infer

export const ContactReplyEmailRequestSchema = ContactReplyBaseRequestSchema.describe(
  'Payload of the request to reply on behalf of a contact using their `email`',
)

export type ContactReplyEmailRequest = typeof ContactReplyEmailRequestSchema.infer

export const ContactReplyUserIdRequestSchema = ContactReplyBaseRequestSchema.describe(
  'Payload of the request to reply on behalf of a contact using their `user_id`',
)

export type ContactReplyUserIdRequest = typeof ContactReplyUserIdRequestSchema.infer

export const ContactReplyConversationRequestSchema = type(
  type(ContactReplyIntercomUserIdRequestSchema).or(ContactReplyEmailRequestSchema),
).or(ContactReplyUserIdRequestSchema)

export type ContactReplyConversationRequest = typeof ContactReplyConversationRequestSchema.infer

export const ContactReplyTicketEmailRequestSchema = ContactReplyBaseRequestSchema.describe(
  'Payload of the request to reply on behalf of a contact using their `email`',
)

export type ContactReplyTicketEmailRequest = typeof ContactReplyTicketEmailRequestSchema.infer

export const ContactReplyTicketIntercomUserIdRequestSchema = ContactReplyBaseRequestSchema.describe(
  'Payload of the request to reply on behalf of a contact using their `intercom_user_id`',
)

export type ContactReplyTicketIntercomUserIdRequest =
  typeof ContactReplyTicketIntercomUserIdRequestSchema.infer

export const ContactReplyTicketUserIdRequestSchema = ContactReplyBaseRequestSchema.describe(
  'Payload of the request to reply on behalf of a contact using their `user_id`',
)

export type ContactReplyTicketUserIdRequest = typeof ContactReplyTicketUserIdRequestSchema.infer

export const ContactReplyTicketRequestSchema = type(
  type(ContactReplyTicketIntercomUserIdRequestSchema).or(ContactReplyTicketUserIdRequestSchema),
).or(ContactReplyTicketEmailRequestSchema)

export type ContactReplyTicketRequest = typeof ContactReplyTicketRequestSchema.infer

export const SingleFilterSearchRequestSchema = type({
  'field?': type('string').describe('The accepted field that you want to search on.'),
  'operator?': type(
    "'=' | '!=' | 'IN' | 'NIN' | '<' | '<=' | '>' | '>=' | '~' | '!~' | '^' | '$'",
  ).describe(
    "The accepted operators you can use to define how you want to search for the value. Operator support depends on the field's data type. The breakdown below is for Contacts search; the other search endpoints that share this schema accept a different set per field:\n- `string` fields: `=`, `!=`, `IN`, `NIN`, `~`, `!~`, `^`, `$`\n- `tag_id`: `=` and `!=` only. Every other operator returns an error.\n- `boolean` fields: `=`, `!=`, `IN`, `NIN`\n- `integer` fields: `=`, `!=`, `IN`, `NIN`, `<`, `>`, `<=`, `>=`\n- `datetime` fields (standard contact timestamps such as `created_at` and `last_seen_at`): `=`, `!=`, `<`, `>`, `<=`, `>=`. Filtering is on the exact second, in UTC.\n- `date` fields (Date custom attributes): `=`, `<`, `>` only. `!=`, `<=`, and `>=` are not supported and return an error. Values are truncated to a whole UTC day.",
  ),
  'value?': type(
    type(type(type('string').or('number.integer')).or('boolean')).or(
      type('string | number.integer').array(),
    ),
  )
    .or('null')
    .describe('The value that you want to search on.'),
}).describe('Search using Intercoms Search APIs with a single filter.')

export type SingleFilterSearchRequest = typeof SingleFilterSearchRequestSchema.infer

export const MultipleFilterSearchRequestSchema = scope({
  SingleFilterSearchRequestSchema: SingleFilterSearchRequestSchema,
  MultipleFilterSearchRequestSchema: [
    {
      'operator?': [
        "'AND' | 'OR'",
        '@',
        'An operator to allow boolean inspection between multiple fields.',
      ],
      'value?': [
        ['MultipleFilterSearchRequestSchema[]', '@', 'Add mutiple filters.'],
        '|',
        ['SingleFilterSearchRequestSchema[]', '@', 'Add a single filter field.'],
      ],
    },
    '@',
    'Search using Intercoms Search APIs with more than one filter.',
  ],
}).export().MultipleFilterSearchRequestSchema

export type MultipleFilterSearchRequest = typeof MultipleFilterSearchRequestSchema.infer

export const StartingAfterPagingSchema = type(
  type({
    'per_page?': type('number.integer').describe('The number of results to fetch per page.'),
    'starting_after?': type('string | null').describe(
      'The cursor to use in the next request to get the next page of results.',
    ),
  }),
).or('null')

export type StartingAfterPaging = typeof StartingAfterPagingSchema.infer

export const ContactSearchRequestSchema = type({
  query: type(SingleFilterSearchRequestSchema).or(MultipleFilterSearchRequestSchema),
  'pagination?': StartingAfterPagingSchema,
  'sort?': type({
    'field?': type('string').describe('The field to sort the results on.'),
    'order?': type("'ascending' | 'descending'").describe(
      'The order to sort the results in. Defaults to `descending` when omitted. Values other than `ascending` or `descending` return a `400` error with code `invalid_sort_order`.',
    ),
  }).describe('An optional object to sort the results by.'),
}).describe("Search for contacts using Intercom's Search API.")

export type ContactSearchRequest = typeof ContactSearchRequestSchema.infer

export const ContactSegmentsSchema = type({
  'type?': type("'list'").describe('The type of the object'),
  'data?': type(SegmentSchema).array().describe('Segment objects associated with the contact.'),
}).describe('A list of segments objects attached to a specific contact.')

export type ContactSegments = typeof ContactSegmentsSchema.infer

export const ContactArchivedSchema = ContactReferenceSchema.describe('archived contact object')

export type ContactArchived = typeof ContactArchivedSchema.infer

export const ContactUnarchivedSchema = ContactReferenceSchema.describe('unarchived contact object')

export type ContactUnarchived = typeof ContactUnarchivedSchema.infer

export const DeletedContactSchema = type({
  'type?': type("'contact'").describe('always contact'),
  'id?': type('string').describe(
    'The unique identifier for the contact which is given by Intercom.',
  ),
  'external_id?': type('string | null').describe(
    'The unique identifier for the contact which is provided by the Client. `null` for permanently deleted contacts.',
  ),
  'email?': type('string | null').describe(
    "The contact's email address. `null` for permanently deleted contacts.",
  ),
  'role?': type("'user' | 'lead'").describe('The role of the contact.'),
  'status?': type(
    "'archived' | 'blocked' | 'merged' | 'pending_deletion' | 'permanently_deleted'",
  ).describe('Why the contact is no longer active.'),
  'merged_into_id?': type('string').describe(
    'The id of the contact this one was merged into. Present only when `status` is `merged`.',
  ),
  'updated_at?': type('number.integer').describe(
    'The time the contact record was last updated as a UNIX timestamp. This is a last-modified time, not a deletion time.',
  ),
}).describe('A contact that is no longer active, returned by the list deleted contacts endpoint.')

export type DeletedContact = typeof DeletedContactSchema.infer

export const DeletedContactListSchema = type({
  'type?': type("'list'").describe('Always list'),
  'data?': type(DeletedContactSchema).array().describe('The list of deleted contact objects.'),
  'total_count?': type('number.integer').describe(
    'A count of the total number of deleted contacts.',
  ),
  'pages?': type({
    'type?': "'pages'",
    'page?': 'number.integer',
    'per_page?': 'number.integer',
    'total_pages?': 'number.integer',
  }).describe('Offset-based pagination metadata.'),
}).describe('A paginated list of deleted contacts.')

export type DeletedContactList = typeof DeletedContactListSchema.infer

export const ContactBlockedSchema = ContactReferenceSchema.describe('blocked contact object')

export type ContactBlocked = typeof ContactBlockedSchema.infer

export const ContentBulkActionRequestSchema = type({
  action: type(
    "'publish' | 'unpublish' | 'delete' | 'set_availability' | 'set_audience' | 'update_tags'",
  ).describe(
    'The bulk action to perform. Allowed `content_ids[].type` values vary per action:\n  * `publish`, `unpublish`: `article_content`\n  * `delete`: `article_content`, `content_snippet`, `file_source_content`, `internal_article`\n  * `set_availability`, `set_audience`: `article_content`, `content_snippet`, `external_content`, `file_source_content`, `internal_article`\n  * `update_tags`: `article` (the parent Article id, not `article_content`), `content_snippet`, `external_content`, `file_source_content`, `internal_article`\n',
  ),
  content_ids: type(
    type(
      type({
        type: "'article' | 'article_content' | 'content_snippet' | 'external_content' | 'file_source_content' | 'internal_article'",
        id: 'string',
      }),
    ).array(),
  )
    .and(type('unknown[] <= 1000'))
    .describe('Up to 1,000 content items to apply the action to.'),
  'availability?': type({
    'ai_agent?': type('boolean').describe('Toggle Fin AI Agent availability.'),
    'copilot?': type('boolean').describe('Toggle Copilot availability.'),
    'sales_agent?': type('boolean').describe('Toggle Sales Agent availability.'),
  }).describe(
    'Required when `action` is `set_availability`. Each field is optional — only the\nproperties present in the request are toggled.\n',
  ),
  'audience?': type({
    'add_segment_ids?': type('number.integer[]').describe(
      'Segment IDs to assign to the selected content.',
    ),
    'remove_segment_ids?': type('number.integer[]').describe(
      'Segment IDs to remove from the selected content.',
    ),
    'remove_all?': type('boolean').describe(
      'When `true`, removes all segments from the selected content.',
    ),
  }).describe('Required when `action` is `set_audience`. Manages segment membership.'),
  'tags?': type({
    'add_tag_ids?': type('number.integer[]').describe('Tag IDs to apply to the selected content.'),
    'remove_tag_ids?': type('number.integer[]').describe(
      'Tag IDs to remove from the selected content.',
    ),
  }).describe(
    'Required when `action` is `update_tags`. Applies and/or removes existing tags.\nSupply at least one of `add_tag_ids` / `remove_tag_ids`. At most 100 distinct tag IDs\nmay be supplied across `add_tag_ids` and `remove_tag_ids` combined. Tag IDs must\nreference existing, non-archived tags; exceeding the limit or referencing unknown or\narchived IDs is rejected with `parameter_invalid` (HTTP 422).\n',
  ),
})

export type ContentBulkActionRequest = typeof ContentBulkActionRequestSchema.infer

export const ContentBulkActionResponseSchema = type({
  'type?': 'string',
  'status?': 'string',
}).describe(
  'Phase 1 envelope returned immediately after the request is enqueued. A future\nPreview release will replace this with a polling-friendly job resource that\nsurfaces progress and per-item results (updated, unchanged, skipped, failed).\n',
)

export type ContentBulkActionResponse = typeof ContentBulkActionResponseSchema.infer

export const ContentImportSourceSchema = type({
  type: type("'content_import_source'").describe('Always content_import_source'),
  id: type('number.integer').describe(
    'The unique identifier for the content import source which is given by Intercom.',
  ),
  last_synced_at: type('number.integer').describe(
    'The time when the content import source was last synced.',
  ),
  sync_behavior: type("'api' | 'automatic' | 'manual'").describe(
    'If you intend to create or update External Pages via the API, this should be set to `api`.',
  ),
  status: type("'active' | 'deactivated' | 'deletion_in_progress'").describe(
    'The status of the content import source. A source that is being deleted has the status `deletion_in_progress`.',
  ),
  url: type('string').describe('The URL of the root of the external source.'),
  created_at: type('number.integer').describe(
    'The time when the content import source was created.',
  ),
  updated_at: type('number.integer').describe(
    'The time when the content import source was last updated.',
  ),
  'audience_ids?': type('number.integer[] | null').describe(
    'The unique identifiers for the audiences associated with this content import source.',
  ),
}).describe('An external source for External Pages that you add to your Fin Content Library.')

export type ContentImportSource = typeof ContentImportSourceSchema.infer

export const ContentImportSourcesListSchema = type({
  'type?': type("'list'").describe('The type of the object - `list`.'),
  'pages?': PagesLinkSchema,
  'total_count?': type('number.integer').describe(
    'A count of the total number of content import sources, including deleted ones that the list leaves out.',
  ),
  'data?': type(ContentImportSourceSchema)
    .array()
    .describe('An array of Content Import Source objects'),
}).describe('This will return a list of the content import sources for the App.')

export type ContentImportSourcesList = typeof ContentImportSourcesListSchema.infer

export const ContentSnippetSchema = type({
  'type?': type('string').describe(
    "String representing the object's type. Always has the value `content_snippet`.",
  ),
  'id?': type('string').describe('The unique identifier for the content snippet.'),
  'title?': type('string | null').describe('The title of the content snippet.'),
  'locale?': type('string').describe('The locale of the content snippet.'),
  'json_blocks?': type(type({}))
    .array()
    .describe(
      'The content blocks that make up the body of the snippet. In responses, the blocks are returned as a JSON-encoded string rather than as an array.',
    ),
  'body_markdown?': type('string | null').describe('The body of the content snippet in markdown.'),
  'chatbot_availability?': type('number.integer').describe(
    'Deprecated. Use ai_chatbot_availability instead.',
  ),
  'copilot_availability?': type('number.integer').describe(
    'Deprecated. Use ai_copilot_availability instead.',
  ),
  'ai_chatbot_availability?': type('boolean').describe(
    'Whether the content snippet is available for AI Chatbot (Fin).',
  ),
  'ai_copilot_availability?': type('boolean').describe(
    'Whether the content snippet is available for AI Copilot.',
  ),
  'ai_sales_agent_availability?': type('boolean').describe(
    'Whether the content snippet is available for AI Sales Agent.',
  ),
  'created_at?': type('number.integer').describe(
    'The time the snippet was created as a UNIX timestamp.',
  ),
  'updated_at?': type('number.integer').describe(
    'The time the snippet was last updated as a UNIX timestamp.',
  ),
  'audience_ids?': type('number.integer[] | null').describe(
    'The list of audience IDs this content snippet is targeted to for Fin AI Agent. Empty array means no audience targeting is set.',
  ),
}).describe('A content snippet is a reusable piece of content for your AI agent and Copilot.')

export type ContentSnippet = typeof ContentSnippetSchema.infer

export const ContentSnippetListSchema = type({
  'type?': "'list'",
  'data?': type(ContentSnippetSchema).array().describe('An array of content snippet objects.'),
  'total_count?': type('number.integer').describe('The total number of content snippets.'),
  'page?': type('number.integer').describe('The current page number.'),
  'per_page?': type('number.integer').describe('The number of results per page.'),
  'total_pages?': type('number.integer').describe('The total number of pages.'),
}).describe('A paginated list of content snippets.')

export type ContentSnippetList = typeof ContentSnippetListSchema.infer

export const ContentSnippetCreateRequestSchema = type({
  title: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      'The title of the content snippet. The API accepts a missing, `null` or empty title.',
    ),
  'json_blocks?': type(type({}))
    .array()
    .describe(
      'The content blocks that make up the body of the snippet. Mutually exclusive with `body_markdown`.',
    ),
  'body_markdown?': type('string').describe(
    'The content of the snippet in markdown. An alternative to `json_blocks` — you can provide content as markdown instead of structured blocks. Mutually exclusive with `json_blocks`.',
  ),
  'locale?': type('string').describe('The locale of the content snippet. Defaults to `en`.'),
  'audience_ids?': type('number.integer[] | null').describe(
    'The list of audience IDs to target this content snippet to for Fin AI Agent. Pass an empty array or omit the field for no audience targeting. Unknown audience IDs return a `404` error with no partial commit.',
  ),
  'ai_chatbot_availability?': type('boolean').describe(
    'Whether the content snippet should be available for AI Chatbot (Fin). Defaults to true.',
  ),
  'ai_copilot_availability?': type('boolean').describe(
    'Whether the content snippet should be available for AI Copilot. Defaults to true.',
  ),
  'ai_sales_agent_availability?': type('boolean').describe(
    'Whether the content snippet should be available for AI Sales Agent. Defaults to true.',
  ),
}).describe(
  'The request payload for creating a content snippet. You can provide either `json_blocks` or `body_markdown` for the snippet content — they are mutually exclusive. When `json_blocks` is omitted or `null` and `body_markdown` is omitted or blank, the snippet is created with a single empty paragraph.',
)

export type ContentSnippetCreateRequest = typeof ContentSnippetCreateRequestSchema.infer

export const ContentSnippetUpdateRequestSchema = type({
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The title of the content snippet.'),
  'json_blocks?': type(type({}))
    .array()
    .describe(
      'The content blocks that make up the body of the snippet. Mutually exclusive with `body_markdown`.',
    ),
  'body_markdown?': type('string').describe(
    'The content of the snippet in markdown. An alternative to `json_blocks` — you can provide content as markdown instead of structured blocks. Mutually exclusive with `json_blocks`.',
  ),
  'locale?': type('string').describe('The locale of the content snippet.'),
  'audience_ids?': type('number.integer[] | null').describe(
    'The list of audience IDs to target this content snippet to for Fin AI Agent. Omitting the field leaves existing audience memberships unchanged (PATCH semantics). Pass `[]` to clear all audience memberships. Unknown audience IDs return a `404` error with no partial commit.',
  ),
  'ai_chatbot_availability?': type('boolean').describe(
    'Whether the content snippet should be available for AI Chatbot (Fin).',
  ),
  'ai_copilot_availability?': type('boolean').describe(
    'Whether the content snippet should be available for AI Copilot.',
  ),
  'ai_sales_agent_availability?': type('boolean').describe(
    'Whether the content snippet should be available for AI Sales Agent.',
  ),
}).describe(
  'The request payload for updating a content snippet. All fields are optional — only provided fields will be updated. `json_blocks` and `body_markdown` are mutually exclusive.',
)

export type ContentSnippetUpdateRequest = typeof ContentSnippetUpdateRequestSchema.infer

export const DynamicContentVariationSchema = type({
  'type?': type('string').describe(
    "String representing the object's type. Always has the value `dynamic_content_variation`.",
  ),
  'id?': type('string').describe('The unique identifier for the variation.'),
  'locale?': type('string').describe('The locale of the variation.'),
  'brand_id?': type('string | null').describe(
    'The unique identifier for the brand the variation applies to. `null` for a variation that applies to all brands.',
  ),
  'text_content?': type('string | null').describe(
    'The value of an inline variation. `null` for block dynamic content.',
  ),
  'json_blocks?': type(type(type({})).array())
    .or('null')
    .describe('The content blocks of a block variation. `null` for inline dynamic content.'),
  'intentionally_empty?': type('boolean').describe(
    'Whether the variation is intentionally empty. An intentionally empty variation shows nothing instead of falling back to the default content, and has an empty `text_content` or `json_blocks`.',
  ),
  'created_at?': type('number.integer').describe(
    'The time the variation was created as a Unix timestamp.',
  ),
  'updated_at?': type('number.integer').describe(
    'The time the variation was last updated as a Unix timestamp.',
  ),
}).describe('The value of a dynamic content for one locale, and optionally one brand.')

export type DynamicContentVariation = typeof DynamicContentVariationSchema.infer

export const DynamicContentSchema = type({
  'type?': type('string').describe(
    "String representing the object's type. Always has the value `dynamic_content`.",
  ),
  'id?': type('string').describe('The unique identifier for the dynamic content.'),
  'name?': type('string').describe(
    'The name of the dynamic content. Returned HTML-escaped, for example `&` as `&amp;`.',
  ),
  'key?': type('string').describe(
    'The identifier that articles use to reference the dynamic content. Derived from the name when the dynamic content is created, and never changes.',
  ),
  'content_type?': type("'inline' | 'block'").describe(
    'Whether the dynamic content is a short inline value (`inline`) or one or more blocks of content (`block`).',
  ),
  'default_locale?': type('string').describe(
    "The locale whose variation is used when there's no variation for the requested locale.",
  ),
  'variations?': type(DynamicContentVariationSchema)
    .array()
    .describe('The variations of the dynamic content.'),
  'created_at?': type('number.integer').describe(
    'The time the dynamic content was created as a Unix timestamp.',
  ),
  'updated_at?': type('number.integer').describe(
    'The time the dynamic content was last updated as a Unix timestamp.',
  ),
}).describe(
  'Dynamic content is a reusable piece of content that you can insert into Help Center articles. It holds one variation per locale, and optionally per brand.',
)

export type DynamicContent = typeof DynamicContentSchema.infer

export const DynamicContentListSchema = type({
  'type?': "'list'",
  'data?': type(DynamicContentSchema).array().describe('An array of dynamic content objects.'),
  'total_count?': type('number.integer').describe('The total number of dynamic content.'),
  'page?': type('number.integer').describe('The current page number.'),
  'per_page?': type('number.integer').describe('The number of results per page.'),
  'total_pages?': type('number.integer').describe('The total number of pages.'),
}).describe('A paginated list of dynamic content.')

export type DynamicContentList = typeof DynamicContentListSchema.infer

export const DynamicContentVariationRequestSchema = type({
  locale: type('string').describe(
    'The locale of the variation. Each locale can appear once per brand.',
  ),
  'brand_id?': type('string | null').describe(
    'The unique identifier for the brand the variation applies to. Omit for a variation that applies to all brands.',
  ),
  'text_content?': type('string').describe('The value of an inline variation.'),
  'body?': type('string').describe('The content of a block variation in HTML.'),
  'intentionally_empty?': type('boolean').describe(
    'Set to `true` to make the variation show nothing instead of falling back to the default content. Any `text_content` or `body` sent with it is ignored.',
  ),
}).describe(
  'A variation of a dynamic content. Provide `text_content` for inline dynamic content, or `body` for block dynamic content.',
)

export type DynamicContentVariationRequest = typeof DynamicContentVariationRequestSchema.infer

export const DynamicContentCreateRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The name of the dynamic content. Must be unique in the workspace.'),
  content_type: type("'inline' | 'block'").describe(
    "Whether the dynamic content is a short inline value (`inline`) or one or more blocks of content (`block`). Can't be changed later.",
  ),
  default_locale: type('string').describe(
    "The locale whose variation is used when there's no variation for the requested locale. `variations` must include a variation for this locale that applies to all brands.",
  ),
  variations: type(type(DynamicContentVariationRequestSchema).array())
    .and(type('unknown[] >= 1'))
    .describe(
      'The variations of the dynamic content, one per locale and optionally per brand. Set `brand_id` on a variation to override the all-brands value for that brand. At least one is required.',
    ),
}).describe('The request payload for creating dynamic content.')

export type DynamicContentCreateRequest = typeof DynamicContentCreateRequestSchema.infer

export const DynamicContentUpdateRequestSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      "The name of the dynamic content. Must be unique in the workspace. Renaming doesn't change the `key`.",
    ),
  'default_locale?': type('string').describe(
    "The locale whose variation is used when there's no variation for the requested locale. The dynamic content must have a variation for this locale that applies to all brands.",
  ),
  'variations?': type(type(DynamicContentVariationRequestSchema).array())
    .and(type('unknown[] >= 1'))
    .describe("The full set of variations. Existing variations that aren't included are deleted."),
}).describe(
  'The request payload for updating dynamic content. All fields are optional — only provided fields are updated.',
)

export type DynamicContentUpdateRequest = typeof DynamicContentUpdateRequestSchema.infer

export const ContentSearchArticleContentItemSchema = type({
  'type?': type("'article_content'").describe('Always `article_content`.'),
  'id?': type('string').describe('The unique identifier of the article content.'),
  'title?': type('string').describe('The localized title of the article.'),
  'locale?': type('string').describe('The locale of this article content.'),
}).describe('A single locale variant of a help center article returned from Knowledge Hub search.')

export type ContentSearchArticleContentItem = typeof ContentSearchArticleContentItemSchema.infer

export const ContentSearchArticleItemSchema = type({
  type: type("'article'").describe('Always `article`.'),
  'id?': type('string').describe('The unique identifier of the article.'),
  'title?': type('string').describe("The article's canonical title."),
  'contents?': type(ContentSearchArticleContentItemSchema)
    .array()
    .describe('One entry per locale of the article.'),
}).describe(
  'A help center article result from Knowledge Hub search, with one nested `article_content` entry per locale.',
)

export type ContentSearchArticleItem = typeof ContentSearchArticleItemSchema.infer

export const ContentSearchDefaultItemSchema = type({
  type: type(
    "'content_snippet' | 'external_content' | 'file_source_content' | 'internal_article'",
  ).describe('The kind of content item.'),
  'id?': type('string').describe('The unique identifier of the content item.'),
  'title?': type('string').describe('The display title of the content item.'),
}).describe(
  'The flat result shape returned from Knowledge Hub search for content snippets, external pages, uploaded files, and internal articles.',
)

export type ContentSearchDefaultItem = typeof ContentSearchDefaultItemSchema.infer

export const ContentSearchResultSchema = type(
  type(ContentSearchDefaultItemSchema).and({
    type: "'content_snippet' | 'external_content' | 'file_source_content' | 'internal_article'",
  }),
)
  .or(type(ContentSearchArticleItemSchema).and({ type: "'article'" }))
  .describe(
    'A single search result. The `type` field discriminates between the flat shape used for snippets, external pages, files, and internal articles, and the nested shape used for help center articles.',
  )

export type ContentSearchResult = typeof ContentSearchResultSchema.infer

export const ContentSearchResponseSchema = type({
  'type?': type("'list'").describe('Always `list`.'),
  'total_count?': type('number.integer').describe('Total number of results matching the query.'),
  'pages?': type({
    'type?': "'pages'",
    'page?': type('number.integer').describe('The current page number.'),
    'per_page?': type('number.integer').describe('Number of results per page.'),
    'total_pages?': type('number.integer').describe('Total number of pages of results.'),
    'next?': type('string.url').describe(
      'A link to the next page of results. Omitted when on the last page.',
    ),
    'prev?': type('string.url').describe(
      'A link to the previous page of results. Omitted when on the first page.',
    ),
  }).describe('Pagination metadata, including links to neighbouring pages.'),
  'data?': type(ContentSearchResultSchema)
    .array()
    .describe("The list of matched content items. Each item's `type` field determines its shape."),
}).describe('A paginated list of Knowledge Hub content results matching a search query.')

export type ContentSearchResponse = typeof ContentSearchResponseSchema.infer

export const ConversationRatingSchema = type(
  type({
    'rating?': type('number.integer').describe(
      'The rating, between 1 and 5, for the conversation.',
    ),
    'remark?': type('string').describe(
      'An optional field to add a remark to correspond to the number rating',
    ),
    'created_at?': type('number.integer').describe(
      'The time the rating was requested in the conversation being rated.',
    ),
    'updated_at?': type('number.integer').describe('The time the rating was last updated.'),
    'contact?': ContactReferenceSchema,
    'teammate?': type(
      type({
        'type?': type("'admin' | 'team' | 'bot' | 'workflow'").describe(
          'The type of the rated actor. `workflow` when a workflow requested the rating and no teammate took part.',
        ),
        'id?': type('string').describe('The unique identifier for the rated actor.'),
      }),
    )
      .or('null')
      .describe('The teammate, bot or workflow the rating is attributed to.'),
  }),
)
  .or('null')
  .describe(
    'The Conversation Rating object which contains information on the rating and/or remark added by a Contact and the Admin assigned to the conversation.',
  )

export type ConversationRating = typeof ConversationRatingSchema.infer

export const ConversationSourceAuthorSchema = type({
  'type?': type('string').describe('The type of the author.'),
  'id?': type('string | null').describe('The id of the author.'),
  'name?': type('string | null').describe('The name of the author.'),
  'email?': type('string.email | null').describe('The email of the author.'),
}).describe('The author who started the conversation. Can be a Contact, Admin, or Bot.')

export type ConversationSourceAuthor = typeof ConversationSourceAuthorSchema.infer

export const PartAttachmentSchema = type({
  'type?': type('string').describe('The type of attachment'),
  'name?': type('string').describe('The name of the attachment'),
  'url?': type('string').describe('The URL of the attachment'),
  'content_type?': type('string').describe('The content type of the attachment'),
  'filesize?': type('number.integer').describe('The size of the attachment'),
  'width?': type('number.integer').describe('The width of the attachment'),
  'height?': type('number.integer').describe('The height of the attachment'),
}).describe('The file attached to a part')

export type PartAttachment = typeof PartAttachmentSchema.infer

export const EmailAddressHeaderSchema = type({
  'type?': type('string').describe('The type of email address header'),
  'email_address?': type('string').describe('The email address'),
  'name?': type('string | null').describe('The name associated with the email address'),
}).describe(
  'Contains data for an email address header for a conversation part that was sent as an email.',
)

export type EmailAddressHeader = typeof EmailAddressHeaderSchema.infer

export const SourceEmailMessageMetadataSchema = type({
  'message_id?': type('string | null').describe(
    'The unique identifier for the email message as specified in the Message-ID header',
  ),
  'subject?': type('string').describe('The subject of the email'),
  'email_address_headers?': type(EmailAddressHeaderSchema)
    .array()
    .describe('A list of an email address headers.'),
  'history?': type('string').describe(
    'The HTML content of any quoted or forwarded email history from the initial inbound message',
  ),
}).describe('Contains metadata if the message was sent as an email')

export type SourceEmailMessageMetadata = typeof SourceEmailMessageMetadataSchema.infer

export const ConversationSourceSchema = type({
  'type?': type('string').describe('The origin of this conversation.'),
  'id?': type('string | null').describe('The id of the source message.'),
  'delivered_as?': type('string').describe('How the conversation was initiated.'),
  'recipients?': type(
    type(
      type({
        'type?': type('string').describe('The recipient type. One of `to`, `cc`, or `bcc`.'),
        'email?': type('string.email').describe('The recipient email address.'),
        'drop_reason?': type('string | null').describe(
          'The reason this recipient was dropped, if applicable.',
        ),
      }),
    ).array(),
  )
    .or('null')
    .describe('The recipients of the source message. Only present for email conversations.'),
  'reply_to?': type(
    type(
      type({
        'email?': type('string.email').describe('The Reply-To email address.'),
        'name?': type('string | null').describe(
          'The display name associated with the Reply-To address.',
        ),
      }),
    ).array(),
  )
    .or('null')
    .describe(
      "The Reply-To header addresses of the source message, where a reply will be routed. Can differ from the sender's From address. Only present for email conversations.",
    ),
  'subject?': type('string').describe(
    'Optional. The message subject. For Twitter, this will show a generic message regarding why the subject is obscured. In webhook payloads for API version 2.15+, this field returns plain text.',
  ),
  'body?': type('string').describe(
    'The message body, which may contain HTML. For Twitter, this will show a generic message regarding why the body is obscured. In webhook payloads for API version 2.15+, this field returns plain text.',
  ),
  'author?': ConversationSourceAuthorSchema,
  'attachments?': type(PartAttachmentSchema)
    .array()
    .describe('A list of attachments for the part.'),
  'url?': type('string | null').describe(
    'The URL where the conversation was started. For Twitter, Email, and Bots, this will be blank.',
  ),
  'redacted?': type('boolean').describe(
    'Whether or not the source message has been redacted. Only applicable for contact initiated messages.',
  ),
  'email_message_metadata?': SourceEmailMessageMetadataSchema,
}).describe(
  'The type of the conversation part that started this conversation. Can be Contact, Admin, Campaign, Automated or Operator initiated.',
)

export type ConversationSource = typeof ConversationSourceSchema.infer

export const ConversationContactsSchema = type({
  'type?': type("'contact.list'").describe(''),
  'contacts?': type(ContactReferenceSchema)
    .array()
    .describe(
      'The list of contacts (users or leads) involved in this conversation. This will only contain one customer unless more were added via the group conversation feature.',
    ),
}).describe(
  'The list of contacts (users or leads) involved in this conversation. This will only contain one customer unless more were added via the group conversation feature.',
)

export type ConversationContacts = typeof ConversationContactsSchema.infer

export const ConversationTeammatesSchema = type(
  type({
    'type?': type('string').describe('The type of the object - `admin.list`.'),
    'admins?': type(ReferenceSchema)
      .array()
      .describe(
        'The list of teammates who participated in the conversation (wrote at least one conversation part).',
      ),
  }),
)
  .or('null')
  .describe(
    'The list of teammates who participated in the conversation (wrote at least one conversation part).',
  )

export type ConversationTeammates = typeof ConversationTeammatesSchema.infer

export const AiTopicSubtopicSchema = type({
  'topic_name?': type('string').describe('The name of the AI-generated topic.'),
  'subtopic_name?': type('string | null').describe(
    'The name of the AI-generated subtopic, if any.',
  ),
  'id?': type('number.integer | null').describe('The id of the subtopic.'),
}).describe(
  'A single AI-generated topic and subtopic classification for a conversation. Surfaced inside `custom_attributes` under the "AI Topic and Subtopic" key as an array of these objects. Requires the AI add-on; the key is omitted when the conversation has no classification.',
)

export type AiTopicSubtopic = typeof AiTopicSubtopicSchema.infer

export const CxScoreReasonSchema = type({
  'name?': type('string').describe('The name of the reason.'),
  'value?': type('string').describe('The value recorded for the reason.'),
}).describe(
  'A single reason behind a conversation\'s CX Score. Surfaced inside `custom_attributes` under the "CX Score reasons" key as an array of these objects.',
)

export type CxScoreReason = typeof CxScoreReasonSchema.infer

export const CustomObjectInstanceSchema = type(
  type({
    'id?': type('string').describe(
      'The Intercom defined id representing the custom object instance.',
    ),
    'external_id?': type('string').describe(
      'The id you have defined for the custom object instance.',
    ),
    'external_created_at?': type('number.integer | null').describe(
      'The time when the Custom Object instance was created in the external system it originated from.',
    ),
    'external_updated_at?': type('number.integer | null').describe(
      'The time when the Custom Object instance was last updated in the external system it originated from.',
    ),
    'created_at?': type('number.integer').describe(
      'The time the attribute was created as a UTC Unix timestamp',
    ),
    'updated_at?': type('number.integer').describe(
      'The time the attribute was last updated as a UTC Unix timestamp',
    ),
    'type?': type('string').describe(
      'The identifier of the custom object type that defines the structure of the custom object instance.',
    ),
    'custom_attributes?': type({
      '[string]': type(
        type(type(type('string | null').or('number.integer')).or('number')).or('boolean'),
      ).or(type({})),
    }).describe(
      'The custom attributes you have set on the custom object instance.\n\nEach value is returned with the type of the attribute it is set on: a string, integer, number or boolean, or `null` when the attribute is unset. A list attribute returns the label of the selected option. A reference attribute returns an object holding the referenced records, under `contacts` for a contact reference, `conversations` for a conversation reference, or `instances` for a reference to another custom object type.',
    ),
  }),
)
  .or('null')
  .describe(
    'A Custom Object Instance represents an instance of a custom object type. This allows you to create and set custom attributes to store data about your customers that is not already captured by Intercom. The parent object includes recommended default attributes and you can add your own custom attributes.',
  )

export type CustomObjectInstance = typeof CustomObjectInstanceSchema.infer

export const CustomObjectInstanceListSchema = type({
  'type?': 'string',
  'instances?': type(CustomObjectInstanceSchema)
    .array()
    .describe(
      'The list of associated custom object instances for a given reference attribute on the parent object.',
    ),
}).describe(
  'The list of associated custom object instances for a given reference attribute on the parent object.',
)

export type CustomObjectInstanceList = typeof CustomObjectInstanceListSchema.infer

export const CustomAttributesSchema = type({
  'AI Topic and Subtopic?': type(AiTopicSubtopicSchema)
    .array()
    .describe(
      'Read-only AI Insights classification of the conversation. Present only with the AI add-on; omitted when the conversation has no classification.',
    ),
  'CX Score reasons?': type(CxScoreReasonSchema)
    .array()
    .describe(
      "Read-only reasons behind the conversation's CX Score. Intercom generates this attribute, so it cannot be set. Omitted when the conversation has no CX Score reasons.",
    ),
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) =>
        ['AI Topic and Subtopic', 'CX Score reasons'].includes(key) ||
        type(
          type(type(type(type('string').or('number.integer')).or('number')).or('boolean')).or(
            DatetimeSchema,
          ),
        )
          .or(CustomObjectInstanceListSchema)
          .allows(value),
    ),
  )
  .describe(
    'An object containing the custom attributes on a conversation as key-value pairs. For relationship attributes the value is a list of custom object instance models. System-defined attributes such as "AI Topic and Subtopic", "CX Score rating", "CX Score explanation" and "CX Score reasons" may also be included.',
  )

export type CustomAttributes = typeof CustomAttributesSchema.infer

export const ConversationFirstContactReplySchema = type(
  type({
    'created_at?': type('number.integer').describe(''),
    'type?': type('string').describe(''),
    'url?': type('string | null').describe(''),
  }),
)
  .or('null')
  .describe(
    'An object containing information on the first users message. For a contact initiated message this will represent the users original message.',
  )

export type ConversationFirstContactReply = typeof ConversationFirstContactReplySchema.infer

export const SlaAppliedSchema = type(
  type({
    'type?': type('string').describe('object type'),
    'sla_name?': type('string').describe(
      'The name of the SLA as given by the teammate when it was created.',
    ),
    'sla_status?': type("'hit' | 'missed' | 'canceled' | 'active'").describe(
      'SLA statuses:\n            - `hit`: If there’s at least one hit event in the underlying sla_events table, and no “missed” or “canceled” events for the conversation.\n            - `missed`: If there are any missed sla_events for the conversation and no canceled events. If there’s even a single missed sla event, the status will always be missed. A missed status is not applied when the SLA expires, only the next time a teammate replies.\n            - `active`: An SLA has been applied to a conversation, but has not yet been fulfilled. SLA status is active only if there are no “hit, “missed”, or “canceled” events.',
    ),
  }),
)
  .or('null')
  .describe(
    'The SLA Applied object contains the details for which SLA has been applied to this conversation.\nImportant: if there are any canceled sla_events for the conversation - meaning an SLA has been manually removed from a conversation, the sla_status will always be returned as null.\n',
  )

export type SlaApplied = typeof SlaAppliedSchema.infer

export const ConversationResponseTimeSchema = type({
  'team_id?': type('number.integer').describe('Id of the assigned team.'),
  'team_name?': type('string').describe(
    'Name of the assigned Team, null if team does not exist, Unassigned if no team is assigned.',
  ),
  'response_time?': type('number.integer').describe(
    'First response time of assigned team in seconds.',
  ),
}).describe('Details of first response time of assigned team in seconds.')

export type ConversationResponseTime = typeof ConversationResponseTimeSchema.infer

export const ConversationStatisticsSchema = type(
  type({
    'type?': type('string').describe(''),
    'time_to_assignment?': type('number.integer').describe(
      'Duration until last assignment before first admin reply. In seconds.',
    ),
    'time_to_admin_reply?': type('number.integer').describe(
      'Duration until first admin reply. Subtracts out of business hours. In seconds.',
    ),
    'time_to_first_close?': type('number.integer').describe(
      'Duration until conversation was closed first time. Subtracts out of business hours. In seconds.',
    ),
    'time_to_last_close?': type('number.integer').describe(
      'Duration until conversation was closed last time. Subtracts out of business hours. In seconds.',
    ),
    'median_time_to_reply?': type('number.integer').describe(
      'Median based on all admin replies after a contact reply. Subtracts out of business hours. In seconds.',
    ),
    'first_contact_reply_at?': type('number.integer').describe(
      'Time of first text conversation part from a contact.',
    ),
    'first_assignment_at?': type('number.integer').describe(
      'Time of first assignment after first_contact_reply_at.',
    ),
    'first_admin_reply_at?': type('number.integer').describe(
      'Time of first admin reply after first_contact_reply_at.',
    ),
    'first_close_at?': type('number.integer').describe(
      'Time of first close after first_contact_reply_at.',
    ),
    'last_assignment_at?': type('number.integer').describe(
      'Time of last assignment after first_contact_reply_at.',
    ),
    'last_assignment_admin_reply_at?': type('number.integer').describe(
      'Time of first admin reply since most recent assignment.',
    ),
    'last_contact_reply_at?': type('number.integer').describe(
      'Time of the last conversation part from a contact.',
    ),
    'last_admin_reply_at?': type('number.integer').describe(
      'Time of the last conversation part from an admin.',
    ),
    'last_close_at?': type('number.integer').describe('Time of the last conversation close.'),
    'last_closed_by_id?': type('string').describe(
      'The last admin who closed the conversation. Returns a reference to an Admin object.',
    ),
    'count_reopens?': type('number.integer').describe(
      'Number of reopens after first_contact_reply_at.',
    ),
    'count_assignments?': type('number.integer').describe(
      'Number of assignments after first_contact_reply_at.',
    ),
    'count_conversation_parts?': type('number.integer').describe(
      'Total number of conversation parts.',
    ),
    'assigned_team_first_response_time?': type(ConversationResponseTimeSchema)
      .array()
      .describe('An array of conversation response time objects'),
    'assigned_team_first_response_time_in_office_hours?': type(ConversationResponseTimeSchema)
      .array()
      .describe('An array of conversation response time objects within office hours'),
    'handling_time?': type('number.integer').describe(
      'Time from conversation assignment to conversation close in seconds.',
    ),
    'adjusted_handling_time?': type('number.integer | null').describe(
      'Adjusted handling time for conversation in seconds. This is the active handling time excluding idle periods when teammates are not actively working on the conversation.',
    ),
  }),
)
  .or('null')
  .describe(
    'A Statistics object containing all information required for reporting, with timestamps and calculated metrics.',
  )

export type ConversationStatistics = typeof ConversationStatisticsSchema.infer

export const LinkedObjectSchema = type({
  'type?': type("'ticket' | 'conversation'").describe('ticket or conversation'),
  'id?': type('string').describe('The ID of the linked object'),
  'category?': type("'Customer' | 'Back-office' | 'Tracker' | null").describe(
    'Category of the Linked Ticket Object.',
  ),
}).describe('A linked conversation or ticket.')

export type LinkedObject = typeof LinkedObjectSchema.infer

export const LinkedObjectListSchema = type({
  'type?': type("'list'").describe('Always list.'),
  'total_count?': type('number.integer').describe('The total number of linked objects.'),
  'has_more?': type('boolean').describe(
    'Whether or not there are more linked objects than returned.',
  ),
  'data?': type(LinkedObjectSchema)
    .array()
    .describe('An array containing the linked conversations and linked tickets.'),
}).describe(
  'An object containing metadata about linked conversations and linked tickets. Up to 1000 can be returned.',
)

export type LinkedObjectList = typeof LinkedObjectListSchema.infer

export const ConversationChannelSchema = type({
  'initial?': type('string | null').describe(
    'The channel through which the conversation was originally initiated. Possible values include `messenger`, `zendesk_sunshine`, `zendesk_ticket`, `twitter`, `email`. Returns `null` if channel data is unavailable.',
  ),
  'current?': type('string | null').describe(
    'The current channel of the conversation. May differ from `initial` if the conversation was migrated between channels. Returns `null` if channel data is unavailable.',
  ),
}).describe(
  'The channel through which a conversation was originally initiated and its current channel.',
)

export type ConversationChannel = typeof ConversationChannelSchema.infer

export const FileAttributeSchema = type({
  'type?': 'string',
  'name?': type('string').describe('The name of the file'),
  'url?': type('string').describe(
    'The url of the file. This is a temporary URL and will expire after 30 minutes.',
  ),
  'content_type?': type('string').describe('The type of file'),
  'filesize?': type('number.integer').describe('The size of the file in bytes'),
  'width?': type('number.integer').describe('The width of the file in pixels, if applicable'),
  'height?': type('number.integer').describe('The height of the file in pixels, if applicable'),
}).describe('The value describing a file upload set for a custom attribute')

export type FileAttribute = typeof FileAttributeSchema.infer

export const ConversationExternalReferenceSchema = type({
  'type?': type('string').describe(
    'The type of external system the reference points to. Possible values include `zendesk_ticket`, `zendesk_sunshine_conversation`, `salesforce_case`, `salesforce_in_app_message_conversation`, `freshdesk_ticket`, `freshchat_conversation`, `hubspot_conversation`, `custom_helpdesk_conversation`, `api_conversation`.',
  ),
  'id?': type('string').describe(
    'The identifier of the record in the external system. Always serialized as a string, since some external IDs exceed 32-bit integer range.',
  ),
}).describe(
  'A reference linking a conversation to a record in an external helpdesk or CRM system, surfaced for Fin Standalone workspaces.',
)

export type ConversationExternalReference = typeof ConversationExternalReferenceSchema.infer

export const ConversationMonitorEvaluationSchema = type({
  'monitor_id?': type('string').describe(
    'The unique identifier of the monitor that produced this evaluation.',
  ),
  'monitor_name?': type('string | null').describe(
    'The name of the monitor at the time of evaluation. Null if the monitor has since been deleted.',
  ),
  'monitor_type?': type('string | null').describe(
    'The type of the monitor. Null if the monitor has since been deleted.',
  ),
  'result?': type('string').describe(
    "The evaluation outcome reported by the monitor: `included` (the conversation matches the monitor's criteria), `excluded`, `error` or `awaiting_async_data`.",
  ),
  'explanation?': type('string | null').describe(
    'The reasoning provided by the monitor for its result. May be null if no reasoning was generated.',
  ),
  'evaluated_at?': type('number.integer | null').describe(
    "The time the monitor evaluated this conversation. Null in the rare case the underlying record's timestamp is not yet set.",
  ),
}).describe(
  'A QA monitor evaluation of this conversation. Returned in the `monitor_evaluations` array on conversation responses when `include_monitors=true` is passed.',
)

export type ConversationMonitorEvaluation = typeof ConversationMonitorEvaluationSchema.infer

export const ConversationScorecardReviewedTeammateSchema = type({
  'type?': type("'ai' | 'admin'").describe(
    'The kind of reviewee. `ai` if the conversation was handled by Fin or scored without a specific teammate; `admin` if a specific teammate was reviewed.',
  ),
  'admin_id?': type('string | null').describe(
    'The id of the admin who was reviewed. Present only when `type` is `admin`.',
  ),
}).describe(
  'The teammate (or AI agent) whose handling of the conversation was reviewed by this scorecard.',
)

export type ConversationScorecardReviewedTeammate =
  typeof ConversationScorecardReviewedTeammateSchema.infer

export const ConversationScorecardReviewerSchema = type(
  type({
    'type?': type("'ai' | 'admin'").describe(
      'The kind of reviewer. `ai` if the review is assigned to Fin; `admin` if it is assigned to a teammate.',
    ),
    'admin_id?': type('string | null').describe(
      'The id of the admin the review is assigned to. Present only when `type` is `admin`.',
    ),
  }),
)
  .or('null')
  .describe(
    'Who the review of this scorecard is assigned to. `ai` when it is assigned to Fin; `admin` when it is assigned to a teammate. Null when no review exists for this scorecard or the review is unassigned.',
  )

export type ConversationScorecardReviewer = typeof ConversationScorecardReviewerSchema.infer

export const ConversationScorecardSubmittedBySchema = type(
  type({
    'type?': type("'ai' | 'admin'").describe(
      'The kind of submitter. `ai` if Fin submitted the review; `admin` if a teammate did.',
    ),
    'admin_id?': type('string | null').describe(
      'The id of the admin who submitted the review. Present only when `type` is `admin`.',
    ),
  }),
)
  .or('null')
  .describe(
    'Who last submitted the review of this scorecard, which can differ from the `reviewer` it is assigned to. `ai` when Fin submitted it; `admin` when a teammate did. Null while the review is unreviewed or when no review exists for this scorecard.',
  )

export type ConversationScorecardSubmittedBy = typeof ConversationScorecardSubmittedBySchema.infer

export const ConversationScorecardRevisedBySchema = type(
  type({
    'type?': type("'ai' | 'admin'").describe(
      'The kind of reviser. `ai` if Fin changed the review; `admin` if a teammate did.',
    ),
    'admin_id?': type('string | null').describe(
      'The id of the admin who last changed the review. Present only when `type` is `admin`.',
    ),
  }),
)
  .or('null')
  .describe(
    'Who last changed the review of this scorecard after it was submitted. `ai` when Fin made the change; `admin` when a teammate did. Null while the review is unreviewed, when it has not been changed since it was submitted, or when no review exists for this scorecard.',
  )

export type ConversationScorecardRevisedBy = typeof ConversationScorecardRevisedBySchema.infer

export const ConversationScorecardNoteAuthorSchema = type(
  type({
    'type?': type("'ai' | 'admin'").describe(
      'The kind of author. `admin` when a teammate wrote the note; `ai` when Fin did.',
    ),
    'admin_id?': type('string | null').describe(
      'The id of the admin who wrote the note. Present only when `type` is `admin`.',
    ),
  }),
)
  .or('null')
  .describe('Who wrote the note. Null when the teammate who wrote it has since been deleted.')

export type ConversationScorecardNoteAuthor = typeof ConversationScorecardNoteAuthorSchema.infer

export const ConversationScorecardNoteSchema = type({
  'id?': type('string').describe('The id of the note.'),
  'created_at?': type('number.integer').describe('The time the note was created.'),
  'updated_at?': type('number.integer').describe(
    'The time the note was last edited. Equal to `created_at` when the note has never been edited.',
  ),
  'author?': ConversationScorecardNoteAuthorSchema,
  'body?': type('string').describe(
    'The text of the note exactly as the teammate entered it. Plain text; it is not rendered as HTML.',
  ),
}).describe('A note a teammate left on the QA review of this scorecard.')

export type ConversationScorecardNote = typeof ConversationScorecardNoteSchema.infer

export const ConversationScorecardEvaluatorReasonSchema = type({
  'name?': type('string | null').describe(
    "The name of the reason. Null if the reason's name could not be resolved.",
  ),
}).describe("A single structured reason assigned to an evaluator's result.")

export type ConversationScorecardEvaluatorReason =
  typeof ConversationScorecardEvaluatorReasonSchema.infer

export const ConversationScorecardEvaluatorResultSchema = type({
  'value?': type('string | null').describe(
    "The evaluator's selected value (typically a label such as `pass`, `fail`, or a category identifier).",
  ),
  'value_label?': type('string').describe(
    'The label of the rating option matching `value` (for example `Needs improvement`). Omitted when the label could not be resolved.',
  ),
  'source?': type('string | null').describe(
    'The origin of the result (for example, `ai` or `human`).',
  ),
  'reasoning?': type('string | null').describe('A free-text explanation of the result.'),
  'reason_ids?': type('string[] | null').describe(
    'Identifiers for structured reasons assigned to the result, if any.',
  ),
  'reasons?': type(ConversationScorecardEvaluatorReasonSchema)
    .array()
    .describe('The structured reasons chosen for this result. Omitted when none were chosen.'),
  'other_text?': type('string | null').describe(
    'Free-text entered by the reviewer to supplement or stand in for the structured `reason_ids` — typically captured when the reviewer selects an "Other" option or adds a custom note. Null when not provided.',
  ),
}).describe('The outcome of a single evaluator within a scorecard.')

export type ConversationScorecardEvaluatorResult =
  typeof ConversationScorecardEvaluatorResultSchema.infer

export const ConversationScorecardEvaluatorSchema = type({
  'evaluator_id?': type('string').describe(
    'The unique identifier of the evaluator (criterion) within the scorecard.',
  ),
  'name?': type('string | null').describe(
    "The name of the evaluator (criterion). Null if the evaluator's name could not be resolved.",
  ),
  'result?': type(ConversationScorecardEvaluatorResultSchema)
    .or('null')
    .describe(
      "The evaluator's result for this conversation. Null if the evaluator was not scored.",
    ),
}).describe('A single evaluator within a scorecard, including its result for this conversation.')

export type ConversationScorecardEvaluator = typeof ConversationScorecardEvaluatorSchema.infer

export const ConversationScorecardSchema = type({
  'scorecard_id?': type('string').describe('The unique identifier of the scorecard definition.'),
  'scorecard_version_id?': type('string').describe(
    'The unique identifier of the specific scorecard version that produced this result.',
  ),
  'name?': type('string').describe('The name of the scorecard.'),
  'scorecard_type?': type('string').describe('The type of scorecard.'),
  'passed?': type('boolean | null').describe(
    'Whether the conversation passed the scorecard. Null when the scorecard has not been scored.',
  ),
  'score?': type('number | null').describe(
    'The numeric score for the scorecard. Null when the scorecard has not been scored.',
  ),
  'ai_score?': type('number | null').describe(
    'The numeric score produced by AI evaluation, if applicable. Null when not AI-scored.',
  ),
  'evaluated_at?': type('number.integer | null').describe(
    "The time the scorecard was last evaluated. Null in the rare case the underlying record's timestamp is not yet set.",
  ),
  'reviewed_teammate?': ConversationScorecardReviewedTeammateSchema,
  'reviewer?': ConversationScorecardReviewerSchema,
  'review_status?': type(
    "'unreviewed' | 'submitted' | 'passed_review' | 'needs_fix' | 'wont_fix' | 'fix_complete' | null",
  ).describe(
    "The status of the review of this scorecard, as shown in the QA reviews list in Intercom. `unreviewed` while the review is waiting for a reviewer's verdict; `submitted` once the review has been submitted; `passed_review`, `needs_fix`, `wont_fix` or `fix_complete` when a teammate set a specific outcome. Null when no review exists for this scorecard.",
  ),
  'submitted_by?': ConversationScorecardSubmittedBySchema,
  'revised_by?': ConversationScorecardRevisedBySchema,
  'notes?': type(ConversationScorecardNoteSchema)
    .array()
    .describe(
      'The notes teammates left on the QA review linked to this scorecard entry. Empty when the scorecard has no linked review.',
    ),
  'evaluators?': type(ConversationScorecardEvaluatorSchema)
    .array()
    .describe('Per-evaluator results within this scorecard.'),
}).describe(
  'A QA scorecard result for this conversation. Returned in the `scorecards` array on conversation responses when `include_scorecards=true` is passed.',
)

export type ConversationScorecard = typeof ConversationScorecardSchema.infer

export const ConversationListItemSchema = type({
  'type?': type('string').describe('Always conversation.'),
  'id?': type('string').describe('The id representing the conversation.'),
  'title?': type('string | null').describe('The title given to the conversation.'),
  'created_at?': type('number.integer').describe('The time the conversation was created.'),
  'updated_at?': type('number.integer').describe('The last time the conversation was updated.'),
  'waiting_since?': type('number.integer | null').describe(
    'The last time a Contact responded to an Admin. In other words, the time a customer started waiting for a response. Set to null if last reply is from an Admin.',
  ),
  'snoozed_until?': type('number.integer | null').describe(
    'If set this is the time in the future when this conversation will be marked as open. i.e. it will be in a snoozed state until this time. i.e. it will be in a snoozed state until this time.',
  ),
  'open?': type('boolean').describe(
    'Indicates whether a conversation is open (true) or closed (false).',
  ),
  'state?': type("'open' | 'closed' | 'snoozed'").describe(
    'Can be set to "open", "closed" or "snoozed".',
  ),
  'read?': type('boolean').describe('Indicates whether a conversation has been read.'),
  'priority?': type("'none' | 'low' | 'medium' | 'high' | 'urgent'").describe(
    'The priority level of the conversation. Returns one of none, low, medium, high, or urgent.',
  ),
  'admin_assignee_id?': type('number.integer').describe(
    "The id of the admin assigned to the conversation. If it's not assigned to an admin it will return 0.",
  ),
  'team_assignee_id?': type('number.integer').describe(
    "The id of the team assigned to the conversation. If it's not assigned to a team it will return 0.",
  ),
  'company?': type(CompanySchema)
    .or('null')
    .describe('The company associated with the conversation.'),
  'tags?': TagsSchema,
  'conversation_rating?': ConversationRatingSchema,
  'source?': ConversationSourceSchema,
  'contacts?': ConversationContactsSchema,
  'teammates?': ConversationTeammatesSchema,
  'custom_attributes?': CustomAttributesSchema,
  'first_contact_reply?': ConversationFirstContactReplySchema,
  'sla_applied?': SlaAppliedSchema,
  'statistics?': ConversationStatisticsSchema,
  'linked_objects?': LinkedObjectListSchema,
  'ai_agent_participated?': type('boolean').describe(
    'Indicates whether the AI Agent participated in the conversation.',
  ),
  'ai_agent?': type(AiAgentSchema).or('null'),
  'sales_agent_participated?': type('boolean').describe(
    'Indicates whether the Sales Agent participated in the conversation.',
  ),
  'sales_agent?': type(SalesAgentSchema).or('null'),
  'channel?': type(ConversationChannelSchema)
    .or('null')
    .describe('The channel through which the conversation was initiated and its current channel.'),
  'topics?': type({
    'type?': type('string').describe('Always `topic.list`.'),
    'topics?': type(
      type({
        'type?': type('string').describe('Always `topic`.'),
        'id?': type('number.integer').describe('The id of the topic.'),
        'name?': type('string').describe('The name of the topic.'),
      }),
    )
      .array()
      .describe('The topics of the conversation.'),
    'total_count?': type('number.integer').describe('The number of topics.'),
  }).describe(
    "The topics of the conversation. An empty object when the workspace doesn't use topics.",
  ),
  'ticket?': type(
    type({
      'type?': type('string').describe('Always `ticket`.'),
      'id?': type('number.integer').describe("The id of the ticket's conversation."),
      'url?': type('string').describe('The link to the ticket in the inbox.'),
      'custom_attributes?': type({
        '[string]': type({
          'value?': type(
            type(type(type('string | null').or('number')).or('boolean')).or('number.integer[]'),
          )
            .or(FileAttributeSchema)
            .describe('The value of the attribute.'),
          'type?': type('string').describe('The data type of the attribute.'),
        }),
      }).describe("The ticket's attributes, keyed by attribute name."),
      'state?': type('string').describe('The current state of the ticket.'),
      'ticket_type?': type('string').describe('The name of the ticket type.'),
      'ticket_type_description?': type('string').describe('The description of the ticket type.'),
      'ticket_type_emoji?': type('string | null').describe('The emoji of the ticket type.'),
      'ticket_custom_state_admin_label?': type('string | null').describe(
        "The label of the ticket's state as teammates see it.",
      ),
      'ticket_custom_state_user_label?': type('string | null').describe(
        "The label of the ticket's state as the customer sees it.",
      ),
    }),
  )
    .or('null')
    .describe(
      'The ticket details when the conversation is a ticket. `null` for any other conversation.',
    ),
  'external_references?': type(ConversationExternalReferenceSchema)
    .array()
    .describe(
      'References linking this conversation to records in an external helpdesk or CRM system. Populated for Fin Standalone workspaces synced from an external platform; an empty array otherwise. Sorted alphabetically by `type` and capped at 20 entries.',
    ),
  'monitor_evaluations?': type(ConversationMonitorEvaluationSchema)
    .array()
    .describe(
      'The latest QA monitor evaluation for each monitor that has evaluated this conversation, whatever its result. Only included when `include_monitors=true` is passed as a query parameter.',
    ),
  'scorecards?': type(ConversationScorecardSchema)
    .array()
    .describe(
      'QA scorecard results for this conversation. Only included when `include_scorecards=true` is passed as a query parameter.',
    ),
}).describe('The data returned about your conversations when you list or search them.')

export type ConversationListItem = typeof ConversationListItemSchema.infer

export const ConversationPartAuthorSchema = type({
  'type?': type('string').describe('The type of the author'),
  'id?': type('string').describe('The id of the author'),
  'name?': type('string | null').describe(
    'The name of the author. `null` if the author is a contact that has since been archived or deleted.',
  ),
  'email?': type('string.email | null').describe(
    'The email of the author. `null` if the author is a contact that has since been archived or deleted.',
  ),
  'from_ai_agent?': type('boolean').describe('If this conversation part was sent by the AI Agent'),
  'is_ai_answer?': type('boolean').describe(
    'If this conversation part body was generated by the AI Agent',
  ),
}).describe(
  'The object who initiated the conversation, which can be a Contact, Admin or Team. Bots and campaigns send messages on behalf of Admins or Teams. For Twitter, this will be blank.',
)

export type ConversationPartAuthor = typeof ConversationPartAuthorSchema.infer

export const EmailMessageMetadataSchema = type({
  'subject?': type('string').describe('The subject of the email'),
  'email_address_headers?': type(EmailAddressHeaderSchema)
    .array()
    .describe('A list of an email address headers.'),
  'message_id?': type('string | null').describe(
    'The unique identifier for the email message as specified in the Message-ID header',
  ),
}).describe('Contains metadata if the message was sent as an email')

export type EmailMessageMetadata = typeof EmailMessageMetadataSchema.infer

export const ConversationPartMetadataSchema = type({
  'quick_reply_options?': type(QuickReplyOptionSchema)
    .array()
    .describe(
      'The quick reply options sent by the Admin or bot, presented in this conversation part.',
    ),
  'quick_reply_option_uuid?': type('string.uuid').describe(
    'The unique identifier for the quick reply option that was clicked by the end user.',
  ),
}).describe('Metadata for a conversation part')

export type ConversationPartMetadata = typeof ConversationPartMetadataSchema.infer

export const ConversationAttributeUpdatedByWorkflowSchema = type({
  'workflow?': type({ 'name?': type('string').describe('Name of the workflow') }),
  'attribute?': type({ 'name?': type('string').describe('Name of the CDA updated') }),
  'value?': type({ 'name?': type('string').describe('Value of the CDA updated') }),
}).describe(
  'Contains details about the workflow that was triggered and any Custom Data Attributes (CDAs) that were modified during the workflow execution for conversation part type <code>conversation_attribute_updated_by_workflow</code>.',
)

export type ConversationAttributeUpdatedByWorkflow =
  typeof ConversationAttributeUpdatedByWorkflowSchema.infer

export const ConversationAttributeUpdatedByAdminSchema = type({
  'attribute?': type({ 'name?': type('string').describe('Name of the CDA updated') }),
  'value?': type({
    'name?': type('string').describe('Current value of the CDA updated'),
    'previous?': type('string | null').describe('Previous value of the CDA'),
  }),
}).describe(
  'Contains details about Custom Data Attributes (CDAs) that were modified by an admin (operator) for conversation part type <code>conversation_attribute_updated_by_admin</code>.',
)

export type ConversationAttributeUpdatedByAdmin =
  typeof ConversationAttributeUpdatedByAdminSchema.infer

export const ConversationAttributeUpdatedByUserSchema = type({
  'attribute?': type({ 'name?': type('string').describe('Name of the CDA updated') }),
  'value?': type({
    'name?': type('string').describe('Current value of the CDA updated'),
    'previous?': type('string | null').describe(
      'Previous value of the CDA (null for older events)',
    ),
  }),
}).describe(
  'Contains details about Custom Data Attributes (CDAs) that were modified by a user for conversation part type <code>conversation_attribute_updated_by_user</code>.',
)

export type ConversationAttributeUpdatedByUser =
  typeof ConversationAttributeUpdatedByUserSchema.infer

export const CustomActionStartedSchema = type({
  'action?': type({ 'name?': type('string').describe('Name of the action') }),
}).describe(
  'Contains details about name of the action that was initiated for conversation part type <code>custom_action_started</code>.',
)

export type CustomActionStarted = typeof CustomActionStartedSchema.infer

export const CustomActionFinishedSchema = type({
  'action?': type({
    'name?': type('string').describe('Name of the action'),
    'result?': type("'success' | 'failed'").describe('Status of the action'),
  }),
}).describe(
  'Contains details about final status of the completed action for conversation part type <code>custom_action_finished</code>.',
)

export type CustomActionFinished = typeof CustomActionFinishedSchema.infer

export const OperatorWorkflowEventSchema = type({
  'workflow?': type({ 'name?': type('string').describe('The name of the workflow') }),
  'event?': type({
    'type?': type('string').describe('Type of the workflow event initiated'),
    'result?': type('string').describe('Result of the workflow event'),
  }),
}).describe(
  'Contains details about name of the workflow for conversation part type <code>operator_workflow_event</code>.',
)

export type OperatorWorkflowEvent = typeof OperatorWorkflowEventSchema.infer

export const CallSummarySchema = type({
  'call_id?': type('string').describe('The id of the call the summary describes'),
}).describe(
  'Contains the id of the call the summary describes, for conversation part type <code>call_summary</code>. A conversation can contain several calls, and therefore several call summaries, so this identifies which call each summary belongs to. The id matches the <code>id</code> returned by the Calls API and by the <code>call.started</code>, <code>call.ended</code>, <code>call.recording_available</code> and <code>call.transcription_available</code> webhook topics.',
)

export type CallSummary = typeof CallSummarySchema.infer

export const AiAgentEventOtpEmailVerificationFailedSchema = type({
  'event?': type({
    'type?': type('string').describe('The event type'),
    'value?': type('string').describe('A readable label for the event'),
    'data?': type({
      'otp_email_verification_failed?': type({
        'reason?': type('string').describe(
          'Why the one-time passcode email could not verify the contact. Treat this as a free-form string and fall back to <code>value</code> for a reason you do not recognise. <code>no_email</code> means the contact has no email address on record.',
        ),
      }).describe('Details of the failed verification'),
    }).describe(
      'Data recorded with the event. Empty when the failure was recorded without a reason.',
    ),
  }).describe('The event the part records'),
}).describe(
  'Contains the reason Fin could not verify a contact by one-time passcode email, for conversation part type <code>ai_agent_event</code> when the event type is <code>otp_email_verification_failed</code>. Other <code>ai_agent_event</code> event types are not described here.',
)

export type AiAgentEventOtpEmailVerificationFailed =
  typeof AiAgentEventOtpEmailVerificationFailedSchema.infer

export const EventDetailsSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(ConversationAttributeUpdatedByWorkflowSchema).or(
              ConversationAttributeUpdatedByAdminSchema,
            ),
          ).or(ConversationAttributeUpdatedByUserSchema),
        ).or(CustomActionStartedSchema),
      ).or(CustomActionFinishedSchema),
    ).or(OperatorWorkflowEventSchema),
  ).or(CallSummarySchema),
).or(AiAgentEventOtpEmailVerificationFailedSchema)

export type EventDetails = typeof EventDetailsSchema.infer

export const ConversationPartSchema = type({
  'type?': type('string').describe('Always conversation_part'),
  'id?': type('string').describe('The id representing the conversation part.'),
  'part_type?': type('string').describe('The type of conversation part.'),
  'body?': type('string | null').describe(
    'The message body, which may contain HTML. For Twitter, this will show a generic message regarding why the body is obscured. In webhook payloads for API version 2.15+, this field returns plain text.',
  ),
  'created_at?': type('number.integer').describe('The time the conversation part was created.'),
  'updated_at?': type('number.integer').describe(
    'The last time the conversation part was updated.',
  ),
  'notified_at?': type('number.integer').describe(
    'The time the user was notified with the conversation part.',
  ),
  'assigned_to?': type(ReferenceSchema)
    .or('null')
    .describe(
      'The assignee this conversation_part assigned the conversation to, as a reference whose `type` is `admin`, `team` or `bot`. When the part unassigned the conversation, `type` is `nobody_admin` and `id` is `null`. Null when the part did not change the assignment, or when the assignee has since been deleted.',
    ),
  'admin_assignee_id?': type('number.integer | null').describe(
    'The id of the teammate that this conversation_part assigned the conversation to, or 0 if the part removed the teammate. Null or absent when the part did not change the teammate, including an unassignment that did not name which assignee it cleared. A bot is reported here, because assignment treats anything that is not a team as a teammate.',
  ),
  'team_assignee_id?': type('number.integer | null').describe(
    'The id of the team that this conversation_part assigned the conversation to, or 0 if the part removed the team. Null or absent when the part did not change the team, including an unassignment that did not name which assignee it cleared. A part can assign a team and a teammate at the same time, for example when the team uses Round Robin distribution and the teammate is resolved inline. In that case assigned_to reports only the teammate, and these two fields report each assignee separately.',
  ),
  'author?': ConversationPartAuthorSchema,
  'attachments?': type(PartAttachmentSchema)
    .array()
    .describe('A list of attachments for the part.'),
  'external_id?': type('string | null').describe('The external id of the conversation part'),
  'redacted?': type('boolean').describe('Whether or not the conversation part has been redacted.'),
  'email_message_metadata?': type(EmailMessageMetadataSchema).or('null'),
  'metadata?': type(ConversationPartMetadataSchema).or('null'),
  'state?': type("'open' | 'closed' | 'snoozed'").describe(
    'Indicates the current state of conversation when the conversation part was created.',
  ),
  'tags?': type(type(TagBasicSchema).array())
    .or('null')
    .describe('A list of tags objects associated with the conversation part.'),
  'event_details?': type(EventDetailsSchema).or('null'),
  'app_package_code?': type('string | null').describe(
    'The app package code if this part was created via API. null if the part was not created via API.',
  ),
  'translations?': type(
    type({
      'original?': type('string').describe(
        'The locale code identifying the language the reply was originally written in.',
      ),
    }).narrow((data) =>
      Object.entries(data).every(
        ([key, value]) => ['original'].includes(key) || type('string').allows(value),
      ),
    ),
  )
    .or('null')
    .describe(
      'A map of the reply text keyed by locale code. Backs the `conversation.admin.replied.translated` webhook topic. `original` holds the locale code the reply was written in, when it is known; every other key holds the reply translated into that locale.',
    ),
}).describe('A Conversation Part represents a message in the conversation.')

export type ConversationPart = typeof ConversationPartSchema.infer

export const ConversationPartsSchema = type({
  'type?': type("'conversation_part.list'").describe(''),
  'conversation_parts?': type(ConversationPartSchema)
    .array()
    .describe(
      'A list of Conversation Part objects for each part message in the conversation. This is only returned when Retrieving a Conversation, and ignored when Listing all Conversations. There is a limit of 500 parts.',
    ),
  'total_count?': type('number.integer').describe(''),
}).describe(
  'A list of Conversation Part objects for each part message in the conversation. This is only returned when Retrieving a Conversation, and ignored when Listing all Conversations. There is a limit of 500 parts.',
)

export type ConversationParts = typeof ConversationPartsSchema.infer

export const ConversationSchema = type({
  'type?': type('string').describe('Always conversation.'),
  'id?': type('string').describe('The id representing the conversation.'),
  'title?': type('string | null').describe('The title given to the conversation.'),
  'created_at?': type('number.integer').describe('The time the conversation was created.'),
  'updated_at?': type('number.integer').describe('The last time the conversation was updated.'),
  'waiting_since?': type('number.integer | null').describe(
    'The last time a Contact responded to an Admin. In other words, the time a customer started waiting for a response. Set to null if last reply is from an Admin.',
  ),
  'snoozed_until?': type('number.integer | null').describe(
    'If set this is the time in the future when this conversation will be marked as open. i.e. it will be in a snoozed state until this time. i.e. it will be in a snoozed state until this time.',
  ),
  'open?': type('boolean').describe(
    'Indicates whether a conversation is open (true) or closed (false).',
  ),
  'state?': type("'open' | 'closed' | 'snoozed'").describe(
    'Can be set to "open", "closed" or "snoozed".',
  ),
  'read?': type('boolean').describe('Indicates whether a conversation has been read.'),
  'priority?': type("'none' | 'low' | 'medium' | 'high' | 'urgent'").describe(
    'The priority level of the conversation. Returns one of none, low, medium, high, or urgent.',
  ),
  'admin_assignee_id?': type('number.integer').describe(
    "The id of the admin assigned to the conversation. If it's not assigned to an admin it will return 0.",
  ),
  'team_assignee_id?': type('number.integer').describe(
    "The id of the team assigned to the conversation. If it's not assigned to a team it will return 0.",
  ),
  'company?': type(CompanySchema)
    .or('null')
    .describe('The company associated with the conversation.'),
  'tags?': TagsSchema,
  'conversation_rating?': ConversationRatingSchema,
  'source?': ConversationSourceSchema,
  'contacts?': ConversationContactsSchema,
  'teammates?': ConversationTeammatesSchema,
  'custom_attributes?': CustomAttributesSchema,
  'first_contact_reply?': ConversationFirstContactReplySchema,
  'sla_applied?': SlaAppliedSchema,
  'statistics?': ConversationStatisticsSchema,
  'conversation_parts?': ConversationPartsSchema,
  'linked_objects?': LinkedObjectListSchema,
  'ai_agent_participated?': type('boolean').describe(
    'Indicates whether the AI Agent participated in the conversation.',
  ),
  'ai_agent?': type(AiAgentSchema).or('null'),
  'sales_agent_participated?': type('boolean').describe(
    'Indicates whether the Sales Agent participated in the conversation.',
  ),
  'sales_agent?': type(SalesAgentSchema).or('null'),
  'channel?': type(ConversationChannelSchema)
    .or('null')
    .describe('The channel through which the conversation was initiated and its current channel.'),
  'external_references?': type(ConversationExternalReferenceSchema)
    .array()
    .describe(
      'References linking this conversation to records in an external helpdesk or CRM system. Populated for Fin Standalone workspaces synced from an external platform; an empty array otherwise. Sorted alphabetically by `type` and capped at 20 entries.',
    ),
  'monitor_evaluations?': type(ConversationMonitorEvaluationSchema)
    .array()
    .describe(
      'The latest QA monitor evaluation for each monitor that has evaluated this conversation, whatever its result. Only included when `include_monitors=true` is passed as a query parameter.',
    ),
  'scorecards?': type(ConversationScorecardSchema)
    .array()
    .describe(
      'QA scorecard results for this conversation. Only included when `include_scorecards=true` is passed as a query parameter.',
    ),
}).describe(
  'Conversations are how you can communicate with users in Intercom. They are created when a contact replies to an outbound message, or when one admin directly sends a message to a single contact.',
)

export type Conversation = typeof ConversationSchema.infer

export const ConversationDeletedSchema = type({
  'id?': type('string').describe('The unique identifier for the conversation.'),
  'object?': type("'conversation' | 'ticket'").describe(
    '`conversation`, or `ticket` when the deleted item is a ticket.',
  ),
  'deleted?': type('boolean').describe('Whether the conversation is deleted or not.'),
}).describe('deleted conversation object')

export type ConversationDeleted = typeof ConversationDeletedSchema.infer

export const DeletedConversationItemSchema = type({
  'type?': type('string').describe(
    "String representing the object's type. Always has the value `conversation`.",
  ),
  'id?': type('string').describe('The ID of the deleted conversation.'),
  'metrics_retained?': type('boolean').describe(
    'Whether reporting metrics are retained for this conversation ID',
  ),
  'deleted_at?': type('number.integer').describe('The time when the conversation was deleted.'),
}).describe(
  'A deleted conversation record containing its ID, metrics retained status and deletion timestamp.',
)

export type DeletedConversationItem = typeof DeletedConversationItemSchema.infer

export const CreateConversationStreamTokenRequestSchema = type({
  external_id: type('string').describe('The external ID of the contact to issue a token for.'),
})

export type CreateConversationStreamTokenRequest =
  typeof CreateConversationStreamTokenRequestSchema.infer

export const ConversationStreamTokenSchema = type({
  'type?': type("'conversation_stream_token'").describe(
    "String representing the object's type. Always has the value `conversation_stream_token`.",
  ),
  'expires_at?': type('number.integer').describe(
    'The time the token expires, as a UNIX timestamp.',
  ),
  'stream?': type({
    'provider?': type('string').describe('The realtime provider that delivers the stream.'),
    'url?': type('string').describe('The host to connect to.'),
    'channel?': type('string').describe('The channel to subscribe to.'),
    'token?': type('string').describe('The token to connect with.'),
  }).describe('What the client needs to connect to the stream.'),
  'links?': type({
    'self?': type({
      'href?': type('string').describe('The URL to request.'),
      'method?': type('string').describe('The HTTP method to use.'),
    }).describe('The request that issues a new token for the contact.'),
    'revoke?': type({
      'href?': type('string').describe('The URL to request.'),
      'method?': type('string').describe('The HTTP method to use.'),
    }).describe('The request that revokes every active token for the contact.'),
  }).describe('The requests you can make with this token.'),
}).describe(
  "A token that lets a contact's client subscribe to a realtime stream of their conversation events.",
)

export type ConversationStreamToken = typeof ConversationStreamTokenSchema.infer

export const DeletedConversationListSchema = type({
  'type?': type('string').describe(
    "String representing the object's type. Always has the value `conversations.list`.",
  ),
  'conversations?': type(DeletedConversationItemSchema)
    .array()
    .describe('The list of deleted conversation IDs.'),
  'total_count?': type('number.integer').describe('Total number of items available.'),
  'pages?': PagesLinkSchema,
}).describe('A paginated list of deleted conversation IDs.')

export type DeletedConversationList = typeof DeletedConversationListSchema.infer

export const ConversationListSchema = type({
  'type?': type("'conversation.list'").describe('Always conversation.list'),
  'conversations?': type(ConversationListItemSchema)
    .array()
    .describe('The list of conversation objects'),
  'total_count?': type('number.integer').describe('A count of the total number of objects.'),
  'pages?': CursorPagesSchema,
}).describe(
  'Conversations are how you can communicate with users in Intercom. They are created when a contact replies to an outbound message, or when one admin directly sends a message to a single contact.',
)

export type ConversationList = typeof ConversationListSchema.infer

export const RateConversationRequestSchema = type({
  intercom_user_id: type('string').describe(
    'The unique identifier for the contact the rating request was sent to.',
  ),
  rating: type('number.integer >= 1 & number.integer <= 5').describe('The rating, from 1 to 5.'),
  'remark?': type('string').describe('Free text from the contact to go with the rating.'),
})

export type RateConversationRequest = typeof RateConversationRequestSchema.infer

export const RatedConversationSchema = type({
  'type?': type("'conversation_rating'").describe(
    "String representing the object's type. Always has the value `conversation_rating`.",
  ),
  'conversation_id?': type('string').describe('The unique identifier for the conversation.'),
  'rating?': type('number.integer').describe('The rating, from 1 to 5.'),
  'remark?': type('string | null').describe('The free text left with the rating.'),
  'created_at?': type('number.integer').describe(
    'The time the rating request was created, as a UNIX timestamp.',
  ),
  'updated_at?': type('number.integer').describe(
    'The time the rating or remark last changed, as a UNIX timestamp.',
  ),
  'customer?': type({
    'type?': type("'user' | 'lead' | 'visitor'").describe('The type of contact.'),
    'id?': type('string').describe('The unique identifier for the contact.'),
  }).describe('The contact who answered.'),
  'teammate?': type({
    'type?': type("'admin' | 'bot' | 'workflow'").describe(
      '`admin` for a teammate, `bot` for Fin, or `workflow` for a workflow.',
    ),
    'id?': type('string').describe(
      'The unique identifier for the teammate, Fin or workflow. For a deleted workflow, this is the identifier recorded with the rating.',
    ),
  }).describe('Who was rated.'),
}).describe('The CSAT rating recorded on a conversation.')

export type RatedConversation = typeof RatedConversationSchema.infer

export const TicketRequestCustomAttributesSchema = type({
  '[string]': 'string | null | number | boolean | number.integer[] | string[]',
}).describe(
  'The attributes set on the ticket. When setting the default title and description attributes, the attribute keys that should be used are `_default_title_` and `_default_description_`. When setting ticket type attributes of the list attribute type, the key should be the attribute name and the value of the attribute should be the list item id, obtainable by [listing the ticket type](ref:get_ticket-types). For example, if the ticket type has an attribute called `priority` of type `list`, the key should be `priority` and the value of the attribute should be the guid of the list item (e.g. `de1825a0-0164-4070-8ca6-13e22462fa7e`). For a `files` attribute, pass an array of upload ids; for a `relationship` attribute, pass an array of related object ids as strings.',
)

export type TicketRequestCustomAttributes = typeof TicketRequestCustomAttributesSchema.infer

export const ConvertConversationToTicketRequestSchema = type({
  ticket_type_id: type('string').describe(
    'The ID of the type of ticket you want to convert the conversation to',
  ),
  'ticket_state_id?': type('string').describe(
    'The ID of the ticket state associated with the ticket type.',
  ),
  'attributes?': TicketRequestCustomAttributesSchema,
}).describe('You can convert a Conversation to a Ticket')

export type ConvertConversationToTicketRequest =
  typeof ConvertConversationToTicketRequestSchema.infer

export const ConvertVisitorRequestSchema = type({
  type: type('string').describe(
    'Represents the role of the Contact model. Accepts `lead` or `user`.',
  ),
  'user?': type('unknown | unknown | unknown').describe(
    'The unique identifiers retained after converting or merging. Required when `type` is `user`; not read when `type` is `lead`.',
  ),
  visitor: type('unknown | unknown').describe(
    'The unique identifiers to convert a single Visitor. One of `id` or `user_id` is required; an `email` on its own does not identify a visitor.',
  ),
}).describe('You can merge a Visitor to a Contact of role type lead or user.')

export type ConvertVisitorRequest = typeof ConvertVisitorRequestSchema.infer

export const CreateAudienceRequestSchema = type({
  name: type('string').describe('The name of the audience.'),
  'predicates?': type(PredicateSchema)
    .array()
    .describe('The predicates that define which contacts belong to the audience.'),
  'role_predicates?': type(PredicateSchema)
    .array()
    .describe(
      'Role-based predicates that further filter audience membership by contact role. Defaults to all three contact roles when omitted.',
    ),
}).describe('The request payload for creating an audience.')

export type CreateAudienceRequest = typeof CreateAudienceRequestSchema.infer

export const CreateArticleRequestSchema = type(
  type({
    'title?': type('string').describe(
      "The title of the article. For multilingual articles, this will be the title of the default language's content. Required unless a title is provided in `translated_content` under the workspace's default Help Center locale.",
    ),
    'description?': type('string').describe(
      "The description of the article. For multilingual articles, this will be the description of the default language's content.",
    ),
    'body?': type('string').describe(
      "The content of the article in HTML. For multilingual articles, this will be the body of the default language's content. Mutually exclusive with `body_markdown`.",
    ),
    'body_markdown?': type('string').describe(
      "The content of the article in markdown. For multilingual articles, this will be the body of the default language's content. An alternative to `body` — you can provide content as markdown instead of HTML. Mutually exclusive with `body`.",
    ),
    'author_id?': type('number.integer').describe(
      "The id of the author of the article. For multilingual articles, this will be the id of the author of the default language's content. Must be a teammate on the help center's workspace. Required unless an `author_id` is provided in `translated_content` under the workspace's default Help Center locale.",
    ),
    'state?': type("'published' | 'draft'").describe(
      "Whether the article will be `published` or will be a `draft`. Defaults to draft. For multilingual articles, this will be the state of the default language's content.",
    ),
    'parent_id?': type('number.integer').describe(
      "The id of the article's parent collection or section. An article without this field stands alone.",
    ),
    'parent_ids?': type('number.integer[]').describe(
      'The ids of the parent collections to place this article in. Send an empty array to leave the article without a collection. When provided, this takes precedence over `parent_id`.',
    ),
    'locale?': type('string').describe(
      "The locale of the article's default content, for example `en`. Defaults to the locale of the help center that the parent collection belongs to when `parent_id` is sent, and otherwise to the default Help Center locale. Must be a locale supported by the workspace's Help Center.",
    ),
    'translated_content?': ArticleTranslatedContentSchema.describe(
      "Content for other locales, keyed by locale code. Content for the article's default locale can also be given here instead of at the top level. If it is given in both places, the values must match.",
    ),
    'folder_id?': type('number.integer | null').describe(
      'The ID of the folder to place this article in, or null to leave it without a folder.',
    ),
    'audience_ids?': type('number.integer[] | null').describe(
      'The list of audience IDs to assign to this article for Fin AI Agent targeting. Sending a top-level `audience_ids` broadcasts the same set to every locale. For per-locale targeting, use `translated_content.<locale>.audience_ids` instead. Sending both top-level and per-locale in the same request causes top-level to win. Unknown audience IDs return a 404 error. No partial commit occurs.',
    ),
    'ai_chatbot_availability?': type('boolean').describe(
      "Whether the article should be available for AI Chatbot (Fin). For multilingual articles, this sets the default language's availability.",
    ),
    'ai_copilot_availability?': type('boolean').describe(
      "Whether the article should be available for AI Copilot. For multilingual articles, this sets the default language's availability.",
    ),
    'ai_sales_agent_availability?': type('boolean').describe(
      "Whether the article should be available for AI Sales Agent. For multilingual articles, this sets the default language's availability.",
    ),
    'scheduled_publish_at?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe(
        'ISO 8601 timestamp at which to schedule a future publish of the article. When set together with `state: "published"`, the article is scheduled instead of published immediately. Setting `null` cancels a pending publish schedule. Timestamps in the past or equal to the current time are rejected with 400 `parameter_invalid` — the value must be strictly in the future. Combining with `state: "draft"` returns 400 `parameter_invalid`. Sending in the same request as `scheduled_unpublish_at` returns 400 — only one pending schedule per article. Empty string returns 400 `parameter_invalid`.',
      ),
    'scheduled_unpublish_at?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe(
        'ISO 8601 timestamp at which to schedule a future unpublish of the article. The same request must also publish the article (`state: "published"`), otherwise it returns 400 `parameter_invalid`. The value must be strictly in the future; timestamps in the past or equal to the current time are rejected with 400 `parameter_invalid`. Setting `null` cancels a pending unpublish schedule. Sending in the same request as `scheduled_publish_at` returns 400 — only one pending schedule per article. Empty string returns 400 `parameter_invalid`.',
      ),
  }),
)
  .or('null')
  .describe('You can create an Article')

export type CreateArticleRequest = typeof CreateArticleRequestSchema.infer

export const CreateInternalArticleRequestSchema = type(
  type({
    title: type('string').describe('The title of the article.'),
    'body?': type('string').describe(
      'The content of the article in HTML. Mutually exclusive with `body_markdown`.',
    ),
    'body_markdown?': type('string').describe(
      'The content of the article in markdown. An alternative to `body` — you can provide content as markdown instead of HTML. Mutually exclusive with `body` and `json_blocks`.',
    ),
    'json_blocks?': type(type({}))
      .array()
      .describe(
        'The content of the article as a list of content blocks. Used only when `body` is not provided. Cannot be combined with `body_markdown`.',
      ),
    'locale?': type('string').describe('The locale of the article. Defaults to `en`.'),
    author_id: type('number.integer').describe('The id of the author of the article.'),
    owner_id: type('number.integer').describe('The id of the owner of the article.'),
    'folder_id?': type('number.integer | null').describe(
      'The ID of the folder to place this article in. Pass `null` to leave it without a folder.',
    ),
    'audience_ids?': type('number.integer[] | null').describe(
      'The list of audience IDs to target this internal article to for Fin AI Agent. Pass an empty array or omit the field for no audience targeting. Unknown audience IDs return a `404` error with no partial commit.',
    ),
    'ai_chatbot_availability?': type('boolean').describe(
      'Whether the internal article should be available for AI Chatbot (Fin). Defaults to false.',
    ),
    'ai_copilot_availability?': type('boolean').describe(
      'Whether the internal article should be available for AI Copilot. Defaults to false.',
    ),
    'ai_sales_agent_availability?': type('boolean').describe(
      'Whether the internal article should be available for AI Sales Agent. Defaults to false.',
    ),
  }),
)
  .or('null')
  .describe('You can create an Internal Article')

export type CreateInternalArticleRequest = typeof CreateInternalArticleRequestSchema.infer

export const CreateCollectionRequestSchema = type({
  'name?': type('string').describe(
    "The name of the collection. For multilingual collections, this will be the name of the default language's content. Required unless a name is provided in `translated_content` under the workspace's default Help Center locale.",
  ),
  'description?': type('string').describe(
    "The description of the collection. For multilingual collections, this will be the description of the default language's content.",
  ),
  'icon?': type('string').describe(
    'The icon of the collection, for example `book-bookmark`. Defaults to `book-bookmark`.',
  ),
  'translated_content?': type(GroupTranslatedContentSchema).or('null'),
  'parent_id?': type('string | null').describe(
    'The id of the parent collection. If `null` then it will be created as the first level collection.',
  ),
  'help_center_id?': type('number.integer | null').describe(
    'The id of the help center where the collection will be created. If `null` then it will be created in the default help center.',
  ),
}).describe('You can create a collection')

export type CreateCollectionRequest = typeof CreateCollectionRequestSchema.infer

export const CreateContactRequestSchema = type('unknown | unknown | unknown').describe(
  'Payload to create a contact',
)

export type CreateContactRequest = typeof CreateContactRequestSchema.infer

export const CreateContentImportSourceRequestSchema = type({
  sync_behavior: type("'api'").describe(
    'If you intend to create or update External Pages via the API, this should be set to `api`.',
  ),
  'status?': type("'active' | 'deactivated'").describe('The status of the content import source.'),
  url: type('string').describe(
    'The URL of the content import source. It must be an http or https URL whose host is a valid public domain name.',
  ),
  'audience_ids?': type('number.integer | number.integer[] | null').describe(
    'The unique identifiers for the audiences to associate with this content import source. Can be a single integer or an array of integers.',
  ),
}).describe('You can add an Content Import Source to your Fin Content Library.')

export type CreateContentImportSourceRequest = typeof CreateContentImportSourceRequestSchema.infer

export const CreateConversationRequestSchema = type({
  from: type({
    type: type("'lead' | 'user'").describe('The role associated to the contact - user or lead.'),
    'id?': type('string')
      .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'))
      .describe(
        'The identifier for the contact which is given by Intercom. Provide one of `id`, `user_id` or `email`. If you send more than one, `id` is used first, then `user_id`.',
      ),
    'user_id?': type('string').describe(
      'The external identifier you gave the user. Matches users only; for a lead, use `id` or `email`.',
    ),
    'email?': type('string').describe(
      "The contact's email. Matches a user or a lead, depending on `type`. Used only when `user_id` isn't sent. If several leads share the email and it's the only identifier sent, the request fails with `multiple_users`; use `id` instead.",
    ),
  }),
  body: type('string').describe('The content of the message. HTML is not supported.'),
  'subject?': type('string').describe(
    'The title of the email. Only applicable if the message type is email.',
  ),
  'attachment_urls?': type('string.url[]')
    .and(type('unknown[] <= 10'))
    .describe(
      'A list of image URLs that will be added as attachments. You can include up to 10 URLs.',
    ),
  'created_at?': type('number.integer').describe(
    'The time the conversation was created as a UTC Unix timestamp. If not provided, the current time will be used. This field is only recommneded for migrating past conversations from another source into Intercom.',
  ),
  'brand_id?': type('string').describe(
    'The unique identifier of the brand to associate with this conversation.',
  ),
}).describe(
  'Conversations are how you can communicate with users in Intercom. They are created when a contact replies to an outbound message, or when one admin directly sends a message to a single contact.',
)

export type CreateConversationRequest = typeof CreateConversationRequestSchema.infer

export const CreateDataAttributeRequestSchema = type(
  type({
    'data_type?': "'options'",
    options: type(type({ 'value?': 'string' }))
      .array()
      .describe(
        'Array of objects representing the options of the list, with `value` as the key and the option as the value. At least two options are required.',
      ),
  }),
)
  .or(type({ 'data_type?': "'string' | 'integer' | 'float' | 'boolean' | 'date'" }))
  .describe('')

export type CreateDataAttributeRequest = typeof CreateDataAttributeRequestSchema.infer

export const CreateDataEventRequestSchema = type('unknown | unknown | unknown').describe('')

export type CreateDataEventRequest = typeof CreateDataEventRequestSchema.infer

export const CreateDataEventSummariesRequestSchema = type('unknown | unknown | unknown').describe(
  'You can send a list of event summaries for a user. Each event summary should contain the event name, the time the event occurred, and the number of times the event occurred. The event name should be a past tense "verb-noun" combination, to improve readability, for example `updated-plan`.',
)

export type CreateDataEventSummariesRequest = typeof CreateDataEventSummariesRequestSchema.infer

export const CreateDataExportsRequestSchema = type({
  created_at_after: type('number.integer').describe(
    'The start date that you request data for. It must be formatted as a unix timestamp.',
  ),
  created_at_before: type('number.integer').describe(
    'The end date that you request data for. It must be formatted as a unix timestamp.',
  ),
}).describe('Request for creating a data export')

export type CreateDataExportsRequest = typeof CreateDataExportsRequestSchema.infer

export const CreateExternalPageRequestSchema = type({
  title: type('string').describe('The title of the external page.'),
  html: type('string').describe('The body of the external page in HTML.'),
  'url?': type('string').describe(
    'The URL of the external page. This will be used by Fin to link end users to the page it based its answer on. When a URL is not present, Fin will not reference the source.',
  ),
  'ai_agent_availability?': type('boolean').describe(
    'Whether the external page should be used to answer questions by AI Agent. Will not default when updating an existing external page.',
  ),
  'ai_copilot_availability?': type('boolean').describe(
    'Whether the external page should be used to answer questions by AI Copilot. Will not default when updating an existing external page.',
  ),
  'ai_sales_agent_availability?': type('boolean').describe(
    'Whether the external page should be used to answer questions by AI Sales Agent. Will not default when updating an existing external page.',
  ),
  locale: type('string').describe(
    'The language code of the external page, for example `en` or `fr`. It must be a language supported by the workspace.',
  ),
  source_id: type('number.integer').describe(
    'The unique identifier for the source of the external page which was given by Intercom. Every external page must be associated with a Content Import Source which represents the place it comes from and from which it inherits a default audience (configured in the UI). For a new source, make a POST request to the Content Import Source endpoint and an ID for the source will be returned in the response.',
  ),
  external_id: type('string').describe(
    'The identifier for the external page which was given by the source. Must be unique for the source.',
  ),
  'audience_ids?': type('number.integer[] | null').describe(
    'The list of audience IDs to target this external page to for Fin AI Agent. Omitting the field keeps the default audience inherited from the source. Pass `[]` to clear all audience memberships, including the inherited ones. If an external page already exists with the specified source_id and external_id, omitting the field leaves its audience memberships unchanged. Unknown audience IDs return a `404` error.',
  ),
}).describe('You can add an External Page to your Fin Content Library.')

export type CreateExternalPageRequest = typeof CreateExternalPageRequestSchema.infer

export const RecipientSchema = type({
  type: type("'user' | 'lead'").describe('The role associated to the contact - `user` or `lead`.'),
  id: type('string').describe('The identifier for the contact which is given by Intercom.'),
}).describe('A recipient of a message')

export type Recipient = typeof RecipientSchema.infer

export const CreateMessageRequestSchema = type('unknown | unknown | unknown | null').describe(
  'You can create a message',
)

export type CreateMessageRequest = typeof CreateMessageRequestSchema.infer

export const CreateOrUpdateCompanyRequestSchema = type(
  type({
    'name?': type('string').describe(
      'The name of the Company. Leading and trailing whitespace is removed.',
    ),
    'company_id?': type('string').describe(
      "The company id you have defined for the company. Can't be updated",
    ),
    'id?': type('string').describe(
      'An alternative name for `company_id`. Supply this or `company_id`.',
    ),
    'plan?': type('string').describe('The name of the plan you have associated with the company.'),
    'size?': type('number.integer').describe('The number of employees in this company.'),
    'website?': type('string').describe(
      "The URL for this company's website. Please note that the value specified here is not validated. Accepts any string.",
    ),
    'industry?': type('string').describe('The industry that this company operates in.'),
    'custom_attributes?': type({
      '[string]': 'string | null | number.integer | number | boolean',
    }).describe(
      "Values for custom attributes that already exist in your workspace. Each value can be a string, integer, number, boolean or null. Arrays and objects aren't accepted.",
    ),
    'remote_created_at?': type('number.integer').describe(
      'The time the company was created by you.',
    ),
    'update_last_request_at?': type('boolean').describe(
      "Set to true to update the company's last seen time to now.",
    ),
    'monthly_spend?': type('number.integer').describe(
      'How much revenue the company generates for your business. Floats are truncated to whole integers, so 155.98 is stored as 155. A value above 2147483647 (2**31-1) is stored as 0. 2147483647 itself, or a value of -2147483648 or below, returns a `422` error.',
    ),
  }),
)
  .or('null')
  .describe(
    'You can create or update a Company. Send either `company_id` or `id`; a request with neither returns a `400` error.',
  )

export type CreateOrUpdateCompanyRequest = typeof CreateOrUpdateCompanyRequestSchema.infer

export const UpdateCompanyRequestSchema = type(
  type({
    'name?': type('string').describe(
      'The name of the Company. Leading and trailing whitespace is removed.',
    ),
    'update_last_request_at?': type('boolean').describe(
      "Set to true to update the company's last seen time to now.",
    ),
    'plan?': type('string').describe('The name of the plan you have associated with the company.'),
    'size?': type('number.integer').describe('The number of employees in this company.'),
    'website?': type('string').describe(
      "The URL for this company's website. Please note that the value specified here is not validated. Accepts any string.",
    ),
    'industry?': type('string').describe('The industry that this company operates in.'),
    'custom_attributes?': type({
      '[string]': 'string | null | number.integer | number | boolean',
    }).describe(
      "Values for custom attributes that already exist in your workspace. Each value can be a string, integer, number, boolean or null. Arrays and objects aren't accepted.",
    ),
    'remote_created_at?': type('number.integer').describe(
      'The time the company was created by you.',
    ),
    'monthly_spend?': type('number.integer').describe(
      'How much revenue the company generates for your business. Floats are truncated to whole integers, so 155.98 is stored as 155. A value above 2147483647 (2**31-1) is stored as 0. 2147483647 itself, or a value of -2147483648 or below, returns a `422` error.',
    ),
  }),
)
  .or('null')
  .describe('You can update a Company')

export type UpdateCompanyRequest = typeof UpdateCompanyRequestSchema.infer

export const CreateOrUpdateCustomObjectInstanceRequestSchema = type({
  'external_id?': type('string').describe(
    'A unique identifier for the Custom Object instance in the external system it originated from. The value `reference_not_found` is reserved and is rejected with a `400`. Omitting this field creates a new instance on every request instead of updating an existing one.',
  ),
  'external_created_at?': type('number.integer | null').describe(
    'The time when the Custom Object instance was created in the external system it originated from. A value that cannot be read as a time is stored as `null` rather than rejected.',
  ),
  'external_updated_at?': type('number.integer | null').describe(
    'The time when the Custom Object instance was last updated in the external system it originated from. A value that cannot be read as a time is stored as `null` rather than rejected.',
  ),
  'custom_attributes?': type(
    type({ '[string]': 'string | null | number.integer | number | boolean | string[]' }),
  )
    .or('null')
    .describe(
      'The custom attributes which are set for the Custom Object instance.\n\nEach value must match the type of the attribute it is set on: a string, integer, number or boolean, a Unix timestamp or date string for a datetime attribute, or `null` to clear the attribute. A list attribute takes the label or id of one of its options; a value that matches no option clears the attribute rather than being rejected. A reference attribute takes the Intercom id of the record it points at, or an array of ids for a reference to several records; an id that matches no record is skipped.',
    ),
}).describe('Payload to create or update a Custom Object instance')

export type CreateOrUpdateCustomObjectInstanceRequest =
  typeof CreateOrUpdateCustomObjectInstanceRequestSchema.infer

export const CreateOrUpdateTagRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 191 || ctx.mustBe('at most 191 characters'))
    .describe(
      'The name of the tag, which will be created if not found, or the new name for the tag if this is an update request. Names are case insensitive and can be at most 191 characters long. Creating a tag with a longer name returns a 400. When updating by `id`, a longer name or one that another tag already has returns 200 with the new name, but the tag keeps its old name.',
    ),
  'id?': type('string').describe('The id of tag to updates.'),
  'ids_to_add?': type('string[]').describe(
    'The Intercom ids of the contacts or companies to apply the tag to. A contact id that does not exist returns a 404; a company id that does not exist is skipped. A 404 still leaves the tag created or renamed. The `users` and `companies` arrays in the response are always empty when this field is used.',
  ),
  'taggable_type?': type("'user' | 'company'").describe(
    'Whether the ids in `ids_to_add` are contacts or companies. Defaults to `user`.',
  ),
}).describe(
  'You can create or update an existing tag, and optionally apply it to a list of contact or company ids.',
)

export type CreateOrUpdateTagRequest = typeof CreateOrUpdateTagRequestSchema.infer

export const CreatePhoneSwitchRequestSchema = type(
  type({
    phone: type('string').describe(
      'Phone number in E.164 format, that will receive the SMS to continue the conversation in the Messenger.',
    ),
    'custom_attributes?': type({ '[string]': 'string | null | number | boolean' }).describe(
      "Custom attributes to add to the user or lead's custom data attributes. Values are strings. Numbers and booleans are converted to strings. An empty string, or any array or object value, returns a `422` error with the key `context`. A `null` value is ignored.",
    ),
    'body?': type('string').describe(
      "The text of the contact's first message. When you send it, a conversation is created straight away with this text as its first message.",
    ),
    'send_notification?': type('boolean').describe(
      'Whether to send the SMS with the link to the Messenger. When `false`, no SMS is sent.',
    ),
    'user_input_phone?': type('string | null').describe(
      'The phone number as the contact typed it, in national format. When sent with `country`, used in place of `phone` to read the number. `phone` is still required.',
    ),
    'country?': type('string | null').describe(
      'The two-letter country code used to read `user_input_phone`. When `country` is `US`, Intercom also looks up the carrier to detect landlines.',
    ),
  }),
)
  .or('null')
  .describe('You can create an phone switch')

export type CreatePhoneSwitchRequest = typeof CreatePhoneSwitchRequestSchema.infer

export const CreateTicketReplyWithCommentRequestSchema = type(ContactReplyTicketRequestSchema).or(
  AdminReplyTicketRequestSchema,
)

export type CreateTicketReplyWithCommentRequest =
  typeof CreateTicketReplyWithCommentRequestSchema.infer

export const CreateTicketRequestSchema = type({
  ticket_type_id: type('string').describe('The ID of the type of ticket you want to create'),
  'contacts?': type(
    type(
      type(
        type({
          id: type('string').describe('The identifier for the contact as given by Intercom.'),
        }),
      ).or(
        type({
          external_id: type('string').describe(
            'The external_id you have defined for the contact who is being added as a participant.',
          ),
        }),
      ),
    ).or(
      type({
        email: type('string').describe(
          'The email you have defined for the contact who is being added as a participant. If a contact with this email does not exist, one will be created.',
        ),
      }),
    ),
  )
    .array()
    .describe(
      'The list of contacts (users or leads) affected by this ticket. Currently only one is allowed. Required for Customer and Back-office ticket types, and optional for Tracker ticket types.',
    ),
  'conversation_to_link_id?': type('string').describe(
    'The ID of the conversation you want to link to the ticket. Here are the valid ways of linking two tickets:\n - conversation | back-office ticket\n - customer tickets | non-shared back-office ticket\n - conversation | tracker ticket\n - customer ticket | tracker ticket',
  ),
  'company_id?': type('string').describe(
    'The ID of the company that the ticket is associated with. The unique identifier for the company which is given by Intercom',
  ),
  'created_at?': type('number.integer').describe(
    'The time the ticket was created. If not provided, the current time will be used.',
  ),
  'ticket_attributes?': TicketRequestCustomAttributesSchema,
  'assignment?': type({
    'admin_assignee_id?': type('string').describe(
      'The ID of the admin to which the ticket is assigned. If not provided, the ticket will be unassigned.',
    ),
    'team_assignee_id?': type('string').describe(
      'The ID of the team to which the ticket is assigned. If not provided, the ticket will be unassigned.',
    ),
  }),
  'channel?': type("'email'").describe(
    'The channel for the ticket. Only supported for customer ticket types. Defaults to messenger if not provided.',
  ),
}).describe('You can create a Ticket')

export type CreateTicketRequest = typeof CreateTicketRequestSchema.infer

export const CreateTicketTypeAttributeRequestSchema = type({
  name: type('string').describe('The name of the ticket type attribute'),
  'description?': type('string').describe(
    'The description of the attribute presented to the teammate or contact',
  ),
  data_type: type(
    "'string' | 'list' | 'integer' | 'decimal' | 'boolean' | 'datetime' | 'files'",
  ).describe('The data type of the attribute'),
  'required_to_create?': type('boolean').describe(
    'Whether the attribute is required to be filled in when teammates are creating the ticket in Inbox.',
  ),
  'required_to_create_for_contacts?': type('boolean').describe(
    'Whether the attribute is required to be filled in when contacts are creating the ticket in Messenger.',
  ),
  'visible_on_create?': type('boolean').describe(
    'Whether the attribute is visible to teammates when creating a ticket in Inbox.',
  ),
  'visible_to_contacts?': type('boolean').describe(
    'Whether the attribute is visible to contacts when creating a ticket in Messenger.',
  ),
  'multiline?': type('boolean').describe(
    'Whether the attribute allows multiple lines of text (only applicable to string attributes)',
  ),
  'list_items?': type('string').describe(
    'A comma delimited list of items for the attribute value (only applicable to list attributes)',
  ),
  'allow_multiple_values?': type('boolean').describe(
    'Whether the attribute allows multiple files to be attached to it (only applicable to file attributes)',
  ),
}).describe('You can create a Ticket Type Attribute')

export type CreateTicketTypeAttributeRequest = typeof CreateTicketTypeAttributeRequestSchema.infer

export const CreateTicketTypeRequestSchema = type(
  type({
    name: type('string').describe('The name of the ticket type.'),
    'description?': type('string').describe('The description of the ticket type.'),
    category: type("'Customer' | 'Back-office' | 'Tracker'").describe(
      'Category of the Ticket Type.',
    ),
    'icon?': type('string').describe('The icon of the ticket type.'),
    'is_internal?': type('boolean').describe(
      'Whether the tickets associated with this ticket type are intended for internal use only or will be shared with customers. This is currently a limited attribute.',
    ),
  }),
)
  .or('null')
  .describe(
    'The request payload for creating a ticket type.\n  You can copy the `icon` property for your ticket type from [Twemoji Cheatsheet](https://twemoji-cheatsheet.vercel.app/)\n',
  )

export type CreateTicketTypeRequest = typeof CreateTicketTypeRequestSchema.infer

export const CallSchema = type({
  'type?': type('string').describe(
    "String representing the object's type. Always has the value `call`.",
  ),
  'id?': type('string').describe('The id of the call.'),
  'conversation_id?': type('string | null').describe(
    'The id of the conversation associated with the call, if any.',
  ),
  'admin_id?': type('string | null').describe(
    'The id of the admin associated with the call, if any.',
  ),
  'contact_id?': type('string | null').describe(
    'The id of the contact associated with the call, if any.',
  ),
  'state?': type('string').describe('The current state of the call.'),
  'initiated_at?': DatetimeSchema,
  'answered_at?': DatetimeSchema,
  'ended_at?': DatetimeSchema,
  'created_at?': DatetimeSchema,
  'updated_at?': DatetimeSchema,
  'recording_url?': type('string.url | null').describe(
    'API URL to download or redirect to the call recording if available.',
  ),
  'transcription_url?': type('string.url | null').describe(
    'API URL to download or redirect to the call transcript if available.',
  ),
  'call_type?': type('string').describe('The type of call.'),
  'direction?': type('string').describe('The direction of the call.'),
  'ended_reason?': type('string | null').describe('The reason for the call end, if applicable.'),
  'phone?': type('string | null').describe(
    'The phone number involved in the call, in E.164 format.',
  ),
  'fin_recording_url?': type('string.url | null').describe(
    'API URL to the AI Agent (Fin) call recording if available.',
  ),
  'fin_transcription_url?': type('string.url | null').describe(
    'API URL to the AI Agent (Fin) call transcript if available.',
  ),
  'duration?': type('number.integer | null').describe(
    "Total call duration in seconds from the caller's perspective. For inbound calls, measured from initiated to ended. For outbound calls, measured from answered to ended. Null until the call ends, and for outbound calls that were never answered.",
  ),
  'talk_time?': type('number.integer | null').describe(
    'Total time in seconds the agent and customer were connected.',
  ),
  'queue_time?': type('number.integer | null').describe(
    'Total time in seconds the caller waited in queue before connecting, when assigned to a team.',
  ),
  'hold_time?': type('number.integer | null').describe(
    'Total time in seconds the caller was placed on hold during the call.',
  ),
}).describe('Represents a phone call in Intercom')

export type Call = typeof CallSchema.infer

export const CallListSchema = type({
  'type?': type('string').describe(
    "String representing the object's type. Always has the value `list`.",
  ),
  'data?': type(CallSchema).array().describe('A list of calls.'),
  'total_count?': type('number.integer').describe('Total number of items available.'),
  'pages?': PagesLinkSchema,
}).describe('A paginated list of calls.')

export type CallList = typeof CallListSchema.infer

export const CallTranscriptTurnSchema = type({
  'start_time?': type('string | number').describe(
    'The start time of the turn, as a seconds offset from the start of the call. A string on calls transcribed by Amazon Transcribe, a number on Fin Voice calls.',
  ),
  'end_time?': type('string | number').describe(
    'The end time of the turn, as a seconds offset from the start of the call. A string on calls transcribed by Amazon Transcribe, a number on Fin Voice calls.',
  ),
  'speaker_label?': type('string').describe('The diarization label for the speaker.'),
  'speaker?': type('string').describe(
    'The diarization label for the speaker. Same value as `speaker_label`.',
  ),
  'content?': type('string').describe('The transcribed text spoken during this turn.'),
  'speaker_type?': type('string').describe(
    'The type of the speaker - either `admin` for a teammate or `user` for a contact. Absent on Fin Voice call transcripts and on calls transcribed before speaker attribution shipped, where only `speaker_label` identifies the speaker.',
  ),
  'speaker_id?': type('string').describe('The id of the teammate or contact who is the speaker.'),
  'article_sources?': type(
    type({
      'title?': type('string').describe('The title of the cited source.'),
      'entity_type?': type('number.integer').describe('The type of the cited entity.'),
      'entity_id?': type('string').describe('The id of the cited entity.'),
    }),
  )
    .array()
    .describe('Sources Fin cited during this turn. Only present on Fin Voice call transcripts.'),
  'triggered_guidance?': type(
    type({
      'match_type?': type('string').describe('How the rule was matched.'),
      'rule_id?': type('string').describe('The id of the matched guidance rule.'),
      'rule_text?': type('string').describe('The text of the matched guidance rule.'),
    }),
  )
    .array()
    .describe(
      'Guidance rules that Fin matched during this turn. Only present on Fin Voice call transcripts.',
    ),
}).describe('A single turn in a call transcript.')

export type CallTranscriptTurn = typeof CallTranscriptTurnSchema.infer

export const CustomAttributesRequestSchema = type({
  '[string]': type(
    type(type(type(type('string').or('number.integer')).or('number')).or('boolean')).or(
      DatetimeSchema,
    ),
  ).or(CustomObjectInstanceListSchema),
}).describe(
  'The custom attributes which are set on this object, as key-value pairs. For relationship attributes the value should be a list of custom object instance models. Only attributes a caller may set should be sent here — attributes Intercom generates are returned in responses only.',
)

export type CustomAttributesRequest = typeof CustomAttributesRequestSchema.infer

export const CustomObjectInstanceDeletedSchema = type({
  'object?': type('string').describe(
    'The unique identifier of the Custom Object type that defines the structure of the Custom Object instance.',
  ),
  'id?': type('string').describe(
    'The Intercom defined id representing the Custom Object instance.',
  ),
  'deleted?': type('boolean').describe('Whether the Custom Object instance is deleted or not.'),
}).describe('deleted custom object instance object')

export type CustomObjectInstanceDeleted = typeof CustomObjectInstanceDeletedSchema.infer

export const CustomObjectInstanceNotFoundSchema = type({
  found: type('boolean').describe('Always `false`. Only present on this response.'),
  'id?': type('string | null').describe(
    'The requested id, echoed back. Null when looked up by `external_id`.',
  ),
  'external_id?': type('string | null').describe(
    'The requested external_id, echoed back. Null when looked up by `id`.',
  ),
  'type?': type('string').describe('The identifier of the custom object type that was queried.'),
  'custom_attributes?': type({}).describe('Always an empty object.'),
  'external_created_at?': 'number.integer | null',
  'external_updated_at?': 'number.integer | null',
  'created_at?': 'number.integer | null',
  'updated_at?': 'number.integer | null',
}).describe(
  'Returned with HTTP 200 (not 404) when the custom object type exists but no instance matches the requested id or external_id.',
)

export type CustomObjectInstanceNotFound = typeof CustomObjectInstanceNotFoundSchema.infer

export const CustomObjectInstancesPaginatedListSchema = type({
  'type?': type("'list'").describe('The type of the object - `list`.'),
  'pages?': PagesLinkSchema,
  'total_count?': type('number.integer').describe(
    'A count of the total number of custom object instances.',
  ),
  'data?': type(CustomObjectInstanceSchema)
    .array()
    .describe('An array of Custom Object Instance objects.'),
}).describe('A paginated list of custom object instances.')

export type CustomObjectInstancesPaginatedList =
  typeof CustomObjectInstancesPaginatedListSchema.infer

export const DataAttributeSchema = type({
  'type?': type("'data_attribute'").describe('Value is `data_attribute`.'),
  'id?': type('number.integer').describe(
    'The unique identifier for the data attribute which is given by Intercom. Only available for custom attributes.',
  ),
  'model?': type("'contact' | 'company'").describe(
    'Value is `contact` for user/lead attributes and `company` for company attributes.',
  ),
  'name?': type('string').describe('Name of the attribute.'),
  'full_name?': type('string').describe(
    "Full name of the attribute. Should match the name unless it's a nested attribute. We can split full_name on `.` to access nested user object values.",
  ),
  'label?': type('string').describe('Readable name of the attribute (i.e. name you see in the UI)'),
  'description?': type('string').describe('Readable description of the attribute.'),
  'data_type?': type(
    "'string' | 'integer' | 'float' | 'boolean' | 'date' | 'datetime' | 'relationship'",
  ).describe(
    'The data type of the attribute. A list attribute created with the `options` data type is returned as `string`, with its choices in `options`. `relationship` is a reference to a custom object.',
  ),
  'options?': type('string[]').describe('List of predefined options for attribute value.'),
  'api_writable?': type('boolean').describe('Can this attribute be updated through API'),
  'messenger_writable?': type('boolean').describe('Can this attribute be updated by the Messenger'),
  'ui_writable?': type('boolean').describe('Can this attribute be updated in the UI'),
  'custom?': type('boolean').describe('Set to true if this is a CDA'),
  'archived?': type('boolean').describe('Is this attribute archived. (Only applicable to CDAs)'),
  'created_at?': type('number.integer').describe(
    'The time the attribute was created as a UTC Unix timestamp',
  ),
  'updated_at?': type('number.integer').describe(
    'The time the attribute was last updated as a UTC Unix timestamp',
  ),
  'admin_id?': type('string').describe(
    'Teammate who created the attribute. Only applicable to CDAs',
  ),
}).describe(
  'Data Attributes are metadata used to describe your contact and company models. These include standard and custom attributes. By using the data attributes endpoint, you can get the global list of attributes for your workspace, as well as create and archive custom attributes.',
)

export type DataAttribute = typeof DataAttributeSchema.infer

export const DataAttributeListSchema = type({
  'type?': type("'list'").describe('The type of the object'),
  'data?': type(DataAttributeSchema).array().describe('A list of data attributes'),
}).describe('A list of all data attributes belonging to a workspace for contacts or companies.')

export type DataAttributeList = typeof DataAttributeListSchema.infer

export const ConversationAttributeBaseSchema = type({
  'type?': type("'conversation_attribute'").describe('Value is `conversation_attribute`.'),
  'id?': type('number.integer').describe('The unique identifier for the conversation attribute.'),
  'name?': type('string').describe('Name of the attribute.'),
  'description?': type('string').describe('Readable description of the attribute.'),
  'data_type?': type(
    "'string' | 'integer' | 'list' | 'decimal' | 'boolean' | 'datetime' | 'relationship' | 'files'",
  ).describe(
    'The data type of the attribute. Allowed types: string, integer, list, decimal, boolean, datetime, relationship, files.',
  ),
  'required?': type('boolean').describe('Whether this attribute is required.'),
  'visible_to_team_ids?': type('string[]').describe(
    'Team IDs that can see this attribute. Empty array means all teams.',
  ),
  'archived?': type('boolean').describe('Whether this attribute is archived.'),
  'created_at?': type('number.integer').describe(
    'The time the attribute was created as a UTC Unix timestamp.',
  ),
  'updated_at?': type('number.integer').describe(
    'The time the attribute was last updated as a UTC Unix timestamp.',
  ),
  'admin_id?': type('string | null').describe(
    "ID of the admin who created the attribute, or `null` if there isn't one.",
  ),
})

export type ConversationAttributeBase = typeof ConversationAttributeBaseSchema.infer

export const ConversationAttributeStringTypeSchema = type(ConversationAttributeBaseSchema).and(
  type({
    'data_type?': "'string'",
    'multiline?': type('boolean').describe('Whether this string attribute is multiline.'),
  }),
)

export type ConversationAttributeStringType = typeof ConversationAttributeStringTypeSchema.infer

export const ConversationAttributeIntegerTypeSchema = type(ConversationAttributeBaseSchema).and(
  type({ 'data_type?': "'integer'" }),
)

export type ConversationAttributeIntegerType = typeof ConversationAttributeIntegerTypeSchema.infer

export const ConversationAttributeOptionSchema = type({
  'id?': type('string').describe(
    'The unique UUID identifier for this option. Use this value as `option_id` in the options management endpoints.',
  ),
  'label?': type('string').describe('The display label for the option.'),
  'archived?': type('boolean').describe('Whether this option is archived (soft-deleted).'),
}).describe('A single option on a list-type conversation attribute.')

export type ConversationAttributeOption = typeof ConversationAttributeOptionSchema.infer

export const ConversationAttributeListTypeSchema = type(ConversationAttributeBaseSchema).and(
  type({
    'data_type?': "'list'",
    'options?': type(ConversationAttributeOptionSchema)
      .array()
      .describe(
        'Predefined options for this attribute. Each option has a unique UUID used to identify it in the options management endpoints.',
      ),
  }),
)

export type ConversationAttributeListType = typeof ConversationAttributeListTypeSchema.infer

export const ConversationAttributeDecimalTypeSchema = type(ConversationAttributeBaseSchema).and(
  type({ 'data_type?': "'decimal'" }),
)

export type ConversationAttributeDecimalType = typeof ConversationAttributeDecimalTypeSchema.infer

export const ConversationAttributeBooleanTypeSchema = type(ConversationAttributeBaseSchema).and(
  type({ 'data_type?': "'boolean'" }),
)

export type ConversationAttributeBooleanType = typeof ConversationAttributeBooleanTypeSchema.infer

export const ConversationAttributeDatetimeTypeSchema = type(ConversationAttributeBaseSchema).and(
  type({ 'data_type?': "'datetime'" }),
)

export type ConversationAttributeDatetimeType = typeof ConversationAttributeDatetimeTypeSchema.infer

export const ConversationAttributeRelationshipTypeSchema = type(
  ConversationAttributeBaseSchema,
).and(
  type({
    'data_type?': "'relationship'",
    'reference?': type({
      'type?': type("'one' | 'many'").describe(
        'The cardinality of the relationship: `one` or `many`.',
      ),
      'object_type_id?': type('string').describe('The ID of the related custom object type.'),
    }).describe('Reference configuration for related objects.'),
  }),
)

export type ConversationAttributeRelationshipType =
  typeof ConversationAttributeRelationshipTypeSchema.infer

export const ConversationAttributeFilesTypeSchema = type(ConversationAttributeBaseSchema).and(
  type({ 'data_type?': "'files'" }),
)

export type ConversationAttributeFilesType = typeof ConversationAttributeFilesTypeSchema.infer

export const ConversationAttributeSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(type(ConversationAttributeStringTypeSchema).and({ data_type: "'string'" })).or(
              type(ConversationAttributeIntegerTypeSchema).and({ data_type: "'integer'" }),
            ),
          ).or(type(ConversationAttributeListTypeSchema).and({ data_type: "'list'" })),
        ).or(type(ConversationAttributeDecimalTypeSchema).and({ data_type: "'decimal'" })),
      ).or(type(ConversationAttributeBooleanTypeSchema).and({ data_type: "'boolean'" })),
    ).or(type(ConversationAttributeDatetimeTypeSchema).and({ data_type: "'datetime'" })),
  ).or(type(ConversationAttributeRelationshipTypeSchema).and({ data_type: "'relationship'" })),
)
  .or(type(ConversationAttributeFilesTypeSchema).and({ data_type: "'files'" }))
  .describe(
    'Conversation Attributes represent custom metadata fields for conversations. They support type-specific properties: strings (multiline), lists (options), and relationships (reference).',
  )

export type ConversationAttribute = typeof ConversationAttributeSchema.infer

export const ConversationAttributeListSchema = type({
  'type?': type("'list'").describe('The type of the object.'),
  'data?': type(ConversationAttributeSchema).array().describe('A list of conversation attributes.'),
}).describe('A list of all conversation attributes belonging to a workspace.')

export type ConversationAttributeList = typeof ConversationAttributeListSchema.infer

export const CreateConversationAttributeOptionRequestSchema = type({
  label: type('string').describe('The label for the new option.'),
}).describe('Payload for adding a new option to a list-type conversation attribute.')

export type CreateConversationAttributeOptionRequest =
  typeof CreateConversationAttributeOptionRequestSchema.infer

export const UpdateConversationAttributeOptionRequestSchema = type({
  label: type('string').describe('The updated label for the option.'),
}).describe('Payload for renaming a list option on a conversation attribute.')

export type UpdateConversationAttributeOptionRequest =
  typeof UpdateConversationAttributeOptionRequestSchema.infer

export const CreateConversationAttributeRequestBaseSchema = type({
  name: type('string').describe('Name of the attribute.'),
  'description?': type('string').describe('Readable description of the attribute.'),
  data_type: type(
    "'string' | 'integer' | 'list' | 'decimal' | 'boolean' | 'datetime' | 'relationship' | 'files'",
  ).describe(
    'The data type of the attribute. Allowed types: string, integer, list, decimal, boolean, datetime, relationship, files.',
  ),
  'required?': type('boolean').describe('Whether this attribute is required.'),
  'visible_to_team_ids?': type('string[]').describe(
    'Team IDs that can see this attribute. Empty array means all teams.',
  ),
})

export type CreateConversationAttributeRequestBase =
  typeof CreateConversationAttributeRequestBaseSchema.infer

export const CreateConversationAttributeStringRequestSchema = type(
  CreateConversationAttributeRequestBaseSchema,
).and(
  type({
    'data_type?': "'string'",
    'multiline?': type('boolean').describe('Whether this string attribute is multiline.'),
  }),
)

export type CreateConversationAttributeStringRequest =
  typeof CreateConversationAttributeStringRequestSchema.infer

export const CreateConversationAttributeIntegerRequestSchema = type(
  CreateConversationAttributeRequestBaseSchema,
).and(type({ 'data_type?': "'integer'" }))

export type CreateConversationAttributeIntegerRequest =
  typeof CreateConversationAttributeIntegerRequestSchema.infer

export const CreateConversationAttributeListRequestSchema = type(
  CreateConversationAttributeRequestBaseSchema,
).and(
  type({
    'data_type?': "'list'",
    options: type(type(CreateConversationAttributeOptionRequestSchema).array())
      .and(type('unknown[] >= 2'))
      .describe(
        'Initial options for this list attribute. Each option must have a `label`. A list attribute needs at least 2 options.',
      ),
  }),
)

export type CreateConversationAttributeListRequest =
  typeof CreateConversationAttributeListRequestSchema.infer

export const CreateConversationAttributeDecimalRequestSchema = type(
  CreateConversationAttributeRequestBaseSchema,
).and(type({ 'data_type?': "'decimal'" }))

export type CreateConversationAttributeDecimalRequest =
  typeof CreateConversationAttributeDecimalRequestSchema.infer

export const CreateConversationAttributeBooleanRequestSchema = type(
  CreateConversationAttributeRequestBaseSchema,
).and(type({ 'data_type?': "'boolean'" }))

export type CreateConversationAttributeBooleanRequest =
  typeof CreateConversationAttributeBooleanRequestSchema.infer

export const CreateConversationAttributeDatetimeRequestSchema = type(
  CreateConversationAttributeRequestBaseSchema,
).and(type({ 'data_type?': "'datetime'" }))

export type CreateConversationAttributeDatetimeRequest =
  typeof CreateConversationAttributeDatetimeRequestSchema.infer

export const CreateConversationAttributeRelationshipRequestSchema = type(
  CreateConversationAttributeRequestBaseSchema,
).and(
  type({
    'data_type?': "'relationship'",
    reference: type({
      type: type("'one' | 'many'").describe(
        'The cardinality of the relationship: `one` or `many`.',
      ),
      object_type_id: type('string').describe(
        'The ID of the related custom object type. It must match an existing custom object type.',
      ),
    }).describe('Reference configuration for related objects.'),
  }),
)

export type CreateConversationAttributeRelationshipRequest =
  typeof CreateConversationAttributeRelationshipRequestSchema.infer

export const CreateConversationAttributeFilesRequestSchema = type(
  CreateConversationAttributeRequestBaseSchema,
).and(type({ 'data_type?': "'files'" }))

export type CreateConversationAttributeFilesRequest =
  typeof CreateConversationAttributeFilesRequestSchema.infer

export const CreateConversationAttributeRequestSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(CreateConversationAttributeStringRequestSchema).and({ data_type: "'string'" }),
            ).or(
              type(CreateConversationAttributeIntegerRequestSchema).and({ data_type: "'integer'" }),
            ),
          ).or(type(CreateConversationAttributeListRequestSchema).and({ data_type: "'list'" })),
        ).or(type(CreateConversationAttributeDecimalRequestSchema).and({ data_type: "'decimal'" })),
      ).or(type(CreateConversationAttributeBooleanRequestSchema).and({ data_type: "'boolean'" })),
    ).or(type(CreateConversationAttributeDatetimeRequestSchema).and({ data_type: "'datetime'" })),
  ).or(
    type(CreateConversationAttributeRelationshipRequestSchema).and({ data_type: "'relationship'" }),
  ),
)
  .or(type(CreateConversationAttributeFilesRequestSchema).and({ data_type: "'files'" }))
  .describe('Payload for creating a new conversation attribute.')

export type CreateConversationAttributeRequest =
  typeof CreateConversationAttributeRequestSchema.infer

export const UpdateConversationAttributeRequestSchema = type({
  'name?': type('string').describe('Name of the attribute.'),
  'description?': type('string').describe('Readable description of the attribute.'),
  'multiline?': type('boolean').describe(
    '(String data type only) Whether this string attribute is multiline.',
  ),
  'required?': type('boolean').describe('Whether this attribute is required.'),
  'visible_to_team_ids?': type('string[]').describe(
    'Team IDs that can see this attribute. Empty array means all teams.',
  ),
  'reference?': type({
    type: type("'one' | 'many'").describe('The cardinality of the relationship: `one` or `many`.'),
    'object_type_id?': type('string').describe('The ID of the related custom object type.'),
  }).describe('(Relationship data type only) Reference configuration for related objects.'),
}).describe('Payload for updating a conversation attribute.')

export type UpdateConversationAttributeRequest =
  typeof UpdateConversationAttributeRequestSchema.infer

export const CreateDataConnectorRequestSchema = type({
  name: type('string').describe('The name of the data connector.'),
  'description?': type('string').describe('A description of what this data connector does.'),
  'internal_description?': type('string').describe(
    'The internal description of the data connector. If omitted, it is an empty string.',
  ),
  'http_method?': type("'get' | 'post' | 'put' | 'delete' | 'patch'").describe(
    'The HTTP method used when calling the external API.',
  ),
  'url?': type('string').describe(
    'The URL of the external API endpoint. Supports template variables like `{{order_id}}`.',
  ),
  'body?': type('string').describe('The request body template. Supports template variables.'),
  'direct_fin_usage?': type('boolean').describe(
    'Whether the connector is used directly by Fin (true) or only in workflows (false). Defaults to false.',
  ),
  'audiences?': type("'leads' | 'users' | 'visitors'")
    .array()
    .describe('The user types this connector is available for.'),
  'headers?': type(
    type({
      name: type('string').describe('The header name.'),
      value: type('string').describe('The header value. Supports template variables.'),
    }),
  )
    .array()
    .describe(
      "HTTP headers to include in the request. Don't put credentials such as API keys here: header values are recorded unmasked in the connector's execution logs, except `Authorization`, which is always masked. Attach an authentication token with `token_ids` instead; its value is masked in execution logs.\n",
    ),
  'data_inputs?': type(
    type({
      name: type('string').describe('The parameter name.'),
      type: type("'string' | 'integer' | 'decimal' | 'boolean'").describe('The parameter type.'),
      description: type('string').describe('A description of the parameter.'),
      required: type('boolean').describe('Whether the parameter is required.'),
      'default_value?': type('string').describe(
        'The default value for the parameter. Defaults to an empty string if omitted.',
      ),
    }),
  )
    .array()
    .describe('Input parameters accepted by the connector.'),
  'customer_authentication?': type('boolean').describe(
    'Whether the connector requires customer authentication before executing. Defaults to false.',
  ),
  'bypass_authentication?': type('boolean').describe(
    'Whether authentication is bypassed entirely (public endpoint). Defaults to false.',
  ),
  'enforce_auth?': type('boolean').describe(
    'Whether authentication is enforced. On workspaces where this is supported, it takes precedence over `customer_authentication` and `bypass_authentication` when sent together, and setting it to false disables OTP.',
  ),
  'validate_missing_attributes?': type('boolean').describe(
    'Whether to validate that all required data inputs have values before executing.',
  ),
  'mock_response?': type({}).describe(
    'A sample JSON response from the external API. Auto-generates `response_fields` and sets `configuration_response_type` to `mock_response_type`.',
  ),
  'token_ids?': type('string[]').describe(
    'IDs of authentication tokens to attach to this data connector.',
  ),
}).describe('You can create a data connector by providing the required parameters.')

export type CreateDataConnectorRequest = typeof CreateDataConnectorRequestSchema.infer

export const UpdateDataConnectorRequestSchema = type({
  'name?': type('string').describe('The name of the data connector.'),
  'description?': type('string').describe('A description of what this data connector does.'),
  'internal_description?': type('string').describe(
    "The internal description of the data connector. If omitted, it keeps its current value, unless the connector has no internal description yet, in which case it is set to the connector's `description`.",
  ),
  'state?': type("'draft' | 'live'").describe('The desired state of the connector.'),
  'http_method?': type("'get' | 'post' | 'put' | 'delete' | 'patch'").describe(
    'The HTTP method used by the data connector.',
  ),
  'url?': type('string').describe(
    'The URL of the external API endpoint. Supports template variables like `{{order_id}}`.',
  ),
  'body?': type('string').describe('The request body template. Supports template variables.'),
  'direct_fin_usage?': type('boolean').describe('Whether this connector is used directly by Fin.'),
  'audiences?': type("'leads' | 'users' | 'visitors'")
    .array()
    .describe('The audience types this connector targets.'),
  'headers?': type(
    type({
      name: type('string').describe('The header name.'),
      value: type('string').describe('The header value. Supports template variables.'),
    }),
  )
    .array()
    .describe(
      "HTTP headers to include in the request. Don't put credentials such as API keys here: header values are recorded unmasked in the connector's execution logs, except `Authorization`, which is always masked. Attach an authentication token with `token_ids` instead; its value is masked in execution logs.\n",
    ),
  'data_inputs?': type(
    type({
      name: type('string').describe('The name of the input parameter.'),
      type: type("'string' | 'integer' | 'decimal' | 'boolean'").describe(
        'The data type of the input.',
      ),
      description: type('string').describe(
        'A description of the input parameter. Required for each input.',
      ),
      required: type('boolean').describe('Whether this input is required.'),
      'default_value?': type('string').describe('The default value for this input, if any.'),
    }),
  )
    .array()
    .describe(
      'The input parameters accepted by this data connector. Replaces all existing inputs.',
    ),
  'customer_authentication?': type('boolean').describe(
    'Whether OTP authentication is enabled for this connector.',
  ),
  'bypass_authentication?': type('boolean').describe(
    'Whether authentication is bypassed for this connector.',
  ),
  'enforce_auth?': type('boolean').describe(
    'Whether authentication is enforced. On workspaces where this is supported, it takes precedence over `customer_authentication` and `bypass_authentication` when sent together, and setting it to false disables OTP.',
  ),
  'validate_missing_attributes?': type('boolean').describe(
    'Whether to validate missing attributes before execution.',
  ),
  'mock_response?': type({}).describe(
    'A sample JSON response from the external API. Auto-generates `response_fields` and sets `configuration_response_type` to `mock_response_type`.',
  ),
  'token_ids?': type('string[]').describe(
    'IDs of authentication tokens to attach to this data connector. An empty array removes all tokens.',
  ),
}).describe(
  "Update an existing data connector. All fields are optional — only provided fields will be updated. Set `state` to `live` or `draft` to change the connector's state.\n",
)

export type UpdateDataConnectorRequest = typeof UpdateDataConnectorRequestSchema.infer

export const DataConnectorSchema = type({
  'type?': type("'data_connector'").describe('The type of object - `data_connector`.'),
  'id?': type('string').describe('The unique identifier for the data connector.'),
  'name?': type('string').describe('The name of the data connector.'),
  'description?': type('string | null').describe('A description of what this data connector does.'),
  'internal_description?': type('string').describe(
    'The internal description of the data connector.',
  ),
  'state?': type("'draft' | 'live'").describe('The current state of the data connector.'),
  'http_method?': type("'get' | 'post' | 'put' | 'delete' | 'patch'").describe(
    'The HTTP method used by the data connector.',
  ),
  'enforce_auth?': type('boolean').describe(
    'Whether authentication is enforced for this connector.',
  ),
  'direct_fin_usage?': type('boolean').describe(
    'Whether this data connector is assigned to Fin for direct usage.',
  ),
  'created_by_admin_id?': type('string').describe(
    'The ID of the admin who created this data connector.',
  ),
  'updated_by_admin_id?': type('string').describe(
    'The ID of the admin who last updated this data connector.',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the data connector was created.'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the data connector was last updated.'),
  'execution_results_url?': type('string').describe(
    'The URL path to fetch execution results for this connector.',
  ),
}).describe(
  'A data connector allows you to make HTTP requests to external APIs from Intercom workflows and AI agents.\n',
)

export type DataConnector = typeof DataConnectorSchema.infer

export const DataConnectorDetailSchema = type({
  'type?': type("'data_connector'").describe('The type of object - `data_connector`.'),
  'id?': type('string').describe('The unique identifier for the data connector.'),
  'name?': type('string').describe('The name of the data connector.'),
  'description?': type('string | null').describe('A description of what this data connector does.'),
  'internal_description?': type('string').describe(
    'The internal description of the data connector.',
  ),
  'state?': type("'draft' | 'live'").describe('The current state of the data connector.'),
  'url?': type('string | null').describe(
    'The URL of the external API endpoint. Supports template variables like `{{order_id}}`.',
  ),
  'body?': type('string').describe('The request body template. Supports template variables.'),
  'headers?': type(
    type({
      'name?': type('string').describe('The header name.'),
      'value?': type('string').describe('Always `"****"` in responses.'),
    }),
  )
    .array()
    .describe(
      'HTTP headers for the request. Header values are always redacted as `"****"` in responses.',
    ),
  'http_method?': type("'get' | 'post' | 'put' | 'delete' | 'patch'").describe(
    'The HTTP method used by the data connector.',
  ),
  'direct_fin_usage?': type('boolean').describe('Whether this connector is used directly by Fin.'),
  'audiences?': type("'users' | 'leads' | 'visitors'")
    .array()
    .describe('The audience types this connector targets.'),
  'execution_type?': type("'server_side' | 'client_side'").describe('How the connector executes.'),
  'configuration_response_type?': type("'test_response_type' | 'mock_response_type'").describe(
    'The expected response format from the connector.',
  ),
  'data_transformation_type?': type(
    "'full_access' | 'redacted_access' | 'code_block_transformation'",
  ).describe('The type of data transformation applied to the response.'),
  'transform_code_block?': type({
    'code?': type('string').describe(
      "The source code of the transform code block. The API response body is available as `inputs['data']`. The code must `return` the transformed value.",
    ),
    'language?': type('string').describe(
      'The programming language of the transform code block. Currently always `python`.',
    ),
  }).describe(
    "The code block used to transform the connector's response. Present only when `data_transformation_type` is\n`code_block_transformation` and a code block exists; otherwise omitted.\n",
  ),
  'client_function_name?': type('string | null').describe(
    'The name of the client-side function, if applicable.',
  ),
  'client_function_timeout_ms?': type('number.integer | null').describe(
    'Timeout in milliseconds for the client function, if applicable.',
  ),
  'data_inputs?': type(
    type({
      'name?': type('string').describe('The name of the input parameter.'),
      'type?': type("'string' | 'integer' | 'decimal' | 'boolean'").describe(
        'The data type of the input.',
      ),
      'description?': type('string | null').describe('A description of the input parameter.'),
      'required?': type('boolean').describe('Whether this input is required.'),
      'default_value?': type('string').describe('The default value for this input, if any.'),
    }),
  )
    .array()
    .describe('The input parameters accepted by this data connector.'),
  'response_fields?': type(
    type({
      'path?': type('string').describe('The JSON path of the response field.'),
      'type?': type(
        "'unknown' | 'string' | 'integer' | 'decimal' | 'datetime' | 'boolean'",
      ).describe('The data type of the response field.'),
      'example_value?': type('unknown | null').describe('An example value for this field.'),
      'redacted?': type('boolean').describe('Whether this field is redacted in logs.'),
    }),
  )
    .array()
    .describe('The fields returned in the connector response.'),
  'object_mappings?': type(
    type({
      'response_object_path?': 'string',
      'intercom_object_type?': "'conversation' | 'user'",
      'attribute_mappings?': type(
        type({
          'response_attribute_path?': 'string',
          'intercom_attribute_identifier?': 'string',
          'mapping_type?': "'primitive_mapping' | 'context_mapping'",
        }),
      ).array(),
      'reference_mappings?': type(
        type({
          'intercom_object_type?': "'conversation' | 'user'",
          'intercom_attribute_identifier?': 'string',
        }),
      ).array(),
    }),
  )
    .array()
    .describe('Mappings from connector response objects to Intercom objects.'),
  'token_ids?': type('string[]').describe(
    'IDs of authentication tokens associated with this connector.',
  ),
  'customer_authentication?': type('boolean').describe(
    'Whether OTP authentication is enabled for this connector.',
  ),
  'bypass_authentication?': type('boolean').describe(
    'Whether authentication is bypassed for this connector.',
  ),
  'enforce_auth?': type('boolean').describe(
    'Whether authentication is enforced for this connector.',
  ),
  'validate_missing_attributes?': type('boolean | null').describe(
    'Whether to validate missing attributes before execution.',
  ),
  'created_by_admin_id?': type('string | null').describe(
    'The ID of the admin who created this connector.',
  ),
  'updated_by_admin_id?': type('string | null').describe(
    'The ID of the admin who last updated this connector.',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the data connector was created.'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the data connector was last updated.'),
  'execution_results_url?': type('string').describe(
    'The URL path to fetch execution results for this connector.',
  ),
}).describe(
  'Full detail view of a data connector, returned by `GET /data_connectors/{id}`, `POST /data_connectors`, and `PATCH /data_connectors/{id}`.\nIncludes configuration, data inputs, response fields, and object mappings.\n',
)

export type DataConnectorDetail = typeof DataConnectorDetailSchema.infer

export const DataConnectorExecutionResultSchema = type({
  'type?': type("'data_connector.execution'").describe(
    'The type of object - `data_connector.execution`.',
  ),
  'id?': type('string').describe('The unique identifier for the execution result.'),
  'data_connector_id?': type('string').describe(
    'The unique identifier of the data connector that produced this result.',
  ),
  'success?': type('boolean').describe('Whether the execution was successful.'),
  'http_status?': type('number.integer | null').describe(
    'The HTTP status code returned by the external API.',
  ),
  'http_method?': type("'get' | 'post' | 'put' | 'delete' | 'patch'").describe(
    'The HTTP method used for the request.',
  ),
  'error_type?': type(
    "'request_configuration_error' | 'faraday_error' | '3rd_party_error' | 'response_mapping_error' | 'token_refresh_error' | 'fin_action_response_formatting_error' | 'fin_action_identity_verification_error' | 'email_verification_error' | 'non_fin_standalone_action_identity_verification_error' | 'request_validation_error' | 'client_side_action_error' | 'code_block_transformation_error' | 'otp_preview_not_supported_error'",
  )
    .or('null')
    .describe('The type of error that occurred, if any.'),
  'error_message?': type('string | null').describe(
    'A human-readable error message. Any http or https URLs in it are redacted the same way as `request_url`; the rest of the message is returned as is.',
  ),
  'execution_time_ms?': type('number.integer | null').describe(
    'The execution time in milliseconds.',
  ),
  'source_type?': type(
    "'custom_bot' | 'inbound_custom_bot' | 'button_custom_bot' | 'answer' | 'workflow' | 'saved_reply' | 'triggerable_custom_bot' | 'inbox' | 'fin' | 'synthetic_test' | null",
  ).describe('The type of source that triggered this execution.'),
  'source_id?': type('string | null').describe(
    'The identifier of the source that triggered this execution.',
  ),
  'conversation_id?': type('string | null').describe(
    'The conversation associated with this execution, if any.',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the execution occurred.'),
  'request_url?': type('string | null').describe(
    'The request URL. Query parameters, userinfo, and fragments are redacted. For some hosts that put credentials in the path, the path is removed too. A suffix such as ` [query params redacted]` or ` [credentials redacted]` is appended when anything is redacted, and a URL that cannot be parsed becomes `[invalid URL redacted]`.',
  ),
  'request_body?': type('string | null').describe('The request body sent to the external API.'),
  'response_body?': type('string | null').describe('The response body from the external API.'),
  'raw_response_body?': type('string | null').describe('The raw (unmapped) response body.'),
}).describe('An execution result from a data connector HTTP request.')

export type DataConnectorExecutionResult = typeof DataConnectorExecutionResultSchema.infer

export const DataConnectorExecutionResultListSchema = type({
  'type?': type("'list'").describe('The type of object - `list`.'),
  'data?': type(DataConnectorExecutionResultSchema)
    .array()
    .describe('An array of execution result objects.'),
  'pages?': type({
    'type?': "'pages'",
    'per_page?': type('number.integer').describe('The number of results per page.'),
    'next?': type(
      type({
        'starting_after?': type('string').describe('The cursor value to use for the next page.'),
      }),
    )
      .or('null')
      .describe('Cursor for the next page of results.'),
  }).describe('Pagination information.'),
}).describe('A paginated list of data connector execution results.')

export type DataConnectorExecutionResultList = typeof DataConnectorExecutionResultListSchema.infer

export const DataConnectorListSchema = type({
  'type?': type("'list'").describe('The type of object - `list`.'),
  'data?': type(DataConnectorSchema).array().describe('An array of data connector objects.'),
  'pages?': type({
    'type?': "'pages'",
    'per_page?': type('number.integer').describe('The number of results per page.'),
    'next?': type(
      type({
        'starting_after?': type('string').describe('The cursor value to use for the next page.'),
      }),
    )
      .or('null')
      .describe('Cursor for the next page of results.'),
  }).describe('Pagination information.'),
}).describe('A paginated list of data connectors.')

export type DataConnectorList = typeof DataConnectorListSchema.infer

export const DataConnectorVersionSchema = type({
  'type?': type("'data_connector_version'").describe(
    'The type of object - `data_connector_version`.',
  ),
  'status?': type("'live' | 'paused' | 'draft' | 'previously_live'").describe(
    'The status of this version today.',
  ),
  'note?': type('string | null').describe('A note describing this version, if one has been set.'),
  'author?': type(
    type({
      'id?': type('number.integer').describe('The unique identifier of the teammate.'),
      'name?': type('string').describe('The name of the teammate.'),
    }),
  )
    .or('null')
    .describe('The teammate who created this version.'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time this version was created.'),
  'entity_version_id?': type('number.integer').describe(
    'The identifier of this version. Use it as `version_id` when retrieving or updating a version.',
  ),
  'definition?': type(
    type({
      'name?': type('string').describe('The name of the data connector.'),
      'description?': type('string | null').describe(
        'A description of what this data connector does.',
      ),
      'internal_description?': type('string | null').describe(
        'The internal description of the data connector.',
      ),
      'state?': type('string').describe('The state of the data connector at this version.'),
      'url?': type('string | null').describe(
        'The URL of the external API endpoint. Supports template variables like `{{order_id}}`.',
      ),
      'body?': type('string | null').describe(
        'The request body template. Supports template variables.',
      ),
      'headers?': type(
        type({
          'name?': 'string',
          'value?': type('string').describe('Always `"****"` in responses.'),
        }),
      )
        .array()
        .describe('HTTP headers for the request. Header values are always redacted as `"****"`.'),
      'http_method?': type('string').describe('The HTTP method used by the data connector.'),
      'direct_fin_usage?': type('boolean').describe(
        'Whether this connector is used directly by Fin.',
      ),
      'audiences?': type('string[]').describe('The audience types this connector targets.'),
      'execution_type?': type('string | null').describe(
        'How the connector executes, for example `server_side` or `client_side`.',
      ),
      'configuration_response_type?': type('string | null').describe(
        'The expected response format from the connector.',
      ),
      'data_transformation_type?': type('string | null').describe(
        'The type of data transformation applied to the response.',
      ),
      'client_function_name?': type('string | null').describe(
        'The name of the client-side function, if applicable.',
      ),
      'client_function_timeout_ms?': type('number.integer | null').describe(
        'Timeout in milliseconds for the client function, if applicable.',
      ),
      'data_inputs?': type(
        type({
          'name?': 'string',
          'type?': 'string',
          'description?': 'string | null',
          'required?': 'boolean',
          'default_value?': 'unknown',
        }),
      )
        .array()
        .describe('The input parameters accepted by this data connector.'),
      'response_fields?': type(
        type({
          'path?': 'string',
          'type?': 'string',
          'example_value?': 'unknown',
          'redacted?': 'boolean',
        }),
      )
        .array()
        .describe('The fields returned in the connector response.'),
      'object_mappings?': type(
        type({
          'response_object_path?': 'string',
          'intercom_object_type?': 'string',
          'attribute_mappings?': type(
            type({
              'response_attribute_path?': 'string',
              'intercom_attribute_identifier?': 'string',
              'mapping_type?': 'string',
            }),
          ).array(),
          'reference_mappings?': type(
            type({ 'intercom_object_type?': 'string', 'intercom_attribute_identifier?': 'string' }),
          ).array(),
        }),
      )
        .array()
        .describe('Mappings from connector response objects to Intercom objects.'),
      'token_ids?': type('string[]').describe(
        'IDs of authentication tokens associated with this connector.',
      ),
      'customer_authentication?': type('boolean').describe(
        'Whether OTP authentication is enabled for this connector.',
      ),
      'bypass_authentication?': type('boolean').describe(
        'Whether authentication is bypassed for this connector.',
      ),
      'enforce_auth?': type('boolean | null').describe(
        'Whether authentication is enforced for this connector.',
      ),
      'validate_missing_attributes?': type('boolean | null').describe(
        'Whether to validate missing attributes before execution.',
      ),
    }),
  )
    .or('null')
    .describe(
      "The data connector's configuration at this version. `null` if the snapshot is no longer available. Mirrors the response of [Retrieve a data connector](/docs/references/rest-api/api.intercom.io/data-connectors/retrievedataconnector), without `id`, `type`, `created_by_admin_id`, `updated_by_admin_id`, `created_at`, `updated_at`, `execution_results_url` and `transform_code_block`.",
    ),
}).describe(
  "A point-in-time snapshot of a data connector's configuration, with the version's status and an optional note.",
)

export type DataConnectorVersion = typeof DataConnectorVersionSchema.infer

export const DataConnectorVersionListSchema = type({
  'type?': type("'list'").describe('The type of object - `list`.'),
  'data?': type(DataConnectorVersionSchema)
    .array()
    .describe('An array of data connector version objects.'),
  'pages?': type({
    'type?': "'pages'",
    'per_page?': type('number.integer').describe('The number of results per page.'),
    'next?': type({
      'starting_after?': type('string').describe('The cursor value to use for the next page.'),
    }).describe('Cursor for the next page of results.'),
  }).describe('Pagination information. `next` is omitted on the last page.'),
}).describe('A paginated list of data connector versions, newest first.')

export type DataConnectorVersionList = typeof DataConnectorVersionListSchema.infer

export const UpdateDataConnectorVersionRequestSchema = type({
  note: type('string | null').describe(
    'The new note for the version. Sending `null`, an empty string, or a whitespace-only string clears the note.',
  ),
}).describe('Payload for updating a data connector version.')

export type UpdateDataConnectorVersionRequest = typeof UpdateDataConnectorVersionRequestSchema.infer

export const DeletedDataConnectorObjectSchema = type({
  'id?': type('string').describe('The unique identifier for the data connector.'),
  'object?': type("'data_connector'").describe('The type of object which was deleted.'),
  'deleted?': type('boolean').describe('Whether the data connector was deleted successfully.'),
}).describe('Response returned when a data connector is deleted.')

export type DeletedDataConnectorObject = typeof DeletedDataConnectorObjectSchema.infer

export const DataEventSchema = type({
  'type?': type("'event'").describe('The type of the object'),
  event_name: type('string').describe(
    "The name of the event that occurred. This is presented to your App's admins when filtering and creating segments - a good event name is typically a past tense 'verb-noun' combination, to improve readability, for example `updated-plan`.",
  ),
  created_at: type('number.integer').describe(
    'The time the event occurred as a UTC Unix timestamp',
  ),
  'user_id?': type('string').describe('Your identifier for the user.'),
  'id?': type('string').describe('Your identifier for a lead or a user.'),
  'intercom_user_id?': type('string').describe('The Intercom identifier for the user.'),
  'email?': type('string').describe(
    'An email address for your user. An email should only be used where your application uses email to uniquely identify users.',
  ),
  'metadata?': type({
    '[string]': type(type(type(type('string').or('number.integer')).or('number')).or('boolean')).or(
      type({}),
    ),
  }).describe('Optional metadata about the event. Values keep the type they were sent with.'),
}).describe('Data events are used to notify Intercom of changes to your data.')

export type DataEvent = typeof DataEventSchema.infer

export const DataEventListSchema = type({
  'type?': type("'event.list'").describe('The type of the object'),
  'events?': type(DataEventSchema).array().describe('A list of data events'),
  'pages?': type({ 'next?': 'string', 'since?': 'string' }).describe('Pagination'),
}).describe('This will return a list of data events for the App.')

export type DataEventList = typeof DataEventListSchema.infer

export const DataEventSummaryItemSchema = type(
  type({
    'name?': type('string').describe('The name of the event'),
    'first?': type('string').describe('The first time the event was sent'),
    'last?': type('string').describe('The last time the event was sent'),
    'count?': type('number.integer').describe('The number of times the event was sent'),
    'description?': type('string').describe('The description of the event'),
  }),
)
  .or('null')
  .describe('This will return a summary of a data event for the App.')

export type DataEventSummaryItem = typeof DataEventSummaryItemSchema.infer

export const DataEventSummarySchema = type({
  'type?': type("'event.summary'").describe('The type of the object'),
  'email?': type('string').describe('The email address of the user'),
  'intercom_user_id?': type('string').describe('The Intercom user ID of the user'),
  'user_id?': type('string').describe('The user ID of the user'),
  'events?': type(DataEventSummaryItemSchema).array().describe('A summary of data events'),
}).describe('This will return a summary of data events for the App.')

export type DataEventSummary = typeof DataEventSummarySchema.infer

export const DataExportSchema = type({
  'job_identifier?': type('string').describe('The identifier for your job.'),
  'status?': type(
    "'pending' | 'in_progress' | 'failed' | 'completed' | 'no_data' | 'canceled'",
  ).describe('The current state of your job.'),
  'download_expires_at?': type('string').describe(
    'The time after which you will not be able to access the data, as a Unix timestamp. It is one week from the time the job was created. Empty until the job completes.',
  ),
  'download_url?': type('string').describe(
    'The location where you can download your data. Empty until the job completes.',
  ),
}).describe(
  'The data export API is used to export message delivery and engagement statistics for outbound content (Emails, Posts, Custom Bots, Surveys, Tours, Series, and more) sent in a given timeframe. The exported data includes who received each message, when they received it, and how they engaged with it (opens, clicks, replies, completions, dismissals, unsubscribes, and bounces).',
)

export type DataExport = typeof DataExportSchema.infer

export const DataExportCsvSchema = type({
  'user_id?': type('string').describe('The user_id of the user who was sent the message.'),
  'user_external_id?': type('string').describe(
    'The external_user_id of the user who was sent the message',
  ),
  'company_id?': type('string').describe(
    'The company ID of the user in relation to the message that was sent. Will return -1 if no company is present.',
  ),
  'email?': type('string').describe('The users email who was sent the message.'),
  'name?': type('string').describe('The full name of the user receiving the message'),
  'ruleset_id?': type('string').describe('The id of the message.'),
  'content_id?': type('string').describe(
    'The specific content that was received. In an A/B test each version has its own Content ID.',
  ),
  'content_type?': type('string').describe('Email, Chat, Post etc.'),
  'content_title?': type('string').describe(
    'The title of the content you see in your Intercom workspace.',
  ),
  'ruleset_version_id?': type('string').describe(
    'As you edit content we record new versions. This ID can help you determine which version of a piece of content that was received.',
  ),
  'receipt_id?': type('string').describe(
    'ID for this receipt. Will be included with any related stats in other files to identify this specific delivery of a message.',
  ),
  'received_at?': type('number.integer').describe('Timestamp for when the receipt was recorded.'),
  'series_id?': type('string').describe(
    'The id of the series that this content is part of. Will return -1 if not part of a series.',
  ),
  'series_title?': type('string').describe('The title of the series that this content is part of.'),
  'node_id?': type('string').describe(
    'The id of the series node that this ruleset is associated with. Each block in a series has a corresponding node_id.',
  ),
  'first_reply?': type('number.integer').describe(
    "The first time a user replied to this message if the content was able to receive replies. Only events within the export job's requested date range are counted.",
  ),
  'first_completion?': type('number.integer').describe(
    "The first time a user completed this message if the content was able to be completed e.g. Tours, Surveys. Only events within the export job's requested date range are counted.",
  ),
  'first_series_completion?': type('number.integer').describe(
    "The first time the series this message was a part of was completed by the user. Only events within the export job's requested date range are counted.",
  ),
  'first_series_disengagement?': type('number.integer').describe(
    "The first time the series this message was a part of was disengaged by the user. Only events within the export job's requested date range are counted.",
  ),
  'first_series_exit?': type('number.integer').describe(
    "The first time the series this message was a part of was exited by the user. Only events within the export job's requested date range are counted.",
  ),
  'first_goal_success?': type('number.integer').describe(
    "The first time the user met this messages associated goal if one exists. Only events within the export job's requested date range are counted.",
  ),
  'first_open?': type('number.integer').describe(
    "The first time the user opened this message. Only events within the export job's requested date range are counted.",
  ),
  'first_click?': type('number.integer').describe(
    "The first time the series the user clicked on a link within this message. Only events within the export job's requested date range are counted.",
  ),
  'first_dismisall?': type('number.integer').describe(
    "The first time the series the user dismissed this message. Only events within the export job's requested date range are counted.",
  ),
  'first_unsubscribe?': type('number.integer').describe(
    "The first time the user unsubscribed from this message. Only events within the export job's requested date range are counted.",
  ),
  'first_hard_bounce?': type('number.integer').describe(
    "The first time this message hard bounced for this user. Only events within the export job's requested date range are counted.",
  ),
}).describe('A CSV output file')

export type DataExportCsv = typeof DataExportCsvSchema.infer

export const DeletedArticleObjectSchema = type({
  'id?': type('string').describe(
    'The unique identifier for the article which you provided in the URL.',
  ),
  'object?': type("'article'").describe('The type of object which was deleted. - article'),
  'deleted?': type('boolean').describe('Whether the article was deleted successfully or not.'),
}).describe('Response returned when an object is deleted')

export type DeletedArticleObject = typeof DeletedArticleObjectSchema.infer

export const DeletedInternalArticleObjectSchema = type({
  'id?': type('string').describe(
    'The unique identifier for the internal article which you provided in the URL.',
  ),
  'object?': type("'internal_article'").describe(
    'The type of object which was deleted. - internal_article',
  ),
  'deleted?': type('boolean').describe(
    'Whether the internal article was deleted successfully or not.',
  ),
}).describe('Response returned when an object is deleted')

export type DeletedInternalArticleObject = typeof DeletedInternalArticleObjectSchema.infer

export const DeletedCollectionObjectSchema = type({
  'id?': type('string').describe(
    'The unique identifier for the collection which you provided in the URL.',
  ),
  'object?': type("'collection'").describe('The type of object which was deleted. - `collection`'),
  'deleted?': type('boolean').describe('Whether the collection was deleted successfully or not.'),
}).describe('Response returned when an object is deleted')

export type DeletedCollectionObject = typeof DeletedCollectionObjectSchema.infer

export const DeletedCompanyObjectSchema = type({
  'id?': type('string').describe(
    'The unique identifier for the company which is given by Intercom.',
  ),
  'object?': type("'company'").describe('The type of object which was deleted. - `company`'),
  'deleted?': type('boolean').describe(
    'Always `true`. The contacts are detached after the response is sent.',
  ),
}).describe('Response returned when an object is deleted')

export type DeletedCompanyObject = typeof DeletedCompanyObjectSchema.infer

export const DeletedObjectSchema = type({
  'id?': type('string').describe(
    'The unique identifier for the news item which you provided in the URL.',
  ),
  'object?': type("'news-item'").describe('The type of object which was deleted - news-item.'),
  'deleted?': type('boolean').describe('Whether the news item was deleted successfully or not.'),
}).describe('Response returned when an object is deleted')

export type DeletedObject = typeof DeletedObjectSchema.infer

export const DeletedNoteObjectSchema = type({
  'id?': type('string').describe(
    'The unique identifier for the note which you provided in the URL.',
  ),
  'type?': type("'note'").describe('The type of object which was deleted. - `note`'),
  'deleted?': type('boolean').describe('Whether the note was deleted successfully or not.'),
}).describe('Response returned when an object is deleted')

export type DeletedNoteObject = typeof DeletedNoteObjectSchema.infer

export const DetachContactFromConversationRequestSchema = type({
  admin_id: type('string').describe('The `id` of the admin who is performing the action.'),
})

export type DetachContactFromConversationRequest =
  typeof DetachContactFromConversationRequestSchema.infer

export const EmailSettingSchema = type({
  'type?': type('string').describe('The type of object'),
  'id?': type('string').describe('Unique email setting identifier'),
  'email?': type('string').describe('Full sender email address'),
  'verified?': type('boolean').describe('Whether the email address has been verified'),
  'domain?': type('string').describe('Domain portion of the email address'),
  'brand_id?': type('string').describe('Associated brand identifier'),
  'forwarding_enabled?': type('boolean').describe('Whether email forwarding is active'),
  'forwarded_email_last_received_at?': type('number.integer | null').describe(
    'Unix timestamp of last forwarded email received (null if never)',
  ),
  'created_at?': type('number.integer').describe('Unix timestamp of creation'),
  'updated_at?': type('number.integer').describe('Unix timestamp of last modification'),
}).describe('Represents a sender email address configuration')

export type EmailSetting = typeof EmailSettingSchema.infer

export const EmailListSchema = type({
  'type?': type('string').describe('The type of object'),
  'data?': type(EmailSettingSchema).array(),
}).describe('A list of email settings')

export type EmailList = typeof EmailListSchema.infer

export const ErrorSchema = type({
  type: type('string').describe('The type is error.list'),
  'request_id?': type('string.uuid | null').describe(''),
  errors: type(
    type({
      code: type('string | number.integer').describe(
        'A string indicating the kind of error, used to further qualify the HTTP response code. A few request validation errors send an HTTP status code as an integer here instead, for example `422`.',
      ),
      'message?': type('string | null').describe(
        'Optional. Human readable description of the error.',
      ),
      'data?': type('unknown | null').describe(
        'Optional. Extra detail about the error, for example `required_permissions` on a 403 `action_forbidden` error.',
      ),
    }),
  )
    .array()
    .describe('An array of one or more error objects'),
}).describe(
  'The API will return an Error List for a failed request, which will contain one or more Error objects.',
)

export type Error = typeof ErrorSchema.infer

export const ExternalPageSchema = type({
  type: type("'external_page'").describe('Always external_page'),
  id: type('string').describe(
    'The unique identifier for the external page which is given by Intercom.',
  ),
  title: type('string').describe('The title of the external page.'),
  html: type('string').describe('The body of the external page in HTML.'),
  'url?': type('string').describe(
    'The URL of the external page. This will be used by Fin to link end users to the page it based its answer on.',
  ),
  ai_agent_availability: type('boolean').describe(
    'Whether the external page should be used to answer questions by AI Agent.',
  ),
  ai_copilot_availability: type('boolean').describe(
    'Whether the external page should be used to answer questions by AI Copilot.',
  ),
  'ai_sales_agent_availability?': type('boolean').describe(
    'Whether the external page should be used to answer questions by AI Sales Agent.',
  ),
  'fin_availability?': type('boolean').describe(
    'Deprecated. Use ai_agent_availability and ai_copilot_availability instead.',
  ),
  locale: type('string').describe(
    'The language code of the external page, for example `en` or `fr`.',
  ),
  source_id: type('number.integer').describe(
    'The unique identifier for the source of the external page which was given by Intercom. Every external page must be associated with a Content Import Source which represents the place it comes from and from which it inherits a default audience (configured in the UI). For a new source, make a POST request to the Content Import Source endpoint and an ID for the source will be returned in the response.',
  ),
  external_id: type('string').describe(
    'The identifier for the external page which was given by the source. Must be unique for the source.',
  ),
  'audience_ids?': type('number.integer[]').describe(
    'The list of audience IDs that this external page is targeted to for Fin AI Agent. Empty when the external page has no audience targeting.',
  ),
  created_at: type('number.integer').describe('The time when the external page was created.'),
  updated_at: type('number.integer').describe('The time when the external page was last updated.'),
  last_ingested_at: type('number.integer').describe(
    'The time when the external page was last ingested.',
  ),
  'tags?': TagsSchema.describe('The tags applied to the external page.'),
}).describe('External pages that you have added to your Fin Content Library.')

export type ExternalPage = typeof ExternalPageSchema.infer

export const ExternalPagesListSchema = type({
  'type?': type("'list'").describe('The type of the object - `list`.'),
  'pages?': PagesLinkSchema,
  'total_count?': type('number.integer').describe('A count of the total number of external pages.'),
  'data?': type(ExternalPageSchema).array().describe('An array of External Page objects'),
}).describe('This will return a list of external pages for the App.')

export type ExternalPagesList = typeof ExternalPagesListSchema.infer

export const FinAgentMessageSchema = type({
  author: type("'user' | 'agent' | 'fin'").describe(
    'The author that created the message. In `conversation_metadata.history`, only `user` and `agent` are accepted.',
  ),
  body: type('string').describe(
    "The body of the message. Accepts both plain text and HTML format.\nFor the message you send to Fin, this is the user's message. For an `agent` item in `conversation_metadata.history`, it is the agent's message.\nFin's response is returned in the format set by `response_format` (HTML by default).\n",
  ),
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The timestamp when the message was created.\nUsed to deduplicate messages sent within a 5 minute window.\nIdeally should include milliseconds for higher precision.\nSend `timestamp` or `timestamp_ms`; at least one is required. If you send both, `timestamp_ms` is used.\nOn the top-level `message`, sending neither fails with a 422 error (`message: timestamp_ms is required`). In `conversation_metadata.history`, an item with neither causes the whole history to be ignored.\n',
  ),
  'timestamp_ms?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The timestamp when the message was created, with millisecond precision.\nAccepted in place of `timestamp` when you send a message, and also present in webhook event responses (fin_replied). At least one of `timestamp` or `timestamp_ms` is required.\n',
  ),
}).describe('A message exchanged within a Fin Agent conversation.')

export type FinAgentMessage = typeof FinAgentMessageSchema.infer

export const FinAgentUserSchema = type({
  id: type('string').describe(
    'The ID of the user. This value will be used to uniquely identify the user\nduring a conversation with Fin. Maps to the user_id field on the Intercom User object.\n',
  ),
  'name?': type('string').describe('The name of the user.'),
  'email?': type('string.email').describe('The email of the user.'),
  'attributes?': type('unknown').describe(
    'A hash of attributes associated with the user.\nAttributes can be used by Fin to target content and responses.\nLimit to 10 attributes.\n',
  ),
}).describe('A user object representing the user in a Fin Agent conversation.')

export type FinAgentUser = typeof FinAgentUserSchema.infer

export const FinAgentAttachmentSchema = type({
  type: type("'url' | 'file'").describe('The type of attachment.'),
  'url?': type('string.url').describe(
    "The URL of the attachment. Required when type is 'url'. Must be publicly accessible.",
  ),
  'name?': type('string').describe("The name of the file. Required when type is 'file'."),
  'content_type?': type('string').describe(
    "The MIME type of the file. Required when type is 'file'.",
  ),
  'data?': type('string').describe("Base64-encoded file data. Required when type is 'file'."),
}).describe(
  'An attachment object representing a file or URL attachment included with a message.\nAttachments can be used to provide additional context to Fin.\nMaximum of 10 attachments per request.\n',
)

export type FinAgentAttachment = typeof FinAgentAttachmentSchema.infer

export const FinAgentConversationMetadataSchema = type({
  'history?': type(type(FinAgentMessageSchema).array())
    .and(type('unknown[] <= 10'))
    .describe(
      'An array of previous messages in the conversation before Fin is initialized.\nThis data provides context to Fin and helps generate a better answer.\nLimit to the last 10 messages.\nOnly `user` and `agent` authors are accepted. If any item is invalid, for example it has no `timestamp` or `timestamp_ms`, or has another author, the whole history is ignored.\n',
    ),
  'attributes?': type('unknown').describe(
    'A hash of attributes associated with the conversation.\nThese attributes can be used by Fin to provide more contextual responses.\nLimit to 20 attributes.\n',
  ),
}).describe('Metadata about the conversation, including history and attributes.')

export type FinAgentConversationMetadata = typeof FinAgentConversationMetadataSchema.infer

export const FinAgentAttributeErrorsSchema = type({
  'user?': type({
    'attributes?': type({ '[string]': 'string' }).describe(
      'Map of user attribute names to error messages.',
    ),
  }).describe('User-related attribute errors.'),
  'conversation?': type({
    'attributes?': type({ '[string]': 'string' }).describe(
      'Map of conversation attribute names to error messages.',
    ),
  }).describe('Conversation-related attribute errors.'),
}).describe('Contains error details if any user or conversation attribute updates failed.')

export type FinAgentAttributeErrors = typeof FinAgentAttributeErrorsSchema.infer

export const FinAgentStatusUpdatedEventSchema = type({
  event_name: type("'fin_status_updated'").describe('The name of the event.'),
  conversation_id: type('string').describe('The ID of the conversation.'),
  user_id: type('string').describe('The ID of the user.'),
  status: type(
    "'thinking' | 'awaiting_user_reply' | 'escalated' | 'resolved' | 'complete'",
  ).describe(
    "Fin's current status.\n- thinking: Fin has started running a procedure. Not sent on every turn\n- awaiting_user_reply: Fin has finished replying and is waiting for the user to respond\n- escalated: The conversation has been escalated to a human\n- resolved: The user's query has been resolved\n- complete: Fin has completed its workflow. When CSAT is enabled a csat_requested event may follow\n",
  ),
  'reason?': type('string').describe(
    'Optional. A human-readable explanation of why the conversation was escalated.\nOnly present when status is \'escalated\'.\n\nWhen you escalate deterministically with `/fin/escalate`, the reason is always\n"Escalation requested via API".\n\nThe following reasons apply to Fin-decided escalations when Fin owns the\nconversation (`/fin/start`, `/fin/procedures/{procedure_id}/run`, and\n`/fin/reply` on a conversation that was started that way). `/fin/ask` can\nreport any of them, because escalation rules still apply and the conversation\ncan still be routed to a team or finish without resolution. On an Ask,\n"Escalation requested by user" normally only follows an escalation rule match.\n- "Escalation requested by user"\n- "Escalation rule: {rule_name}"\n- "Escalation rule matched"\n- "Routed to team"\n- "Conversation finished without resolution"\n\n"Escalation requested by user" is sent whenever Fin decides to hand over, not\nonly when the user asks for a human, for example on a procedure handoff or a\ncustom answer handover. It also follows an escalation rule match, as a second\n`escalated` event after the rule\'s reason. While a procedure is running, every\nescalation Fin decides on reports it.\n',
  ),
  created_at_ms: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp the event was created at, with millisecond precision.'),
}).describe(
  "Event fired when Fin's status changes during a conversation.\nDelivered via webhooks. Fin will report its status to the client via this event.\n",
)

export type FinAgentStatusUpdatedEvent = typeof FinAgentStatusUpdatedEventSchema.infer

export const FinAgentRepliedEventSchema = type({
  event_name: type("'fin_replied'").describe('The name of the event.'),
  conversation_id: type('string').describe('The ID of the conversation.'),
  user_id: type('string').describe('The ID of the user.'),
  message: type({
    'id?': type('string').describe('A unique identifier for this message.'),
    author: type("'fin'").describe("The author of the message (always 'fin' for this event)."),
    body: type('string').describe(
      "The body of Fin's response, in the format given by `format` (HTML by default).",
    ),
    'format?': type("'html' | 'markdown'").describe(
      'Present only when the request set `response_format` to `markdown`. `markdown` when Fin converted the reply to Markdown, or `html` if it could not convert the reply and sent HTML instead. When absent, `body` is HTML.',
    ),
    timestamp_ms: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The timestamp the message was created at, with millisecond precision.'),
    'sources?': type(
      type({
        title: type('string').describe('The title of the source.'),
        type: type("'article' | 'external'").describe(
          'Whether the source is an Intercom article or external content.',
        ),
        url: type('string').describe('The URL of the source.'),
      }),
    )
      .array()
      .describe(
        'The content sources Fin used to generate this reply, in the same order as the\n[n] citation markers in the body. Present only when Fin cited content.\n',
      ),
  }).describe("Fin's answer to the user's query."),
  status: type("'replying' | 'awaiting_user_reply' | 'complete'").describe(
    "Fin's current status.\n- replying: Intermediate reply part; more parts may follow\n- awaiting_user_reply: Legacy status; instead use the fin_status_updated event with 'awaiting_user_reply', which fires once Fin's reply is done\n- complete: Fin's reply is final and no user reply is expected. Sent for one-shot Ask replies only\n",
  ),
  created_at_ms: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp the event was created at, with millisecond precision.'),
}).describe(
  "Event fired when Fin replies to a user.\nDelivered via webhooks. The content of the response will be contained in the message object.\nIntermediate replies have status 'replying'; a separate fin_status_updated event with 'awaiting_user_reply' fires once Fin's reply is done.\n",
)

export type FinAgentRepliedEvent = typeof FinAgentRepliedEventSchema.infer

export const FinAgentCsatRequestedEventSchema = type({
  event_name: type("'csat_requested'").describe('The name of the event.'),
  conversation_id: type('string').describe('The ID of the conversation.'),
  user_id: type('string').describe('The ID of the user.'),
  csat: type({
    options: type(
      type({
        key: type("'terrible' | 'bad' | 'ok' | 'good' | 'amazing'").describe(
          "The stable key to send back as 'rating' on POST /fin/csat.",
        ),
        emoji: type('string').describe('The emoji representing this rating.'),
        label: type('string').describe(
          "The human-readable label for this rating, localised to the conversation's\ndetected language. Distinct from 'key' — display the label, but send back\nthe key.\n",
        ),
      }),
    )
      .array()
      .describe('The ordered rating options to show the user.'),
  }).describe('The rating survey to present to the user.'),
  created_at_ms: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp the event was created at, with millisecond precision.'),
}).describe(
  "Event fired when Fin asks the user to rate the conversation.\nDelivered via webhooks. Carries the rating options to present to the user; submit\nthe user's choice with POST /fin/csat. Unlike the reply events it has no message — a\nrating survey is a set of options to choose from, not readable text.\n",
)

export type FinAgentCsatRequestedEvent = typeof FinAgentCsatRequestedEventSchema.infer

export const TeammateReferenceSchema = type({
  type: type("'admin' | 'team' | 'bot'").describe('The type of teammate'),
  id: type('number.integer').describe('The unique identifier of the teammate'),
  name: type('string').describe('The display name of the teammate'),
  'email?': type('string.email | null').describe(
    'The email address of the teammate (optional for teams/bots)',
  ),
}).describe('A reference to a teammate')

export type TeammateReference = typeof TeammateReferenceSchema.infer

export const HandlingEventSchema = type({
  teammate: TeammateReferenceSchema,
  type: type("'paused' | 'resumed'").describe('The type of handling event'),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO8601 timestamp when the event occurred'),
  'reason?': type('string | null').describe(
    'Optional reason for the event (e.g., "Paused", "Away")',
  ),
}).describe('A pause or resume event for a conversation')

export type HandlingEvent = typeof HandlingEventSchema.infer

export const HandlingEventListSchema = type({
  'handling_events?': type(HandlingEventSchema).array().describe('Array of handling events'),
}).describe('A list of handling events for a conversation')

export type HandlingEventList = typeof HandlingEventListSchema.infer

export const HitlEventSchema = type({
  'hitl_cycle_id?': type('string').describe(
    'Identifies the consultation this event belongs to. The same on every event of one consultation, so it is not unique per event.',
  ),
  'event_type?': type(
    "'fin_consultation_started' | 'fin_draft_proposed' | 'fin_teammate_input_received' | 'fin_draft_revised' | 'fin_consultation_finished'",
  ).describe('What happened.'),
  'conversation_part_id?': type('string | null').describe(
    'The conversation part this event relates to, where one exists.',
  ),
  'rule_id?': type('string | null').describe(
    'The escalation rule that triggered the consultation, as recorded when it began. Null if no rule triggered it.',
  ),
  'rule_name?': type('string | null').describe(
    "The rule's name as recorded when the consultation began, which may differ from its current name.",
  ),
  'created_at?': type('number.integer').describe(
    'Unix timestamp for when the event occurred. Approximate on `fin_draft_proposed`.',
  ),
  'data?': type({
    'channel?': type("'email' | 'chat' | 'voice' | 'unknown'").describe(
      'The channel the conversation was on when Fin consulted a teammate.',
    ),
    'rule_threshold_percent?': type('number.integer | null').describe(
      'The confidence threshold the rule required, as a percentage.',
    ),
    'confidence_percent?': type('number.integer | null').describe(
      'How confident Fin was in its answer, as a percentage. Compare against `rule_threshold_percent`.',
    ),
    'sharp_ask?': type('string | null').describe('The question Fin put to the teammate.'),
    'ask_rationale?': type('string | null').describe('Why Fin needed to ask.'),
    'issue_summary?': type('string | null').describe("Fin's summary of what the customer needs."),
    'customer_question?': type('string | null').describe(
      "The customer's message that prompted the consultation.",
    ),
    'draft?': type('string | null').describe('The reply Fin proposed to the teammate.'),
    'round_index?': type('number.integer').describe(
      'Which round of teammate feedback this event belongs to, starting at 1.',
    ),
    'teammate_input?': type('string | null').describe('The feedback the teammate gave Fin.'),
    'reviewer_admin_id?': type('string | null').describe(
      'The teammate involved in this event — who gave the feedback, or who approved the draft or took over.',
    ),
    'regeneration_outcome?': type('string | null').describe(
      'How Fin responded to the feedback. `answer` means it produced a revised draft, and is the only value accompanied by a `fin_draft_revised` event. `no_answer` means it had nothing to send, `failed` that regeneration failed, `consult_teammate` that it asked the teammate again, and `pending` that the consultation ended before Fin responded.',
    ),
    'revised_draft?': type('string | null').describe(
      "The reply Fin produced after the teammate's feedback.",
    ),
    'outcome?': type(
      "'approved' | 'taken_over' | 'timed_out_sent' | 'timed_out_escalated' | 'superseded'",
    ).describe('How the consultation ended.'),
    'approved_draft_type?': type("'original' | 'revised' | null").describe(
      "Whether the teammate approved Fin's original draft or the one it revised after their feedback.",
    ),
    'final_draft?': type('string | null').describe(
      'The reply as it stood when the consultation ended.',
    ),
    'sent_text?': type('string | null').describe(
      'What was sent to the customer. Null when nothing was sent.',
    ),
    'duration_seconds?': type('number.integer | null').describe(
      'How long the consultation took, in seconds.',
    ),
    'rounds_count?': type('number.integer').describe(
      'How many rounds of teammate feedback the consultation had. Only the ten most recent are returned as events, so this can exceed the number of `fin_teammate_input_received` events.',
    ),
    'payload_truncated?': type('boolean').describe(
      'Whether any text on this consultation was too long to store in full and was cut.',
    ),
  }).describe(
    'Fields specific to this event. Which are present depends on `event_type` — see the endpoint description for the full mapping.\n',
  ),
}).describe('A single event in a Fin human-in-the-loop consultation on a conversation.')

export type HitlEvent = typeof HitlEventSchema.infer

export const HitlEventListSchema = type({
  'type?': type("'list'").describe('The type of the object.'),
  'data?': type(HitlEventSchema).array().describe('An array of HITL event objects.'),
}).describe('A list of human-in-the-loop events for a conversation, oldest first.')

export type HitlEventList = typeof HitlEventListSchema.infer

export const SideConversationSummarySchema = type({
  'side_conversation_id?': type('string').describe(
    'The unique identifier for the side conversation.',
  ),
  'conversation_parts?': type(ConversationPartSchema)
    .array()
    .describe('The conversation parts (messages) in this side conversation.'),
  'total_count?': type('number.integer').describe(
    'The total number of conversation parts in this side conversation.',
  ),
}).describe('A side conversation with its conversation parts.')

export type SideConversationSummary = typeof SideConversationSummarySchema.infer

export const SideConversationListSchema = type({
  'type?': type("'side_conversation.list'").describe('The type of the response object.'),
  'side_conversations?': type(SideConversationSummarySchema)
    .array()
    .describe('An array of side conversation objects.'),
  'total_count?': type('number.integer').describe('The total number of side conversations.'),
  'pages?': type({
    'type?': "'pages'",
    'page?': type('number.integer').describe('The current page number.'),
    'per_page?': type('number.integer').describe('The number of results per page.'),
    'total_pages?': type('number.integer').describe('The total number of pages.'),
  }).describe('Pagination metadata.'),
}).describe('A paginated list of side conversations for a conversation.')

export type SideConversationList = typeof SideConversationListSchema.infer

export const HelpCenterSchema = type({
  'id?': type('string').describe(
    'The unique identifier for the Help Center which is given by Intercom.',
  ),
  'workspace_id?': type('string').describe(
    'The id of the workspace which the Help Center belongs to.',
  ),
  'created_at?': type('number.integer').describe('The time when the Help Center was created.'),
  'updated_at?': type('number.integer').describe('The time when the Help Center was last updated.'),
  'identifier?': type('string').describe(
    'The identifier of the Help Center. This is used in the URL of the Help Center.',
  ),
  'website_turned_on?': type('boolean').describe(
    'Whether the Help Center is turned on or not. This is controlled in your Help Center settings.',
  ),
  'display_name?': type('string').describe(
    'The display name of the Help Center only seen by teammates.',
  ),
  'url?': type('string').describe(
    'The URL for the help center, if you have a custom domain then this will show the URL using the custom domain.',
  ),
  'custom_domain?': type('string | null').describe('Custom domain configured for the help center'),
  'default?': type('boolean').describe(
    'Whether this help center is the default for the workspace.',
  ),
  'locales?': type('string[]').describe('The locales in which the help center is available.'),
}).describe('Help Centers contain collections')

export type HelpCenter = typeof HelpCenterSchema.infer

export const HelpCenterListSchema = type({
  'type?': type("'list'").describe('The type of the object - `list`.'),
  'data?': type(HelpCenterSchema).array().describe('An array of Help Center objects'),
}).describe('A list of Help Centers belonging to the App')

export type HelpCenterList = typeof HelpCenterListSchema.infer

export const JobsSchema = type({
  'type?': type("'job'").describe('The type of the object'),
  id: type('string').describe(
    "The id of the job that's currently being processed or has completed.",
  ),
  'url?': type('string').describe('API endpoint URL to check the job status.'),
  'status?': type("'pending' | 'success' | 'failed'").describe('The status of the job execution.'),
  'resource_type?': type('string').describe('The type of resource created during job execution.'),
  'resource_id?': type('string | null').describe(
    'The id of the resource created during job execution (e.g. ticket id). Only set once the job has succeeded.',
  ),
  'resource_url?': type('string | null').describe(
    'The url of the resource created during job execution. Use this url to fetch the resource. Only set once the job has succeeded.',
  ),
}).describe(
  'Jobs are tasks that are processed asynchronously by the Intercom system after being enqueued via the API. This allows for efficient handling of operations that may take time to complete, such as data imports or exports. You can check the status of your jobs to monitor their progress and ensure they are completed successfully.',
)

export type Jobs = typeof JobsSchema.infer

export const IpAllowlistSchema = type({
  'type?': type('string').describe(
    "String representing the object's type. Always has the value `ip_allowlist`.",
  ),
  'enabled?': type('boolean').describe('Whether the IP allowlist is enabled for the workspace.'),
  'ip_allowlist?': type('string[]').describe(
    'List of allowed IP addresses and/or IP ranges in CIDR notation.\nExamples:\n- Single IP: `192.168.0.1`\n- IP range: `192.168.0.1/24` (allows 192.168.0.0 - 192.168.0.255)\n',
  ),
}).describe('IP allowlist settings for the workspace.')

export type IpAllowlist = typeof IpAllowlistSchema.infer

export const IntercomVersionSchema = type
  .enumerated(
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
  )
  .describe(
    'Intercom API version.</br>If you omit the header, the API uses the version set in your app package, and 1.0 if none is set.',
  )

export type IntercomVersion = typeof IntercomVersionSchema.infer

export const MacroSchema = type(
  type({
    'type?': type("'macro'").describe(
      "String representing the object's type. Always has the value `macro`.",
    ),
    'id?': type('string').describe('The unique identifier for the macro.'),
    'name?': type('string').describe('The name of the macro.'),
    'body?': type('string').describe(
      'The body of the macro in HTML format with placeholders transformed to XML-like format.',
    ),
    'body_text?': type('string').describe(
      'The plain text version of the macro body with original Intercom placeholder format.',
    ),
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The time the macro was created in ISO 8601 format.'),
    'updated_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The time the macro was last updated in ISO 8601 format.'),
    'visible_to?': type("'everyone' | 'specific_teams'").describe('Who can view this macro.'),
    'visible_to_team_ids?': type('string[]').describe(
      'The team IDs that can view this macro when visible_to is set to specific_teams.',
    ),
    'available_on?': type("'inbox' | 'messenger'")
      .array()
      .describe('Where the macro is available for use.'),
  }),
)
  .or('null')
  .describe(
    'A macro is a pre-defined response template (saved reply) that can be used to quickly reply to conversations.',
  )

export type Macro = typeof MacroSchema.infer

export const MacroListSchema = type({
  'type?': type("'list'").describe('Always list'),
  'data?': type(MacroSchema).array().describe('The list of macro objects'),
  'pages?': type({
    'type?': type("'pages'").describe('The type of pagination'),
    'per_page?': type('number.integer').describe('Number of results per page'),
    'next?': type(
      type({
        'starting_after?': type('string').describe(
          'Base64-encoded cursor containing [updated_at, id] for pagination',
        ),
      }),
    )
      .or('null')
      .describe('Cursor for the next page'),
  }).describe('Pagination information'),
}).describe('A paginated list of macros (saved replies) in the workspace.')

export type MacroList = typeof MacroListSchema.infer

export const MergeContactsRequestSchema = type({
  from: type('string').describe(
    'The unique identifier for the contact to merge away from. Must be a lead.',
  ),
  into: type('string').describe(
    'The unique identifier for the contact to merge into. Must be a user.',
  ),
  'skip_duplicate_validation?': type('boolean').describe(
    'Set to `true` to merge two contacts that are not duplicates (they share no matching email or phone).',
  ),
}).describe('Merge contact data.')

export type MergeContactsRequest = typeof MergeContactsRequestSchema.infer

export const MergeHistoryListSchema = type({
  'type?': type("'list'").describe('The type of object.'),
  'data?': type(MergeHistoryItemSchema).array().describe('An array of merge history entries.'),
  'next_cursor?': type('string | null').describe(
    'A cursor to pass as the `cursor` query parameter to fetch the next page of results. `null` when there are no more pages.',
  ),
  'has_more?': type('boolean').describe('Whether there are more results to fetch.'),
}).describe('A paginated list of merge history entries for a contact.')

export type MergeHistoryList = typeof MergeHistoryListSchema.infer

export const MergePreviewRequestSchema = type({
  from: type('string').describe(
    'The unique identifier for the contact to merge away from (the source contact).',
  ),
  into: type('string').describe(
    'The unique identifier for the contact to merge into (the destination contact). Must have a `role` of `user`.',
  ),
  'skip_duplicate_validation?': type('boolean').describe(
    'When `true`, previews the merge even if the contacts don\'t share a common identifier. Must be a JSON boolean; the string `"true"` does not bypass the check. Defaults to false.',
  ),
  'custom_attribute_names?': type('string[]').describe(
    'Custom attribute names to include in the previewed attribute changes.',
  ),
}).describe('Preview a contact merge.')

export type MergePreviewRequest = typeof MergePreviewRequestSchema.infer

export const MergePreviewAttributeChangeSchema = type({
  'field?': type('string').describe('The contact field that would change.'),
  'outcome?': type("'adopted' | 'discarded' | 'merged'").describe(
    "How the value is resolved. adopted = the source's value is taken; discarded = the source's value is dropped and the target's kept; merged = the two values are combined.",
  ),
  'from_value?': type('unknown | null').describe(
    "The source contact's value. Omitted when null. May be a string, array, or object depending on the field.",
  ),
  'into_value?': type('unknown | null').describe(
    "The target contact's value. Omitted when null. May be a string, array, or object depending on the field.",
  ),
  'new_into_value?': type('unknown | null').describe(
    'The resulting value on the surviving contact. Always present; may be null. May be a string, array, or object depending on the field.',
  ),
}).describe('A single attribute change on the surviving contact.')

export type MergePreviewAttributeChange = typeof MergePreviewAttributeChangeSchema.infer

export const MergePreviewAttributeChangesSchema = type({
  'attributes?': type(MergePreviewAttributeChangeSchema)
    .array()
    .describe(
      'The individual attribute changes. At most 50 custom attribute changes are included; changes to standard fields are always included, so this array can hold more than 50 items. total_count reflects the full number of changes.',
    ),
  'total_count?': type('number.integer').describe(
    'The total number of attribute changes detected, which may exceed the number of items in attributes.',
  ),
}).describe('The attribute changes the merge would make to the surviving contact.')

export type MergePreviewAttributeChanges = typeof MergePreviewAttributeChangesSchema.infer

export const MergePreviewReassignmentsSchema = type({
  'conversations?': type({
    from: type('number.integer').describe(
      'The number of non-ticket conversations on the lead that would be reassigned to the surviving contact.',
    ),
    into: type('number.integer').describe(
      'The number of non-ticket conversations the surviving contact already has.',
    ),
  }).describe(
    'Distinct non-ticket conversations, counting both conversations the contact owns and conversations it participates in. Tickets are excluded here and reported separately under `tickets`.',
  ),
  'tickets?': type({
    from: type('number.integer').describe(
      'The number of tickets on the lead that would be reassigned to the surviving contact.',
    ),
    into: type('number.integer').describe(
      'The number of tickets the surviving contact already has.',
    ),
  }).describe(
    'Tickets, meaning conversations of any ticket type. Counted separately from `conversations` so a single conversation is never counted twice.',
  ),
  'phone_calls?': type({
    from: type('number.integer').describe(
      'The number of phone calls on the lead that would be reassigned to the surviving contact.',
    ),
    into: type('number.integer').describe(
      'The number of phone calls the surviving contact already has.',
    ),
  }).describe('Phone calls. Present only for phone-lead merges.'),
  'tags?': type({
    from: type('number.integer').describe(
      'The number of tags on the lead that would be added to the surviving contact.',
    ),
    into: type('number.integer').describe('The number of tags the surviving contact already has.'),
  }).describe('Tags. `from` counts only tags the surviving contact does not already have.'),
  'notes?': type({
    from: type('number.integer').describe(
      'The number of notes on the lead that would be reassigned to the surviving contact.',
    ),
    into: type('number.integer').describe('The number of notes the surviving contact already has.'),
  }).describe('Notes attached to the contact.'),
}).describe(
  'Two counts per object type — `from`, how many are on the lead and would move to the surviving contact, and `into`, how many the surviving contact already has. Only types with reassignments are included, and both counts are always present on a type that is included.',
)

export type MergePreviewReassignments = typeof MergePreviewReassignmentsSchema.infer

export const MergePreviewSummarySchema = type({
  'attribute_changes?': MergePreviewAttributeChangesSchema,
  'reassignments?': MergePreviewReassignmentsSchema,
}).describe('A summary of the changes the merge would make to the surviving contact.')

export type MergePreviewSummary = typeof MergePreviewSummarySchema.infer

export const MergePreviewAllowedSchema = type({
  'allowed?': type('true').describe('Always true. The merge is allowed.'),
  'summary?': MergePreviewSummarySchema,
}).describe('Returned when the merge is allowed.')

export type MergePreviewAllowed = typeof MergePreviewAllowedSchema.infer

export const MergePreviewReasonSchema = type({
  'code?': type(
    "'source_same_as_target' | 'invalid_merge_role_pair' | 'no_shared_identifier' | 'facebook_user' | 'external_lead_channel_not_allowed' | 'mailing_list' | 'whatsapp_data_cannot_be_merged' | 'telegram_data_cannot_be_merged' | 'ms_teams_data_cannot_be_merged' | 'phone_data_cannot_be_merged'",
  ).describe('A stable code identifying the reason. Branch on this value.'),
  'message?': type('string').describe(
    'A human-readable explanation. Display this to people; do not match on it, as the wording may change.',
  ),
}).describe('A reason a merge is not allowed.')

export type MergePreviewReason = typeof MergePreviewReasonSchema.infer

export const MergePreviewBlockedSchema = type({
  'allowed?': type('false').describe('Always false. The merge is not allowed.'),
  'reasons?': type(MergePreviewReasonSchema)
    .array()
    .describe('One or more reasons the merge is not allowed.'),
}).describe('Returned when the merge is not allowed.')

export type MergePreviewBlocked = typeof MergePreviewBlockedSchema.infer

export const MergePreviewResponseSchema = type(MergePreviewAllowedSchema)
  .or(MergePreviewBlockedSchema)
  .describe(
    'The result of a merge preview. Either the merge is allowed (with a summary of the changes) or it is not (with reasons).',
  )

export type MergePreviewResponse = typeof MergePreviewResponseSchema.infer

export const MergeConversationsRequestSchema = type({
  merge_into_conversation_id: type('number.integer').describe(
    'The ID of the primary (target) conversation to merge into.',
  ),
}).describe('Payload to merge a secondary conversation into a primary conversation.')

export type MergeConversationsRequest = typeof MergeConversationsRequestSchema.infer

export const MessageSchema = type({
  type: type('string').describe('The type of the message'),
  id: type('string').describe('The id representing the message.'),
  created_at: type('number.integer').describe('The time the conversation was created.'),
  'subject?': type('string').describe(
    'The subject of the message. Only present if message_type: email.',
  ),
  body: type('string').describe('The message body, which may contain HTML.'),
  message_type: type("'email' | 'inapp' | 'facebook' | 'twitter' | 'whatsapp'").describe(
    'The type of message that was sent. Can be email, inapp, facebook, twitter or whatsapp.',
  ),
  'conversation_id?': type('string').describe('The associated conversation_id'),
  'owner?': AdminSchema.describe(
    'The admin who sent the message. Only present when the message has an owner.',
  ),
  'template?': type('string').describe(
    'The style of the email, such as `plain` or `personal`. Only present when `message_type` is `email`.',
  ),
  'external_id?': type('string').describe(
    'The external identifier of the message, if one was set when the message was created. Only returned for messages started by a contact.',
  ),
  'whatsapp_message_id?': type('string').describe(
    'The id WhatsApp gave the message. Only present for `whatsapp` messages that WhatsApp accepted.',
  ),
}).describe(
  'Message are how you reach out to contacts in Intercom. They are created when an admin sends an outbound message to a contact.',
)

export type Message = typeof MessageSchema.infer

export const WhatsappMessageStatusSchema = type({
  'conversation_id?': type('string').describe('ID of the conversation'),
  'status?': type("'sent' | 'delivered' | 'read' | 'failed'").describe(
    'Current delivery status of the message',
  ),
  'type?': type('string').describe('Event type'),
  'created_at?': type('number.integer').describe('Creation timestamp'),
  'updated_at?': type('number.integer').describe('Last update timestamp'),
  'template_name?': type('string').describe('Name of the WhatsApp template used'),
  'message_id?': type('string').describe('The WhatsApp message ID'),
  'error?': type(
    type({
      'message?': type('string').describe('Error message'),
      'details?': type('string').describe('Detailed error information'),
    }),
  )
    .or('null')
    .describe('Error details, present only when status is "failed"'),
}).describe('The delivery status of a specific WhatsApp message.')

export type WhatsappMessageStatus = typeof WhatsappMessageStatusSchema.infer

export const WhatsappMessageStatusListSchema = type({
  type: "'list'",
  ruleset_id: type('string').describe('The provided ruleset ID'),
  pages: type({
    type: "'pages'",
    per_page: type('number.integer').describe('Number of results per page'),
    total_pages: type('number.integer').describe('Total number of pages'),
    'next?': type(type({ 'starting_after?': type('string').describe('Cursor for the next page') }))
      .or('null')
      .describe('Information for fetching next page (null if no more pages)'),
  }),
  total_count: type('number.integer').describe('Total number of events'),
  events: type(
    type({
      id: type('string').describe('Event ID'),
      conversation_id: type('string').describe('ID of the conversation'),
      status: type("'sent' | 'delivered' | 'read' | 'failed'").describe(
        'Current status of the message',
      ),
      type: type("'broadcast_outbound'").describe('Event type'),
      created_at: type('number.integer').describe('Creation timestamp'),
      updated_at: type('number.integer').describe('Last update timestamp'),
      whatsapp_message_id: type('string').describe("WhatsApp's message identifier"),
      'template_name?': type('string').describe('Name of the WhatsApp template used'),
    }),
  ).array(),
})

export type WhatsappMessageStatusList = typeof WhatsappMessageStatusListSchema.infer

export const NewsfeedAssignmentSchema = type({
  'newsfeed_id?': type('number.integer').describe(
    'The unique identifier for the newsfeed which is given by Intercom.',
  ),
  'published_at?': type('number.integer | null').describe(
    'Publish date of the news item on the newsfeed, use this field if you want to set a publish date in the past (e.g. when importing existing news items). On write, this field will be ignored if the news item state is "draft", and a date in the future is rejected with a `400`. Null while the news item isn\'t live.',
  ),
}).describe('Assigns a news item to a newsfeed.')

export type NewsfeedAssignment = typeof NewsfeedAssignmentSchema.infer

export const NewsItemSchema = type({
  'type?': type("'news-item'").describe('The type of object.'),
  'id?': type('string').describe(
    'The unique identifier for the news item which is given by Intercom.',
  ),
  'workspace_id?': type('string').describe(
    'The id of the workspace which the news item belongs to.',
  ),
  'title?': type('string').describe('The title of the news item.'),
  'body?': type('string').describe('The news item body, which may contain HTML.'),
  'sender_id?': type('number.integer').describe(
    'The id of the sender of the news item. Must be a teammate on the workspace.',
  ),
  'state?': type("'draft' | 'live'").describe(
    'News items will not be visible to your users in the assigned newsfeeds until they are set live.',
  ),
  'newsfeed_assignments?': type(NewsfeedAssignmentSchema)
    .array()
    .describe('A list of newsfeed_assignments to assign to the specified newsfeed.'),
  'labels?': type(type('string').describe('The label name.'))
    .array()
    .describe(
      'Label names displayed to users to categorize the news item, sorted with uppercase letters before lowercase.',
    ),
  'cover_image_url?': type('string.url | null').describe(
    'URL of the image used as cover. Must have .jpg or .png extension. Intercom copies the image you send on write, so the URL returned here is a signed Intercom URL that expires; fetch the news item again for a fresh one.',
  ),
  'reactions?': type(type('string').describe('The emoji reaction to the news item.'))
    .array()
    .describe(
      'Ordered list of emoji reactions to the news item. When empty, reactions are disabled. An update that leaves out `reactions` also disables them but leaves this list as it was.',
    ),
  'deliver_silently?': type('boolean').describe(
    'When set to true, the news item will appear in the messenger newsfeed without showing a notification badge.',
  ),
  'created_at?': type('number.integer').describe('Timestamp for when the news item was created.'),
  'updated_at?': type('number.integer').describe(
    'Timestamp for when the news item was last updated.',
  ),
  'published_at?': type('number.integer | null').describe(
    'Timestamp for when the news item last went live. Null if the news item has never been live.',
  ),
}).describe(
  'A News Item is a content type in Intercom enabling you to announce product updates, company news, promotions, events and more with your customers.',
)

export type NewsItem = typeof NewsItemSchema.infer

export const NewsItemRequestSchema = type({
  title: type('string').describe('The title of the news item.'),
  'body?': type('string').describe('The news item body, which may contain HTML.'),
  sender_id: type('number.integer').describe(
    'The id of the sender of the news item. Must be a teammate on the workspace.',
  ),
  'state?': type("'draft' | 'live'").describe(
    'News items will not be visible to your users in the assigned newsfeeds until they are set live.',
  ),
  'deliver_silently?': type('boolean').describe(
    'When set to `true`, the news item will appear in the messenger newsfeed without showing a notification badge.',
  ),
  'labels?': type('string[]').describe(
    'Label names displayed to users to categorize the news item.',
  ),
  'cover_image_url?': type('string.url').describe(
    'URL of the image to use as the cover. Must contain `.png` or `.jpg` in lower case, so `.jpeg` and `.PNG` are rejected. Intercom copies the image and serves it from its own signed URL.',
  ),
  'reactions?': type('string[]').describe(
    'Ordered list of emoji reactions to the news item. Send an empty list to disable reactions. Send at most five, each a single Unicode code point, so an emoji with a skin tone, a joiner sequence or a variation selector (such as ❤️) is rejected. More than five returns a 400, but the news item is still saved as a draft, with no reactions or cover image.',
  ),
  'newsfeed_assignments?': type(NewsfeedAssignmentSchema)
    .array()
    .describe('A list of newsfeed_assignments to assign to the specified newsfeed.'),
}).describe(
  'A News Item is a content type in Intercom enabling you to announce product updates, company news, promotions, events and more with your customers.',
)

export type NewsItemRequest = typeof NewsItemRequestSchema.infer

export const UpdateNewsItemRequestSchema = type({
  'title?': type('string').describe('The title of the news item.'),
  'body?': type('string').describe('The news item body, which may contain HTML.'),
  sender_id: type('number.integer').describe(
    'The id of the sender of the news item. Must be a teammate on the workspace.',
  ),
  'state?': type("'draft' | 'live'").describe(
    'News items will not be visible to your users in the assigned newsfeeds until they are set live.',
  ),
  'deliver_silently?': type('boolean').describe(
    'When set to `true`, the news item will appear in the messenger newsfeed without showing a notification badge.',
  ),
  'labels?': type('string[]').describe(
    'Label names displayed to users to categorize the news item. Send the full list; the labels you leave out are removed.',
  ),
  'cover_image_url?': type('string.url').describe(
    'URL of the image to use as the cover. Must contain `.png` or `.jpg` in lower case, so `.jpeg` and `.PNG` are rejected. Intercom copies the image and serves it from its own signed URL.',
  ),
  'reactions?': type('string[]').describe(
    'Ordered list of emoji reactions to the news item. Send an empty list to disable reactions. Send at most five, each a single Unicode code point, so an emoji with a skin tone, a joiner sequence or a variation selector (such as ❤️) is rejected.',
  ),
  'newsfeed_assignments?': type(NewsfeedAssignmentSchema)
    .array()
    .describe(
      'A list of newsfeed_assignments to assign to the specified newsfeed. Send the full list; the assignments you leave out are removed.',
    ),
}).describe(
  'The body of a request that updates an existing news item. Leaving `labels` or `newsfeed_assignments` out clears them, and leaving `reactions` out disables reactions; every other optional field keeps its current value when left out.',
)

export type UpdateNewsItemRequest = typeof UpdateNewsItemRequestSchema.infer

export const NewsfeedSchema = type({
  'id?': type('string').describe(
    'The unique identifier for the newsfeed which is given by Intercom.',
  ),
  'type?': type("'newsfeed'").describe('The type of object.'),
  'name?': type('string').describe(
    'The name of the newsfeed. This name will never be visible to your users. Returned HTML-escaped, for example `&` as `&amp;`. The News Center newsfeed always returns the name `News center newsfeed`.',
  ),
  'created_at?': type('number.integer').describe('Timestamp for when the newsfeed was created.'),
  'updated_at?': type('number.integer').describe(
    'Timestamp for when the newsfeed was last updated.',
  ),
}).describe(
  'A newsfeed is a collection of news items, targeted to a specific audience.\n\nNewsfeeds currently cannot be edited through the API, please refer to [this article](https://www.intercom.com/help/en/articles/6362267-getting-started-with-news) to set up your newsfeeds in Intercom.\n',
)

export type Newsfeed = typeof NewsfeedSchema.infer

export const NoteSchema = type({
  'type?': type('string').describe(
    "String representing the object's type. Always has the value `note`.",
  ),
  'id?': type('string').describe('The id of the note.'),
  'created_at?': type('number.integer').describe('The time the note was created.'),
  'contact?': type(
    type({
      'type?': type('string').describe(
        "String representing the object's type. Always has the value `contact`.",
      ),
      'id?': type('string').describe('The id of the contact.'),
    }),
  )
    .or('null')
    .describe('Represents the contact that the note was created about.'),
  'company?': type(
    type({
      'type?': type('string').describe(
        "String representing the object's type. Always has the value `company`.",
      ),
      'id?': type('string').describe('The id of the company.'),
    }),
  )
    .or('null')
    .describe('Represents the company that the note was created about.'),
  'author?': type(AdminSchema)
    .or('null')
    .describe(
      'Represents the Admin that created the note. When the note has no recorded admin, this is `null` on a single note and left out of each note in a list.',
    ),
  'body?': type('string').describe('The body text of the note.'),
}).describe(
  'Notes allow you to annotate and comment on your contacts and companies. A note is attached to either a contact or a company, never both.',
)

export type Note = typeof NoteSchema.infer

export const NoteListSchema = type({
  'type?': type('string').describe(
    "String representing the object's type. Always has the value `list`.",
  ),
  'data?': type(NoteSchema).array().describe('An array of notes.'),
  'total_count?': type('number.integer').describe('A count of the total number of notes.'),
  'pages?': PagesLinkSchema,
}).describe(
  'A paginated list of notes associated with a contact or a company. On the last page, `pages.next` is `null`. These lists never send `pages.prev`.',
)

export type NoteList = typeof NoteListSchema.infer

export const OpenConversationRequestSchema = type({
  message_type: "'open'",
  admin_id: type('string').describe('The id of the admin who is performing the action.'),
  'assignee_id?': type('string').describe(
    'The `id` of the `admin` or `team` to assign the conversation to when it is opened. Set `0` to unassign it, which clears both the teammate and the team assignee.',
  ),
  'skip_notifications?': type('boolean').describe(
    'Option to disable notifications when opening a conversation. Available from API version 2.15.',
  ),
}).describe('Payload of the request to open a conversation')

export type OpenConversationRequest = typeof OpenConversationRequestSchema.infer

export const PaginatedResponseSchema = type({
  'type?': type("'list'").describe('The type of object'),
  'pages?': PagesLinkSchema,
  'total_count?': type('number.integer').describe('A count of the total number of objects.'),
  'data?': type(type(NewsItemSchema).or(NewsfeedSchema)).array().describe('An array of Objects'),
}).describe('Paginated Response')

export type PaginatedResponse = typeof PaginatedResponseSchema.infer

export const PhoneSwitchSchema = type(
  type({
    'type?': type("'phone_call_redirect'").describe(''),
    'url?': type('string').describe(
      'The Messenger link for the phone call redirect, which is also the link sent by SMS to the phone number.',
    ),
  }),
)
  .or('null')
  .describe('Phone Switch Response')

export type PhoneSwitch = typeof PhoneSwitchSchema.infer

export const RegisterFinVoiceCallRequestSchema = type(
  type({
    phone_number: type('string').describe('Phone number in E.164 format for the call'),
    call_id: type('string').describe('External call identifier from the call provider'),
    'source?': type(
      "'five9' | 'zoom_phone' | 'nice_cxone' | 'dialpad' | 'generic' | 'aws_connect'",
    ).describe(
      'Source of the call. Can be "five9", "zoom_phone", "nice_cxone", "dialpad", "generic", or "aws_connect". Defaults to "aws_connect", and any other value is treated as "aws_connect".',
    ),
    'vendor_internal_id?': type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 191 || ctx.mustBe('at most 191 characters'),
      ),
    )
      .or('null')
      .describe(
        "Optional vendor-supplied identifier for linking the Fin Voice session to records in the vendor's own systems. Stored as-is and returned on every lookup. Cannot exceed 191 characters.",
      ),
    'data?': type(type(type({})).or('null'))
      .or('string')
      .describe(
        'Customer-defined data about the call, as an object or a string. Stored as sent and returned unchanged in the register and collect responses.',
      ),
  }),
)
  .or('null')
  .describe('Register a Fin Voice call with Intercom')

export type RegisterFinVoiceCallRequest = typeof RegisterFinVoiceCallRequestSchema.infer

export const RedactConversationRequestSchema = type(
  type({
    type: type("'conversation_part'").describe('The type of resource being redacted.'),
    conversation_id: type('string').describe('The id of the conversation.'),
    conversation_part_id: type('string').describe('The id of the conversation_part.'),
  }).describe('Payload of the request to redact a conversation part'),
).or(
  type({
    type: type("'source'").describe('The type of resource being redacted.'),
    conversation_id: type('string').describe('The id of the conversation.'),
    source_id: type('string').describe('The id of the source.'),
  }).describe('Payload of the request to redact a conversation source'),
)

export type RedactConversationRequest = typeof RedactConversationRequestSchema.infer

export const ReplyConversationRequestSchema = type(
  type(ContactReplyConversationRequestSchema).or(AdminReplyConversationRequestSchema),
).or(BotReplyConversationRequestSchema)

export type ReplyConversationRequest = typeof ReplyConversationRequestSchema.infer

export const SearchRequestSchema = type({
  query: type(SingleFilterSearchRequestSchema).or(MultipleFilterSearchRequestSchema),
  'pagination?': StartingAfterPagingSchema,
  'sort?': type({
    field: type('string').describe(
      "The field to sort by, one of the searchable fields listed for the endpoint. Some fields can't be sorted; the endpoint's Sorting section says which. A missing `field`, or one that isn't searchable, returns a `400` error with the code `invalid_field`.",
    ),
    'order?': type("'ascending' | 'descending'").describe('The sort order.'),
  }).describe("How to sort the results. Without it, the endpoint's default order is used."),
}).describe('Search using Intercoms Search APIs.')

export type SearchRequest = typeof SearchRequestSchema.infer

export const CompanySearchRequestSchema = type({
  query: type(SingleFilterSearchRequestSchema).or(MultipleFilterSearchRequestSchema),
  'pagination?': StartingAfterPagingSchema,
  'sort?': type({
    'field?': type('string').describe('The field to sort the results on.'),
    'order?': type("'ascending' | 'descending'").describe(
      'The order to sort the results in. Defaults to `descending` when omitted. Values other than `ascending` or `descending` return a `400` error with code `invalid_sort_order`.',
    ),
  }).describe('An optional object to sort the results by.'),
}).describe("Search for companies using Intercom's Search API.")

export type CompanySearchRequest = typeof CompanySearchRequestSchema.infer

export const SegmentListSchema = type({
  'type?': type("'segment.list'").describe('The type of the object'),
  'segments?': type(SegmentSchema).array().describe('A list of Segment objects'),
}).describe('This will return a list of Segment Objects. The list is not paginated.')

export type SegmentList = typeof SegmentListSchema.infer

export const SnoozeConversationRequestSchema = type({
  message_type: "'snoozed'",
  admin_id: type('string').describe('The id of the admin who is performing the action.'),
  snoozed_until: type('number.integer').describe('The time you want the conversation to reopen.'),
}).describe('Payload of the request to snooze a conversation')

export type SnoozeConversationRequest = typeof SnoozeConversationRequestSchema.infer

export const TranslationSchema = type({
  'name?': type('string').describe('The localised name of the subscription type.'),
  'description?': type('string').describe('The localised description of the subscription type.'),
  'locale?': type('string').describe(
    'The two character identifier for the language of the translation object.',
  ),
}).describe('A translation object contains the localised details of a subscription type.')

export type Translation = typeof TranslationSchema.infer

export const SubscriptionTypeSchema = type({
  'type?': type('string').describe('The type of the object - subscription'),
  'id?': type('string').describe('The unique identifier representing the subscription type.'),
  'state?': type("'live' | 'draft' | 'archived'").describe('The state of the subscription type.'),
  'default_translation?': TranslationSchema,
  'translations?': type(TranslationSchema)
    .array()
    .describe(
      'An array of translations objects with the localised version of the subscription type in each available locale within your translation settings.',
    ),
  'consent_type?': type("'opt_out' | 'opt_in'").describe('Describes the type of consent.'),
  'content_types?': type("'email' | 'sms_message'")
    .array()
    .describe(
      'The message types that this subscription supports - can contain `email` or `sms_message`.',
    ),
}).describe(
  "A subscription type lets customers easily opt out of non-essential communications without missing what's important to them.",
)

export type SubscriptionType = typeof SubscriptionTypeSchema.infer

export const SubscriptionTypeListSchema = type({
  'type?': type("'list'").describe('The type of the object'),
  'data?': type(SubscriptionTypeSchema)
    .array()
    .describe('A list of subscription type objects associated with the workspace .'),
}).describe('A list of subscription type objects.')

export type SubscriptionTypeList = typeof SubscriptionTypeListSchema.infer

export const TagCreateResponseSchema = type(TagBasicSchema)
  .and(
    type({
      'users?': type(
        type(
          type({
            'id?': type('string').describe('The Intercom ID of the user.'),
            'tagged?': type('boolean').describe(
              'Whether the user was tagged (true) or untagged (false).',
            ),
          }),
        ).array(),
      )
        .or('null')
        .describe('The users that were tagged or untagged.'),
      'companies?': type(
        type(
          type({
            'id?': type('string').describe('The Intercom ID of the company.'),
            'tagged?': type('boolean').describe(
              'Whether the company was tagged (true) or untagged (false).',
            ),
          }),
        ).array(),
      )
        .or('null')
        .describe('The companies that were tagged or untagged.'),
    }),
  )
  .describe(
    'The response for creating or updating a tag, including the entities that were tagged or untagged.',
  )

export type TagCreateResponse = typeof TagCreateResponseSchema.infer

export const TagCompanyRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 191 || ctx.mustBe('at most 191 characters'))
    .describe(
      'The name of the tag, which will be created if not found. Names can be at most 191 characters long.',
    ),
  companies: type(
    type({
      'id?': type('string').describe('The Intercom defined id representing the company.'),
      'company_id?': type('string').describe('The company id you have defined for the company.'),
      'name?': type('string').describe(
        'The name of the company, used to look it up when neither `id` nor `company_id` is given.',
      ),
    }),
  )
    .array()
    .describe(
      'The id, company_id or name of the company can be passed as input parameters. Companies that cannot be found are skipped.',
    ),
}).describe('You can tag a single company or a list of companies.')

export type TagCompanyRequest = typeof TagCompanyRequestSchema.infer

export const TagListSchema = type({
  'type?': type("'list'").describe('The type of the object'),
  'data?': type(TagSchema)
    .array()
    .describe('A list of tags objects associated with the workspace .'),
}).describe('A list of tags objects in the workspace.')

export type TagList = typeof TagListSchema.infer

export const TagMultipleUsersRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 191 || ctx.mustBe('at most 191 characters'))
    .describe(
      'The name of the tag, which will be created if not found. Names can be at most 191 characters long.',
    ),
  users: type(
    type({
      'id?': type('string').describe('The Intercom defined id representing the user.'),
      'user_id?': type('string').describe(
        'The user id you have defined for the user, used to look it up when `id` is not given.',
      ),
      'email?': type('string').describe(
        'The email address of the user, used to look it up when neither `id` nor `user_id` is given.',
      ),
      'untag?': type('boolean').describe(
        'Set to true to remove the tag from this user instead of applying it.',
      ),
    }),
  )
    .array()
    .describe(
      'The id, user_id or email of the user can be passed as input parameters. Users that cannot be found are skipped.',
    ),
}).describe('You can tag or untag a list of users.')

export type TagMultipleUsersRequest = typeof TagMultipleUsersRequestSchema.infer

export const TeamSchema = type({
  'type?': type('string').describe('Value is always "team"'),
  'id?': type('string').describe('The id of the team'),
  'name?': type('string').describe('The name of the team'),
  'admin_ids?': type('number.integer[]').describe(
    'The list of admin IDs that are a part of the team.',
  ),
  'admin_priority_level?': AdminPriorityLevelSchema,
  'assignment_limit?': type('number.integer | null').describe(
    "The assignment limit for the team. This field is only present when the team's distribution type is load balanced.",
  ),
  'distribution_method?': type('string | null').describe(
    'Describes how assignments are distributed among the team members',
  ),
}).describe('Teams are groups of admins in Intercom.')

export type Team = typeof TeamSchema.infer

export const TeamListSchema = type({
  'type?': type("'team.list'").describe('The type of the object'),
  'teams?': type(TeamSchema).array().describe('A list of team objects'),
}).describe('This will return a list of team objects for the App.')

export type TeamList = typeof TeamListSchema.infer

export const TicketCustomAttributesSchema = type({
  '[string]': type(
    type(type(type('string | null').or('number')).or('boolean')).or(
      type(FileAttributeSchema).array(),
    ),
  ).or(FileAttributeSchema),
}).describe(
  'An object containing the different attributes associated to the ticket as key-value pairs. For the default title and description attributes, the keys are `_default_title_` and `_default_description_`.',
)

export type TicketCustomAttributes = typeof TicketCustomAttributesSchema.infer

export const TicketStateSchema = type(
  type({
    'type?': type('string').describe(
      "String representing the object's type. Always has the value `ticket_state`.",
    ),
    'id?': type('string').describe('The id of the ticket state'),
    'category?': type("'submitted' | 'in_progress' | 'waiting_on_customer' | 'resolved'").describe(
      'The category of the ticket state',
    ),
    'internal_label?': type('string').describe(
      'The state the ticket is currently in, in a human readable form - visible in Intercom',
    ),
    'external_label?': type('string').describe(
      'The state the ticket is currently in, in a human readable form - visible to customers, in the messenger, email and tickets portal.',
    ),
  }),
)
  .or('null')
  .describe('A ticket state, used to define the state of a ticket.')

export type TicketState = typeof TicketStateSchema.infer

export const TicketTypeAttributeSchema = type(
  type({
    'type?': type('string').describe(
      "String representing the object's type. Always has the value `ticket_type_attribute`.",
    ),
    'id?': type('string').describe('The id representing the ticket type attribute.'),
    'workspace_id?': type('string').describe(
      'The id of the workspace that the ticket type attribute belongs to.',
    ),
    'name?': type('string').describe('The name of the ticket type attribute'),
    'description?': type('string').describe('The description of the ticket type attribute'),
    'data_type?': type('string').describe(
      'The type of the data attribute (allowed values: "string list integer decimal boolean datetime files")',
    ),
    'input_options?': type(type({}))
      .or('null')
      .describe(
        "Input options for the attribute. For a string attribute this holds `multiline` when it was set; for a list attribute it holds the list's options. When the attribute has no input options, this is `null`, or left out of the create and update ticket type attribute responses.",
      ),
    'order?': type('number.integer').describe(
      'The order of the attribute against other attributes',
    ),
    'required_to_create?': type('boolean').describe(
      'Whether the attribute is required or not for teammates.',
    ),
    'required_to_create_for_contacts?': type('boolean').describe(
      'Whether the attribute is required or not for contacts.',
    ),
    'visible_on_create?': type('boolean').describe(
      'Whether the attribute is visible or not to teammates.',
    ),
    'visible_to_contacts?': type('boolean').describe(
      'Whether the attribute is visible or not to contacts.',
    ),
    'default?': type('boolean').describe('Whether the attribute is built in or not.'),
    'ticket_type_id?': type('number.integer').describe(
      'The id of the ticket type that the attribute belongs to.',
    ),
    'archived?': type('boolean').describe('Whether the ticket type attribute is archived or not.'),
    'created_at?': type('number.integer').describe(
      'The date and time the ticket type attribute was created.',
    ),
    'updated_at?': type('number.integer').describe(
      'The date and time the ticket type attribute was last updated.',
    ),
  }),
)
  .or('null')
  .describe('Ticket type attribute, used to define each data field to be captured in a ticket.')

export type TicketTypeAttribute = typeof TicketTypeAttributeSchema.infer

export const TicketTypeAttributeListSchema = type({
  'type?': type('string').describe(
    "String representing the object's type. Always has the value `list`.",
  ),
  'data?': type(TicketTypeAttributeSchema)
    .array()
    .describe('A list of ticket type attributes associated with a given ticket type.'),
}).describe('A list of attributes associated with a given ticket type.')

export type TicketTypeAttributeList = typeof TicketTypeAttributeListSchema.infer

export const TicketTypeSchema = type(
  type({
    'type?': type('string').describe(
      "String representing the object's type. Always has the value `ticket_type`.",
    ),
    'id?': type('string').describe('The id representing the ticket type.'),
    'category?': type("'Customer' | 'Back-office' | 'Tracker'").describe(
      'Category of the Ticket Type.',
    ),
    'name?': type('string').describe('The name of the ticket type'),
    'description?': type('string').describe('The description of the ticket type'),
    'icon?': type('string').describe('The icon of the ticket type'),
    'workspace_id?': type('string').describe(
      'The id of the workspace that the ticket type belongs to.',
    ),
    'ticket_type_attributes?': TicketTypeAttributeListSchema,
    'ticket_states?': type({
      'type?': type('string').describe(
        "String representing the object's type. Always has the value `list`.",
      ),
      'data?': type(TicketStateSchema)
        .array()
        .describe('A list of ticket states associated with a given ticket type.'),
    }).describe('A list of ticket states associated with a given ticket type.'),
    'archived?': type('boolean').describe('Whether the ticket type is archived or not.'),
    'is_internal?': type('boolean').describe(
      '`true` if tickets of this type are internal only and can never be shared with customers; `false` if they are, or can be, shared.',
    ),
    'created_at?': type('number.integer').describe(
      'The date and time the ticket type was created.',
    ),
    'updated_at?': type('number.integer').describe(
      'The date and time the ticket type was last updated.',
    ),
  }),
)
  .or('null')
  .describe('A ticket type, used to define the data fields to be captured in a ticket.')

export type TicketType = typeof TicketTypeSchema.infer

export const TicketContactsSchema = type({
  'type?': type("'contact.list'").describe('always contact.list'),
  'contacts?': type(ContactReferenceSchema)
    .array()
    .describe('The list of contacts affected by this ticket.'),
}).describe('The list of contacts affected by a ticket.')

export type TicketContacts = typeof TicketContactsSchema.infer

export const TicketPartAuthorSchema = type({
  'type?': type("'admin' | 'bot' | 'team' | 'user'").describe('The type of the author'),
  'id?': type('string').describe('The id of the author'),
  'name?': type('string | null').describe('The name of the author'),
  'email?': type('string.email').describe('The email of the author'),
}).describe('The author that wrote or triggered the part. Can be a bot, admin, team or user.')

export type TicketPartAuthor = typeof TicketPartAuthorSchema.infer

export const TicketPartSchema = type({
  'type?': type('string').describe('Always ticket_part'),
  'id?': type('string').describe('The id representing the ticket part.'),
  'part_type?': type('string').describe('The type of ticket part.'),
  'body?': type('string | null').describe('The message body, which may contain HTML.'),
  'previous_ticket_state?': type(
    "'submitted' | 'in_progress' | 'waiting_on_customer' | 'resolved'",
  ).describe('The previous state of the ticket.'),
  'ticket_state?': type(
    "'submitted' | 'in_progress' | 'waiting_on_customer' | 'resolved'",
  ).describe('The state of the ticket.'),
  'created_at?': type('number.integer').describe('The time the ticket part was created.'),
  'updated_at?': type('number.integer').describe('The last time the ticket part was updated.'),
  'assigned_to?': type(ReferenceSchema)
    .or('null')
    .describe(
      'The assignee this ticket_part assigned the ticket to, as a reference whose `type` is `admin`, `team` or `bot`. When the part unassigned the ticket, `type` is `nobody_admin` and `id` is `null`. Null when the part did not change the assignment, or when the assignee has since been deleted.',
    ),
  'admin_assignee_id?': type('number.integer | null').describe(
    'The id of the teammate that this ticket_part assigned the ticket to, or 0 if the part removed the teammate. Null or absent when the part did not change the teammate, including an unassignment that did not name which assignee it cleared. A bot is reported here, because assignment treats anything that is not a team as a teammate.',
  ),
  'team_assignee_id?': type('number.integer | null').describe(
    'The id of the team that this ticket_part assigned the ticket to, or 0 if the part removed the team. Null or absent when the part did not change the team, including an unassignment that did not name which assignee it cleared. A part can assign a team and a teammate at the same time, for example when the team uses Round Robin distribution and the teammate is resolved inline. In that case assigned_to reports only the teammate, and these two fields report each assignee separately.',
  ),
  'author?': TicketPartAuthorSchema,
  'attachments?': type(PartAttachmentSchema)
    .array()
    .describe('A list of attachments for the part.'),
  'external_id?': type('string | null').describe('The external id of the ticket part'),
  'redacted?': type('boolean').describe('Whether or not the ticket part has been redacted.'),
  'app_package_code?': type('string').describe(
    "The app package code if this part was created via API. Note this field won't show if the part was not created via API.",
  ),
  'translations?': type(
    type({
      'original?': type('string').describe(
        'The locale code identifying the language the reply was originally written in.',
      ),
    }).narrow((data) =>
      Object.entries(data).every(
        ([key, value]) => ['original'].includes(key) || type('string').allows(value),
      ),
    ),
  )
    .or('null')
    .describe(
      'A map of the reply text keyed by locale code. Backs the `ticket.admin.replied.translated` webhook topic. `original` holds the locale code the reply was written in, when it is known; every other key holds the reply translated into that locale.',
    ),
  'updated_attribute_data?': type(
    type({
      attribute: type({
        type: type("'attribute'").describe("The type of the object. Always 'attribute'."),
        id: type('string').describe('The unique identifier of the attribute.'),
        label: type('string').describe('The human-readable name of the attribute.'),
      }).describe('Information about the attribute that was updated.'),
      value: type({
        type: type("'value'").describe("The type of the object. Always 'value'."),
        id: type(
          type('string | null').describe(
            'The value for text/number/decimal/boolean/date attributes, or the ID of the list option for list attributes.',
          ),
        ).or(type('number.integer[]').describe('Array of file IDs for file attributes.')),
        label: type(
          type('string').describe(
            'The display value for text/number/decimal/boolean/date/list attributes.',
          ),
        ).or(type('string[]').describe('Array of file names for file attributes.')),
      }).describe('The new value of the attribute.'),
    }),
  )
    .or('null')
    .describe(
      'The updated attribute data of the ticket part. Only present for attribute update parts.',
    ),
}).describe('A Ticket Part represents a message in the ticket.')

export type TicketPart = typeof TicketPartSchema.infer

export const TicketPartsSchema = type({
  'type?': type("'ticket_part.list'").describe(''),
  'ticket_parts?': type(TicketPartSchema)
    .array()
    .describe('A list of Ticket Part objects for each ticket. There is a limit of 500 parts.'),
  'total_count?': type('number.integer').describe(''),
}).describe(
  'A list of Ticket Part objects for each note and event in the ticket. There is a limit of 500 parts.',
)

export type TicketParts = typeof TicketPartsSchema.infer

export const TicketSchema = type(
  type({
    'type?': type("'ticket'").describe('Always ticket'),
    'id?': type('string').describe(
      'The unique identifier for the ticket which is given by Intercom.',
    ),
    'ticket_id?': type('string').describe(
      'The ID of the Ticket used in the Intercom Inbox and Messenger. Do not use ticket_id for API queries.',
    ),
    'category?': type("'Customer' | 'Back-office' | 'Tracker'").describe('Category of the Ticket.'),
    'channel?': type('string | null').describe(
      'The channel the ticket was created through. Defaults to messenger when no channel is specified at creation.',
    ),
    'ticket_attributes?': TicketCustomAttributesSchema,
    'ticket_state?': TicketStateSchema,
    'ticket_type?': TicketTypeSchema,
    'contacts?': TicketContactsSchema,
    'admin_assignee_id?': type('number.integer').describe(
      "The id representing the admin assigned to the ticket. If it's not assigned to an admin it will return 0.",
    ),
    'team_assignee_id?': type('number.integer').describe(
      "The id representing the team assigned to the ticket. If it's not assigned to a team it will return 0.",
    ),
    'created_at?': type('number.integer').describe(
      'The time the ticket was created as a UTC Unix timestamp.',
    ),
    'updated_at?': type('number.integer').describe(
      'The last time the ticket was updated as a UTC Unix timestamp.',
    ),
    'open?': type('boolean').describe(
      'Whether or not the ticket is open. If false, the ticket is closed.',
    ),
    'snoozed_until?': type('number.integer').describe(
      'The time the ticket will be snoozed until as a UTC Unix timestamp. If null, the ticket is not currently snoozed.',
    ),
    'linked_objects?': LinkedObjectListSchema,
    'ticket_parts?': TicketPartsSchema,
    'is_shared?': type('boolean').describe(
      'Whether or not the ticket is shared with the customer.',
    ),
    'company_id?': type('string | null').describe(
      'The ID of the company the ticket is associated with. Omitted when the ticket has no company.',
    ),
    'previous_ticket_state_id?': type('string | null').describe(
      'The ID of the previous ticket state from the most recent state change. Returns null if no state change history exists. Useful for tracking state transitions for reporting and compliance.',
    ),
  }),
)
  .or('null')
  .describe('Tickets are how you track requests from your users.')

export type Ticket = typeof TicketSchema.infer

export const TicketDeletedSchema = type({
  'id?': type('string').describe('The unique identifier for the ticket.'),
  'object?': type("'ticket'").describe('always ticket'),
  'deleted?': type('boolean').describe('Whether the ticket is deleted or not.'),
}).describe('deleted ticket object')

export type TicketDeleted = typeof TicketDeletedSchema.infer

export const TicketListSchema = type({
  'type?': type("'ticket.list'").describe('Always ticket.list'),
  'tickets?': type(TicketSchema).array().describe('The list of ticket objects'),
  'total_count?': type('number.integer').describe('A count of the total number of objects.'),
  'pages?': CursorPagesSchema,
}).describe('Tickets are how you track requests from your users.')

export type TicketList = typeof TicketListSchema.infer

export const TicketReplySchema = type({
  'type?': type("'ticket_part'").describe('Always ticket_part'),
  'id?': type('string').describe('The id representing the part.'),
  'part_type?': type("'note' | 'comment' | 'quick_reply'").describe('Type of the part'),
  'body?': type('string | null').describe('The message body, which may contain HTML.'),
  'created_at?': type('number.integer').describe('The time the note was created.'),
  'updated_at?': type('number.integer').describe('The last time the note was updated.'),
  'author?': TicketPartAuthorSchema,
  'attachments?': type(PartAttachmentSchema)
    .array()
    .describe('A list of attachments for the part.'),
  'redacted?': type('boolean').describe('Whether or not the ticket part has been redacted.'),
  'app_package_code?': type('string').describe(
    "The app package code if this part was created via API. Note this field won't show if the part was not created via API.",
  ),
  'translations?': type(
    type({
      'original?': type('string').describe(
        'The locale code identifying the language the reply was originally written in.',
      ),
    }).narrow((data) =>
      Object.entries(data).every(
        ([key, value]) => ['original'].includes(key) || type('string').allows(value),
      ),
    ),
  )
    .or('null')
    .describe(
      'A map of the reply text keyed by locale code. Backs the `ticket.admin.replied.translated` webhook topic. `original` holds the locale code the reply was written in, when it is known; every other key holds the reply translated into that locale.',
    ),
}).describe('A Ticket Part representing a note, comment, or quick_reply on a ticket')

export type TicketReply = typeof TicketReplySchema.infer

export const TicketStateDetailedSchema = type(
  type({
    'type?': type('string').describe(
      "String representing the object's type. Always has the value `ticket_state`.",
    ),
    'id?': type('string').describe('The id of the ticket state'),
    'category?': type("'submitted' | 'in_progress' | 'waiting_on_customer' | 'resolved'").describe(
      'The category of the ticket state',
    ),
    'internal_label?': type('string').describe(
      'The state the ticket is currently in, in a human readable form - visible in Intercom',
    ),
    'external_label?': type('string').describe(
      'The state the ticket is currently in, in a human readable form - visible to customers, in the messenger, email and tickets portal.',
    ),
    'archived?': type('boolean').describe('Whether the ticket state is archived'),
    'ticket_types?': type({
      'type?': type('string').describe(
        "String representing the object's type. Always has the value `list`.",
      ),
      'data?': type(
        type({
          'type?': type('string').describe(
            "String representing the object's type. Always has the value `ticket_type`.",
          ),
          'id?': type('string').describe('The id representing the ticket type.'),
          'name?': type('string').describe('The name of the ticket type'),
          'description?': type('string').describe('The description of the ticket type'),
          'icon?': type('string').describe('The icon of the ticket type'),
          'archived?': type('boolean').describe('Whether the ticket type is archived or not.'),
          'is_internal?': type('boolean').describe(
            '`true` if tickets of this type are internal only and can never be shared with customers; `false` if they are, or can be, shared.',
          ),
          'category?': type("'Customer' | 'Back-office' | 'Tracker'").describe(
            'Category of the Ticket Type.',
          ),
        }),
      )
        .array()
        .describe(
          "A summary of each ticket type that uses this ticket state. It doesn't include the ticket type's attributes or ticket states; retrieve the ticket type for those.",
        ),
    }).describe('A list of the ticket types that use this ticket state.'),
  }),
)
  .or('null')
  .describe('A ticket state, used to define the state of a ticket.')

export type TicketStateDetailed = typeof TicketStateDetailedSchema.infer

export const TicketStateListSchema = type({
  'type?': type('string').describe(
    "String representing the object's type. Always has the value `list`.",
  ),
  'data?': type(TicketStateDetailedSchema)
    .array()
    .describe('A list of ticket states associated with a given ticket type.'),
}).describe('A list of ticket states associated with a given ticket type.')

export type TicketStateList = typeof TicketStateListSchema.infer

export const TicketTypeListSchema = type({
  'type?': type('string').describe(
    "String representing the object's type. Always has the value `list`.",
  ),
  'data?': type(TicketTypeSchema)
    .array()
    .describe('A list of ticket_types associated with a given workspace.'),
}).describe('A list of ticket types associated with a given workspace.')

export type TicketTypeList = typeof TicketTypeListSchema.infer

export const UntagCompanyRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 191 || ctx.mustBe('at most 191 characters'))
    .describe(
      'The name of the tag which will be untagged from the company. Names can be at most 191 characters long.',
    ),
  companies: type(
    type({
      'id?': type('string').describe('The Intercom defined id representing the company.'),
      'company_id?': type('string').describe('The company id you have defined for the company.'),
      'name?': type('string').describe(
        'The name of the company, used to look it up when neither `id` nor `company_id` is given.',
      ),
      untag: type('boolean').describe('Always set to true'),
    }),
  )
    .array()
    .describe(
      'The id, company_id or name of the company can be passed as input parameters. Companies that cannot be found are skipped.',
    ),
}).describe('You can tag a single company or a list of companies.')

export type UntagCompanyRequest = typeof UntagCompanyRequestSchema.infer

export const UpdateAudienceRequestSchema = type({
  'name?': type('string').describe('The name of the audience.'),
  'predicates?': type(PredicateSchema)
    .array()
    .describe('The predicates that define which contacts belong to the audience.'),
  'role_predicates?': type(PredicateSchema)
    .array()
    .describe('Role-based predicates that further filter audience membership by contact role.'),
}).describe(
  'The request payload for updating an audience. All fields are optional — only provided fields will be updated.',
)

export type UpdateAudienceRequest = typeof UpdateAudienceRequestSchema.infer

export const PublishArticleDraftRequestSchema = type(
  type({
    'locales?': type('string[]').describe(
      'The locales whose staged drafts should be published. Required on\nmultilingual workspaces; each locale must have a pending draft.\n',
    ),
    'author_id?': type('number.integer').describe(
      'The id of the teammate to publish as. This is only used when the access token is not associated with a teammate, and is then required; omitting it returns 400 `parameter_not_found`. Otherwise the authenticating teammate is used. Must be a teammate on the workspace.',
    ),
  }),
)
  .or('null')
  .describe(
    "Optional body for publishing a staged article draft. On a single-language\nworkspace the body can be omitted. On a multilingual workspace, `locales`\nis required and lists which locales' drafts to publish.\n",
  )

export type PublishArticleDraftRequest = typeof PublishArticleDraftRequestSchema.infer

export const UpdateArticleRequestSchema = type(
  type({
    'title?': type('string').describe(
      "The title of the article. For multilingual articles, this will be the title of the default language's content.",
    ),
    'description?': type('string').describe(
      "The description of the article. For multilingual articles, this will be the description of the default language's content.",
    ),
    'body?': type('string').describe(
      "The content of the article in HTML. For multilingual articles, this will be the body of the default language's content. Mutually exclusive with `body_markdown`.",
    ),
    'body_markdown?': type('string').describe(
      "The content of the article in markdown. For multilingual articles, this will be the body of the default language's content. An alternative to `body` — you can provide content as markdown instead of HTML. Mutually exclusive with `body`.",
    ),
    'author_id?': type('number.integer').describe(
      "The id of the author of the article. For multilingual articles, this will be the id of the author of the default language's content. Must be a teammate on the help center's workspace.",
    ),
    'state?': type("'published' | 'draft'").describe(
      "Whether the article will be `published` or will be a `draft`. Omitting this field leaves the publish state unchanged, so a draft stays a draft and an edit to a published article goes live immediately unless that article already has a pending draft or a scheduled publish time is set in the same request. For multilingual articles, this will be the state of the default language's content.",
    ),
    'parent_id?': type('string | null').describe(
      "The id of the collection or section to move the article into. Omitting this field or sending `null` leaves the article's parent unchanged. Send `home` to remove the article from its collection so that it stands alone.",
    ),
    'parent_ids?': type('number.integer[]').describe(
      'The ids of the parent collections to place this article in. Send an empty array to remove the article from all collections. When provided, this takes precedence over `parent_id`.',
    ),
    'translated_content?': ArticleTranslatedContentSchema,
    'folder_id?': type('number.integer | null').describe(
      'The ID of the folder to place this article in, or null to remove it from its folder.',
    ),
    'audience_ids?': type('number.integer[] | null').describe(
      'The list of audience IDs to assign to this article for Fin AI Agent targeting. Sending a top-level `audience_ids` broadcasts the same set to every locale. Sending `audience_ids: []` clears all audience memberships from every locale. For per-locale targeting, use `translated_content.<locale>.audience_ids` instead. Sending both top-level and per-locale in the same request causes top-level to win. Unknown audience IDs return a 404 error. No partial commit occurs.',
    ),
    'ai_chatbot_availability?': type('boolean').describe(
      "Whether the article should be available for AI Chatbot (Fin). For multilingual articles, this sets the default language's availability.",
    ),
    'ai_copilot_availability?': type('boolean').describe(
      "Whether the article should be available for AI Copilot. For multilingual articles, this sets the default language's availability.",
    ),
    'ai_sales_agent_availability?': type('boolean').describe(
      "Whether the article should be available for AI Sales Agent. For multilingual articles, this sets the default language's availability.",
    ),
    'scheduled_publish_at?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe(
        'ISO 8601 timestamp at which to schedule a future publish of the article. When set together with `state: "published"`, the article is scheduled instead of published immediately. Setting `null` cancels a pending publish schedule. Timestamps in the past or equal to the current time are rejected with 400 `parameter_invalid` — the value must be strictly in the future. Combining with `state: "draft"` returns 400 `parameter_invalid`. Sending in the same request as `scheduled_unpublish_at` returns 400 — only one pending schedule per article. Empty string returns 400 `parameter_invalid`.',
      ),
    'scheduled_unpublish_at?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe(
        'ISO 8601 timestamp at which to schedule a future unpublish of the article. The article must already be published; setting `state: "published"` in the same request does not count, and the request returns 400 `parameter_invalid`. Combining with `state: "draft"` also returns 400 `parameter_invalid`. The value must be strictly in the future; timestamps in the past or equal to the current time are rejected with 400 `parameter_invalid`. Setting `null` cancels a pending unpublish schedule. Sending in the same request as `scheduled_publish_at` returns 400 — only one pending schedule per article. Empty string returns 400 `parameter_invalid`.',
      ),
  }),
)
  .or('null')
  .describe('You can Update an Article')

export type UpdateArticleRequest = typeof UpdateArticleRequestSchema.infer

export const UpdateInternalArticleRequestSchema = type(
  type({
    'title?': type('string').describe('The title of the article.'),
    'body?': type('string').describe(
      'The content of the article in HTML. Mutually exclusive with `body_markdown`.',
    ),
    'body_markdown?': type('string').describe(
      'The content of the article in markdown. An alternative to `body` — you can provide content as markdown instead of HTML. Mutually exclusive with `body` and `json_blocks`.',
    ),
    'json_blocks?': type(type({}))
      .array()
      .describe(
        'The content of the article as a list of content blocks. Used only when `body` is not provided. Cannot be combined with `body_markdown`. If none of `body`, `body_markdown` and `json_blocks` is provided, the existing content is kept.',
      ),
    'locale?': type('string').describe(
      'The locale of the article. If omitted, the existing locale is kept.',
    ),
    'author_id?': type('number.integer').describe('The id of the author of the article.'),
    'owner_id?': type('number.integer').describe('The id of the author of the article.'),
    'folder_id?': type('number.integer | null').describe(
      'The ID of the folder to place this article in. Pass `null` to remove it from its folder. If omitted, the folder is unchanged.',
    ),
    'audience_ids?': type('number.integer[] | null').describe(
      'The list of audience IDs to target this internal article to for Fin AI Agent. Omitting the field leaves existing audience memberships unchanged (PATCH semantics). Pass `[]` to clear all audience memberships. Unknown audience IDs return a `404` error with no partial commit.',
    ),
    'ai_chatbot_availability?': type('boolean').describe(
      'Whether the internal article should be available for AI Chatbot (Fin).',
    ),
    'ai_copilot_availability?': type('boolean').describe(
      'Whether the internal article should be available for AI Copilot.',
    ),
    'ai_sales_agent_availability?': type('boolean').describe(
      'Whether the internal article should be available for AI Sales Agent.',
    ),
  }),
)
  .or('null')
  .describe('You can Update an Internal Article')

export type UpdateInternalArticleRequest = typeof UpdateInternalArticleRequestSchema.infer

export const UpdateCollectionRequestSchema = type({
  'name?': type('string').describe(
    "The name of the collection. For multilingual collections, this will be the name of the default language's content.",
  ),
  'description?': type('string').describe(
    "The description of the collection. For multilingual collections, this will be the description of the default language's content.",
  ),
  'icon?': type('string').describe(
    "The icon of the collection, for example `book-bookmark`. If you leave out `icon`, or send it empty, the collection's icon is reset to `folder`.",
  ),
  'translated_content?': type(GroupTranslatedContentSchema).or('null'),
  'parent_id?': type('string | null').describe(
    'The id of the parent collection to move the collection into. Omitting this field or sending `null` leaves the collection where it is. Send `home` to move it to the first level.',
  ),
  'help_center_id?': type('number.integer | null').describe(
    "Checked against the collection's Help Center but not applied, so it can't move the collection to another Help Center.",
  ),
}).describe('You can update a collection')

export type UpdateCollectionRequest = typeof UpdateCollectionRequestSchema.infer

export const UpdateContactRequestSchema = type({
  'role?': type('string').describe(
    "The role of the contact, either `user` or `lead`. Any other value is ignored. A user can't be changed to a lead; sending `lead` for a user returns a `400` error.",
  ),
  'external_id?': type('string').describe(
    'A unique identifier for the contact which is given to Intercom',
  ),
  'email?': type('string').describe('The contacts email'),
  'email_verified?': type('boolean | null').describe(
    "Whether the contact has proved they own this email address, for example through a confirmation link or one-time code you sent. Send it together with `email`. `email_verified` without `email` is rejected.\n\nChanging a contact's email resets it to not verified. Intercom reuses leads with a verified email when an inbound email, conversation or ticket matches the address.",
  ),
  'phone?': type('string | null').describe('The contacts phone'),
  'name?': type('string | null').describe('The contacts name'),
  'avatar?': type('string | null').describe('An image URL containing the avatar of a contact'),
  'signed_up_at?': type('number.integer | null').describe(
    '(Unix timestamp in seconds) The time specified for when a contact signed up.',
  ),
  'last_seen_at?': type('number.integer | null').describe(
    '(Unix timestamp in seconds) The time when the contact was last seen (either where the Intercom Messenger was installed or when specified manually).',
  ),
  'owner_id?': type('string | null').describe(
    'The id of an admin that has been assigned account ownership of the contact',
  ),
  'unsubscribed_from_emails?': type('boolean | null').describe(
    'Whether the contact is unsubscribed from emails',
  ),
  'sms_consent?': type('boolean').describe(
    'Whether the contact has consented to receive SMS messages.',
  ),
  'unsubscribed_from_sms?': type('boolean').describe(
    'Whether the contact is unsubscribed from SMS messages.',
  ),
  'language_override?': type('string | null').describe(
    'A preferred language setting for the contact, used by the Intercom Messenger even if their browser settings change.',
  ),
  'custom_attributes?': type(type({}))
    .or('null')
    .describe('The custom attributes which are set for the contact'),
}).describe('You can update a contact')

export type UpdateContactRequest = typeof UpdateContactRequestSchema.infer

export const UpdateContentImportSourceRequestSchema = type({
  sync_behavior: type("'api' | 'automatic' | 'manual'").describe(
    'If you intend to create or update External Pages via the API, this should be set to `api`. You can not change the value to or from api.',
  ),
  'status?': type("'active' | 'deactivated'").describe('The status of the content import source.'),
  url: type('string').describe(
    'The URL of the content import source. It must be an http or https URL whose host is a valid public domain name. This may only be different from the existing value if the sync behavior is API.',
  ),
  'audience_ids?': type('number.integer | number.integer[] | null').describe(
    'The unique identifiers for the audiences to associate with this content import source. Can be a single integer or an array of integers. Set to null or an empty array to remove all audiences.',
  ),
  'apply_audience_to_existing_content?': type('boolean').describe(
    'When true, the audience will be applied to all existing external pages belonging to this content import source.',
  ),
}).describe('You can modify a Content Import Source of your Fin Content Library.')

export type UpdateContentImportSourceRequest = typeof UpdateContentImportSourceRequestSchema.infer

export const UpdateConversationRequestSchema = type({
  'read?': type('boolean').describe('Mark a conversation as read within Intercom.'),
  'title?': type('string').describe('The title given to the conversation'),
  'custom_attributes?': CustomAttributesRequestSchema,
  'company_id?': type('string').describe(
    'The ID of the company that the conversation is associated with. The unique identifier for the company which is given by Intercom. Set to nil to remove company.',
  ),
}).describe('Payload of the request to update a conversation')

export type UpdateConversationRequest = typeof UpdateConversationRequestSchema.infer

export const UpdateDataAttributeRequestSchema = type(
  type({
    options: type(type({ 'value?': 'string' }))
      .array()
      .describe(
        'Array of objects representing the options of the list, with `value` as the key and the option as the value. At least two options are required.',
      ),
  }),
)
  .or('unknown')
  .describe('')

export type UpdateDataAttributeRequest = typeof UpdateDataAttributeRequestSchema.infer

export const UpdateExternalPageRequestSchema = type({
  title: type('string').describe('The title of the external page.'),
  html: type('string').describe('The body of the external page in HTML.'),
  'url?': type('string').describe(
    "The URL of the external page. This will be used by Fin to link end users to the page it based its answer on. If omitted, the page's existing URL is removed.",
  ),
  'ai_agent_availability?': type('boolean').describe(
    'Whether the external page should be used to answer questions by AI Agent.',
  ),
  'ai_copilot_availability?': type('boolean').describe(
    'Whether the external page should be used to answer questions by AI Copilot.',
  ),
  'ai_sales_agent_availability?': type('boolean').describe(
    'Whether the external page should be used to answer questions by AI Sales Agent.',
  ),
  locale: type('string').describe(
    'The language code of the external page, for example `en` or `fr`. It must be a language supported by the workspace.',
  ),
  source_id: type('number.integer').describe(
    'The unique identifier for the source of the external page which was given by Intercom. Every external page must be associated with a Content Import Source which represents the place it comes from and from which it inherits a default audience (configured in the UI). For a new source, make a POST request to the Content Import Source endpoint and an ID for the source will be returned in the response.',
  ),
  external_id: type('string').describe(
    'The identifier for the external page which was given by the source. Must be unique for the source.',
  ),
  'audience_ids?': type('number.integer[] | null').describe(
    'The list of audience IDs to target this external page to for Fin AI Agent. Replaces all existing audience memberships. Omitting the field leaves existing audience memberships unchanged. Pass `[]` to clear all audience memberships. Unknown audience IDs return a `404` error.',
  ),
}).describe('You can update an External Page in your Fin Content Library.')

export type UpdateExternalPageRequest = typeof UpdateExternalPageRequestSchema.infer

export const UpdateTicketRequestSchema = type({
  'ticket_attributes?': type({}).describe('The attributes set on the ticket.'),
  'ticket_state_id?': type('string').describe(
    'The ID of the ticket state associated with the ticket type.',
  ),
  'company_id?': type('string').describe(
    'The ID of the company that the ticket is associated with. The unique identifier for the company which is given by Intercom. Set to nil to remove company.',
  ),
  'open?': type('boolean').describe(
    'Specify if a ticket is open. Set to false to close a ticket. Closing a ticket will also unsnooze it.',
  ),
  'is_shared?': type('boolean').describe(
    "Set to `true` to share a ticket with the customer. Only a ticket that isn't shared yet can be shared: a Back-office ticket, of a ticket type that isn't internal, that is linked to a conversation with no other shared linked ticket. Sending `false`, or `true` for a ticket that is already shared (Customer tickets are shared by default) or can't be shared (Tracker tickets), returns a `400`.",
  ),
  'snoozed_until?': type('number.integer').describe('The time you want the ticket to reopen.'),
  'admin_id?': type('number.integer').describe(
    'The ID of the admin performing ticket update. Needed for workflows execution and attributing actions to specific admins.',
  ),
  'assignee_id?': type('string').describe(
    'The ID of the admin or team to which the ticket is assigned. Set this 0 to unassign it.',
  ),
}).describe('You can update a Ticket')

export type UpdateTicketRequest = typeof UpdateTicketRequestSchema.infer

export const UpdateTicketTypeAttributeRequestSchema = type({
  'name?': type('string').describe('The name of the ticket type attribute'),
  'description?': type('string').describe(
    'The description of the attribute presented to the teammate or contact',
  ),
  'required_to_create?': type('boolean').describe(
    'Whether the attribute is required to be filled in when teammates are creating the ticket in Inbox.',
  ),
  'required_to_create_for_contacts?': type('boolean').describe(
    'Whether the attribute is required to be filled in when contacts are creating the ticket in Messenger.',
  ),
  'visible_on_create?': type('boolean').describe(
    'Whether the attribute is visible to teammates when creating a ticket in Inbox.',
  ),
  'visible_to_contacts?': type('boolean').describe(
    'Whether the attribute is visible to contacts when creating a ticket in Messenger.',
  ),
  'multiline?': type('boolean').describe(
    'Whether the attribute allows multiple lines of text (only applicable to string attributes)',
  ),
  'list_items?': type('string').describe(
    'A comma delimited list of items for the attribute value (only applicable to list attributes)',
  ),
  'allow_multiple_values?': type('boolean').describe(
    'Whether the attribute allows multiple files to be attached to it (only applicable to file attributes)',
  ),
  'archived?': type('boolean').describe(
    'Whether the attribute should be archived and not shown during creation of the ticket (it will still be present on previously created tickets)',
  ),
}).describe('You can update a Ticket Type Attribute')

export type UpdateTicketTypeAttributeRequest = typeof UpdateTicketTypeAttributeRequestSchema.infer

export const UpdateTicketTypeRequestSchema = type(
  type({
    'name?': type('string').describe('The name of the ticket type.'),
    'description?': type('string').describe('The description of the ticket type.'),
    'category?': type("'Customer' | 'Back-office' | 'Tracker'").describe(
      'Category of the Ticket Type.',
    ),
    'icon?': type('string').describe('The icon of the ticket type.'),
    'archived?': type('boolean').describe('The archived status of the ticket type.'),
    'is_internal?': type('boolean').describe(
      'Whether the tickets associated with this ticket type are intended for internal use only or will be shared with customers. This is currently a limited attribute.',
    ),
  }),
)
  .or('null')
  .describe(
    'The request payload for updating a ticket type.\nYou can copy the `icon` property for your ticket type from [Twemoji Cheatsheet](https://twemoji-cheatsheet.vercel.app/)\n',
  )

export type UpdateTicketTypeRequest = typeof UpdateTicketTypeRequestSchema.infer

export const UpdateVisitorRequestSchema = type('unknown | unknown').describe(
  'Update an existing visitor.',
)

export type UpdateVisitorRequest = typeof UpdateVisitorRequestSchema.infer

export const VisitorSchema = type(
  type({
    'type?': type('string').describe("Value is 'visitor'"),
    'id?': type('string').describe('The Intercom defined id representing the Visitor.'),
    'user_id?': type('string').describe('Automatically generated identifier for the Visitor.'),
    'anonymous?': type('boolean').describe('Identifies if this visitor is anonymous.'),
    'email?': type('string.email').describe('The email of the visitor.'),
    'phone?': type('string | null').describe('The phone number of the visitor.'),
    'name?': type('string | null').describe('The name of the visitor.'),
    'pseudonym?': type('string | null').describe('The pseudonym of the visitor.'),
    'avatar?': type({
      'type?': type('string').describe(''),
      'image_url?': type('string.url | null').describe(
        'This object represents the avatar associated with the visitor.',
      ),
    }),
    'app_id?': type('string').describe('The id of the app the visitor is associated with.'),
    'companies?': type({
      'type?': type("'company.list'").describe('The type of the object'),
      'companies?': type(
        type({
          'type?': type("'company'").describe('The type of the object'),
          'company_id?': type('string | null').describe(
            'The company id you have defined for the company.',
          ),
          'id?': type('string').describe('The Intercom defined id representing the company.'),
          'name?': type('string').describe('The name of the company.'),
        }),
      )
        .array()
        .describe('Companies are returned in a reduced form here, with only these four keys.'),
    }),
    'location_data?': type({
      'type?': type('string').describe(''),
      'city_name?': type('string').describe('The city name of the visitor.'),
      'continent_code?': type('string').describe('The continent code of the visitor.'),
      'country_code?': type('string').describe('The country code of the visitor.'),
      'country_name?': type('string').describe('The country name of the visitor.'),
      'postal_code?': type('string').describe('The postal code of the visitor.'),
      'region_name?': type('string').describe('The region name of the visitor.'),
      'timezone?': type('string').describe('The timezone of the visitor.'),
    }),
    'last_request_at?': type('number.integer').describe(
      'The time the Lead last recorded making a request.',
    ),
    'created_at?': type('number.integer').describe('The time the Visitor was added to Intercom.'),
    'remote_created_at?': type('number.integer').describe(
      'The time the Visitor was added to Intercom.',
    ),
    'signed_up_at?': type('number.integer').describe(
      'The time the Visitor signed up for your product.',
    ),
    'updated_at?': type('number.integer').describe('The last time the Visitor was updated.'),
    'session_count?': type('number.integer').describe(
      'The number of sessions the Visitor has had.',
    ),
    'social_profiles?': type({
      'type?': type("'social_profile.list'").describe('The type of the object'),
      'social_profiles?': 'string[]',
    }),
    'owner_id?': type('string | null').describe('The id of the admin that owns the Visitor.'),
    'unsubscribed_from_emails?': type('boolean').describe(
      'Whether the Visitor is unsubscribed from emails.',
    ),
    'marked_email_as_spam?': type('boolean').describe(
      'Identifies if this visitor has marked an email as spam.',
    ),
    'has_hard_bounced?': type('boolean').describe(
      'Identifies if this visitor has had a hard bounce.',
    ),
    'tags?': type({
      'type?': type("'tag.list'").describe('The type of the object'),
      'tags?': type(
        type({
          'type?': type("'tag'").describe('The type of the object'),
          'id?': type('string').describe('The id of the tag.'),
          'name?': type('string').describe('The name of the tag.'),
        }),
      ).array(),
    }),
    'segments?': type({
      'type?': type("'segment.list'").describe('The type of the object'),
      'segments?': type(
        type({
          'type?': type("'segment'").describe('The type of the object'),
          'id?': type('string').describe('The Intercom defined id representing the segment.'),
        }),
      ).array(),
    }),
    'custom_attributes?': type({
      '[string]': 'string | null | number.integer | number | boolean',
    }).describe('The custom attributes you have set on the Visitor.'),
    'referrer?': type('string | null').describe('The referer of the visitor.'),
    'utm_campaign?': type('string | null').describe('The utm_campaign of the visitor.'),
    'utm_content?': type('string | null').describe('The utm_content of the visitor.'),
    'utm_medium?': type('string | null').describe('The utm_medium of the visitor.'),
    'utm_source?': type('string | null').describe('The utm_source of the visitor.'),
    'utm_term?': type('string | null').describe('The utm_term of the visitor.'),
    'do_not_track?': type('boolean | null').describe(
      'Identifies if this visitor has do not track enabled.',
    ),
  }),
)
  .or('null')
  .describe(
    'Visitors are useful for representing anonymous people that have not yet been identified. They usually represent website visitors. Visitors are not visible in Intercom platform. The Visitors resource provides methods to fetch, update, convert and delete.',
  )

export type Visitor = typeof VisitorSchema.infer

export const VisitorDeletedObjectSchema = type({
  'id?': type('string').describe(
    'The unique identifier for the visitor which is given by Intercom.',
  ),
  'type?': type("'visitor'").describe('The type of object which was deleted'),
  'user_id?': type('string').describe('Automatically generated identifier for the Visitor.'),
}).describe('Response returned when an object is deleted')

export type VisitorDeletedObject = typeof VisitorDeletedObjectSchema.infer

export const WorkflowExportSchema = type({
  'export_version?': type('string').describe('The version of the export format.'),
  'exported_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the export was generated.'),
  'app_id?': type('number.integer').describe('The workspace identifier.'),
  'workflow?': type({
    'id?': type('string').describe(
      "The unique identifier for the workflow. This is not the ruleset ID that the export endpoint's `id` path parameter expects.",
    ),
    'title?': type('string').describe('The title of the workflow.'),
    'description?': type('string | null').describe('The description of the workflow.'),
    'trigger_type?': type('string').describe('The type of trigger that starts this workflow.'),
    'state?': type("'live' | 'draft' | 'paused'").describe('The current state of the workflow.'),
    'target_channels?': type('string[]').describe('The channels this workflow targets.'),
    'preferred_devices?': type('string[]').describe('The preferred devices for this workflow.'),
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('When the workflow was created.'),
    'updated_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('When the workflow was last updated.'),
    'targeting?': type(type({})).or('null').describe('The targeting rules for this workflow.'),
    'snapshot?': type(type({}))
      .or('null')
      .describe('The current snapshot of workflow steps and configuration.'),
    'attributes?': type(type({})).array().describe('Custom attributes defined for this workflow.'),
    'embedded_rules?': type(type({})).array().describe('Rules embedded within the workflow steps.'),
  }).describe('The workflow configuration.'),
}).describe('A workflow export containing the complete workflow configuration.')

export type WorkflowExport = typeof WorkflowExportSchema.infer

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
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': AdminWithAppSchema['~standard'] },
})

export const getMacrosIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': MacroSchema['~standard'] },
})

export const getMacrosHandler = defineHandler({
  query: {
    '~standard': type({
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 150'),
      'starting_after?': 'string',
      'updated_since?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': MacroListSchema['~standard'] },
})

export const putAdminsAdminIdAwayHandler = defineHandler({
  param: {
    '~standard': type({
      admin_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: {
    '~standard': type({
      away_mode_enabled: type('boolean').describe(
        'Set to `true` to change the status of the admin to away, or `false` to set them back to active.',
      ),
      away_mode_reassign: type('boolean').describe(
        'Set to "true" to assign any new conversation replies to your default inbox.',
      ),
      'away_status_reason_id?': type('number.integer').describe(
        "The unique identifier of the away status reason. Only allowed when `away_mode_enabled` is `true`, and the reason can't be archived, unless it is already the admin's current reason. Required if your workspace makes away status reasons mandatory.",
      ),
    })['~standard'],
  },
  response: { '~standard': AdminSchema['~standard'] },
})

export const getAdminsActivityLogsHandler = defineHandler({
  query: {
    '~standard': type({
      'created_at_after?': 'string',
      'created_at_before?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': ActivityLogListSchema['~standard'] },
})

export const postAdminsActivityLogsSearchHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: {
    '~standard': type({
      'created_at_after?': type('number.integer').describe(
        'The start date that you request data for. It must be formatted as a UNIX timestamp. If you leave it out, it defaults to 30 days before the request.',
      ),
      'created_at_before?': type('number.integer').describe(
        'The end date that you request data for. It must be formatted as a UNIX timestamp. If you leave it out, it defaults to the time of the request.',
      ),
      'event_types?': type('string[]').describe(
        'An optional list of event types to filter activity logs by. Use the list all activity log event types endpoint to retrieve available values.',
      ),
      'page?': type('number.integer').describe('The page number of results to return.'),
      'per_page?': type('number.integer >= 1 & number.integer <= 250').describe(
        'The number of results per page. Must be between 1 and 250.',
      ),
    })['~standard'],
  },
  response: { '~standard': ActivityLogListSchema['~standard'] },
})

export const getAdminsActivityLogEventTypesHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': ActivityLogEventTypeListSchema['~standard'] },
})

export const getAdminsHandler = defineHandler({
  query: {
    '~standard': type({
      'display_avatar?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': AdminListSchema['~standard'] },
})

export const getAdminsAdminIdHandler = defineHandler({
  param: {
    '~standard': type({
      admin_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': AdminSchema['~standard'] },
})

export const deleteAdminsRemoveHandler = defineHandler({
  query: {
    '~standard': type({
      admin_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      reassign_messages_admin_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      reassign_owner_admin_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      reassign_articles_author_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      reassign_conversations_admin_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'reassign_replies_teams?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'team_id?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'assignee_id?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          }),
        ).array(),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: {
    '~standard': type({
      'id?': type('string').describe('The unique identifier of the removed admin.'),
      'object?': "'admin'",
      'removed?': type("'true'").describe(
        'Whether the admin was removed. Returned as the string `"true"`.',
      ),
    })['~standard'],
  },
})

export const getOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsIdHandler =
  defineHandler({
    param: { '~standard': type({ office_hours_schedule_id: 'string', id: 'string' })['~standard'] },
    header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
    response: { '~standard': OfficeHoursExceptionSchema['~standard'] },
  })

export const putOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsIdHandler =
  defineHandler({
    param: { '~standard': type({ office_hours_schedule_id: 'string', id: 'string' })['~standard'] },
    header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
    json: { '~standard': UpdateOfficeHoursExceptionRequestSchema['~standard'] },
    response: { '~standard': OfficeHoursExceptionSchema['~standard'] },
  })

export const deleteOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsIdHandler =
  defineHandler({
    param: { '~standard': type({ office_hours_schedule_id: 'string', id: 'string' })['~standard'] },
    header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
    response: {
      '~standard': type({ 'id?': 'string', 'object?': 'string', 'deleted?': 'boolean' })[
        '~standard'
      ],
    },
  })

export const getOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsHandler =
  defineHandler({
    param: { '~standard': type({ office_hours_schedule_id: 'string' })['~standard'] },
    header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
    response: { '~standard': OfficeHoursExceptionListSchema['~standard'] },
  })

export const postOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsHandler =
  defineHandler({
    param: { '~standard': type({ office_hours_schedule_id: 'string' })['~standard'] },
    header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
    json: { '~standard': CreateOfficeHoursExceptionRequestSchema['~standard'] },
    response: { '~standard': OfficeHoursExceptionSchema['~standard'] },
  })

export const getOfficeHoursSchedulesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': OfficeHoursScheduleSchema['~standard'] },
})

export const putOfficeHoursSchedulesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': UpdateOfficeHoursScheduleRequestSchema['~standard'] },
  response: { '~standard': OfficeHoursScheduleSchema['~standard'] },
})

export const deleteOfficeHoursSchedulesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: {
    '~standard': type({ 'id?': 'string', 'object?': 'string', 'deleted?': 'boolean' })['~standard'],
  },
})

export const getOfficeHoursSchedulesHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': OfficeHoursScheduleListSchema['~standard'] },
})

export const postOfficeHoursSchedulesHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': CreateOfficeHoursScheduleRequestSchema['~standard'] },
  response: { '~standard': OfficeHoursScheduleSchema['~standard'] },
})

export const getAiContentImportSourcesHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 150'),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': ContentImportSourcesListSchema['~standard'] },
})

export const postAiContentImportSourcesHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': CreateContentImportSourceRequestSchema['~standard'] },
  response: { '~standard': ContentImportSourceSchema['~standard'] },
})

export const getAiContentImportSourcesSourceIdHandler = defineHandler({
  param: { '~standard': type({ source_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': ContentImportSourceSchema['~standard'] },
})

export const putAiContentImportSourcesSourceIdHandler = defineHandler({
  param: { '~standard': type({ source_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': UpdateContentImportSourceRequestSchema['~standard'] },
  response: { '~standard': ContentImportSourceSchema['~standard'] },
})

export const deleteAiContentImportSourcesSourceIdHandler = defineHandler({
  param: { '~standard': type({ source_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
})

export const getAiExternalPagesHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 150'),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': ExternalPagesListSchema['~standard'] },
})

export const postAiExternalPagesHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': CreateExternalPageRequestSchema['~standard'] },
  response: { '~standard': ExternalPageSchema['~standard'] },
})

export const getAiExternalPagesPageIdHandler = defineHandler({
  param: { '~standard': type({ page_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': ExternalPageSchema['~standard'] },
})

export const putAiExternalPagesPageIdHandler = defineHandler({
  param: { '~standard': type({ page_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': UpdateExternalPageRequestSchema['~standard'] },
  response: { '~standard': ExternalPageSchema['~standard'] },
})

export const deleteAiExternalPagesPageIdHandler = defineHandler({
  param: { '~standard': type({ page_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': ExternalPageSchema['~standard'] },
})

export const postAiExternalPagesExternalPageIdTagsHandler = defineHandler({
  param: { '~standard': type({ external_page_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: {
    '~standard': type({
      id: type('string').describe(
        'The unique identifier of the tag to apply, as given by Intercom.',
      ),
      'admin_id?': type('string | null').describe(
        'Optional id of the teammate to attribute the tagging to. Defaults to the authenticating teammate.',
      ),
    })['~standard'],
  },
  response: { '~standard': TagSchema['~standard'] },
})

export const deleteAiExternalPagesExternalPageIdTagsIdHandler = defineHandler({
  param: { '~standard': type({ external_page_id: 'string', id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': TagSchema['~standard'] },
})

export const getArticlesHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 250'),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': ArticleListSchema['~standard'] },
})

export const postArticlesHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': CreateArticleRequestSchema['~standard'] },
  response: { '~standard': ArticleSchema['~standard'] },
})

export const getArticlesArticleIdHandler = defineHandler({
  param: {
    '~standard': type({
      article_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': ArticleSchema['~standard'] },
})

export const putArticlesArticleIdHandler = defineHandler({
  param: {
    '~standard': type({
      article_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': UpdateArticleRequestSchema['~standard'] },
  response: { '~standard': ArticleSchema['~standard'] },
})

export const deleteArticlesArticleIdHandler = defineHandler({
  param: {
    '~standard': type({
      article_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': DeletedArticleObjectSchema['~standard'] },
})

export const getArticlesIdDraftHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': ArticleSchema['~standard'] },
})

export const putArticlesIdDraftHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': UpdateArticleRequestSchema['~standard'] },
  response: { '~standard': ArticleSchema['~standard'] },
})

export const postArticlesIdDraftPublishHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': PublishArticleDraftRequestSchema['~standard'] },
  response: { '~standard': ArticleSchema['~standard'] },
})

export const postArticlesArticleIdTagsHandler = defineHandler({
  param: {
    '~standard': type({
      article_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: {
    '~standard': type({
      id: type('string').describe(
        'The unique identifier of the tag to apply, as given by Intercom.',
      ),
      'admin_id?': type('string | null').describe(
        'Optional id of the teammate to attribute the tagging to. Defaults to the authenticating teammate. Does not affect authorization.',
      ),
    })['~standard'],
  },
  response: { '~standard': TagSchema['~standard'] },
})

export const deleteArticlesArticleIdTagsIdHandler = defineHandler({
  param: {
    '~standard': type({
      article_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id: 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': TagSchema['~standard'] },
})

export const getArticlesArticleIdVersionsHandler = defineHandler({
  param: {
    '~standard': type({
      article_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'locale?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': ArticleVersionListSchema['~standard'] },
})

export const getArticlesArticleIdVersionsIdHandler = defineHandler({
  param: {
    '~standard': type({
      article_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id: 'string',
    })['~standard'],
  },
  query: { '~standard': type({ 'locale?': 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': ArticleVersionSchema['~standard'] },
})

export const getArticlesSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'phrase?': type('string').narrow(
        (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
      ),
      'state?': "'published' | 'draft' | 'all'",
      'help_center_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'highlight?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': ArticleSearchResponseSchema['~standard'] },
})

export const getAwayStatusReasonsHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': AwayStatusReasonListSchema['~standard'] },
})

export const getAudiencesHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': AudienceListSchema['~standard'] },
})

export const postAudiencesHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': CreateAudienceRequestSchema['~standard'] },
  response: { '~standard': AudienceSchema['~standard'] },
})

export const getAudiencesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': AudienceSchema['~standard'] },
})

export const putAudiencesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': UpdateAudienceRequestSchema['~standard'] },
  response: { '~standard': AudienceSchema['~standard'] },
})

export const deleteAudiencesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
})

export const postExportReportingDataEnqueueHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: {
    '~standard': type({
      dataset_id: 'string',
      attribute_ids: type('string[]').describe(
        'List of attribute identifiers to include in the export. Requires qualified_id format (e.g., "people.Brand", "standard.conversation_id"). Use the qualified_id returned from the get_datasets response.',
      ),
      start_time: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          "Start of the export period, as a Unix timestamp in seconds. Must be within your workspace's reporting data retention period, which is 2 years by default (3 years for workspaces with extended retention).",
        ),
      end_time: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'End of the export period, as a Unix timestamp in seconds. Must not be earlier than start_time and must also be within the retention period.',
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'job_identifier?': 'string',
      'status?': type('string').describe(
        'The status of the job. A newly enqueued job is `pending`.',
      ),
      'download_url?': type('string').describe('Empty until the job is complete.'),
      'download_expires_at?': type('string').describe('Empty until the job is complete.'),
    })['~standard'],
  },
})

export const getExportReportingDataJobIdentifierHandler = defineHandler({
  param: { '~standard': type({ job_identifier: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: {
    '~standard': type({
      'job_identifier?': type('string').describe('Unique identifier of the job.'),
      'status?': type("'pending' | 'complete' | 'failed'").describe('The status of the job.'),
      'download_url?': type('string').describe(
        'The URL to download the export from. Empty until the job is complete.',
      ),
      'download_expires_at?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      )
        .or(
          type('string').narrow(
            (data, ctx) => [...data].length <= 0 || ctx.mustBe('at most 0 characters'),
          ),
        )
        .describe(
          'The time after which the export can no longer be downloaded, as a Unix timestamp in seconds. Empty string until the job is complete.',
        ),
    })['~standard'],
  },
})

export const getExportReportingDataGetDatasetsHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: {
    '~standard': type({
      'type?': 'string',
      'data?': type(
        type({
          'id?': 'string',
          'name?': 'string',
          'description?': 'string',
          'default_time_attribute_id?': 'string',
          'attributes?': type(
            type({
              'id?': type('string').describe(
                'The simple attribute identifier. Note that this may be ambiguous if the same name exists across different attribute types. Use qualified_id when calling the enqueue endpoint.',
              ),
              'qualified_id?': type('string').describe(
                'A namespaced identifier that uniquely identifies the attribute across all types. Format is "prefix.name" (e.g., "people.Brand", "conversation.Brand"). Required when calling the enqueue endpoint.',
              ),
              'name?': 'string',
            }),
          ).array(),
        }),
      ).array(),
    })['~standard'],
  },
})

export const postExportContentDataHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': CreateDataExportsRequestSchema['~standard'] },
  response: { '~standard': DataExportSchema['~standard'] },
})

export const getExportContentDataJobIdentifierHandler = defineHandler({
  param: { '~standard': type({ job_identifier: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': DataExportSchema['~standard'] },
})

export const postExportCancelJobIdentifierHandler = defineHandler({
  param: { '~standard': type({ job_identifier: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': DataExportSchema['~standard'] },
})

export const getExportWorkflowsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': WorkflowExportSchema['~standard'] },
})

export const getDownloadReportingDataJobIdentifierHandler = defineHandler({
  param: { '~standard': type({ job_identifier: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'intercom-version?': IntercomVersionSchema,
      accept: "'application/octet-stream'",
    })['~standard'],
  },
})

export const getDownloadContentDataJobIdentifierHandler = defineHandler({
  param: { '~standard': type({ job_identifier: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
})

export const postFinStartHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: {
    '~standard': type({
      conversation_id: type('string').describe(
        'The ID of the conversation that is calling Fin via this API.',
      ),
      message: FinAgentMessageSchema,
      user: FinAgentUserSchema,
      'attachments?': type(type(FinAgentAttachmentSchema).array())
        .and(type('unknown[] <= 10'))
        .describe(
          'An array of attachments to include with the message. Maximum of 10 attachments.',
        ),
      'conversation_metadata?': FinAgentConversationMetadataSchema,
      'environment?': type('string').describe(
        "The identifier of the environment to start the conversation in. Only Fin for Platforms workspaces use it; other workspaces ignore it. Use the same value as `messenger_environment` in your Messenger installation. Defaults to the workspace's default environment. On a Fin for Platforms workspace, an identifier that matches no environment returns a 422 error.",
      ),
      'response_format?': type("'html' | 'markdown'").describe(
        "The format of the `body` in Fin's replies. Defaults to `html`. Requesting `markdown` on a workspace where it is not enabled returns a 403 error.",
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'conversation_id?': type('string').describe('The ID of the conversation.'),
      'intercom_conversation_id?': type('string').describe(
        'The internal Intercom conversation ID, useful for matching this Agent API session to the conversation in Intercom.',
      ),
      'user_id?': type('string').describe('The ID of the user.'),
      'status?': type(
        "'thinking' | 'replying' | 'awaiting_user_reply' | 'escalated' | 'resolved' | 'complete'",
      ).describe(
        "Fin's status when the request was accepted. Always `thinking`; later statuses arrive as events.\n",
      ),
      'created_at_ms?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The timestamp the response was created at, with millisecond precision.'),
      'errors?': FinAgentAttributeErrorsSchema,
    })['~standard'],
  },
})

export const postFinReplyHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: {
    '~standard': type({
      conversation_id: type('string').describe('The ID of the conversation.'),
      message: FinAgentMessageSchema,
      user: FinAgentUserSchema,
      'attachments?': type(type(FinAgentAttachmentSchema).array())
        .and(type('unknown[] <= 10'))
        .describe(
          'An array of attachments to include with the message. Maximum of 10 attachments.',
        ),
      'response_format?': type("'html' | 'markdown'").describe(
        "The format of the `body` in Fin's replies. Defaults to `html`. Requesting `markdown` on a workspace where it is not enabled returns a 403 error.",
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'conversation_id?': type('string').describe('The ID of the conversation.'),
      'intercom_conversation_id?': type('string').describe(
        'The internal Intercom conversation ID, useful for matching this Agent API session to the conversation in Intercom.',
      ),
      'user_id?': type('string').describe('The ID of the user.'),
      'status?': type(
        "'thinking' | 'replying' | 'awaiting_user_reply' | 'escalated' | 'resolved' | 'complete'",
      ).describe(
        "Fin's status when the request was accepted. Always `thinking`; later statuses arrive as events.\n",
      ),
      'created_at_ms?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The timestamp the response was created at, with millisecond precision.'),
      'errors?': FinAgentAttributeErrorsSchema,
    })['~standard'],
  },
})

export const postFinCsatHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: {
    '~standard': type({
      conversation_id: type('string').describe(
        'Your external conversation ID — the same ID you started the conversation with, and the one echoed on the `csat_requested` event.',
      ),
      rating: type("'terrible' | 'bad' | 'ok' | 'good' | 'amazing'").describe(
        "The rating the user selected — one of the `key` values from the `csat_requested` event's options.",
      ),
      'remark?': type('string').describe(
        'Optional free-text comment the user left alongside the rating. Can be added to an already-rated survey, but only once — the rating locks after a remark is recorded.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'conversation_id?': type('string').describe('The external ID of the rated conversation.'),
      'rating?': type("'terrible' | 'bad' | 'ok' | 'good' | 'amazing'").describe(
        'The rating now recorded on the conversation.',
      ),
      'status?': type("'rated'").describe('The result of the submission.'),
    })['~standard'],
  },
})

export const postFinCapabilitiesHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: {
    '~standard': type({
      user: type(FinAgentUserSchema).and(
        type('unknown').describe(
          'The user to list capabilities for. If no user exists for the id, one is created from the supplied details; if the user already exists, the supplied email and attributes update it.',
        ),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'version?': type('string').describe(
        'The API version the capabilities document was generated for.',
      ),
      'capabilities?': type(
        type({
          'name?': type('string').describe(
            'The capability name. Procedures are named `run_procedure_<title_slug>_<id>`, with the slug cut to 80 characters, or `run_procedure_<id>` when the title gives no usable slug (for example a blank or non-Latin title); the static actions are named `reply`, `ask`, and `escalate`.',
          ),
          'description?': type('string | null').describe(
            'A description of the capability. For a procedure, the text is wrapped in `<untrusted-content>` tags, and is null when the procedure has no description.',
          ),
          'inputSchema?': type('unknown').describe(
            "A JSON Schema describing the request body to send to the capability's endpoint.",
          ),
          'endpoint?': type('string').describe('The endpoint path to call to use this capability.'),
          'method?': type('string').describe('The HTTP method to use.'),
        }),
      )
        .array()
        .describe('The list of capabilities available to this user, as tool definitions.'),
      'errors?': FinAgentAttributeErrorsSchema,
    })['~standard'],
  },
})

export const postFinAskHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: {
    '~standard': type({
      conversation_id: type('string').describe(
        'Your external conversation ID. Fin creates a conversation for this ID. If a conversation already exists for it, use `/fin/reply` instead.',
      ),
      message: FinAgentMessageSchema,
      user: FinAgentUserSchema,
      'conversation_metadata?': FinAgentConversationMetadataSchema,
      'attachments?': type(type(FinAgentAttachmentSchema).array())
        .and(type('unknown[] <= 10'))
        .describe(
          'An array of attachments to include with the message. Maximum of 10 attachments.',
        ),
      'environment?': type('string').describe(
        "The identifier of the environment to start the conversation in. Only Fin for Platforms workspaces use it; other workspaces ignore it. Use the same value as `messenger_environment` in your Messenger installation. Defaults to the workspace's default environment. On a Fin for Platforms workspace, an identifier that matches no environment returns a 422 error.",
      ),
      'response_format?': type("'html' | 'markdown'").describe(
        "The format of the `body` in Fin's replies. Defaults to `html`. Requesting `markdown` on a workspace where it is not enabled returns a 403 error.",
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'conversation_id?': type('string').describe('The external ID of the conversation.'),
      'intercom_conversation_id?': type('string').describe(
        'The internal Intercom conversation ID, useful for matching this Agent API session to the conversation in Intercom.',
      ),
      'user_id?': type('string').describe('The ID of the user.'),
      'status?': type("'thinking' | 'replying' | 'resolved' | 'complete'").describe(
        "Fin's status when the request was accepted. Always `thinking`; later statuses arrive as events.\n",
      ),
      'created_at_ms?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The timestamp the response was created at, with millisecond precision.'),
      'errors?': FinAgentAttributeErrorsSchema,
    })['~standard'],
  },
})

export const postFinProceduresProcedureIdRunHandler = defineHandler({
  param: { '~standard': type({ procedure_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: {
    '~standard': type({
      conversation_id: type('string').describe(
        'Your external conversation ID. Fin creates a conversation for this ID. If a conversation already exists for it, use `/fin/reply` instead.',
      ),
      user: FinAgentUserSchema,
      'message?': type({
        body: type('string').describe('The body of the message.'),
        'author?': type("'user' | 'agent' | 'fin'").describe(
          'Accepted but has no effect. The trigger message is always posted as an operator message.',
        ),
      }).describe(
        'Optional message posted to the conversation before the procedure runs. Only `body` is required.',
      ),
      'conversation_metadata?': type({
        'attributes?': type('unknown').describe(
          'A hash of conversation attributes. Limit to 20 attributes.\n',
        ),
      }).describe('Metadata about the conversation. Only attributes are accepted (no history).'),
      'environment?': type('string').describe(
        "The identifier of the environment to start the conversation in. Only Fin for Platforms workspaces use it; other workspaces ignore it. Use the same value as `messenger_environment` in your Messenger installation. Defaults to the workspace's default environment. On a Fin for Platforms workspace, an identifier that matches no environment returns a 422 error.",
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'conversation_id?': type('string').describe('The ID of the conversation.'),
      'intercom_conversation_id?': type('string').describe(
        'The internal Intercom conversation ID, useful for matching this Agent API session to the conversation in Intercom.',
      ),
      'user_id?': type('string').describe('The ID of the user.'),
      'procedure_id?': type('string').describe('The ID of the procedure that was run.'),
      'status?': type(
        "'thinking' | 'replying' | 'awaiting_user_reply' | 'escalated' | 'resolved' | 'complete'",
      ).describe(
        "Fin's status when the request was accepted. Always `thinking`; later statuses arrive as events.\n",
      ),
      'created_at_ms?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The timestamp the response was created at, with millisecond precision.'),
      'errors?': FinAgentAttributeErrorsSchema,
    })['~standard'],
  },
})

export const postFinEscalateHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': type('unknown | unknown')['~standard'] },
  response: {
    '~standard': type({
      'conversation_id?': type('string').describe(
        'The external ID of the conversation. When you escalate an existing conversation by `conversation_id`, this echoes the ID you sent. When you escalate a `user`, Fin creates an agent conversation for the escalation and generates this ID for it.',
      ),
      'intercom_conversation_id?': type('string').describe(
        'The internal Intercom ID of the agent conversation created for the escalation. Returned only when escalating on behalf of a `user`. Fin closes this conversation once the handoff completes; the teammate works in a separate Helpdesk conversation.',
      ),
      'status?': type("'escalated'").describe('The resulting status of the conversation.'),
    })['~standard'],
  },
})

export const getHelpCenterHelpCentersHelpCenterIdRedirectsHandler = defineHandler({
  param: { '~standard': type({ help_center_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': HelpCenterRedirectListSchema['~standard'] },
})

export const postHelpCenterHelpCentersHelpCenterIdRedirectsHandler = defineHandler({
  param: { '~standard': type({ help_center_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': CreateHelpCenterRedirectRequestSchema['~standard'] },
  response: { '~standard': HelpCenterRedirectSchema['~standard'] },
})

export const getHelpCenterHelpCentersHelpCenterIdRedirectsIdHandler = defineHandler({
  param: { '~standard': type({ help_center_id: 'string', id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': HelpCenterRedirectSchema['~standard'] },
})

export const deleteHelpCenterHelpCentersHelpCenterIdRedirectsIdHandler = defineHandler({
  param: { '~standard': type({ help_center_id: 'string', id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': DeletedHelpCenterRedirectObjectSchema['~standard'] },
})

export const getHelpCenterCollectionsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 250'),
      'help_center_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': CollectionListSchema['~standard'] },
})

export const postHelpCenterCollectionsHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': CreateCollectionRequestSchema['~standard'] },
  response: { '~standard': CollectionSchema['~standard'] },
})

export const getHelpCenterCollectionsCollectionIdHandler = defineHandler({
  param: {
    '~standard': type({
      collection_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': CollectionSchema['~standard'] },
})

export const putHelpCenterCollectionsCollectionIdHandler = defineHandler({
  param: {
    '~standard': type({
      collection_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': UpdateCollectionRequestSchema['~standard'] },
  response: { '~standard': CollectionSchema['~standard'] },
})

export const deleteHelpCenterCollectionsCollectionIdHandler = defineHandler({
  param: {
    '~standard': type({
      collection_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': DeletedCollectionObjectSchema['~standard'] },
})

export const getHelpCenterHelpCentersHelpCenterIdHandler = defineHandler({
  param: {
    '~standard': type({
      help_center_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': HelpCenterSchema['~standard'] },
})

export const getHelpCenterHelpCentersHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': HelpCenterListSchema['~standard'] },
})

export const getInternalArticlesHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': InternalArticleListSchema['~standard'] },
})

export const postInternalArticlesHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': CreateInternalArticleRequestSchema['~standard'] },
  response: { '~standard': InternalArticleSchema['~standard'] },
})

export const getInternalArticlesInternalArticleIdHandler = defineHandler({
  param: {
    '~standard': type({
      internal_article_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': InternalArticleSchema['~standard'] },
})

export const putInternalArticlesInternalArticleIdHandler = defineHandler({
  param: {
    '~standard': type({
      internal_article_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': UpdateInternalArticleRequestSchema['~standard'] },
  response: { '~standard': InternalArticleSchema['~standard'] },
})

export const deleteInternalArticlesInternalArticleIdHandler = defineHandler({
  param: {
    '~standard': type({
      internal_article_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': DeletedInternalArticleObjectSchema['~standard'] },
})

export const postInternalArticlesInternalArticleIdTagsHandler = defineHandler({
  param: {
    '~standard': type({
      internal_article_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: {
    '~standard': type({
      id: type('string').describe(
        'The unique identifier of the tag to apply, as given by Intercom.',
      ),
      'admin_id?': type('string | null').describe(
        'Optional id of the teammate to attribute the tagging to. Defaults to the authenticating teammate. Does not affect authorization.',
      ),
    })['~standard'],
  },
  response: { '~standard': TagSchema['~standard'] },
})

export const deleteInternalArticlesInternalArticleIdTagsIdHandler = defineHandler({
  param: {
    '~standard': type({
      internal_article_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id: 'string',
    })['~standard'],
  },
  query: { '~standard': type({ 'admin_id?': 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': TagSchema['~standard'] },
})

export const getInternalArticlesSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'folder_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': InternalArticleSearchResponseSchema['~standard'] },
})

export const getFoldersHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'parent_folder_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: {
    '~standard': type({
      'type?': "'list'",
      'data?': type(FolderSchema)
        .array()
        .describe(
          'The folders on this page. Unlike when you retrieve a single folder, the keys `description`, `emoji` and `parent_folder_id` are omitted when they are `null`.',
        ),
      'total_count?': type('number.integer').describe('Total number of folders'),
      'pages?': PagesLinkSchema,
    })['~standard'],
  },
})

export const postFoldersHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: {
    '~standard': type({
      folder: type({
        name: type('string').describe('The name of the folder'),
        'description?': type('string').describe('The description of the folder'),
        'emoji?': type('string').describe('An emoji for the folder'),
        'parent_folder_id?': type('number.integer | null').describe('The ID of the parent folder'),
      }),
    })['~standard'],
  },
  response: { '~standard': FolderSchema['~standard'] },
})

export const getFoldersIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': FolderSchema['~standard'] },
})

export const putFoldersIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: {
    '~standard': type({
      folder: type({
        'name?': type('string').describe('The name of the folder'),
        'description?': type('string').describe('The description of the folder'),
        'emoji?': type('string').describe('An emoji for the folder'),
        'parent_folder_id?': type('number.integer | null').describe(
          'The ID of the parent folder. Send `null` to move the folder to the top level. If omitted, the parent folder is unchanged.',
        ),
      }),
    })['~standard'],
  },
  response: { '~standard': FolderSchema['~standard'] },
})

export const deleteFoldersIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': DeletedFolderObjectSchema['~standard'] },
})

export const getIpAllowlistHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': IpAllowlistSchema['~standard'] },
})

export const putIpAllowlistHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': IpAllowlistSchema['~standard'] },
  response: { '~standard': IpAllowlistSchema['~standard'] },
})

export const getCompaniesHandler = defineHandler({
  query: {
    '~standard': type({
      'name?': 'string',
      'company_id?': 'string',
      'tag_id?': 'string',
      'segment_id?': 'string',
      'type?': "'user' | 'users'",
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 60'),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: {
    '~standard': type(type(CompanySchema).or(CompanyListSchema)).or(CompanyUserListSchema)[
      '~standard'
    ],
  },
})

export const postCompaniesHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': CreateOrUpdateCompanyRequestSchema['~standard'] },
  response: { '~standard': CompanySchema['~standard'] },
})

export const getCompaniesCompanyIdHandler = defineHandler({
  param: { '~standard': type({ company_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'type?': "'user' | 'users'",
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 60'),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': type(CompanySchema).or(CompanyUserListSchema)['~standard'] },
})

export const putCompaniesCompanyIdHandler = defineHandler({
  param: { '~standard': type({ company_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': UpdateCompanyRequestSchema['~standard'] },
  response: { '~standard': CompanySchema['~standard'] },
})

export const deleteCompaniesCompanyIdHandler = defineHandler({
  param: { '~standard': type({ company_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': DeletedCompanyObjectSchema['~standard'] },
})

export const getCompaniesCompanyIdContactsHandler = defineHandler({
  param: { '~standard': type({ company_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': 'string',
      'include_merge_history?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': CompanyAttachedContactsSchema['~standard'] },
})

export const getCompaniesCompanyIdSegmentsHandler = defineHandler({
  param: { '~standard': type({ company_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': CompanyAttachedSegmentsSchema['~standard'] },
})

export const getCompaniesCompanyIdNotesHandler = defineHandler({
  param: { '~standard': type({ company_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'order?': "'asc' | 'desc'",
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': NoteListSchema['~standard'] },
})

export const postCompaniesCompanyIdNotesHandler = defineHandler({
  param: { '~standard': type({ company_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: {
    '~standard': type({
      body: type('string').describe('The text of the note.'),
      'admin_id?': type('string').describe(
        'The unique identifier of the admin creating the note. If not provided, defaults to the admin associated with the access token.',
      ),
    })['~standard'],
  },
  response: { '~standard': NoteSchema['~standard'] },
})

export const postCompaniesSearchHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': CompanySearchRequestSchema['~standard'] },
  response: { '~standard': CompanySearchResponseSchema['~standard'] },
})

export const postCompaniesListHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 60'),
      'order?': "'asc' | 'desc'",
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': CompanyListSchema['~standard'] },
})

export const getCompaniesScrollHandler = defineHandler({
  query: { '~standard': type({ 'scroll_param?': 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': CompanyScrollSchema['~standard'] },
})

export const getContactsContactIdCompaniesHandler = defineHandler({
  param: { '~standard': type({ contact_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 60'),
      'order?': "'asc' | 'desc'",
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': ContactAttachedCompaniesSchema['~standard'] },
})

export const postContactsContactIdCompaniesHandler = defineHandler({
  param: { '~standard': type({ contact_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: {
    '~standard': type({
      id: type('string').describe(
        'The unique identifier for the company which is given by Intercom',
      ),
    })['~standard'],
  },
  response: { '~standard': CompanySchema['~standard'] },
})

export const deleteContactsContactIdCompaniesCompanyIdHandler = defineHandler({
  param: { '~standard': type({ contact_id: 'string', company_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': CompanySchema['~standard'] },
})

export const getContactsContactIdNotesHandler = defineHandler({
  param: { '~standard': type({ contact_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'order?': "'asc' | 'desc'",
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': NoteListSchema['~standard'] },
})

export const postContactsContactIdNotesHandler = defineHandler({
  param: { '~standard': type({ contact_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: {
    '~standard': type({
      body: type('string').describe('The text of the note.'),
      'admin_id?': type('string').describe('The unique identifier of a given admin.'),
    })['~standard'],
  },
  response: { '~standard': NoteSchema['~standard'] },
})

export const getContactsContactIdSegmentsHandler = defineHandler({
  param: { '~standard': type({ contact_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': ContactSegmentsSchema['~standard'] },
})

export const getContactsContactIdSubscriptionsHandler = defineHandler({
  param: { '~standard': type({ contact_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': SubscriptionTypeListSchema['~standard'] },
})

export const postContactsContactIdSubscriptionsHandler = defineHandler({
  param: { '~standard': type({ contact_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: {
    '~standard': type({
      id: type('string').describe(
        'The unique identifier for the subscription which is given by Intercom',
      ),
      'consent_type?': type('string').describe(
        "Ignored. Whether the contact is opted in or out is decided by the subscription type's own `consent_type`, not by this value.",
      ),
    })['~standard'],
  },
  response: { '~standard': SubscriptionTypeSchema['~standard'] },
})

export const deleteContactsContactIdSubscriptionsSubscriptionIdHandler = defineHandler({
  param: { '~standard': type({ contact_id: 'string', subscription_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': SubscriptionTypeSchema['~standard'] },
})

export const getContactsContactIdTagsHandler = defineHandler({
  param: { '~standard': type({ contact_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': TagListSchema['~standard'] },
})

export const postContactsContactIdTagsHandler = defineHandler({
  param: { '~standard': type({ contact_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: {
    '~standard': type({
      id: type('string').describe('The unique identifier for the tag which is given by Intercom'),
    })['~standard'],
  },
  response: { '~standard': TagSchema['~standard'] },
})

export const deleteContactsContactIdTagsTagIdHandler = defineHandler({
  param: { '~standard': type({ contact_id: 'string', tag_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': TagSchema['~standard'] },
})

export const getContactsDeletedHandler = defineHandler({
  query: {
    '~standard': type({
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 150'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'escape_identity?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': DeletedContactListSchema['~standard'] },
})

export const getContactsContactIdHandler = defineHandler({
  param: { '~standard': type({ contact_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'include_merge_history?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'escape_identity?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': ContactSchema['~standard'] },
})

export const putContactsContactIdHandler = defineHandler({
  param: { '~standard': type({ contact_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'include_merge_history?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': UpdateContactRequestSchema['~standard'] },
  response: { '~standard': ContactSchema['~standard'] },
})

export const deleteContactsContactIdHandler = defineHandler({
  param: { '~standard': type({ contact_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': ContactDeletedSchema['~standard'] },
})

export const postContactsMergeHandler = defineHandler({
  query: {
    '~standard': type({
      'include_merge_history?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': MergeContactsRequestSchema['~standard'] },
  response: { '~standard': ContactSchema['~standard'] },
})

export const postContactsMergePreviewHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': MergePreviewRequestSchema['~standard'] },
  response: { '~standard': MergePreviewResponseSchema['~standard'] },
})

export const postContactsSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'include_merge_history?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'escape_identity?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': ContactSearchRequestSchema['~standard'] },
  response: { '~standard': ContactListSchema['~standard'] },
})

export const getContactsActivitiesHandler = defineHandler({
  query: {
    '~standard': type({
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 150'),
      'starting_after?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': ContactActivityListSchema['~standard'] },
})

export const getContactsHandler = defineHandler({
  query: {
    '~standard': type({
      'include_merge_history?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'escape_identity?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 150'),
      'starting_after?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': ContactListSchema['~standard'] },
})

export const postContactsHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': CreateContactRequestSchema['~standard'] },
  response: { '~standard': ContactSchema['~standard'] },
})

export const getContactsFindByExternalIdExternalIdHandler = defineHandler({
  param: { '~standard': type({ external_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'include_merge_history?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'escape_identity?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': ContactSchema['~standard'] },
})

export const postContactsContactIdArchiveHandler = defineHandler({
  param: { '~standard': type({ contact_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': ContactArchivedSchema['~standard'] },
})

export const postContactsContactIdUnarchiveHandler = defineHandler({
  param: { '~standard': type({ contact_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': ContactUnarchivedSchema['~standard'] },
})

export const getContactsIdBannersHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': BannerListSchema['~standard'] },
})

export const postContactsIdBannersViewIdDismissHandler = defineHandler({
  param: { '~standard': type({ id: 'string', view_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': BannerDismissSchema['~standard'] },
})

export const postContactsContactIdBlockHandler = defineHandler({
  param: { '~standard': type({ contact_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': ContactBlockedSchema['~standard'] },
})

export const getContactsIdMergeHistoriesHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 150'),
      'order?': "'asc' | 'desc'",
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': MergeHistoryListSchema['~standard'] },
})

export const putContactsBulkHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': BulkUpdateContactsRequestSchema['~standard'] },
  response: { '~standard': ContactsBulkJobSchema['~standard'] },
})

export const postContactsBulkHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': BulkCreateContactsRequestSchema['~standard'] },
  response: { '~standard': ContactsBulkJobSchema['~standard'] },
})

export const postContactsBulkDeleteHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': BulkDeleteContactsRequestSchema['~standard'] },
  response: { '~standard': ContactsBulkJobSchema['~standard'] },
})

export const getContactsBulkIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': ContactsBulkJobSchema['~standard'] },
})

export const postContentBulkActionsHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': ContentBulkActionRequestSchema['~standard'] },
  response: { '~standard': ContentBulkActionResponseSchema['~standard'] },
})

export const getContentSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': type('string').narrow(
        (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      'states?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'published' | 'draft'").array(),
      ),
      'locales?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'tag_ids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'tag_operator?': "'IN' | 'NIN'",
      'any_tag_ids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'folder_ids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'folder_entity_type?': "'folder'",
      'content_types?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'snippet' | 'external_content' | 'file_source_content' | 'internal_article' | 'article'",
        ).array(),
      ),
      'copilot_state?': "'on' | 'off'",
      'fin_service_state?': "'on' | 'off'",
      'fin_sales_state?': "'on' | 'off'",
      'created_by_ids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'last_updated_by_ids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'created_at_after?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'created_at_before?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'updated_at_after?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'updated_at_before?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': ContentSearchResponseSchema['~standard'] },
})

export const getContentSnippetsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': ContentSnippetListSchema['~standard'] },
})

export const postContentSnippetsHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': ContentSnippetCreateRequestSchema['~standard'] },
  response: { '~standard': ContentSnippetSchema['~standard'] },
})

export const getContentSnippetsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': ContentSnippetSchema['~standard'] },
})

export const putContentSnippetsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': ContentSnippetUpdateRequestSchema['~standard'] },
  response: { '~standard': ContentSnippetSchema['~standard'] },
})

export const deleteContentSnippetsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
})

export const postContentSnippetsContentSnippetIdTagsHandler = defineHandler({
  param: { '~standard': type({ content_snippet_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: {
    '~standard': type({
      id: type('string').describe(
        'The unique identifier of the tag to apply, as given by Intercom.',
      ),
      'admin_id?': type('string | null').describe(
        'Optional id of the teammate to attribute the tagging to. Defaults to the authenticating teammate. Does not affect authorization.',
      ),
    })['~standard'],
  },
  response: { '~standard': TagSchema['~standard'] },
})

export const deleteContentSnippetsContentSnippetIdTagsIdHandler = defineHandler({
  param: { '~standard': type({ content_snippet_id: 'string', id: 'string' })['~standard'] },
  query: { '~standard': type({ 'admin_id?': 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': TagSchema['~standard'] },
})

export const getDynamicContentsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': DynamicContentListSchema['~standard'] },
})

export const postDynamicContentsHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': DynamicContentCreateRequestSchema['~standard'] },
  response: { '~standard': DynamicContentSchema['~standard'] },
})

export const getDynamicContentsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': DynamicContentSchema['~standard'] },
})

export const putDynamicContentsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': DynamicContentUpdateRequestSchema['~standard'] },
  response: { '~standard': DynamicContentSchema['~standard'] },
})

export const deleteDynamicContentsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
})

export const postConversationsConversationIdTagsHandler = defineHandler({
  param: { '~standard': type({ conversation_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: {
    '~standard': type({
      id: type('string').describe('The unique identifier for the tag which is given by Intercom'),
      admin_id: type('string').describe(
        'The unique identifier for the admin which is given by Intercom.',
      ),
    })['~standard'],
  },
  response: { '~standard': TagSchema['~standard'] },
})

export const deleteConversationsConversationIdTagsTagIdHandler = defineHandler({
  param: { '~standard': type({ conversation_id: 'string', tag_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: {
    '~standard': type({
      admin_id: type('string').describe(
        'The unique identifier for the admin which is given by Intercom.',
      ),
    })['~standard'],
  },
  response: { '~standard': TagSchema['~standard'] },
})

export const getConversationsHandler = defineHandler({
  query: {
    '~standard': type({
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 150'),
      'starting_after?': 'string',
      'include_monitors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_scorecards?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': ConversationListSchema['~standard'] },
})

export const postConversationsHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': CreateConversationRequestSchema['~standard'] },
  response: { '~standard': MessageSchema['~standard'] },
})

export const getConversationsConversationIdHandler = defineHandler({
  param: {
    '~standard': type({
      conversation_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'display_as?': 'string',
      'include_translations?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'include_email_history?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'parts_created_after?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'parts_created_before?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'include_monitors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_scorecards?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': ConversationSchema['~standard'] },
})

export const putConversationsConversationIdHandler = defineHandler({
  param: {
    '~standard': type({
      conversation_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'display_as?': 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': UpdateConversationRequestSchema['~standard'] },
  response: { '~standard': ConversationSchema['~standard'] },
})

export const deleteConversationsConversationIdHandler = defineHandler({
  param: {
    '~standard': type({
      conversation_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'retain_metrics?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': ConversationDeletedSchema['~standard'] },
})

export const postConversationsSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'include_monitors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_scorecards?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': SearchRequestSchema['~standard'] },
  response: { '~standard': ConversationListSchema['~standard'] },
})

export const postConversationsConversationIdReplyHandler = defineHandler({
  param: { '~standard': type({ conversation_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': ReplyConversationRequestSchema['~standard'] },
  response: { '~standard': ConversationSchema['~standard'] },
})

export const postConversationsConversationIdPartsHandler = defineHandler({
  param: { '~standard': type({ conversation_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: {
    '~standard': type(
      type(type(CloseConversationRequestSchema).or(SnoozeConversationRequestSchema)).or(
        OpenConversationRequestSchema,
      ),
    ).or(AssignConversationRequestSchema)['~standard'],
  },
  response: { '~standard': ConversationSchema['~standard'] },
})

export const postConversationsConversationIdCustomersHandler = defineHandler({
  param: { '~standard': type({ conversation_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': AttachContactToConversationRequestSchema['~standard'] },
  response: { '~standard': ConversationParticipantsResponseSchema['~standard'] },
})

export const deleteConversationsConversationIdCustomersContactIdHandler = defineHandler({
  param: { '~standard': type({ conversation_id: 'string', contact_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': DetachContactFromConversationRequestSchema['~standard'] },
  response: { '~standard': ConversationParticipantsResponseSchema['~standard'] },
})

export const getConversationsIdHandlingEventsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': HandlingEventListSchema['~standard'] },
})

export const getConversationsIdHitlEventsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': HitlEventListSchema['~standard'] },
})

export const getConversationsIdSideConversationsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': SideConversationListSchema['~standard'] },
})

export const postConversationsConversationIdRatingHandler = defineHandler({
  param: { '~standard': type({ conversation_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': RateConversationRequestSchema['~standard'] },
  response: { '~standard': RatedConversationSchema['~standard'] },
})

export const postConversationsRedactHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': RedactConversationRequestSchema['~standard'] },
  response: { '~standard': ConversationSchema['~standard'] },
})

export const postConversationsIdMergeHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': MergeConversationsRequestSchema['~standard'] },
  response: { '~standard': ConversationSchema['~standard'] },
})

export const postConversationsConversationIdConvertHandler = defineHandler({
  param: {
    '~standard': type({
      conversation_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': ConvertConversationToTicketRequestSchema['~standard'] },
  response: { '~standard': TicketSchema['~standard'] },
})

export const getConversationsDeletedHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 60'),
      'order?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': DeletedConversationListSchema['~standard'] },
})

export const postConversationsStreamTokenHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': CreateConversationStreamTokenRequestSchema['~standard'] },
  response: { '~standard': ConversationStreamTokenSchema['~standard'] },
})

export const deleteConversationsStreamTokenHandler = defineHandler({
  query: { '~standard': type({ external_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
})

export const getConversationsAttributesHandler = defineHandler({
  query: {
    '~standard': type({
      'include_archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': ConversationAttributeListSchema['~standard'] },
})

export const postConversationsAttributesHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': CreateConversationAttributeRequestSchema['~standard'] },
  response: { '~standard': ConversationAttributeSchema['~standard'] },
})

export const getConversationsAttributesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': ConversationAttributeSchema['~standard'] },
})

export const putConversationsAttributesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': UpdateConversationAttributeRequestSchema['~standard'] },
  response: { '~standard': ConversationAttributeSchema['~standard'] },
})

export const deleteConversationsAttributesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': ConversationAttributeSchema['~standard'] },
})

export const postConversationsAttributesIdOptionsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': CreateConversationAttributeOptionRequestSchema['~standard'] },
  response: { '~standard': ConversationAttributeSchema['~standard'] },
})

export const putConversationsAttributesIdOptionsOptionIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      option_id: 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': UpdateConversationAttributeOptionRequestSchema['~standard'] },
  response: { '~standard': ConversationAttributeSchema['~standard'] },
})

export const deleteConversationsAttributesIdOptionsOptionIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      option_id: 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': ConversationAttributeSchema['~standard'] },
})

export const getCustomObjectInstancesCustomObjectTypeIdentifierHandler = defineHandler({
  param: { '~standard': type({ custom_object_type_identifier: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'references_contact_id?': 'string',
      'references_conversation_id?': 'string',
      'external_id?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 150'),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: {
    '~standard': type(
      type(CustomObjectInstancesPaginatedListSchema).or(CustomObjectInstanceSchema),
    ).or(CustomObjectInstanceNotFoundSchema)['~standard'],
  },
})

export const postCustomObjectInstancesCustomObjectTypeIdentifierHandler = defineHandler({
  param: { '~standard': type({ custom_object_type_identifier: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': CreateOrUpdateCustomObjectInstanceRequestSchema['~standard'] },
  response: { '~standard': CustomObjectInstanceSchema['~standard'] },
})

export const deleteCustomObjectInstancesCustomObjectTypeIdentifierHandler = defineHandler({
  param: { '~standard': type({ custom_object_type_identifier: 'string' })['~standard'] },
  query: {
    '~standard': type({
      external_id: type({ external_id: 'string' }).describe(
        'The unique identifier for the instance in the external system it originated from.',
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': CustomObjectInstanceDeletedSchema['~standard'] },
})

export const getCustomObjectInstancesCustomObjectTypeIdentifierCustomObjectInstanceIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        custom_object_type_identifier: 'string',
        custom_object_instance_id: 'string',
      })['~standard'],
    },
    header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
    response: {
      '~standard': type(CustomObjectInstanceSchema).or(CustomObjectInstanceNotFoundSchema)[
        '~standard'
      ],
    },
  })

export const deleteCustomObjectInstancesCustomObjectTypeIdentifierCustomObjectInstanceIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        custom_object_type_identifier: 'string',
        custom_object_instance_id: 'string',
      })['~standard'],
    },
    header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
    response: { '~standard': CustomObjectInstanceDeletedSchema['~standard'] },
  })

export const getDataAttributesHandler = defineHandler({
  query: {
    '~standard': type({
      'model?': "'contact' | 'company'",
      'include_archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': DataAttributeListSchema['~standard'] },
})

export const postDataAttributesHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': CreateDataAttributeRequestSchema['~standard'] },
  response: { '~standard': DataAttributeSchema['~standard'] },
})

export const putDataAttributesDataAttributeIdHandler = defineHandler({
  param: {
    '~standard': type({
      data_attribute_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': UpdateDataAttributeRequestSchema['~standard'] },
  response: { '~standard': DataAttributeSchema['~standard'] },
})

export const getDataConnectorsHandler = defineHandler({
  query: {
    '~standard': type({
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      'starting_after?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': DataConnectorListSchema['~standard'] },
})

export const postDataConnectorsHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': CreateDataConnectorRequestSchema['~standard'] },
  response: { '~standard': DataConnectorDetailSchema['~standard'] },
})

export const getDataConnectorsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'state_version?': "'draft' | 'live'" })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': DataConnectorDetailSchema['~standard'] },
})

export const deleteDataConnectorsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': DeletedDataConnectorObjectSchema['~standard'] },
})

export const patchDataConnectorsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': UpdateDataConnectorRequestSchema['~standard'] },
  response: { '~standard': DataConnectorDetailSchema['~standard'] },
})

export const getDataConnectorsDataConnectorIdExecutionResultsHandler = defineHandler({
  param: { '~standard': type({ data_connector_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 30'),
      'starting_after?': 'string',
      'success?': "'true' | 'false'",
      'error_type?':
        "'request_configuration_error' | 'faraday_error' | '3rd_party_error' | 'response_mapping_error' | 'token_refresh_error' | 'fin_action_response_formatting_error' | 'fin_action_identity_verification_error' | 'email_verification_error' | 'non_fin_standalone_action_identity_verification_error' | 'request_validation_error' | 'client_side_action_error' | 'code_block_transformation_error' | 'otp_preview_not_supported_error'",
      'start_ts?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'end_ts?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'include_bodies?': "'true' | 'false'",
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': DataConnectorExecutionResultListSchema['~standard'] },
})

export const getDataConnectorsDataConnectorIdExecutionResultsIdHandler = defineHandler({
  param: { '~standard': type({ data_connector_id: 'string', id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': DataConnectorExecutionResultSchema['~standard'] },
})

export const getDataConnectorsIdVersionsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      'starting_after?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': DataConnectorVersionListSchema['~standard'] },
})

export const getDataConnectorsIdVersionsVersionIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: 'string',
      version_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': DataConnectorVersionSchema['~standard'] },
})

export const patchDataConnectorsIdVersionsVersionIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: 'string',
      version_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': UpdateDataConnectorVersionRequestSchema['~standard'] },
  response: { '~standard': DataConnectorVersionSchema['~standard'] },
})

export const getEventsHandler = defineHandler({
  query: {
    '~standard': type({
      filter: type(
        type(
          type(type({ user_id: 'string', '+': 'reject' })).or(
            type({ intercom_user_id: 'string', '+': 'reject' }),
          ),
        ).or(type({ email: 'string', '+': 'reject' })),
      ).or(type({ anonymous_id: 'string', '+': 'reject' })),
      type: "'user' | 'lead'",
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'since?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'before?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'summary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': type(DataEventListSchema).or(DataEventSummarySchema)['~standard'] },
})

export const postEventsHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': CreateDataEventRequestSchema['~standard'] },
})

export const postEventsSummariesHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': CreateDataEventSummariesRequestSchema['~standard'] },
})

export const getJobsStatusJobIdHandler = defineHandler({
  param: { '~standard': type({ job_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': JobsSchema['~standard'] },
})

export const postMessagesHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': CreateMessageRequestSchema['~standard'] },
  response: { '~standard': MessageSchema['~standard'] },
})

export const getMessagesWhatsappStatusHandler = defineHandler({
  query: { '~standard': type({ message_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': WhatsappMessageStatusSchema['~standard'] },
})

export const getMessagesStatusHandler = defineHandler({
  query: {
    '~standard': type({
      ruleset_id: 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 100'),
      'starting_after?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': WhatsappMessageStatusListSchema['~standard'] },
})

export const getNewsNewsItemsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 20'),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': PaginatedResponseSchema['~standard'] },
})

export const postNewsNewsItemsHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': NewsItemRequestSchema['~standard'] },
  response: { '~standard': NewsItemSchema['~standard'] },
})

export const getNewsNewsItemsNewsItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      news_item_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': NewsItemSchema['~standard'] },
})

export const putNewsNewsItemsNewsItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      news_item_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': UpdateNewsItemRequestSchema['~standard'] },
  response: { '~standard': NewsItemSchema['~standard'] },
})

export const deleteNewsNewsItemsNewsItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      news_item_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': DeletedObjectSchema['~standard'] },
})

export const getNewsNewsfeedsNewsfeedIdItemsHandler = defineHandler({
  param: { '~standard': type({ newsfeed_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 20'),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': PaginatedResponseSchema['~standard'] },
})

export const getNewsNewsfeedsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 20'),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': PaginatedResponseSchema['~standard'] },
})

export const getNewsNewsfeedsNewsfeedIdHandler = defineHandler({
  param: { '~standard': type({ newsfeed_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': NewsfeedSchema['~standard'] },
})

export const getNotesNoteIdHandler = defineHandler({
  param: { '~standard': type({ note_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': NoteSchema['~standard'] },
})

export const deleteNotesNoteIdHandler = defineHandler({
  param: { '~standard': type({ note_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': DeletedNoteObjectSchema['~standard'] },
})

export const getSegmentsHandler = defineHandler({
  query: {
    '~standard': type({
      'include_count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'type?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': SegmentListSchema['~standard'] },
})

export const getSegmentsSegmentIdHandler = defineHandler({
  param: { '~standard': type({ segment_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'include_count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': SegmentSchema['~standard'] },
})

export const getSubscriptionTypesHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': SubscriptionTypeListSchema['~standard'] },
})

export const getSubscriptionTypesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': SubscriptionTypeSchema['~standard'] },
})

export const postPhoneCallRedirectsHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': CreatePhoneSwitchRequestSchema['~standard'] },
  response: { '~standard': PhoneSwitchSchema['~standard'] },
})

export const getCallsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 25'),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': CallListSchema['~standard'] },
})

export const getCallsCallIdHandler = defineHandler({
  param: { '~standard': type({ call_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': CallSchema['~standard'] },
})

export const getCallsCallIdRecordingHandler = defineHandler({
  param: { '~standard': type({ call_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
})

export const getCallsIdTranscriptHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': type(CallTranscriptTurnSchema).array()['~standard'] },
})

export const postCallsSearchHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: {
    '~standard': type({
      conversation_ids: type('string[]')
        .and(type('1 <= unknown[] <= 20'))
        .describe('A list of conversation ids to fetch calls for. Maximum 20.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'type?': 'string',
      'data?': type(
        type(CallSchema).and(
          type({
            'transcript?': type('unknown[]').describe(
              'The call transcript if available, otherwise an empty array.',
            ),
            'transcript_status?': type('string | null').describe(
              'The status of the transcript if available.',
            ),
          }),
        ),
      ).array(),
    })['~standard'],
  },
})

export const getTagsHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'taggable_type?': "'user' | 'company'",
      'taggable_id?': 'string',
      'user_id?': 'string',
      'email?': 'string',
      'company_id?': 'string',
      'name?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': type(TagListSchema).or(TagBasicSchema)['~standard'] },
})

export const postTagsHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: {
    '~standard': type(
      type(type(CreateOrUpdateTagRequestSchema).or(TagCompanyRequestSchema)).or(
        UntagCompanyRequestSchema,
      ),
    ).or(TagMultipleUsersRequestSchema)['~standard'],
  },
  response: { '~standard': TagCreateResponseSchema['~standard'] },
})

export const getTagsTagIdHandler = defineHandler({
  param: { '~standard': type({ tag_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': TagBasicSchema['~standard'] },
})

export const deleteTagsTagIdHandler = defineHandler({
  param: { '~standard': type({ tag_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
})

export const getTeamsHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': TeamListSchema['~standard'] },
})

export const getTeamsTeamIdHandler = defineHandler({
  param: { '~standard': type({ team_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': TeamSchema['~standard'] },
})

export const getTeamsTeamIdMetricsHandler = defineHandler({
  param: { '~standard': type({ team_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'idle_threshold?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': TeamMetricListSchema['~standard'] },
})

export const getTicketStatesHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': TicketStateListSchema['~standard'] },
})

export const postTicketTypesTicketTypeIdAttributesHandler = defineHandler({
  param: { '~standard': type({ ticket_type_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': CreateTicketTypeAttributeRequestSchema['~standard'] },
  response: { '~standard': TicketTypeAttributeSchema['~standard'] },
})

export const putTicketTypesTicketTypeIdAttributesAttributeIdHandler = defineHandler({
  param: { '~standard': type({ ticket_type_id: 'string', attribute_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': UpdateTicketTypeAttributeRequestSchema['~standard'] },
  response: { '~standard': TicketTypeAttributeSchema['~standard'] },
})

export const getTicketTypesHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': TicketTypeListSchema['~standard'] },
})

export const postTicketTypesHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': CreateTicketTypeRequestSchema['~standard'] },
  response: { '~standard': TicketTypeSchema['~standard'] },
})

export const getTicketTypesTicketTypeIdHandler = defineHandler({
  param: { '~standard': type({ ticket_type_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': TicketTypeSchema['~standard'] },
})

export const putTicketTypesTicketTypeIdHandler = defineHandler({
  param: { '~standard': type({ ticket_type_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': UpdateTicketTypeRequestSchema['~standard'] },
  response: { '~standard': TicketTypeSchema['~standard'] },
})

export const postTicketsTicketIdReplyHandler = defineHandler({
  param: {
    '~standard': type({
      ticket_id: type('string').describe(
        'The id of the ticket to target.\n{% admonition type="info" name="Not the Inbox ticket ID" %}\nThis is the internal `id` field from the API response, not the `ticket_id` displayed in the Intercom Inbox (e.g., #12345). Use the `id` value from the ticket object returned by the API.\n{% /admonition %}\n',
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: {
    '~standard': type(ContactReplyTicketRequestSchema).or(AdminReplyTicketRequestSchema)[
      '~standard'
    ],
  },
  response: { '~standard': TicketReplySchema['~standard'] },
})

export const postTicketsTicketIdTagsHandler = defineHandler({
  param: { '~standard': type({ ticket_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: {
    '~standard': type({
      id: type('string').describe('The unique identifier for the tag which is given by Intercom'),
      admin_id: type('string').describe(
        'The unique identifier for the admin which is given by Intercom.',
      ),
    })['~standard'],
  },
  response: { '~standard': TagSchema['~standard'] },
})

export const deleteTicketsTicketIdTagsTagIdHandler = defineHandler({
  param: { '~standard': type({ ticket_id: 'string', tag_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: {
    '~standard': type({
      admin_id: type('string').describe(
        'The unique identifier for the admin which is given by Intercom.',
      ),
    })['~standard'],
  },
  response: { '~standard': TagSchema['~standard'] },
})

export const postTicketsTicketIdLinkedConversationsHandler = defineHandler({
  param: { '~standard': type({ ticket_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: {
    '~standard': type({
      conversation_id: type('string').describe(
        'The unique identifier (given by Intercom) for the conversation or customer ticket to link to the tracker ticket.',
      ),
    })['~standard'],
  },
  response: { '~standard': ConversationSchema['~standard'] },
})

export const deleteTicketsTicketIdLinkedConversationsIdHandler = defineHandler({
  param: { '~standard': type({ ticket_id: 'string', id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': ConversationSchema['~standard'] },
})

export const postTicketsHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': CreateTicketRequestSchema['~standard'] },
  response: { '~standard': TicketSchema['~standard'] },
})

export const postTicketsEnqueueHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': CreateTicketRequestSchema['~standard'] },
  response: { '~standard': JobsSchema['~standard'] },
})

export const getTicketsTicketIdHandler = defineHandler({
  param: { '~standard': type({ ticket_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': TicketSchema['~standard'] },
})

export const putTicketsTicketIdHandler = defineHandler({
  param: { '~standard': type({ ticket_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': UpdateTicketRequestSchema['~standard'] },
  response: { '~standard': TicketSchema['~standard'] },
})

export const deleteTicketsTicketIdHandler = defineHandler({
  param: { '~standard': type({ ticket_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': TicketDeletedSchema['~standard'] },
})

export const postTicketsTicketIdChangeTypeHandler = defineHandler({
  param: { '~standard': type({ ticket_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': ChangeTicketTypeRequestSchema['~standard'] },
  response: { '~standard': TicketSchema['~standard'] },
})

export const postTicketsSearchHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': SearchRequestSchema['~standard'] },
  response: { '~standard': TicketListSchema['~standard'] },
})

export const getVisitorsHandler = defineHandler({
  query: { '~standard': type({ user_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': VisitorSchema['~standard'] },
})

export const putVisitorsHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': UpdateVisitorRequestSchema['~standard'] },
  response: { '~standard': VisitorSchema['~standard'] },
})

export const postVisitorsConvertHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': ConvertVisitorRequestSchema['~standard'] },
  response: { '~standard': ContactSchema['~standard'] },
})

export const getBrandsHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': BrandListSchema['~standard'] },
})

export const getBrandsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': BrandSchema['~standard'] },
})

export const getEmailsHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': EmailListSchema['~standard'] },
})

export const getEmailsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': EmailSettingSchema['~standard'] },
})

export const postFinVoiceRegisterHandler = defineHandler({
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  json: { '~standard': RegisterFinVoiceCallRequestSchema['~standard'] },
  response: { '~standard': AiCallResponseSchema['~standard'] },
})

export const getFinVoiceCollectIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': AiCallResponseSchema['~standard'] },
})

export const getFinVoiceExternalIdExternalIdHandler = defineHandler({
  param: { '~standard': type({ external_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': AiCallResponseSchema['~standard'] },
})

export const getFinVoicePhoneNumberPhoneNumberHandler = defineHandler({
  param: { '~standard': type({ phone_number: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': AiCallResponseSchema['~standard'] },
})

export const getFinVoiceConversationConversationIdHandler = defineHandler({
  param: { '~standard': type({ conversation_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'intercom-version?': IntercomVersionSchema })['~standard'] },
  response: { '~standard': type(AiCallResponseSchema).array()['~standard'] },
})
