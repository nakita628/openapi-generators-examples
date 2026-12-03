import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const OfficeHoursTimeIntervalSchema = Schema.Struct({
  start_minute: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Minute the interval starts. For schedules, offset from the start of the week (Monday 00:00 = 0); for exceptions, offset from midnight on `exception_date`.',
      jsonSchemaExamples: [540],
    }),
  ),
  end_minute: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Minute the interval ends. For schedules, offset from the start of the week (Monday 00:00 = 0); for exceptions, offset from midnight on `exception_date`.',
      jsonSchemaExamples: [1020],
    }),
  ),
  day_of_week: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Derived day of the week the interval falls on (0 = Monday … 6 = Sunday). For exceptions, this is derived from `exception_date`. It is returned in responses only; a request that includes it is rejected with a 400 error.',
      jsonSchemaExamples: [0],
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    "A single open interval. For schedules, `start_minute` and `end_minute` are minute offsets from the start of the week (Monday 00:00 = 0), in the range 0 to 10080. For exceptions, they are minute offsets from midnight on `exception_date`, in the range 0 to 1440.\n\nIn requests, `start_minute` and `end_minute` must be multiples of 15. The one exception is a schedule's whole-week interval, `0` to `10079`, which makes the schedule open 24/7. A request interval can contain only `start_minute` and `end_minute`; any other field, including the read-only `day_of_week`, is rejected with a 400 error.\n",
})

export type OfficeHoursTimeInterval = Schema.Schema.Type<typeof OfficeHoursTimeIntervalSchema>

export const OfficeHoursScheduleSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the object - always `office_hours_schedule`.',
      jsonSchemaExamples: ['office_hours_schedule'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the office hours schedule.',
      jsonSchemaExamples: ['123'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the office hours schedule.',
      jsonSchemaExamples: ['Standard Support Hours'],
    }),
  ),
  time_zone_name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The IANA time zone the schedule's hours are evaluated in.",
      jsonSchemaExamples: ['America/New_York'],
    }),
  ),
  time_intervals: Schema.optionalKey(
    Schema.Array(OfficeHoursTimeIntervalSchema).annotate({
      description: 'The open intervals that make up the weekly schedule.',
    }),
  ),
  twenty_four_seven: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the schedule is open 24/7.',
      jsonSchemaExamples: [false],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The time the schedule was created as a Unix timestamp.',
      jsonSchemaExamples: [1717200000],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The time the schedule was last updated as a Unix timestamp.',
      jsonSchemaExamples: [1717200000],
    }),
  ),
}).annotate({
  description:
    'An office hours schedule defines the recurring weekly hours during which the workspace is open.',
})

export type OfficeHoursSchedule = Schema.Schema.Type<typeof OfficeHoursScheduleSchema>

export const OfficeHoursScheduleListSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the object - always `office_hours_schedule.list`.',
      jsonSchemaExamples: ['office_hours_schedule.list'],
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(OfficeHoursScheduleSchema).annotate({
      description: 'An array of office hours schedules.',
    }),
  ),
}).annotate({ description: 'A list of office hours schedules.' })

export type OfficeHoursScheduleList = Schema.Schema.Type<typeof OfficeHoursScheduleListSchema>

export const CreateOfficeHoursScheduleRequestSchema = Schema.Struct({
  name: Schema.String.annotate({
    description:
      "The name of the office hours schedule. It must be unique among the workspace's schedules; a duplicate name returns a 422 error.",
    jsonSchemaExamples: ['Standard Support Hours'],
  }),
  time_zone_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The IANA time zone the schedule's hours are evaluated in. Optional; defaults to the workspace's time zone.",
      jsonSchemaExamples: ['America/New_York'],
    }),
  ),
  time_intervals: Schema.Array(OfficeHoursTimeIntervalSchema).annotate({
    description:
      "The open intervals for the schedule. `start_minute` and `end_minute` must be on a 15-minute boundary, except for the whole-week interval `0` to `10079`. Don't send `day_of_week`; it is read-only and a request that includes it is rejected with a 400 error.",
  }),
}).annotate({
  description:
    'The request payload for creating an office hours schedule. Any other field, apart from `id`, is rejected with a 400 error.',
})

export type CreateOfficeHoursScheduleRequest = Schema.Schema.Type<
  typeof CreateOfficeHoursScheduleRequestSchema
>

export const UpdateOfficeHoursScheduleRequestSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the office hours schedule. It must be unique among the workspace's schedules; a duplicate name returns a 422 error.",
      jsonSchemaExamples: ['Extended Support Hours'],
    }),
  ),
  time_zone_name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The IANA time zone the schedule's hours are evaluated in.",
      jsonSchemaExamples: ['America/New_York'],
    }),
  ),
  time_intervals: Schema.optionalKey(
    Schema.Array(OfficeHoursTimeIntervalSchema).annotate({
      description:
        "The open intervals for the schedule. `start_minute` and `end_minute` must be on a 15-minute boundary, except for the whole-week interval `0` to `10079`. Don't send `day_of_week`; it is read-only and a request that includes it is rejected with a 400 error. When provided, the intervals replace all of the schedule's existing intervals.",
    }),
  ),
}).annotate({
  description:
    'The request payload for updating an office hours schedule. Only the provided fields are updated. Any other field, apart from `id`, is rejected with a 400 error.',
})

export type UpdateOfficeHoursScheduleRequest = Schema.Schema.Type<
  typeof UpdateOfficeHoursScheduleRequestSchema
>

export const OfficeHoursExceptionSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the object - always `office_hours_exception`.',
      jsonSchemaExamples: ['office_hours_exception'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the office hours exception.',
      jsonSchemaExamples: ['456'],
    }),
  ),
  office_hours_schedule_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the schedule this exception belongs to.',
      jsonSchemaExamples: ['123'],
    }),
  ),
  exception_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'The date the exception applies to, in `YYYY-MM-DD` format.',
      jsonSchemaExamples: ['2026-12-25'],
    }),
  ),
  exception_type: Schema.optionalKey(
    Schema.Literals(['closed', 'custom_hours']).annotate({
      description:
        '`closed` means the workspace is closed all day; `custom_hours` replaces the regular hours with `time_intervals`.',
      jsonSchemaExamples: ['closed'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'An optional name for the exception.',
      jsonSchemaExamples: ['Christmas Day'],
    }),
  ),
  time_intervals: Schema.optionalKey(
    Schema.NullOr(Schema.Array(OfficeHoursTimeIntervalSchema)).annotate({
      description:
        'The open intervals for the exception date. `null` when `exception_type` is `closed`.',
    }),
  ),
  recurring_annually: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the exception repeats every year on the same date.',
      jsonSchemaExamples: [true],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The time the exception was created as a Unix timestamp.',
      jsonSchemaExamples: [1717200000],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The time the exception was last updated as a Unix timestamp.',
      jsonSchemaExamples: [1717200000],
    }),
  ),
}).annotate({
  description:
    "An exception overrides a schedule's regular hours on a specific date, such as a public holiday.",
})

export type OfficeHoursException = Schema.Schema.Type<typeof OfficeHoursExceptionSchema>

export const OfficeHoursExceptionListSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the object - always `office_hours_exception.list`.',
      jsonSchemaExamples: ['office_hours_exception.list'],
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(OfficeHoursExceptionSchema).annotate({
      description: 'An array of office hours exceptions.',
    }),
  ),
}).annotate({ description: 'A list of office hours exceptions.' })

export type OfficeHoursExceptionList = Schema.Schema.Type<typeof OfficeHoursExceptionListSchema>

export const CreateOfficeHoursExceptionRequestSchema = Schema.Struct({
  exception_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({
    description:
      'The date the exception applies to, in `YYYY-MM-DD` format. A schedule can have only one exception for each date; a second one returns a 422 error.',
    jsonSchemaExamples: ['2026-12-25'],
  }),
  exception_type: Schema.Literals(['closed', 'custom_hours']).annotate({
    description: 'The type of exception.',
    jsonSchemaExamples: ['closed'],
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An optional name for the exception.',
      jsonSchemaExamples: ['Christmas Day'],
    }),
  ),
  time_intervals: Schema.optionalKey(
    Schema.NullOr(Schema.Array(OfficeHoursTimeIntervalSchema)).annotate({
      description:
        "The open intervals for the exception date. Required for `custom_hours`; omit for `closed`, which returns a 422 error if intervals are sent. `start_minute` and `end_minute` must be on a 15-minute boundary. Don't send `day_of_week`; it is read-only and a request that includes it is rejected with a 400 error.",
    }),
  ),
  recurring_annually: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the exception repeats every year on the same date.',
      jsonSchemaExamples: [true],
    }),
  ),
}).annotate({
  description:
    'The request payload for creating an office hours exception. Omit `time_intervals` when `exception_type` is `closed`. Any other field, apart from `id` and `office_hours_schedule_id`, is rejected with a 400 error.',
})

export type CreateOfficeHoursExceptionRequest = Schema.Schema.Type<
  typeof CreateOfficeHoursExceptionRequestSchema
>

export const UpdateOfficeHoursExceptionRequestSchema = Schema.Struct({
  exception_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'The date the exception applies to, in `YYYY-MM-DD` format. A schedule can have only one exception for each date.',
      jsonSchemaExamples: ['2026-12-25'],
    }),
  ),
  exception_type: Schema.optionalKey(
    Schema.Literals(['closed', 'custom_hours']).annotate({
      description: 'The type of exception.',
      jsonSchemaExamples: ['custom_hours'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An optional name for the exception.',
      jsonSchemaExamples: ['Christmas Day (reduced hours)'],
    }),
  ),
  time_intervals: Schema.optionalKey(
    Schema.NullOr(Schema.Array(OfficeHoursTimeIntervalSchema)).annotate({
      description:
        "The open intervals for the exception date. Required for `custom_hours`; omit for `closed`, which returns a 422 error if intervals are sent. `start_minute` and `end_minute` must be on a 15-minute boundary. Don't send `day_of_week`; it is read-only and a request that includes it is rejected with a 400 error.",
    }),
  ),
  recurring_annually: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the exception repeats every year on the same date.',
      jsonSchemaExamples: [true],
    }),
  ),
}).annotate({
  description:
    'The request payload for updating an office hours exception. Only the provided fields are updated. Any other field, apart from `id` and `office_hours_schedule_id`, is rejected with a 400 error.',
})

export type UpdateOfficeHoursExceptionRequest = Schema.Schema.Type<
  typeof UpdateOfficeHoursExceptionRequestSchema
>

export const DatetimeSchema = Schema.Union([
  Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'A date and time following the ISO8601 notation.' }),
  Schema.Number.check(Schema.isInt()).annotate({
    description: 'A date and time as UNIX timestamp notation.',
  }),
])

export type Datetime = Schema.Schema.Type<typeof DatetimeSchema>

export const ActivityLogMetadataSchema = Schema.NullOr(
  Schema.Struct({
    sign_in_method: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The way the admin signed in.',
        jsonSchemaExamples: ['email_password'],
      }),
    ),
    external_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The unique identifier for the contact which is provided by the Client.',
        jsonSchemaExamples: ['f3b87a2e09d514c6c2e79b9a'],
      }),
    ),
    away_mode: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'The away mode status which is set to true when away and false when returned.',
        jsonSchemaExamples: [true],
      }),
    ),
    away_status_reason: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The reason the Admin is away.',
        jsonSchemaExamples: ['😌 On a break'],
      }),
    ),
    reassign_conversations: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Indicates if conversations should be reassigned while an Admin is away.',
        jsonSchemaExamples: [false],
      }),
    ),
    source: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The action that initiated the status change.',
        jsonSchemaExamples: ['admin update from web - Admin id: 93'],
      }),
    ),
    auto_changed: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Indicates if the status was changed automatically or manually.',
        jsonSchemaExamples: [false],
      }),
    ),
    update_by: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description: 'The ID of the Admin who initiated the activity.',
        jsonSchemaExamples: [93],
      }),
    ),
    update_by_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The name of the Admin who initiated the activity.',
        jsonSchemaExamples: ['Joe Example'],
      }),
    ),
    previous_state: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The state before the change. `idle` or `occupied` for an occupancy change, and null when the Admin had not been classified yet; `enabled` or `disabled` for an IP allowlist change.',
        jsonSchemaExamples: ['idle'],
      }),
    ),
    new_state: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The state after the change. `idle` or `occupied` for an occupancy change; `enabled` or `disabled` for an IP allowlist change.',
        jsonSchemaExamples: ['occupied'],
      }),
    ),
    threshold_minutes: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description: 'The inactivity window, in minutes, used to classify the Admin.',
        jsonSchemaExamples: [15],
      }),
    ),
    last_activity_at: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description: "The time of the Admin's last recorded activity.",
        jsonSchemaExamples: [1671028894],
      }),
    ),
    auto: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Indicates the state was derived automatically rather than set by an Admin.',
        jsonSchemaExamples: [true],
      }),
    ),
    setting_type: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The group of workspace settings the change belongs to, for example `teammate_occupancy` or `automatic_away_mode`.',
        jsonSchemaExamples: ['teammate_occupancy'],
      }),
    ),
    changes: Schema.optionalKey(
      Schema.NullOr(
        Schema.Record(
          Schema.String,
          Schema.Struct({
            before: Schema.optionalKey(
              Schema.Unknown.annotate({ description: 'The value before the change.' }),
            ),
            after: Schema.optionalKey(
              Schema.Unknown.annotate({ description: 'The value after the change.' }),
            ),
          }),
        ),
      ).annotate({
        description:
          'The settings altered by the change, keyed by setting name. Only settings whose value actually moved are included, so an unchanged setting is absent rather than present with equal values.',
        jsonSchemaExamples: [{ occupancy_window_minutes: { before: 15, after: 30 } }],
      }),
    ),
    conversation_assignment_limit: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description: 'The conversation assignment limit value for an admin.',
        jsonSchemaExamples: [15],
      }),
    ),
    ticket_assignment_limit: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description: 'The ticket assignment limit value for an admin.',
        jsonSchemaExamples: [20],
      }),
    ),
    team: Schema.optionalKey(
      Schema.NullOr(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The ID of the team.',
              jsonSchemaExamples: [123],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the team.',
              jsonSchemaExamples: ['Support Team'],
            }),
          ),
        }),
      ).annotate({ description: 'Details about the team whose assignment limit was changed.' }),
    ),
    team_assignment_limit: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description: 'The team assignment limit value (null if limit was removed).',
        jsonSchemaExamples: [50],
      }),
    ),
    enabled: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Indicates if the setting is enabled or disabled.',
        jsonSchemaExamples: [true],
      }),
    ),
    mode: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The mode of the setting (e.g., when_away_only, when_away_and_reassign).',
        jsonSchemaExamples: ['when_away_only'],
      }),
    ),
    consent_id: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description: 'The ID of the impersonation consent.',
        jsonSchemaExamples: [149673],
      }),
    ),
    expired_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'The timestamp when the impersonation consent expires.',
        jsonSchemaExamples: ['2025-12-04T09:31:57.000Z'],
      }),
    ),
    before: Schema.optionalKey(
      Schema.NullOr(Schema.Struct({})).annotate({
        description:
          'The state of settings or values before the change. Structure varies by activity type.',
      }),
    ),
    after: Schema.optionalKey(
      Schema.NullOr(Schema.Struct({})).annotate({
        description:
          'The state of settings or values after the change. Structure varies by activity type.',
      }),
    ),
  }),
).annotate({ description: 'Additional data provided about Admin activity.' })

export type ActivityLogMetadata = Schema.Schema.Type<typeof ActivityLogMetadataSchema>

export const ActivityLogSchema = Schema.NullOr(
  Schema.Struct({
    type: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "String representing the object's type. Always has the value `admin_activity_log_event`.",
        jsonSchemaExamples: ['admin_activity_log_event'],
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The id representing the activity.',
        jsonSchemaExamples: ['6'],
      }),
    ),
    performed_by: Schema.optionalKey(
      Schema.NullOr(
        Schema.Struct({
          type: Schema.optionalKey(
            Schema.String.annotate({
              description: "String representing the object's type. Always has the value `admin`.",
              jsonSchemaExamples: ['admin'],
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The id representing the admin.',
              jsonSchemaExamples: ['1295'],
            }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The email of the admin.',
              jsonSchemaExamples: ['john@example.com'],
            }),
          ),
          ip: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The IP address of the admin.',
              jsonSchemaExamples: ['198.51.100.255'],
            }),
          ),
        }),
      ).annotate({
        description:
          "Details about the Admin involved in the activity. `null` when the admin who performed the activity isn't available.",
      }),
    ),
    metadata: Schema.optionalKey(ActivityLogMetadataSchema),
    created_at: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The time the activity was created.',
        jsonSchemaExamples: [1671028894],
      }),
    ),
    activity_type: Schema.optionalKey(
      Schema.Literals([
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
      ]).annotate({ jsonSchemaExamples: ['app_name_change'] }),
    ),
    activity_description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          "A sentence or two describing the activity. `null` when the admin who performed the activity isn't available.",
        jsonSchemaExamples: ['Admin updated the app\'s name to "My App".'],
      }),
    ),
  }),
).annotate({ description: 'Activities performed by Admins.' })

export type ActivityLog = Schema.Schema.Type<typeof ActivityLogSchema>

export const ActivityLogEventTypeListSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "String representing the object's type. Always has the value `activity_log_event_type.list`.",
      jsonSchemaExamples: ['activity_log_event_type.list'],
    }),
  ),
  event_types: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'An array of activity log event type strings.',
      jsonSchemaExamples: [['admin_login_success', 'admin_logout', 'app_name_change']],
    }),
  ),
}).annotate({ description: 'A list of all activity log event types.' })

export type ActivityLogEventTypeList = Schema.Schema.Type<typeof ActivityLogEventTypeListSchema>

export const PagesLinkSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.Literal('pages').annotate({ jsonSchemaExamples: ['pages'] })),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        'A link to the next page of results. Omitted or `null` on the last page, depending on the list. Some lists never include `next` or `prev`, so compare `page` with `total_pages` to tell whether more pages remain.',
    }),
  ),
  prev: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'A link to the previous page of results. Omitted on the first page.',
    }),
  ),
  per_page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [50] }),
  ),
  total_pages: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
}).annotate({
  description:
    'The majority of list resources in the API are paginated to allow clients to traverse data over multiple requests.\n\nTheir responses are likely to contain a pages object that hosts pagination links which a client can use to paginate through the data without having to construct a query. The link relations for the pages field are as follows.\n',
})

export type PagesLink = Schema.Schema.Type<typeof PagesLinkSchema>

export const ActivityLogListSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "String representing the object's type. Always has the value `activity_log.list`.",
      jsonSchemaExamples: ['activity_log.list'],
    }),
  ),
  pages: Schema.optionalKey(PagesLinkSchema),
  activity_logs: Schema.optionalKey(
    Schema.Array(ActivityLogSchema).annotate({ description: 'An array of activity logs' }),
  ),
}).annotate({ description: 'A paginated list of activity logs.' })

export type ActivityLogList = Schema.Schema.Type<typeof ActivityLogListSchema>

export const AddressableListSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The addressable object type',
      jsonSchemaExamples: ['note'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the addressable object',
      jsonSchemaExamples: ['123'],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'Url to get more company resources for this contact',
      jsonSchemaExamples: ['/contacts/5ba682d23d7cf92bef87bfd4/notes'],
    }),
  ),
}).annotate({ description: 'A list used to access other resources from a parent model.' })

export type AddressableList = Schema.Schema.Type<typeof AddressableListSchema>

export const TeamPriorityLevelSchema = Schema.NullOr(
  Schema.Struct({
    primary_team_ids: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt()))).annotate({
        description: 'The primary team ids for the team',
        jsonSchemaExamples: [[814865]],
      }),
    ),
    secondary_team_ids: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt()))).annotate({
        description: 'The secondary team ids for the team',
        jsonSchemaExamples: [[493881]],
      }),
    ),
  }),
).annotate({ description: 'Admin priority levels for teams' })

export type TeamPriorityLevel = Schema.Schema.Type<typeof TeamPriorityLevelSchema>

export const AdminSchema = Schema.NullOr(
  Schema.Struct({
    type: Schema.optionalKey(
      Schema.String.annotate({
        description: "String representing the object's type. Always has the value `admin`.",
        jsonSchemaExamples: ['admin'],
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The id representing the admin.',
        jsonSchemaExamples: ['1295'],
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the admin.',
        jsonSchemaExamples: ['Joe Example'],
      }),
    ),
    email: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The email of the admin.',
        jsonSchemaExamples: ['jdoe@example.com'],
      }),
    ),
    job_title: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The job title of the admin.',
        jsonSchemaExamples: ['Associate'],
      }),
    ),
    away_mode_enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Identifies if this admin is currently set in away mode.',
        jsonSchemaExamples: [false],
      }),
    ),
    away_mode_reassign: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Identifies if this admin is set to automatically reassign new conversations to the apps default inbox.',
        jsonSchemaExamples: [false],
      }),
    ),
    away_status_reason_id: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description:
          'The unique identifier of the away status reason. Not returned by List all admins.',
        jsonSchemaExamples: [12345],
      }),
    ),
    has_inbox_seat: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Identifies if this admin has a paid inbox seat to restrict/allow features that require them.',
        jsonSchemaExamples: [true],
      }),
    ),
    team_ids: Schema.optionalKey(
      Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
        description:
          'The ids of the teams the admin belongs to. When the workspace has a default team, its id is the last item.',
        jsonSchemaExamples: [[814865]],
      }),
    ),
    avatar: Schema.optionalKey(
      Schema.NullOr(
        Schema.Struct({
          type: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Value is `avatar`. Returned by List all admins only.',
              jsonSchemaExamples: ['avatar'],
            }),
          ),
          image_url: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
            ).annotate({
              description: 'The URL of the avatar image.',
              jsonSchemaExamples: ['https://picsum.photos/200/300'],
            }),
          ),
        }),
      ).annotate({
        description:
          "The teammate's avatar image. On List all admins it is only included when `display_avatar` is `true`. Elsewhere it is left out when the teammate has neither an uploaded avatar nor a gravatar.",
      }),
    ),
    team_priority_level: Schema.optionalKey(TeamPriorityLevelSchema),
    role: Schema.optionalKey(
      Schema.NullOr(
        Schema.Struct({
          type: Schema.optionalKey(
            Schema.String.annotate({
              description: "String representing the object's type. Always has the value `role`.",
              jsonSchemaExamples: ['role'],
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The id of the role.',
              jsonSchemaExamples: ['1'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the role.',
              jsonSchemaExamples: ['Support Agent'],
            }),
          ),
        }),
      ).annotate({
        description:
          'The role assigned to this admin. Only present if the admin has a role assigned.',
      }),
    ),
  }),
).annotate({ description: 'Admins are teammate accounts that have access to a workspace.' })

export type Admin = Schema.Schema.Type<typeof AdminSchema>

export const AdminListSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: "String representing the object's type. Always has the value `admin.list`.",
      jsonSchemaExamples: ['admin.list'],
    }),
  ),
  admins: Schema.optionalKey(
    Schema.Array(AdminSchema).annotate({
      description: 'A list of admins associated with a given workspace.',
    }),
  ),
}).annotate({ description: 'A list of admins associated with a given workspace.' })

export type AdminList = Schema.Schema.Type<typeof AdminListSchema>

export const AdminPriorityLevelSchema = Schema.NullOr(
  Schema.Struct({
    primary_admin_ids: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt()))).annotate({
        description: 'The primary admin ids for the team',
        jsonSchemaExamples: [[493881]],
      }),
    ),
    secondary_admin_ids: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt()))).annotate({
        description: 'The secondary admin ids for the team',
        jsonSchemaExamples: [[814865]],
      }),
    ),
  }),
).annotate({ description: 'Admin priority levels for the team' })

export type AdminPriorityLevel = Schema.Schema.Type<typeof AdminPriorityLevelSchema>

export const QuickReplyOptionSchema = Schema.Struct({
  text: Schema.String.annotate({ description: 'The text to display in this quick reply option.' }),
  uuid: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'A unique identifier for this quick reply option. This value will be available within the metadata of the comment conversation part that is created when a user clicks on this reply option.',
  }),
})

export type QuickReplyOption = Schema.Schema.Type<typeof QuickReplyOptionSchema>

export const ConversationAttachmentFilesSchema = Schema.Struct({
  content_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content type of the file',
      jsonSchemaExamples: ['application/json'],
    }),
  ),
  data: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base64 encoded file data.',
      jsonSchemaExamples: ['ewogICJ0ZXN0IjogMQp9'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the file.',
      jsonSchemaExamples: ['test.json'],
    }),
  ),
}).annotate({ description: 'Properties of the attachment files in a conversation part' })

export type ConversationAttachmentFiles = Schema.Schema.Type<
  typeof ConversationAttachmentFilesSchema
>

export const AdminReplyConversationRequestSchema = Schema.Struct({
  message_type: Schema.Literals(['comment', 'note', 'quick_reply']).annotate({
    jsonSchemaExamples: ['comment'],
  }),
  type: Schema.Literal('admin').annotate({ jsonSchemaExamples: ['admin'] }),
  body: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The text body of the reply. Notes accept some HTML formatting. Must be present for comment and note message types.',
      jsonSchemaExamples: ['Hello there!'],
    }),
  ),
  admin_id: Schema.String.annotate({
    description: 'The id of the admin who is authoring the comment.',
    jsonSchemaExamples: ['3156780'],
  }),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The time the reply was created. If not provided, the current time will be used.',
      jsonSchemaExamples: [1590000000],
    }),
  ),
  reply_options: Schema.optionalKey(
    Schema.Array(QuickReplyOptionSchema).annotate({
      description:
        'The quick reply options to display to the end user. Must be present for quick_reply message types.',
    }),
  ),
  attachment_urls: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))))
      .check(Schema.isMaxLength(10))
      .annotate({
        description:
          'A list of image URLs that will be added as attachments. You can include up to 10 URLs.',
      }),
  ),
  attachment_files: Schema.optionalKey(
    Schema.Array(ConversationAttachmentFilesSchema)
      .check(Schema.isMaxLength(10))
      .annotate({
        description:
          'A list of files that will be added as attachments. You can include up to 10 files',
      }),
  ),
  skip_notifications: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Option to disable notifications when replying to a conversation.',
      jsonSchemaExamples: [true],
    }),
  ),
  assignee_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The `id` of the admin or team to assign the conversation to with this reply.',
      jsonSchemaExamples: ['4324241'],
    }),
  ),
  skip_reopen: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      "When true, a reply that assigns the conversation (a `comment` with `assignee_id`) doesn't reopen or unsnooze it. A plain `comment` still reopens a closed conversation. Available from API version 2.17.",
    jsonSchemaExamples: [true],
  }),
}).annotate({ description: 'Payload of the request to reply on behalf of an admin' })

export type AdminReplyConversationRequest = Schema.Schema.Type<
  typeof AdminReplyConversationRequestSchema
>

export const BotReplyConversationRequestSchema = Schema.Struct({
  message_type: Schema.Literals(['comment', 'note', 'quick_reply']).annotate({
    jsonSchemaExamples: ['comment'],
  }),
  type: Schema.Literal('bot').annotate({ jsonSchemaExamples: ['bot'] }),
  bot_id: Schema.String.annotate({
    description:
      "The id of the bot that is authoring the reply. A bot that doesn't exist returns a `404` error.",
    jsonSchemaExamples: ['3156780'],
  }),
  body: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The text body of the reply. Must be present for comment and note message types.',
      jsonSchemaExamples: ['Hello there!'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The time the reply was created. If not provided, the current time will be used.',
      jsonSchemaExamples: [1590000000],
    }),
  ),
  reply_options: Schema.optionalKey(
    Schema.Array(QuickReplyOptionSchema).annotate({
      description:
        'The quick reply options to display to the end user. Must be present for quick_reply message types.',
    }),
  ),
  attachment_urls: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))))
      .check(Schema.isMaxLength(10))
      .annotate({
        description:
          'A list of image URLs that will be added as attachments. You can include up to 10 URLs.',
      }),
  ),
  skip_notifications: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Option to disable notifications when replying to a conversation. Available from API version 2.15.',
      jsonSchemaExamples: [true],
    }),
  ),
}).annotate({ description: 'Payload of the request to reply on behalf of a bot' })

export type BotReplyConversationRequest = Schema.Schema.Type<
  typeof BotReplyConversationRequestSchema
>

export const AdminReplyTicketRequestSchema = Schema.Struct({
  message_type: Schema.Literals(['comment', 'note', 'quick_reply']).annotate({
    description:
      'The type of reply. Tracker tickets and back-office tickets that are not shared with the customer do not support `comment`; use `note` instead.',
    jsonSchemaExamples: ['comment'],
  }),
  type: Schema.Literal('admin').annotate({ jsonSchemaExamples: ['admin'] }),
  body: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The text body of the reply. Notes accept some HTML formatting. Must be present for comment and note message types.',
      jsonSchemaExamples: ['Hello there!'],
    }),
  ),
  admin_id: Schema.String.annotate({
    description: 'The id of the admin who is authoring the comment.',
    jsonSchemaExamples: ['3156780'],
  }),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The time the reply was created. If not provided, the current time will be used.',
      jsonSchemaExamples: [1590000000],
    }),
  ),
  reply_options: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        text: Schema.String.annotate({
          description: 'The text to display in this quick reply option.',
        }),
        uuid: Schema.String.check(Schema.isUUID()).annotate({
          description:
            'A unique identifier for this quick reply option. This value will be available within the metadata of the comment ticket part that is created when a user clicks on this reply option.',
        }),
      }),
    ).annotate({
      description:
        'The quick reply options to display. Must be present for quick_reply message types.',
    }),
  ),
  attachment_urls: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))))
      .check(Schema.isMaxLength(10))
      .annotate({
        description:
          'A list of image URLs that will be added as attachments. You can include up to 10 URLs.',
      }),
  ),
  attachment_files: Schema.optionalKey(
    Schema.Array(ConversationAttachmentFilesSchema)
      .check(Schema.isMaxLength(10))
      .annotate({
        description:
          'A list of files that will be added as attachments. You can include up to 10 files. If both attachment_files and attachment_urls are provided, attachment_files takes precedence.',
      }),
  ),
  cross_post: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If set to true, the note will be cross-posted to all linked conversations. Only applicable to note message types on back-office tickets.',
      jsonSchemaExamples: [true],
    }),
  ),
}).annotate({ description: 'Payload of the request to reply on behalf of an admin' })

export type AdminReplyTicketRequest = Schema.Schema.Type<typeof AdminReplyTicketRequestSchema>

export const AppSchema = Schema.NullOr(
  Schema.Struct({
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('app'))).annotate({
      description: '',
      jsonSchemaExamples: ['app'],
    }),
    id_code: Schema.optionalKey(
      Schema.String.annotate({ description: 'The id of the app.', jsonSchemaExamples: ['xyz789'] }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the app.', jsonSchemaExamples: ['ACME'] }),
    ),
    region: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The Intercom region the app is located in.',
        jsonSchemaExamples: ['US'],
      }),
    ),
    timezone: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The timezone of the region where the app is located.',
        jsonSchemaExamples: ['America/Los_Angeles'],
      }),
    ),
    created_at: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'When the app was created.',
        jsonSchemaExamples: [1671465577],
      }),
    ),
    identity_verification: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether or not the app uses identity verification.',
        jsonSchemaExamples: [false],
      }),
    ),
    secure: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether or not the app uses identity verification. Same value as `identity_verification`.',
        jsonSchemaExamples: [false],
      }),
    ),
  }),
).annotate({ description: 'App is a workspace on Intercom' })

export type App = Schema.Schema.Type<typeof AppSchema>

export const AdminWithAppSchema = Schema.NullOr(
  Schema.Struct({
    type: Schema.optionalKey(
      Schema.String.annotate({
        description: "String representing the object's type. Always has the value `admin`.",
        jsonSchemaExamples: ['admin'],
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The id representing the admin.',
        jsonSchemaExamples: ['1295'],
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the admin.',
        jsonSchemaExamples: ['Joe Example'],
      }),
    ),
    email: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The email of the admin.',
        jsonSchemaExamples: ['jdoe@example.com'],
      }),
    ),
    job_title: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The job title of the admin.',
        jsonSchemaExamples: ['Associate'],
      }),
    ),
    away_mode_enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Identifies if this admin is currently set in away mode.',
        jsonSchemaExamples: [false],
      }),
    ),
    away_mode_reassign: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Identifies if this admin is set to automatically reassign new conversations to the apps default inbox.',
        jsonSchemaExamples: [false],
      }),
    ),
    has_inbox_seat: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Identifies if this admin has a paid inbox seat to restrict/allow features that require them.',
        jsonSchemaExamples: [true],
      }),
    ),
    team_ids: Schema.optionalKey(
      Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
        description: 'This is a list of ids of the teams that this admin is part of.',
        jsonSchemaExamples: [[814865]],
      }),
    ),
    avatar: Schema.Struct({
      type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('avatar'))).annotate({
        description:
          'This is a string that identifies the type of the object. It will always have the value `avatar`.',
        jsonSchemaExamples: ['avatar'],
      }),
      image_url: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
        ).annotate({
          description: 'This object represents the avatar associated with the admin.',
          jsonSchemaExamples: ['https://example.com/avatar.png'],
        }),
      ),
    }).annotate({ description: 'This object represents the avatar associated with the admin.' }),
    email_verified: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: "Identifies if this admin's email is verified.",
        jsonSchemaExamples: [true],
      }),
    ),
    role: Schema.optionalKey(
      Schema.NullOr(
        Schema.Struct({
          type: Schema.optionalKey(
            Schema.String.annotate({
              description: "String representing the object's type. Always has the value `role`.",
              jsonSchemaExamples: ['role'],
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The id of the role.',
              jsonSchemaExamples: ['1'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the role.',
              jsonSchemaExamples: ['Support Agent'],
            }),
          ),
        }),
      ).annotate({
        description:
          'The role assigned to this admin. Only present if the admin has a role assigned.',
      }),
    ),
    app: Schema.optionalKey(
      Schema.NullOr(AppSchema).annotate({ description: 'App that the admin belongs to.' }),
    ),
  }),
).annotate({ description: 'Admins are the teammate accounts that have access to a workspace' })

export type AdminWithApp = Schema.Schema.Type<typeof AdminWithAppSchema>

export const ContentSourceSchema = Schema.Struct({
  content_type: Schema.optionalKey(
    Schema.Literals([
      'file',
      'article',
      'external_content',
      'content_snippet',
      'workflow_connector_action',
      'internal_article',
    ]).annotate({
      description: 'The type of the content source.',
      jsonSchemaExamples: ['content_snippet'],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The internal URL linking to the content source for teammates.',
      jsonSchemaExamples: ['/fin-ai-agent/content?content=content_snippet&id=3234924'],
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The title of the content source.',
      jsonSchemaExamples: ['My internal content snippet'],
    }),
  ),
  locale: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ISO 639 language code of the content source.',
      jsonSchemaExamples: ['en'],
    }),
  ),
}).annotate({ description: 'The content source used by AI Agent in the conversation.' })

export type ContentSource = Schema.Schema.Type<typeof ContentSourceSchema>

export const ContentSourcesListSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('content_source.list').annotate({ jsonSchemaExamples: ['content_source.list'] }),
  ),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of content sources used by AI Agent in the conversation.',
      jsonSchemaExamples: [1],
    }),
  ),
  content_sources: Schema.optionalKey(
    Schema.Array(ContentSourceSchema).annotate({
      description: 'The content sources used by AI Agent in the conversation.',
    }),
  ),
})

export type ContentSourcesList = Schema.Schema.Type<typeof ContentSourcesListSchema>

export const AiAgentSchema = Schema.Struct({
  source_type: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals([
        'essentials_plan_setup',
        'profile',
        'workflow',
        'workflow_preview',
        'fin_preview',
      ]),
    ).annotate({
      description:
        'The type of the source that triggered AI Agent involvement in the conversation.',
      jsonSchemaExamples: ['workflow'],
    }),
  ),
  source_title: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The title of the source that triggered AI Agent involvement in the conversation. If this is `essentials_plan_setup` then it will return `null`.',
      jsonSchemaExamples: ['My AI Workflow'],
    }),
  ),
  last_answer_type: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['ai_answer', 'custom_answer'])).annotate({
      description:
        'The type of the last answer delivered by AI Agent. If no answer was delivered then this will return `null`',
      jsonSchemaExamples: ['ai_answer'],
    }),
  ),
  resolution_state: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals([
        'assumed_resolution',
        'confirmed_resolution',
        'escalated',
        'negative_feedback',
        'procedure_handoff',
      ]),
    ).annotate({
      description:
        'The resolution state of AI Agent. If no AI or custom answer has been delivered then this will return `null`.',
      jsonSchemaExamples: ['assumed_resolution'],
    }),
  ),
  rating: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The customer satisfaction rating given to AI Agent, from 1-5.',
      jsonSchemaExamples: [4],
    }),
  ),
  rating_remark: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The customer satisfaction rating remark given to AI Agent.',
      jsonSchemaExamples: ['Very helpful!'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The time when the AI agent rating was created.',
      jsonSchemaExamples: [1663597260],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The time when the AI agent rating was last updated.',
      jsonSchemaExamples: [1663597260],
    }),
  ),
  content_sources: Schema.optionalKey(ContentSourcesListSchema),
}).annotate({ description: 'Data related to AI Agent involvement in the conversation.' })

export type AiAgent = Schema.Schema.Type<typeof AiAgentSchema>

export const SalesAgentSchema = Schema.Struct({
  outcome: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals([
        'qualified',
        'disqualified',
        'product_discovery',
        'escalated_to_support',
        'spam',
      ]),
    ).annotate({
      description:
        'The fixed outcome of the sales agent interaction, used for billing and tracking.',
      jsonSchemaExamples: ['qualified'],
    }),
  ),
  routing_outcome: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The identifier of the user-defined routing outcome selected by the sales agent.',
      jsonSchemaExamples: ['enterprise_sales'],
    }),
  ),
  collected_data: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
      description:
        'A flat key-value map of memory fields collected by the sales agent during the conversation.',
      jsonSchemaExamples: [{ email: 'user@example.com', 'company.name': 'Acme Inc' }],
    }),
  ),
}).annotate({ description: 'Data related to Sales Agent involvement in the conversation.' })

export type SalesAgent = Schema.Schema.Type<typeof SalesAgentSchema>

export const AiCallResponseSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The unique identifier for the external reference',
      jsonSchemaExamples: [12345],
    }),
  ),
  app_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The workspace identifier',
      jsonSchemaExamples: [12345],
    }),
  ),
  user_phone_number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Phone number in E.164 format for the call',
      jsonSchemaExamples: ['+1234567890'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Status of the call. Can be "registered", "in-progress", or a resolution state',
      jsonSchemaExamples: ['registered'],
    }),
  ),
  intercom_call_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The Intercom call identifier, if the call has been matched',
      jsonSchemaExamples: ['1234'],
    }),
  ),
  external_call_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The external call identifier from the call provider',
      jsonSchemaExamples: ['call-123-abc'],
    }),
  ),
  vendor_internal_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "Vendor-supplied identifier provided at registration time, for linking the Fin Voice session to records in the vendor's own systems. Null when the vendor did not supply one.",
      jsonSchemaExamples: ['vendor-internal-abc-123'],
    }),
  ),
  intercom_conversation_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The Intercom conversation identifier, if a conversation has been created',
      jsonSchemaExamples: [5678],
    }),
  ),
  call_transcript: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({
      description: 'Array of transcript entries for the call',
      jsonSchemaExamples: [[]],
    }),
  ),
  call_summary: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Summary of the call conversation, truncated to 256 characters. Empty string if no summary available.',
      jsonSchemaExamples: ['Customer called about billing issue...'],
    }),
  ),
  intent: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({
      description: 'Array of intent classifications for the call',
      jsonSchemaExamples: [[]],
    }),
  ),
  fin_call_duration: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'How long the most recent AI Agent (Fin) part of the call lasted, in seconds, returned as a string. Null until the call is matched and that part has ended, or when the call has no AI Agent part.',
      jsonSchemaExamples: ['45'],
    }),
  ),
  data: Schema.optionalKey(
    Schema.Union([
      Schema.Struct({}),
      Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }),
    ]).annotate({
      description:
        'The customer-defined data supplied when the call was registered, returned unchanged as an object or a string. Empty object when none was supplied.',
      jsonSchemaExamples: [{ masterContactID: 'abc123', DNIS: '+18005551212' }],
    }),
  ),
  language: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "The language of the call's conversation, as a locale code. Null until the call is matched to a conversation or while no language has been set.",
      jsonSchemaExamples: ['fr'],
    }),
  ),
}).annotate({ description: 'Response containing information about a Fin Voice call' })

export type AiCallResponse = Schema.Schema.Type<typeof AiCallResponseSchema>

type PredicateType = {
  attribute?: string
  type?: string
  comparison?: string
  value?: { [key: string]: unknown }
  predicates?: readonly PredicateType[]
}

export const PredicateSchema: Schema.Codec<PredicateType, unknown> = Schema.Struct({
  attribute: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The attribute to filter on. Required on an attribute predicate.',
      jsonSchemaExamples: ['company.name'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the attribute, or `and`, `or` or `not` on a logical predicate.',
      jsonSchemaExamples: ['string'],
    }),
  ),
  comparison: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The comparison operator. Required on an attribute predicate.',
      jsonSchemaExamples: ['contains'],
    }),
  ),
  value: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'The value to compare against. The accepted value depends on the attribute and the comparison, and can be a string, a number, a boolean, an array or `null`.',
      jsonSchemaExamples: ['Acme'],
    }),
  ),
  predicates: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => PredicateSchema)).annotate({
      description:
        'The predicates grouped by a logical predicate. Only used when `type` is `and`, `or` or `not`.',
    }),
  ),
}).annotate({
  description:
    'A condition used to filter contacts in an audience. An attribute predicate compares one attribute. A logical predicate has a `type` of `and`, `or` or `not` and groups other predicates instead.',
})

export type Predicate = Schema.Schema.Type<typeof PredicateSchema>

export const AudienceSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('audience').annotate({
      description: 'The type of object.',
      jsonSchemaExamples: ['audience'],
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier representing the audience.',
      jsonSchemaExamples: ['123'],
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the audience. Returned HTML-escaped, for example `&` as `&amp;`.',
      jsonSchemaExamples: ['VIP Customers'],
    }),
  ),
  predicates: Schema.optionalKey(
    Schema.Array(PredicateSchema).annotate({
      description: 'The predicates that define which contacts belong to the audience.',
      jsonSchemaExamples: [
        [{ attribute: 'company.name', type: 'string', comparison: 'contains', value: 'Acme' }],
      ],
    }),
  ),
  role_predicates: Schema.optionalKey(
    Schema.Array(PredicateSchema).annotate({
      description: 'Role-based predicates that further filter audience membership by contact role.',
      jsonSchemaExamples: [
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
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The time the audience was created as a Unix timestamp.',
      jsonSchemaExamples: [1717200000],
      readOnly: true,
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The time the audience was last updated as a Unix timestamp.',
      jsonSchemaExamples: [1717200000],
      readOnly: true,
    }),
  ),
}).annotate({
  description: 'An audience represents a group of contacts that can be targeted by Fin.',
})

export type Audience = Schema.Schema.Type<typeof AudienceSchema>

export const AudienceListSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('list').annotate({
      description: 'The type of the object.',
      jsonSchemaExamples: ['list'],
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(AudienceSchema).annotate({ description: 'A list of audience objects.' }),
  ),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of audiences.',
      jsonSchemaExamples: [2],
    }),
  ),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The current page number.',
      jsonSchemaExamples: [1],
    }),
  ),
  per_page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of results per page.',
      jsonSchemaExamples: [50],
    }),
  ),
  total_pages: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of pages.',
      jsonSchemaExamples: [1],
    }),
  ),
}).annotate({ description: 'A paginated list of audience objects.' })

export type AudienceList = Schema.Schema.Type<typeof AudienceListSchema>

export const ArticleStatisticsSchema = Schema.NullOr(
  Schema.Struct({
    type: Schema.Literal('article_statistics')
      .pipe(Schema.withDecodingDefault(Effect.succeed('article_statistics')))
      .annotate({
        description: 'The type of object - `article_statistics`.',
        jsonSchemaExamples: ['article_statistics'],
      }),
    views: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of total views the article has received.',
        jsonSchemaExamples: [10],
      }),
    ),
    conversations: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of conversations started from the article.',
        jsonSchemaExamples: [0],
      }),
    ),
    reactions: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of total reactions the article has received.',
        jsonSchemaExamples: [10],
      }),
    ),
    happy_reaction_percentage: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({
        description:
          'The percentage of happy reactions the article has received against other types of reaction.',
        jsonSchemaExamples: [40],
      }),
    ),
    neutral_reaction_percentage: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({
        description:
          'The percentage of neutral reactions the article has received against other types of reaction.',
        jsonSchemaExamples: [40],
      }),
    ),
    sad_reaction_percentage: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({
        description: 'The percentage of sad reactions the article has received against',
      }),
    ),
    fin_involvements: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          "The number of conversations in which Fin AI Agent used this article, summed across all of the article's locales.",
        jsonSchemaExamples: [10],
        readOnly: true,
      }),
    ),
    fin_resolutions: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          "The number of conversations Fin AI Agent resolved using this article, summed across all of the article's locales.",
        jsonSchemaExamples: [8],
        readOnly: true,
      }),
    ),
    fin_resolution_rate: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({
        description:
          'The percentage of Fin AI Agent involvements that resulted in a resolution (fin_resolutions / fin_involvements * 100).',
        jsonSchemaExamples: [80],
        readOnly: true,
      }),
    ),
  }),
).annotate({ description: 'The statistics of an article.' })

export type ArticleStatistics = Schema.Schema.Type<typeof ArticleStatisticsSchema>

export const ArticleContentSchema = Schema.NullOr(
  Schema.Struct({
    type: Schema.optionalKey(
      Schema.NullOr(Schema.Literal('article_content')).annotate({
        description: 'The type of object - `article_content` .',
        jsonSchemaExamples: ['article_content'],
      }),
    ),
    content_id: Schema.optionalKey(
      Schema.String.annotate({
        description: "The unique identifier for the article's content in this locale.",
        jsonSchemaExamples: ['6871120'],
        readOnly: true,
      }),
    ),
    title: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The title of the article.',
        jsonSchemaExamples: ['How to create a new article'],
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The description of the article.',
        jsonSchemaExamples: ['This article will show you how to create a new article.'],
      }),
    ),
    body: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The body of the article in HTML.',
        jsonSchemaExamples: ['This is the body of the article.'],
      }),
    ),
    body_markdown: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The body of the article in markdown.',
        jsonSchemaExamples: ['# How to create a new article\n\nThis is the body of the article.\n'],
      }),
    ),
    author_id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The ID of the author of the article.',
        jsonSchemaExamples: ['5017691'],
      }),
    ),
    state: Schema.optionalKey(
      Schema.Literals(['published', 'draft']).annotate({
        description: 'Whether the article is `published` or is a `draft` .',
        jsonSchemaExamples: ['draft'],
      }),
    ),
    created_at: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The time when the article was created (seconds).',
        jsonSchemaExamples: [1663597223],
      }),
    ),
    updated_at: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The time when the article was last updated (seconds).',
        jsonSchemaExamples: [1663597260],
      }),
    ),
    has_unpublished_changes: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether this locale's published content has unpublished changes staged as a draft on top of its live content.",
        jsonSchemaExamples: [false],
      }),
    ),
    draft_updated_at: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description:
          "The time, in seconds, when this locale's staged draft was last edited, or `null` when there is no staged draft.",
        jsonSchemaExamples: [1663597260],
      }),
    ),
    url: Schema.optionalKey(Schema.String.annotate({ description: 'The URL of the article.' })),
    audience_ids: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt()))).annotate({
        description:
          'The list of audience IDs this article content is targeted to for Fin AI Agent. On multilingual help centers this field appears per-locale inside `translated_content`. On single-language help centers it appears at the article root level. Empty array means no audience targeting is set.',
        jsonSchemaExamples: [[1, 2]],
      }),
    ),
    ai_chatbot_availability: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the article is available for AI Chatbot.',
        jsonSchemaExamples: [true],
      }),
    ),
    ai_copilot_availability: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the article is available for AI Copilot.',
        jsonSchemaExamples: [true],
      }),
    ),
    ai_sales_agent_availability: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the article is available for AI Sales Agent.',
        jsonSchemaExamples: [true],
      }),
    ),
    created_by_id: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description: 'The ID of the teammate who created this content version.',
        jsonSchemaExamples: [5017691],
        readOnly: true,
      }),
    ),
    updated_by_id: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description: 'The ID of the teammate who last updated this content version.',
        jsonSchemaExamples: [5017691],
        readOnly: true,
      }),
    ),
  }),
).annotate({ description: 'The Content of an Article.' })

export type ArticleContent = Schema.Schema.Type<typeof ArticleContentSchema>

export const ArticleTranslatedContentSchema = Schema.NullOr(
  Schema.Struct({
    type: Schema.optionalKey(
      Schema.NullOr(Schema.Literal('article_translated_content')).annotate({
        description: 'The type of object - article_translated_content.',
        jsonSchemaExamples: ['article_translated_content'],
      }),
    ),
    ar: Schema.optionalKey(
      ArticleContentSchema.annotate({ description: 'The content of the article in Arabic' }),
    ),
    bg: Schema.optionalKey(
      ArticleContentSchema.annotate({ description: 'The content of the article in Bulgarian' }),
    ),
    bs: Schema.optionalKey(
      ArticleContentSchema.annotate({ description: 'The content of the article in Bosnian' }),
    ),
    ca: Schema.optionalKey(
      ArticleContentSchema.annotate({ description: 'The content of the article in Catalan' }),
    ),
    cs: Schema.optionalKey(
      ArticleContentSchema.annotate({ description: 'The content of the article in Czech' }),
    ),
    da: Schema.optionalKey(
      ArticleContentSchema.annotate({ description: 'The content of the article in Danish' }),
    ),
    de: Schema.optionalKey(
      ArticleContentSchema.annotate({ description: 'The content of the article in German' }),
    ),
    el: Schema.optionalKey(
      ArticleContentSchema.annotate({ description: 'The content of the article in Greek' }),
    ),
    en: Schema.optionalKey(
      ArticleContentSchema.annotate({ description: 'The content of the article in English' }),
    ),
    es: Schema.optionalKey(
      ArticleContentSchema.annotate({ description: 'The content of the article in Spanish' }),
    ),
    et: Schema.optionalKey(
      ArticleContentSchema.annotate({ description: 'The content of the article in Estonian' }),
    ),
    fi: Schema.optionalKey(
      ArticleContentSchema.annotate({ description: 'The content of the article in Finnish' }),
    ),
    fr: Schema.optionalKey(
      ArticleContentSchema.annotate({ description: 'The content of the article in French' }),
    ),
    he: Schema.optionalKey(
      ArticleContentSchema.annotate({ description: 'The content of the article in Hebrew' }),
    ),
    hr: Schema.optionalKey(
      ArticleContentSchema.annotate({ description: 'The content of the article in Croatian' }),
    ),
    hu: Schema.optionalKey(
      ArticleContentSchema.annotate({ description: 'The content of the article in Hungarian' }),
    ),
    id: Schema.optionalKey(
      ArticleContentSchema.annotate({ description: 'The content of the article in Indonesian' }),
    ),
    it: Schema.optionalKey(
      ArticleContentSchema.annotate({ description: 'The content of the article in Italian' }),
    ),
    ja: Schema.optionalKey(
      ArticleContentSchema.annotate({ description: 'The content of the article in Japanese' }),
    ),
    ko: Schema.optionalKey(
      ArticleContentSchema.annotate({ description: 'The content of the article in Korean' }),
    ),
    lt: Schema.optionalKey(
      ArticleContentSchema.annotate({ description: 'The content of the article in Lithuanian' }),
    ),
    lv: Schema.optionalKey(
      ArticleContentSchema.annotate({ description: 'The content of the article in Latvian' }),
    ),
    mn: Schema.optionalKey(
      ArticleContentSchema.annotate({ description: 'The content of the article in Mongolian' }),
    ),
    nb: Schema.optionalKey(
      ArticleContentSchema.annotate({ description: 'The content of the article in Norwegian' }),
    ),
    nl: Schema.optionalKey(
      ArticleContentSchema.annotate({ description: 'The content of the article in Dutch' }),
    ),
    pl: Schema.optionalKey(
      ArticleContentSchema.annotate({ description: 'The content of the article in Polish' }),
    ),
    pt: Schema.optionalKey(
      ArticleContentSchema.annotate({
        description: 'The content of the article in Portuguese (Portugal)',
      }),
    ),
    ro: Schema.optionalKey(
      ArticleContentSchema.annotate({ description: 'The content of the article in Romanian' }),
    ),
    ru: Schema.optionalKey(
      ArticleContentSchema.annotate({ description: 'The content of the article in Russian' }),
    ),
    sl: Schema.optionalKey(
      ArticleContentSchema.annotate({ description: 'The content of the article in Slovenian' }),
    ),
    sr: Schema.optionalKey(
      ArticleContentSchema.annotate({ description: 'The content of the article in Serbian' }),
    ),
    sv: Schema.optionalKey(
      ArticleContentSchema.annotate({ description: 'The content of the article in Swedish' }),
    ),
    tr: Schema.optionalKey(
      ArticleContentSchema.annotate({ description: 'The content of the article in Turkish' }),
    ),
    vi: Schema.optionalKey(
      ArticleContentSchema.annotate({ description: 'The content of the article in Vietnamese' }),
    ),
    'pt-BR': Schema.optionalKey(
      ArticleContentSchema.annotate({
        description: 'The content of the article in Portuguese (Brazil)',
      }),
    ),
    'zh-CN': Schema.optionalKey(
      ArticleContentSchema.annotate({
        description: 'The content of the article in Chinese (China)',
      }),
    ),
    'zh-TW': Schema.optionalKey(
      ArticleContentSchema.annotate({
        description: 'The content of the article in Chinese (Taiwan)',
      }),
    ),
  }),
).annotate({
  description:
    'The Translated Content of an Article. The keys are the locale codes and the values are the translated content of the article.',
})

export type ArticleTranslatedContent = Schema.Schema.Type<typeof ArticleTranslatedContentSchema>

export const ReferenceSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['contact'] }),
  ),
  id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '', jsonSchemaExamples: ['1a2b3c'] }),
  ),
}).annotate({ description: 'reference to another object' })

export type Reference = Schema.Schema.Type<typeof ReferenceSchema>

export const TagSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'value is "tag"', jsonSchemaExamples: ['tag'] }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the tag', jsonSchemaExamples: ['123456'] }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the tag',
      jsonSchemaExamples: ['Test tag'],
    }),
  ),
  applied_at: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'The time when the tag was applied to the object. Only present when the tag is returned as part of a tagging operation on a contact, conversation, ticket, article, internal article, content snippet, or external page, when listing the tags on a contact, or when it is returned as part of an external page. `null` when the tag has just been removed from an article, internal article, content snippet or external page. Removing a tag from a contact, conversation or ticket returns the original value.',
      jsonSchemaExamples: [1663597223],
    }),
  ),
  applied_by: Schema.optionalKey(
    Schema.NullOr(ReferenceSchema).annotate({
      description:
        'The admin who applied the tag. Only present when the tag is returned as part of a tagging operation on a contact, conversation, ticket, article, internal article, content snippet, or external page, when listing the tags on a contact, or when it is returned as part of an external page. `null` when the tag has just been removed from an article, internal article, content snippet or external page. Removing a tag from a contact, conversation or ticket returns the original value. When no admin is recorded, `type` is `nobody_admin` and `id` is `null`.',
    }),
  ),
}).annotate({
  description:
    'A tag allows you to label your contacts, companies, conversations, tickets, articles, internal articles, content snippets and external pages, and list them using that tag.',
})

export type Tag = Schema.Schema.Type<typeof TagSchema>

export const TagsSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('tag.list').annotate({
      description: 'The type of the object',
      jsonSchemaExamples: ['tag.list'],
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(TagSchema).annotate({
      description: 'A list of tags objects associated with the object.',
    }),
  ),
}).annotate({
  description: 'A list of tags objects associated with a conversation, article or internal article',
})

export type Tags = Schema.Schema.Type<typeof TagsSchema>

export const ArticleListItemSchema = Schema.Struct({
  type: Schema.Literal('article')
    .pipe(Schema.withDecodingDefault(Effect.succeed('article')))
    .annotate({ description: 'The type of object - `article`.', jsonSchemaExamples: ['article'] }),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the article which is given by Intercom.',
      jsonSchemaExamples: ['6871119'],
    }),
  ),
  workspace_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the workspace which the article belongs to.',
      jsonSchemaExamples: ['hfi1bx4l'],
    }),
  ),
  content_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The unique identifier for the article's content. For multilingual articles, this will be the identifier of the default language's content.",
      jsonSchemaExamples: ['6871120'],
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The title of the article. For multilingual articles, this will be the title of the default language's content.",
      jsonSchemaExamples: ['Default language title'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "The description of the article. For multilingual articles, this will be the description of the default language's content.",
      jsonSchemaExamples: ['Default language description'],
    }),
  ),
  body: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "The body of the article in HTML. For multilingual articles, this will be the body of the default language's content.",
      jsonSchemaExamples: ['Default language body in html'],
    }),
  ),
  body_markdown: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "The body of the article in markdown. For multilingual articles, this will be the body of the default language's content.",
      jsonSchemaExamples: ['# Default language title\n\nDefault language body in markdown\n'],
    }),
  ),
  author_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "The id of the author of the article. For multilingual articles, this will be the id of the author of the default language's content. Must be a teammate on the help center's workspace.",
      jsonSchemaExamples: ['5017691'],
    }),
  ),
  state: Schema.Literals(['published', 'draft'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('draft')))
    .annotate({
      description:
        "Whether the article is `published` or is a `draft`. For multilingual articles, this will be the state of the default language's content.",
      jsonSchemaExamples: ['published'],
    }),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "The time when the article was created. For multilingual articles, this will be the timestamp of creation of the default language's content in seconds.",
      jsonSchemaExamples: [1672928359],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "The time when the article was last updated. For multilingual articles, this will be the timestamp of last update of the default language's content in seconds.",
      jsonSchemaExamples: [1672928610],
    }),
  ),
  has_unpublished_changes: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether the published article has unpublished changes staged as a draft on top of its live content. For multilingual articles this reflects the default language's content; a pure draft (never published) reports `false`.",
      jsonSchemaExamples: [false],
    }),
  ),
  draft_updated_at: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'The time, in seconds, when the staged draft was last edited, or `null` when there is no staged draft.',
      jsonSchemaExamples: [1672928610],
    }),
  ),
  url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "The URL of the article. For multilingual articles, this will be the URL of the default language's content.",
      jsonSchemaExamples: ['http://intercom.test/help/en/articles/3-default-language'],
    }),
  ),
  parent_ids: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description:
        "The ids of the article's parent collections or sections. An article without this field stands alone.",
      jsonSchemaExamples: [[18, 19]],
    }),
  ),
  audience_ids: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt()))).annotate({
      description:
        'The list of audience IDs this article is targeted to for Fin AI Agent. This field is only returned for single-language help centers. For multilingual help centers it appears per locale inside `translated_content`. Empty array means no audience targeting is set.',
      jsonSchemaExamples: [[1, 2]],
    }),
  ),
  ai_chatbot_availability: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether the article is available for AI Chatbot. For multilingual articles, this will be the value of the default language's content.",
      jsonSchemaExamples: [true],
    }),
  ),
  ai_copilot_availability: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether the article is available for AI Copilot. For multilingual articles, this will be the value of the default language's content.",
      jsonSchemaExamples: [true],
    }),
  ),
  ai_sales_agent_availability: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether the article is available for AI Sales Agent. For multilingual articles, this will be the value of the default language's content.",
      jsonSchemaExamples: [true],
    }),
  ),
  created_by_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        "The ID of the teammate who created the article. For multilingual articles, this will be the creator of the default language's content.",
      jsonSchemaExamples: [5017691],
      readOnly: true,
    }),
  ),
  updated_by_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        "The ID of the teammate who last updated the article. For multilingual articles, this will be the last editor of the default language's content.",
      jsonSchemaExamples: [5017691],
      readOnly: true,
    }),
  ),
  exclude_from_article_suggestions: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the article is excluded from Fin AI Agent article suggestions.',
      jsonSchemaExamples: [false],
      readOnly: true,
    }),
  ),
  help_center_audience: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals([
        'everyone',
        'all_users',
        'all_visitors',
        'all_leads',
        'all_visitors_and_leads',
        'restricted',
      ]),
    ).annotate({
      description:
        'The audience that can view this article in the Help Center. `everyone` means all users and visitors can view it; `restricted` indicates a custom audience ruleset. For multilingual articles, this is the article-level audience.',
      jsonSchemaExamples: ['everyone'],
      readOnly: true,
    }),
  ),
  scheduled_publish_at: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'The Unix timestamp (in seconds) at which the article is scheduled to be published. `null` when no publish is scheduled. Mutually exclusive with `scheduled_unpublish_at` — at most one pending schedule exists per article.',
      jsonSchemaExamples: [1769443200],
      readOnly: true,
    }),
  ),
  scheduled_unpublish_at: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'The Unix timestamp (in seconds) at which the article is scheduled to be unpublished. `null` when no unpublish is scheduled. Mutually exclusive with `scheduled_publish_at` — at most one pending schedule exists per article.',
      jsonSchemaExamples: [1769443200],
      readOnly: true,
    }),
  ),
  default_locale: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The default locale of the help center. This field is only returned for multilingual help centers.',
      jsonSchemaExamples: ['en'],
    }),
  ),
  translated_content: Schema.optionalKey(Schema.NullOr(ArticleTranslatedContentSchema)),
  tags: Schema.optionalKey(TagsSchema),
  folder_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The ID of the folder this article belongs to, or null if not in a folder.',
      jsonSchemaExamples: [6],
    }),
  ),
}).annotate({ description: 'The data returned about your articles when you list them.' })

export type ArticleListItem = Schema.Schema.Type<typeof ArticleListItemSchema>

export const ArticleSchema = ArticleListItemSchema.annotate({
  description:
    'The Articles API is a central place to gather all information and take actions on your articles. Articles can live within collections and sections, or alternatively they can stand alone.',
})

export type Article = Schema.Schema.Type<typeof ArticleSchema>

export const InternalArticleListItemSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The unique identifier for the article which is given by Intercom.',
      jsonSchemaExamples: [6871119],
    }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'The title of the article.' })),
  body: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The body of the article in HTML.',
      jsonSchemaExamples: ['Default language body in html'],
    }),
  ),
  body_markdown: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The body of the article in markdown.',
      jsonSchemaExamples: ['# Internal Guide\n\nBody of the article in markdown\n'],
    }),
  ),
  owner_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the owner of the article.',
      jsonSchemaExamples: [5017691],
    }),
  ),
  author_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the author of the article.',
      jsonSchemaExamples: [5017691],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The time when the article was created.',
      jsonSchemaExamples: [1672928359],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The time when the article was last updated.',
      jsonSchemaExamples: [1672928610],
    }),
  ),
  locale: Schema.optionalKey(
    Schema.String.annotate({ description: 'The default locale of the article.' }),
  ),
  folder_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The ID of the folder this article belongs to, or null if not in a folder.',
      jsonSchemaExamples: [6],
    }),
  ),
  audience_ids: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt()))).annotate({
      description:
        'The list of audience IDs this internal article is targeted to for Fin AI Agent. Empty array means no audience targeting is set.',
      jsonSchemaExamples: [[1, 2]],
    }),
  ),
  ai_chatbot_availability: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the internal article is available for AI Chatbot (Fin).',
      jsonSchemaExamples: [true],
    }),
  ),
  ai_copilot_availability: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the internal article is available for AI Copilot.',
      jsonSchemaExamples: [true],
    }),
  ),
  ai_sales_agent_availability: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the internal article is available for AI Sales Agent.',
      jsonSchemaExamples: [true],
    }),
  ),
  tags: Schema.optionalKey(TagsSchema),
}).annotate({ description: 'The data returned about your internal articles when you list them.' })

export type InternalArticleListItem = Schema.Schema.Type<typeof InternalArticleListItemSchema>

export const InternalArticleSchema = InternalArticleListItemSchema.annotate({
  description:
    'The Internal Articles API is a central place to gather all information and take actions on your internal articles.',
})

export type InternalArticle = Schema.Schema.Type<typeof InternalArticleSchema>

export const InternalArticleListSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('list').annotate({
      description: 'The type of the object - `list`.',
      jsonSchemaExamples: ['list'],
    }),
  ),
  pages: Schema.optionalKey(PagesLinkSchema),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'A count of the total number of internal articles.',
      jsonSchemaExamples: [1],
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(InternalArticleListItemSchema).annotate({
      description: 'An array of Internal Article objects',
    }),
  ),
}).annotate({ description: 'This will return a list of internal articles for the App.' })

export type InternalArticleList = Schema.Schema.Type<typeof InternalArticleListSchema>

export const FolderSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The unique identifier for the folder',
      jsonSchemaExamples: [6],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the folder. Returned HTML-escaped, for example `&` as `&amp;`.',
      jsonSchemaExamples: ['Product Documentation'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The description of the folder',
      jsonSchemaExamples: ['Internal product documentation'],
    }),
  ),
  emoji: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'An emoji associated with the folder',
      jsonSchemaExamples: ['📚'],
    }),
  ),
  parent_folder_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The ID of the parent folder, or null if this is a root folder',
      jsonSchemaExamples: [null],
    }),
  ),
  content_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of content items in this folder',
      jsonSchemaExamples: [5],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The time when the folder was created (seconds)',
      jsonSchemaExamples: [1672928359],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The time when the folder was last updated (seconds)',
      jsonSchemaExamples: [1672928610],
    }),
  ),
}).annotate({ description: 'A folder for organizing content' })

export type Folder = Schema.Schema.Type<typeof FolderSchema>

export const DeletedFolderObjectSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the deleted folder',
      jsonSchemaExamples: ['6'],
    }),
  ),
  object: Schema.optionalKey(
    Schema.Literal('folder').annotate({
      description: 'The type of object - `folder`.',
      jsonSchemaExamples: ['folder'],
    }),
  ),
  deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the folder was successfully deleted.',
      jsonSchemaExamples: [true],
    }),
  ),
}).annotate({ description: 'Response returned when a folder is deleted' })

export type DeletedFolderObject = Schema.Schema.Type<typeof DeletedFolderObjectSchema>

export const ArticleListSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('list').annotate({
      description: 'The type of the object - `list`.',
      jsonSchemaExamples: ['list'],
    }),
  ),
  pages: Schema.optionalKey(PagesLinkSchema),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'A count of the total number of articles.',
      jsonSchemaExamples: [1],
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(ArticleListItemSchema).annotate({ description: 'An array of Article objects' }),
  ),
}).annotate({ description: 'This will return a list of articles for the App.' })

export type ArticleList = Schema.Schema.Type<typeof ArticleListSchema>

export const ArticleSearchHighlightsSchema = Schema.Struct({
  article_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the corresponding article.',
      jsonSchemaExamples: ['123'],
    }),
  ),
  highlighted_title: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        type: Schema.optionalKey(
          Schema.Literals(['highlight', 'plain']).annotate({
            description: 'The type of text - `highlight` or `plain`.',
            jsonSchemaExamples: ['The highlight is '],
          }),
        ),
        text: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The text of the title.',
            jsonSchemaExamples: ['my query'],
          }),
        ),
      }).annotate({ description: 'A highlighted article title.' }),
    ).annotate({ description: 'An Article title highlighted.' }),
  ),
  highlighted_summary: Schema.optionalKey(
    Schema.Array(
      Schema.Array(
        Schema.Struct({
          type: Schema.optionalKey(
            Schema.Literals(['highlight', 'plain']).annotate({
              description: 'The type of text - `highlight` or `plain`.',
              jsonSchemaExamples: ['How to highlight '],
            }),
          ),
          text: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The text of the title.',
              jsonSchemaExamples: ['my query'],
            }),
          ),
        }).annotate({ description: 'An instance of highlighted summary text.' }),
      ).annotate({
        description:
          'An array containing the highlighted summary text split into chunks of plain and highlighted text.',
      }),
    ).annotate({ description: 'An Article description and body text highlighted.' }),
  ),
}).annotate({
  description:
    'The highlighted results of an Article search. In the examples provided my search query is always "my query".',
})

export type ArticleSearchHighlights = Schema.Schema.Type<typeof ArticleSearchHighlightsSchema>

export const ArticleSearchResponseSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('list').annotate({
      description: 'The type of the object - `list`.',
      jsonSchemaExamples: ['list'],
    }),
  ),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of Articles matching the search query',
      jsonSchemaExamples: [5],
    }),
  ),
  data: Schema.optionalKey(
    Schema.Struct({
      articles: Schema.optionalKey(
        Schema.Array(ArticleSchema).annotate({ description: 'An array of Article objects' }),
      ),
      highlights: Schema.optionalKey(
        Schema.Array(ArticleSearchHighlightsSchema).annotate({
          description: 'A corresponding array of highlighted Article content',
        }),
      ),
    }).annotate({
      description:
        'An object containing the results of the search. When no articles match, this is an empty array instead.',
    }),
  ),
  pages: Schema.optionalKey(PagesLinkSchema),
}).annotate({ description: 'The results of an Article search' })

export type ArticleSearchResponse = Schema.Schema.Type<typeof ArticleSearchResponseSchema>

export const InternalArticleSearchResponseSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('list').annotate({
      description: 'The type of the object - `list`.',
      jsonSchemaExamples: ['list'],
    }),
  ),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of Internal Articles matching the search query',
      jsonSchemaExamples: [5],
    }),
  ),
  internal_articles: Schema.optionalKey(
    Schema.Array(InternalArticleSchema).annotate({
      description: 'An array of Internal Article objects',
    }),
  ),
  pages: Schema.optionalKey(PagesLinkSchema),
}).annotate({ description: 'The results of an Internal Article search' })

export type InternalArticleSearchResponse = Schema.Schema.Type<
  typeof InternalArticleSearchResponseSchema
>

export const ArticleVersionSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('article_version').annotate({
      description: "String representing the object's type. Always has the value `article_version`.",
      jsonSchemaExamples: ['article_version'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the version.',
      jsonSchemaExamples: ['301'],
    }),
  ),
  article_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the article this version belongs to.',
      jsonSchemaExamples: ['123'],
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The title of the article at this version.',
      jsonSchemaExamples: ['This is the article title'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The description of the article at this version.',
      jsonSchemaExamples: [''],
    }),
  ),
  body: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The HTML body of the article at this version.',
      jsonSchemaExamples: ['<p class="no-margin">Body of this version</p>'],
    }),
  ),
  body_markdown: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The Markdown body of the article at this version.',
      jsonSchemaExamples: ['Body of this version\n'],
    }),
  ),
  author_id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The id of the teammate listed as the article's author at this version.",
      jsonSchemaExamples: ['991267502'],
    }),
  ),
  created_by_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The id of the teammate who created this version.',
      jsonSchemaExamples: ['5017691'],
    }),
  ),
  created_via: Schema.optionalKey(
    Schema.String.annotate({
      description: 'How this version was created (for example `web`, `api`).',
      jsonSchemaExamples: ['web'],
    }),
  ),
  from_version_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The id of the version this version was created from, or `null` if this is the first version.',
      jsonSchemaExamples: ['300'],
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['published', 'draft']).annotate({
      description:
        '`published` if this is the version that is currently live; `draft` for every other version, including earlier versions that are no longer live and staged changes that have not been published.',
      jsonSchemaExamples: ['published'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The time the version was created, as a UTC Unix timestamp.',
      jsonSchemaExamples: [1734537292],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The time the version was last updated, as a UTC Unix timestamp.',
      jsonSchemaExamples: [1734537292],
    }),
  ),
}).annotate({ description: 'A historical version of an article, including its content.' })

export type ArticleVersion = Schema.Schema.Type<typeof ArticleVersionSchema>

export const ArticleVersionSummarySchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('article_version').annotate({
      description: "String representing the object's type. Always has the value `article_version`.",
      jsonSchemaExamples: ['article_version'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the version.',
      jsonSchemaExamples: ['301'],
    }),
  ),
  article_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the article this version belongs to.',
      jsonSchemaExamples: ['123'],
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The title of the article at this version.',
      jsonSchemaExamples: ['This is the article title'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The description of the article at this version.',
      jsonSchemaExamples: [''],
    }),
  ),
  author_id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The id of the teammate listed as the article's author at this version.",
      jsonSchemaExamples: ['991267502'],
    }),
  ),
  created_by_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The id of the teammate who created this version.',
      jsonSchemaExamples: ['5017691'],
    }),
  ),
  created_via: Schema.optionalKey(
    Schema.String.annotate({
      description: 'How this version was created (for example `web`, `api`).',
      jsonSchemaExamples: ['web'],
    }),
  ),
  from_version_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The id of the version this version was created from, or `null` if this is the first version.',
      jsonSchemaExamples: ['300'],
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['published', 'draft']).annotate({
      description:
        '`published` if this is the version that is currently live; `draft` for every other version, including earlier versions that are no longer live and staged changes that have not been published.',
      jsonSchemaExamples: ['published'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The time the version was created, as a UTC Unix timestamp.',
      jsonSchemaExamples: [1734537292],
    }),
  ),
}).annotate({
  description:
    "A metadata summary of an article version, as returned by the version-history list endpoint. Omits the version's body content - fetch a single version to retrieve its `body` and `body_markdown`.",
})

export type ArticleVersionSummary = Schema.Schema.Type<typeof ArticleVersionSummarySchema>

export const ArticleVersionListSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('list').annotate({
      description: 'The type of the object - `list`.',
      jsonSchemaExamples: ['list'],
    }),
  ),
  pages: Schema.optionalKey(PagesLinkSchema),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'A count of the total number of versions.',
      jsonSchemaExamples: [2],
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(ArticleVersionSummarySchema).annotate({
      description: 'An array of Article version summary objects.',
    }),
  ),
}).annotate({ description: 'A paginated list of versions of an article.' })

export type ArticleVersionList = Schema.Schema.Type<typeof ArticleVersionListSchema>

export const AssignConversationRequestSchema = Schema.Struct({
  message_type: Schema.Literal('assignment').annotate({ jsonSchemaExamples: ['assignment'] }),
  type: Schema.Literals(['admin', 'team']).annotate({ jsonSchemaExamples: ['admin'] }),
  admin_id: Schema.String.annotate({
    description: 'The id of the admin who is performing the action.',
    jsonSchemaExamples: ['12345'],
  }),
  assignee_id: Schema.String.annotate({
    description:
      'The `id` of the `admin` or `team` which will be assigned the conversation. A conversation can be assigned both an admin and a team.\\nSet `0` if you want this assign to no admin or team (ie. Unassigned).',
    jsonSchemaExamples: ['4324241'],
  }),
  body: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optionally you can send a response in the conversation when it is assigned.',
      jsonSchemaExamples: ['Let me pass you over to one of my colleagues.'],
    }),
  ),
  skip_reopen: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'When true, assigning a closed conversation leaves it closed instead of reopening it. No reopen event is recorded, so the conversation keeps its original close timestamp and the assignment does not count as a new closure in reporting.',
    jsonSchemaExamples: [true],
  }),
  skip_notifications: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Option to disable notifications when assigning a conversation. Available from API version 2.15.',
      jsonSchemaExamples: [true],
    }),
  ),
}).annotate({ description: 'Payload of the request to assign a conversation' })

export type AssignConversationRequest = Schema.Schema.Type<typeof AssignConversationRequestSchema>

export const CustomerRequestSchema = Schema.NullOr(
  Schema.Union([
    Schema.Struct({
      intercom_user_id: Schema.String.annotate({
        description: 'The identifier for the contact as given by Intercom.',
        jsonSchemaExamples: ['6329bd9ffe4e2e91dac76188'],
      }),
    }),
    Schema.Struct({
      user_id: Schema.String.annotate({
        description:
          'The external_id you have defined for the contact who is being added as a participant.',
        jsonSchemaExamples: ['2e91dac761886329bd9ffe4e'],
      }),
    }),
    Schema.Struct({
      email: Schema.String.annotate({
        description:
          'The email you have defined for the contact who is being added as a participant.',
        jsonSchemaExamples: ['sam.sung@example.com'],
      }),
    }),
  ]),
)

export type CustomerRequest = Schema.Schema.Type<typeof CustomerRequestSchema>

export const AttachContactToConversationRequestSchema = Schema.Struct({
  admin_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the admin who is adding the new participant. Send this to act as an admin.',
      jsonSchemaExamples: ['12345'],
    }),
  ),
  intercom_user_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The identifier, as given by Intercom, of the contact who is adding the new participant. Send this, `user_id` or `email` to act as a contact.',
      jsonSchemaExamples: ['6329bd9ffe4e2e91dac76188'],
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `external_id` you have defined for the contact who is adding the new participant.',
      jsonSchemaExamples: ['2e91dac761886329bd9ffe4e'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The email of the contact who is adding the new participant.',
      jsonSchemaExamples: ['winstonsmith@truth.org'],
    }),
  ),
  customer: CustomerRequestSchema.annotate({
    description:
      'The contact to add as a participant. Identify them with exactly one of `intercom_user_id`, `user_id` or `email`.',
  }),
}).annotate({
  description:
    'Payload of the request to add a contact to a conversation. Say who is adding the contact in one of two ways: send `admin_id` to act as an admin, or send one of `intercom_user_id`, `user_id` or `email` to act as a contact. Sending both, or neither, returns a `422` error. Use `customer` to identify the contact to add.',
})

export type AttachContactToConversationRequest = Schema.Schema.Type<
  typeof AttachContactToConversationRequestSchema
>

export const ConversationParticipantsResponseSchema = Schema.Struct({
  customers: Schema.Array(
    Schema.Struct({
      type: Schema.String.annotate({
        description: 'The role of the participant. Can be "user" or "lead"',
        jsonSchemaExamples: ['user'],
      }),
      id: Schema.String.annotate({
        description: 'The unique identifier for the participant',
        jsonSchemaExamples: ['6762f1a61bb69f9f2193bbd8'],
      }),
    }),
  ).annotate({
    description: 'The conversation participants after the change',
    jsonSchemaExamples: [[{ type: 'user', id: '6762f1a61bb69f9f2193bbd8' }]],
  }),
}).annotate({
  description:
    'The participants of the conversation, returned after attaching or detaching a contact',
})

export type ConversationParticipantsResponse = Schema.Schema.Type<
  typeof ConversationParticipantsResponseSchema
>

export const BrandSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of object', jsonSchemaExamples: ['brand'] }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique brand identifier. For default brand, matches the workspace ID',
      jsonSchemaExamples: ['10'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Display name of the brand',
      jsonSchemaExamples: ['Default Brand'],
    }),
  ),
  is_default: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether this is the workspace's default brand",
      jsonSchemaExamples: [true],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Unix timestamp of brand creation',
      jsonSchemaExamples: [1673778600],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Unix timestamp of last modification',
      jsonSchemaExamples: [1711031100],
    }),
  ),
  help_center_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Associated help center identifier',
      jsonSchemaExamples: ['10'],
    }),
  ),
  default_address_settings_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Default email settings ID for this brand',
      jsonSchemaExamples: ['15'],
    }),
  ),
}).annotate({ description: 'Represents a branding configuration for the workspace' })

export type Brand = Schema.Schema.Type<typeof BrandSchema>

export const BrandListSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of object', jsonSchemaExamples: ['list'] }),
  ),
  data: Schema.optionalKey(Schema.Array(BrandSchema)),
}).annotate({ description: 'A list of brands' })

export type BrandList = Schema.Schema.Type<typeof BrandListSchema>

export const TeamMetricSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['team_metric'] })),
  admin_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the admin.',
      jsonSchemaExamples: ['123'],
    }),
  ),
  open: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of open conversations assigned to the admin.',
      jsonSchemaExamples: [5],
    }),
  ),
  idle: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The number of idle conversations assigned to the admin. A conversation is idle when it has been open and waiting for an admin reply longer than the idle_threshold.',
      jsonSchemaExamples: [2],
    }),
  ),
  snoozed: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of snoozed conversations assigned to the admin.',
      jsonSchemaExamples: [1],
    }),
  ),
}).annotate({ description: 'Per-admin activity metrics within a team.' })

export type TeamMetric = Schema.Schema.Type<typeof TeamMetricSchema>

export const TeamMetricListSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['team_metric.list'] })),
  data: Schema.optionalKey(Schema.Array(TeamMetricSchema)),
}).annotate({ description: 'A list of team metrics.' })

export type TeamMetricList = Schema.Schema.Type<typeof TeamMetricListSchema>

export const AwayStatusReasonSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['away_status_reason'] })),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique identifier for the away status reason' }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The display text for the away status reason',
      jsonSchemaExamples: ['On a break'],
    }),
  ),
  emoji: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The emoji associated with the status reason',
      jsonSchemaExamples: ['☕'],
    }),
  ),
  order: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The display order of the status reason',
      jsonSchemaExamples: [1],
    }),
  ),
  deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the status reason has been soft deleted',
      jsonSchemaExamples: [false],
    }),
  ),
  associated_to_phone_status: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['wrap_up', 'on_a_call', 'coaching'])).annotate({
      description:
        'The phone status this away status reason is configured for, or null if it is not associated with one.',
      jsonSchemaExamples: ['wrap_up'],
    }),
  ),
})

export type AwayStatusReason = Schema.Schema.Type<typeof AwayStatusReasonSchema>

export const AwayStatusReasonListSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('list').annotate({
      description: 'The type of the object',
      jsonSchemaExamples: ['list'],
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(AwayStatusReasonSchema).annotate({
      description: 'A list of away status reason objects.',
    }),
  ),
}).annotate({ description: 'A list of away status reasons.' })

export type AwayStatusReasonList = Schema.Schema.Type<typeof AwayStatusReasonListSchema>

export const BannerSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: "String representing the object's type. Always has the value `banner`.",
      jsonSchemaExamples: ['banner'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the banner.',
      jsonSchemaExamples: ['486517'],
    }),
  ),
  view_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The id of the contact's view of this banner. Pass this to the dismiss endpoint to record a dismissal.",
      jsonSchemaExamples: ['645719311'],
    }),
  ),
  title: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: "The banner's title. `null` when the banner has no title.",
      jsonSchemaExamples: ['Hi there'],
    }),
  ),
  body: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: "The banner's body content as HTML.",
      jsonSchemaExamples: ['<p class="no-margin">Hi there!</p>'],
    }),
  ),
  style: Schema.optionalKey(
    Schema.String.annotate({
      description: 'How the banner is displayed.',
      jsonSchemaExamples: ['inline'],
    }),
  ),
  position: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Where the banner is positioned.',
      jsonSchemaExamples: ['top'],
    }),
  ),
  show_dismiss_button: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the banner should display a dismiss control.',
      jsonSchemaExamples: [true],
    }),
  ),
  action: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        type: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The kind of action. One of `url`, `reaction`, `email_collector`, or `product_tour`.',
            jsonSchemaExamples: ['url'],
          }),
        ),
        label: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'For `url` actions, the label shown on the action link or button.',
            jsonSchemaExamples: ['Learn more'],
          }),
        ),
        target: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'For `url` actions, the URL the contact is sent to.',
            jsonSchemaExamples: ['https://www.intercom.com/pricing'],
          }),
        ),
        reaction_set: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              index: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: "The reaction's position in the set.",
                  jsonSchemaExamples: [0],
                }),
              ),
              unicode_emoticon: Schema.optionalKey(
                Schema.String.annotate({
                  description: "The reaction's unicode emoji.",
                  jsonSchemaExamples: ['👍'],
                }),
              ),
            }),
          ).annotate({
            description: 'For `reaction` actions, the reactions a contact can choose from.',
          }),
        ),
        tour_id: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'For `product_tour` actions, the id of the product tour to launch.',
            jsonSchemaExamples: ['12345'],
          }),
        ),
        tour_url: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'For `product_tour` actions, the URL that launches the product tour.',
            jsonSchemaExamples: ['https://app.intercom.com/tours/12345'],
          }),
        ),
      }),
    ).annotate({
      description:
        'The action a contact can take on the banner, or `null` when the banner has\nno action. The fields present depend on `type`:\n`url` (`label`, `target`), `reaction` (`reaction_set`),\n`email_collector`, or `product_tour` (`tour_id`, `tour_url`).\n',
    }),
  ),
  client_targeting: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Struct({}))).annotate({
      description:
        'Reserved for future use. Always `null` in the current version — banners\nthat depend on client-side targeting rules (such as page URL or time on\npage) are not returned by this endpoint.\n',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: "The time the contact's view of this banner was created.",
      jsonSchemaExamples: [1780580493],
    }),
  ),
}).annotate({
  description:
    'A banner the contact currently matches, with the content and view identifier needed to display and dismiss it.',
})

export type Banner = Schema.Schema.Type<typeof BannerSchema>

export const BannerListSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: "String representing the object's type. Always has the value `list`.",
      jsonSchemaExamples: ['list'],
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(BannerSchema).annotate({ description: 'An array of banners.' }),
  ),
}).annotate({ description: 'A list of banners a contact currently matches.' })

export type BannerList = Schema.Schema.Type<typeof BannerListSchema>

export const BannerDismissSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: "String representing the object's type. Always has the value `banner_dismiss`.",
      jsonSchemaExamples: ['banner_dismiss'],
    }),
  ),
  view_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the dismissed banner view.',
      jsonSchemaExamples: ['645719311'],
    }),
  ),
  dismissed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the banner view is dismissed.',
      jsonSchemaExamples: [true],
    }),
  ),
}).annotate({ description: 'The result of dismissing a banner for a contact.' })

export type BannerDismiss = Schema.Schema.Type<typeof BannerDismissSchema>

export const ChangeTicketTypeRequestSchema = Schema.Struct({
  ticket_type_id: Schema.String.annotate({
    description: 'The ID of the new ticket type. Must be in the same category as the current type.',
    jsonSchemaExamples: ['1234'],
  }),
  ticket_state_id: Schema.String.annotate({
    description: 'The ID of the ticket state for the new ticket type.',
    jsonSchemaExamples: ['5678'],
  }),
  ticket_attributes: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'The attributes to set on the ticket for the new type. Attributes matching by name and type are transferred automatically from the old type; values provided here override the transferred values.',
      jsonSchemaExamples: [
        { _default_title_: 'example', _default_description_: 'having a problem' },
      ],
    }),
  ),
}).annotate({ description: 'You can change the type of a Ticket' })

export type ChangeTicketTypeRequest = Schema.Schema.Type<typeof ChangeTicketTypeRequestSchema>

export const CloseConversationRequestSchema = Schema.Struct({
  message_type: Schema.Literal('close').annotate({ jsonSchemaExamples: ['close'] }),
  type: Schema.Literal('admin').annotate({ jsonSchemaExamples: ['admin'] }),
  admin_id: Schema.String.annotate({
    description: 'The id of the admin who is performing the action.',
    jsonSchemaExamples: ['12345'],
  }),
  body: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optionally you can leave a message in the conversation to provide additional context to the user and other teammates.',
      jsonSchemaExamples: [' This conversation is now closed!'],
    }),
  ),
  assignee_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the `admin` or `team` to assign the conversation to when it is closed. Set `0` to unassign it, which clears both the teammate and the team assignee.',
      jsonSchemaExamples: ['4324241'],
    }),
  ),
  skip_notifications: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Option to disable notifications when closing a conversation. Available from API version 2.15.',
      jsonSchemaExamples: [true],
    }),
  ),
}).annotate({ description: 'Payload of the request to close a conversation' })

export type CloseConversationRequest = Schema.Schema.Type<typeof CloseConversationRequestSchema>

export const GroupContentSchema = Schema.NullOr(
  Schema.Struct({
    type: Schema.optionalKey(
      Schema.NullOr(Schema.Literal('group_content')).annotate({
        description: 'The type of object - `group_content` .',
        jsonSchemaExamples: ['group_content'],
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the collection or section.',
        jsonSchemaExamples: ['Collection name'],
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The description of the collection. Only available for collections.',
        jsonSchemaExamples: [' Collection description'],
      }),
    ),
  }),
).annotate({ description: 'The Content of a Group.' })

export type GroupContent = Schema.Schema.Type<typeof GroupContentSchema>

export const GroupTranslatedContentSchema = Schema.NullOr(
  Schema.Struct({
    type: Schema.optionalKey(
      Schema.NullOr(Schema.Literal('group_translated_content')).annotate({
        description: 'The type of object - group_translated_content.',
        jsonSchemaExamples: ['group_translated_content'],
      }),
    ),
    ar: Schema.optionalKey(
      GroupContentSchema.annotate({ description: 'The content of the group in Arabic' }),
    ),
    bg: Schema.optionalKey(
      GroupContentSchema.annotate({ description: 'The content of the group in Bulgarian' }),
    ),
    bs: Schema.optionalKey(
      GroupContentSchema.annotate({ description: 'The content of the group in Bosnian' }),
    ),
    ca: Schema.optionalKey(
      GroupContentSchema.annotate({ description: 'The content of the group in Catalan' }),
    ),
    cs: Schema.optionalKey(
      GroupContentSchema.annotate({ description: 'The content of the group in Czech' }),
    ),
    da: Schema.optionalKey(
      GroupContentSchema.annotate({ description: 'The content of the group in Danish' }),
    ),
    de: Schema.optionalKey(
      GroupContentSchema.annotate({ description: 'The content of the group in German' }),
    ),
    el: Schema.optionalKey(
      GroupContentSchema.annotate({ description: 'The content of the group in Greek' }),
    ),
    en: Schema.optionalKey(
      GroupContentSchema.annotate({ description: 'The content of the group in English' }),
    ),
    es: Schema.optionalKey(
      GroupContentSchema.annotate({ description: 'The content of the group in Spanish' }),
    ),
    et: Schema.optionalKey(
      GroupContentSchema.annotate({ description: 'The content of the group in Estonian' }),
    ),
    fi: Schema.optionalKey(
      GroupContentSchema.annotate({ description: 'The content of the group in Finnish' }),
    ),
    fr: Schema.optionalKey(
      GroupContentSchema.annotate({ description: 'The content of the group in French' }),
    ),
    he: Schema.optionalKey(
      GroupContentSchema.annotate({ description: 'The content of the group in Hebrew' }),
    ),
    hr: Schema.optionalKey(
      GroupContentSchema.annotate({ description: 'The content of the group in Croatian' }),
    ),
    hu: Schema.optionalKey(
      GroupContentSchema.annotate({ description: 'The content of the group in Hungarian' }),
    ),
    id: Schema.optionalKey(
      GroupContentSchema.annotate({ description: 'The content of the group in Indonesian' }),
    ),
    it: Schema.optionalKey(
      GroupContentSchema.annotate({ description: 'The content of the group in Italian' }),
    ),
    ja: Schema.optionalKey(
      GroupContentSchema.annotate({ description: 'The content of the group in Japanese' }),
    ),
    ko: Schema.optionalKey(
      GroupContentSchema.annotate({ description: 'The content of the group in Korean' }),
    ),
    lt: Schema.optionalKey(
      GroupContentSchema.annotate({ description: 'The content of the group in Lithuanian' }),
    ),
    lv: Schema.optionalKey(
      GroupContentSchema.annotate({ description: 'The content of the group in Latvian' }),
    ),
    mn: Schema.optionalKey(
      GroupContentSchema.annotate({ description: 'The content of the group in Mongolian' }),
    ),
    nb: Schema.optionalKey(
      GroupContentSchema.annotate({ description: 'The content of the group in Norwegian' }),
    ),
    nl: Schema.optionalKey(
      GroupContentSchema.annotate({ description: 'The content of the group in Dutch' }),
    ),
    pl: Schema.optionalKey(
      GroupContentSchema.annotate({ description: 'The content of the group in Polish' }),
    ),
    pt: Schema.optionalKey(
      GroupContentSchema.annotate({
        description: 'The content of the group in Portuguese (Portugal)',
      }),
    ),
    ro: Schema.optionalKey(
      GroupContentSchema.annotate({ description: 'The content of the group in Romanian' }),
    ),
    ru: Schema.optionalKey(
      GroupContentSchema.annotate({ description: 'The content of the group in Russian' }),
    ),
    sl: Schema.optionalKey(
      GroupContentSchema.annotate({ description: 'The content of the group in Slovenian' }),
    ),
    sr: Schema.optionalKey(
      GroupContentSchema.annotate({ description: 'The content of the group in Serbian' }),
    ),
    sv: Schema.optionalKey(
      GroupContentSchema.annotate({ description: 'The content of the group in Swedish' }),
    ),
    tr: Schema.optionalKey(
      GroupContentSchema.annotate({ description: 'The content of the group in Turkish' }),
    ),
    vi: Schema.optionalKey(
      GroupContentSchema.annotate({ description: 'The content of the group in Vietnamese' }),
    ),
    'pt-BR': Schema.optionalKey(
      GroupContentSchema.annotate({
        description: 'The content of the group in Portuguese (Brazil)',
      }),
    ),
    'zh-CN': Schema.optionalKey(
      GroupContentSchema.annotate({ description: 'The content of the group in Chinese (China)' }),
    ),
    'zh-TW': Schema.optionalKey(
      GroupContentSchema.annotate({ description: 'The content of the group in Chinese (Taiwan)' }),
    ),
  }),
).annotate({
  description:
    'The Translated Content of an Group. The keys are the locale codes and the values are the translated content of the Group.',
})

export type GroupTranslatedContent = Schema.Schema.Type<typeof GroupTranslatedContentSchema>

export const CollectionSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('collection').annotate({
      description: 'The type of object - `collection`.',
      jsonSchemaExamples: ['collection'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the collection which is given by Intercom.',
      jsonSchemaExamples: ['6871119'],
    }),
  ),
  workspace_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the workspace which the collection belongs to.',
      jsonSchemaExamples: ['hfi1bx4l'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the collection. For multilingual collections, this will be the name of the default language's content.",
      jsonSchemaExamples: ['Default language name'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The description of the collection. For multilingual help centers, this will be the description of the collection for the default language.',
      jsonSchemaExamples: ['Default language description'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "The time when the article was created (seconds). For multilingual articles, this will be the timestamp of creation of the default language's content.",
      jsonSchemaExamples: [1672928359],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "The time when the article was last updated (seconds). For multilingual articles, this will be the timestamp of last update of the default language's content.",
      jsonSchemaExamples: [1672928610],
    }),
  ),
  url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The URL of the collection. For multilingual help centers, this will be the URL of the collection for the default language.',
      jsonSchemaExamples: ['http://intercom.test/help/collection/name'],
    }),
  ),
  icon: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The icon of the collection.',
      jsonSchemaExamples: ['book-bookmark'],
    }),
  ),
  order: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "The order of the section in relation to others sections within a collection. Values go from `0` upwards. `0` is the default if there's no order.",
      jsonSchemaExamples: ['1'],
    }),
  ),
  default_locale: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The default locale of the help center. This field is only returned for multilingual help centers.',
      jsonSchemaExamples: ['en'],
    }),
  ),
  translated_content: Schema.optionalKey(Schema.NullOr(GroupTranslatedContentSchema)),
  parent_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The id of the parent collection. If `null` then it is the first level collection.',
      jsonSchemaExamples: ['6871118'],
    }),
  ),
  help_center_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The id of the help center the collection is in.',
      jsonSchemaExamples: ['123'],
    }),
  ),
}).annotate({
  description: 'Collections are top level containers for Articles within the Help Center.',
})

export type Collection = Schema.Schema.Type<typeof CollectionSchema>

export const HelpCenterRedirectSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the redirect.',
      jsonSchemaExamples: ['26'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('help_center_redirect').annotate({
      description: 'The type of the object - `help_center_redirect`.',
      jsonSchemaExamples: ['help_center_redirect'],
    }),
  ),
  from_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The source URL that is redirected. This is an absolute URL within the help center's URL space, or a relative path such as `/old-page` for some existing redirects.",
      jsonSchemaExamples: ['http://help-center.test/lovelyhelpcenter/old-page'],
    }),
  ),
  locale: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The locale of the redirect's target. For article targets this is the bound translation's locale, which may differ from the requested locale if no translation exists in that locale.",
      jsonSchemaExamples: ['en'],
    }),
  ),
  help_center_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the help center the redirect belongs to.',
      jsonSchemaExamples: ['7'],
    }),
  ),
  target_type: Schema.optionalKey(
    Schema.Literals(['article', 'collection']).annotate({
      description: 'The type of the redirect target.',
      jsonSchemaExamples: ['article'],
    }),
  ),
  target_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier of the target article or collection. For article targets this is the Article ID.',
      jsonSchemaExamples: ['11'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The time the redirect was created as a UTC Unix timestamp.',
      jsonSchemaExamples: [1781619405],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The time the redirect was last updated as a UTC Unix timestamp.',
      jsonSchemaExamples: [1781619405],
    }),
  ),
}).annotate({
  description:
    'A redirect maps a source URL (`from_url`) to an article or collection within a\nhelp center, so that links to old or external URLs resolve to live content.\n',
})

export type HelpCenterRedirect = Schema.Schema.Type<typeof HelpCenterRedirectSchema>

export const HelpCenterRedirectListSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('list').annotate({
      description: 'The type of the object - `list`.',
      jsonSchemaExamples: ['list'],
    }),
  ),
  pages: Schema.optionalKey(PagesLinkSchema),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'A count of the total number of redirects.',
      jsonSchemaExamples: [1],
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(HelpCenterRedirectSchema).annotate({
      description: 'An array of help center redirect objects.',
    }),
  ),
}).annotate({ description: 'This will return a list of redirects for the help center.' })

export type HelpCenterRedirectList = Schema.Schema.Type<typeof HelpCenterRedirectListSchema>

export const CreateHelpCenterRedirectRequestSchema = Schema.Struct({
  from_url: Schema.String.annotate({
    description:
      "The source URL to redirect. Must be an absolute URL within the help center's URL space.",
    jsonSchemaExamples: ['http://help-center.test/lovelyhelpcenter/old-page'],
  }),
  locale: Schema.String.annotate({
    description:
      'The locale of the target translation (e.g. `en`, `fr`). For article targets this selects the ArticleContent variant.',
    jsonSchemaExamples: ['en'],
  }),
  target_type: Schema.Literals(['article', 'collection']).annotate({
    description: 'The type of the redirect target.',
    jsonSchemaExamples: ['article'],
  }),
  target_id: Schema.String.annotate({
    description:
      'The unique identifier of the target article or collection. The target must be a member of the help center.',
    jsonSchemaExamples: ['11'],
  }),
}).annotate({ description: 'You can create a help center redirect.' })

export type CreateHelpCenterRedirectRequest = Schema.Schema.Type<
  typeof CreateHelpCenterRedirectRequestSchema
>

export const DeletedHelpCenterRedirectObjectSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the redirect which you provided in the URL.',
      jsonSchemaExamples: ['26'],
    }),
  ),
  object: Schema.optionalKey(
    Schema.Literal('help_center_redirect').annotate({
      description: 'The type of object which was deleted. - `help_center_redirect`',
      jsonSchemaExamples: ['help_center_redirect'],
    }),
  ),
  deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the redirect was deleted successfully or not.',
      jsonSchemaExamples: [true],
    }),
  ),
}).annotate({ description: 'Response returned when a redirect is deleted.' })

export type DeletedHelpCenterRedirectObject = Schema.Schema.Type<
  typeof DeletedHelpCenterRedirectObjectSchema
>

export const CollectionListSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('list').annotate({
      description: 'The type of the object - `list`.',
      jsonSchemaExamples: ['list'],
    }),
  ),
  pages: Schema.optionalKey(PagesLinkSchema),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'A count of the total number of collections.',
      jsonSchemaExamples: [1],
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(CollectionSchema).annotate({ description: 'An array of collection objects' }),
  ),
}).annotate({ description: 'This will return a list of Collections for the App.' })

export type CollectionList = Schema.Schema.Type<typeof CollectionListSchema>

export const BulkCreateContactsRequestSchema = Schema.Struct({
  contacts: Schema.Array(
    Schema.Struct({
      external_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A unique identifier for the contact which you have defined.',
          jsonSchemaExamples: ['abc123'],
        }),
      ),
      email: Schema.optionalKey(
        Schema.String.annotate({
          description: "The contact's email address.",
          jsonSchemaExamples: ['joe@example.com'],
        }),
      ),
      email_verified: Schema.optionalKey(
        Schema.NullOr(Schema.Boolean).annotate({
          description:
            "Whether the contact has proved they own this email address, for example through a confirmation link or one-time code you sent. Send it together with `email`. `email_verified` without `email` is rejected.\n\nChanging a contact's email resets it to not verified. Intercom reuses leads with a verified email when an inbound email, conversation or ticket matches the address.",
          jsonSchemaExamples: [true],
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: "The contact's name.",
          jsonSchemaExamples: ['Joe Bloggs'],
        }),
      ),
      role: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The contact's role. One of `user` or `lead`. Leads are exempt from the uniqueness check described above.",
          jsonSchemaExamples: ['user'],
        }),
      ),
      phone: Schema.optionalKey(
        Schema.String.annotate({ description: "The contact's phone number." }),
      ),
      avatar: Schema.optionalKey(
        Schema.String.annotate({
          description: 'An image URL containing the avatar of the contact.',
          jsonSchemaExamples: ['https://www.example.com/avatar_image.jpg'],
        }),
      ),
      language_override: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A preferred language setting for the contact, used by the Intercom Messenger.',
          jsonSchemaExamples: ['fr'],
        }),
      ),
      custom_attributes: Schema.optionalKey(
        Schema.Struct({}).annotate({ description: 'Custom attributes to set on the contact.' }),
      ),
      signed_up_at: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The time the contact signed up, in Unix timestamp format.',
        }),
      ),
      last_seen_at: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The time the contact was last seen, in Unix timestamp format.',
        }),
      ),
      owner_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The ID of an admin that has been assigned account ownership of the contact.',
          jsonSchemaExamples: ['321'],
        }),
      ),
      unsubscribed_from_emails: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether the contact is unsubscribed from emails.',
          jsonSchemaExamples: [true],
        }),
      ),
      companies: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            company_id: Schema.String.annotate({
              description: 'The company ID you have defined for the company.',
              jsonSchemaExamples: ['6'],
            }),
            name: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The name of the company.',
                jsonSchemaExamples: ['Blue Sun'],
              }),
            ),
          }),
        ).annotate({
          description:
            'A list of companies to associate with the contact. Each company is identified by the `company_id` you have defined. A company that does not exist is created, and one that already exists has the supplied attributes applied to it.',
        }),
      ),
      tags: Schema.optionalKey(
        Schema.Struct({
          add: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.String.annotate({
                  description: 'The ID of an existing tag to add to the contact.',
                  jsonSchemaExamples: ['123'],
                }),
              }),
            ).annotate({ description: 'Tags to add to the contact.' }),
          ),
        }).annotate({
          description:
            'Tags to add to the contact. Each tag is identified by its `id`, which must be a positive integer for a tag that already exists in your workspace. Tag application is best-effort: unknown tag IDs are skipped while the rest of the contact create still applies. Per-tag results are not yet returned in the job status.\n',
        }),
      ),
    }),
  )
    .check(Schema.isMaxLength(100))
    .annotate({
      description: 'An array of contact objects to create. Maximum 100 contacts per request.',
    }),
  job: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The ID of an existing bulk job to append to.',
          jsonSchemaExamples: ['job_v2_1'],
        }),
      ),
    }).annotate({ description: 'Optional. Include to append tasks to an existing job.' }),
  ),
}).annotate({ description: 'Request body for bulk creating contacts.' })

export type BulkCreateContactsRequest = Schema.Schema.Type<typeof BulkCreateContactsRequestSchema>

export const BulkDeleteContactsRequestSchema = Schema.Struct({
  contacts: Schema.Array(
    Schema.Struct({
      id: Schema.String.annotate({
        description: 'The unique identifier for the contact.',
        jsonSchemaExamples: ['abc123'],
      }),
    }),
  )
    .check(Schema.isMaxLength(1000))
    .annotate({
      description:
        'An array of contacts to delete, each identified by `id`. Maximum 1,000 contacts per request.',
    }),
  job: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The ID of an existing bulk job to append to.',
          jsonSchemaExamples: ['job_v2_1'],
        }),
      ),
    }).annotate({ description: 'Optional. Include to append tasks to an existing job.' }),
  ),
}).annotate({ description: 'Request body for permanently bulk deleting contacts.' })

export type BulkDeleteContactsRequest = Schema.Schema.Type<typeof BulkDeleteContactsRequestSchema>

export const BulkUpdateContactsRequestSchema = Schema.Struct({
  contacts: Schema.Array(
    Schema.Struct({
      id: Schema.String.annotate({
        description: 'The unique identifier for the contact.',
        jsonSchemaExamples: ['abc123'],
      }),
      external_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A unique identifier for the contact which you have defined.',
          jsonSchemaExamples: ['abc123'],
        }),
      ),
      email: Schema.optionalKey(
        Schema.String.annotate({
          description: "The contact's email address.",
          jsonSchemaExamples: ['joe@example.com'],
        }),
      ),
      email_verified: Schema.optionalKey(
        Schema.NullOr(Schema.Boolean).annotate({
          description:
            "Whether the contact has proved they own this email address, for example through a confirmation link or one-time code you sent. Send it together with `email`. `email_verified` without `email` is rejected.\n\nChanging a contact's email resets it to not verified. Intercom reuses leads with a verified email when an inbound email, conversation or ticket matches the address.",
          jsonSchemaExamples: [true],
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: "The contact's name.",
          jsonSchemaExamples: ['Joe Bloggs'],
        }),
      ),
      phone: Schema.optionalKey(
        Schema.String.annotate({ description: "The contact's phone number." }),
      ),
      avatar: Schema.optionalKey(
        Schema.String.annotate({
          description: 'An image URL containing the avatar of the contact.',
          jsonSchemaExamples: ['https://www.example.com/avatar_image.jpg'],
        }),
      ),
      owner_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The ID of an admin that has been assigned account ownership of the contact.',
          jsonSchemaExamples: ['321'],
        }),
      ),
      unsubscribed_from_emails: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether the contact is unsubscribed from emails.',
          jsonSchemaExamples: [true],
        }),
      ),
      language_override: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A preferred language setting for the contact, used by the Intercom Messenger.',
          jsonSchemaExamples: ['fr'],
        }),
      ),
      custom_attributes: Schema.optionalKey(
        Schema.Struct({}).annotate({ description: 'Custom attributes to update on the contact.' }),
      ),
      companies: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            company_id: Schema.String.annotate({
              description: 'The company ID you have defined for the company.',
              jsonSchemaExamples: ['6'],
            }),
            name: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The name of the company.',
                jsonSchemaExamples: ['Blue Sun'],
              }),
            ),
            remove: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Set to true to detach this company from the contact instead of attaching it.',
                jsonSchemaExamples: [true],
              }),
            ),
          }),
        ).annotate({
          description:
            'A list of companies to associate with the contact. Each company is identified by the `company_id` you have defined. A company that does not exist is created, and one that already exists has the supplied attributes applied to it.',
        }),
      ),
      tags: Schema.optionalKey(
        Schema.Struct({
          add: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.String.annotate({
                  description: 'The ID of an existing tag to add to the contact.',
                  jsonSchemaExamples: ['123'],
                }),
              }),
            ).annotate({ description: 'Tags to add to the contact.' }),
          ),
          remove: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.String.annotate({
                  description: 'The ID of an existing tag to remove from the contact.',
                  jsonSchemaExamples: ['789'],
                }),
              }),
            ).annotate({ description: 'Tags to remove from the contact.' }),
          ),
        }).annotate({
          description:
            'Tags to add to or remove from the contact. Each tag is identified by its `id`, which must be a positive integer for a tag that already exists in your workspace. Tag application is best-effort: unknown tag IDs are skipped while the rest of the contact update still applies. Per-tag results are not yet returned in the job status.\n',
        }),
      ),
    }),
  )
    .check(Schema.isMaxLength(100))
    .annotate({
      description:
        'An array of contact objects to update. Each must include an `id` and the fields to update. Maximum 100 contacts per request.',
    }),
  job: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The ID of an existing bulk job to append to.',
          jsonSchemaExamples: ['job_v2_1'],
        }),
      ),
    }).annotate({ description: 'Optional. Include to append tasks to an existing job.' }),
  ),
}).annotate({ description: 'Request body for bulk updating contacts.' })

export type BulkUpdateContactsRequest = Schema.Schema.Type<typeof BulkUpdateContactsRequestSchema>

export const TagBasicSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'value is "tag"', jsonSchemaExamples: ['tag'] }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the tag', jsonSchemaExamples: ['123456'] }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the tag',
      jsonSchemaExamples: ['Test tag'],
    }),
  ),
}).annotate({
  description:
    'A tag allows you to label your contacts, companies, and conversations and list them using that tag.',
})

export type TagBasic = Schema.Schema.Type<typeof TagBasicSchema>

export const SegmentSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('segment').annotate({
      description: 'The type of object.',
      jsonSchemaExamples: ['segment'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier representing the segment.',
      jsonSchemaExamples: ['56203d253cba154d39010062'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the segment.',
      jsonSchemaExamples: ['Active'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The time the segment was created.',
      jsonSchemaExamples: [1394621988],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The time the segment was updated.',
      jsonSchemaExamples: [1394622004],
    }),
  ),
  person_type: Schema.optionalKey(
    Schema.Literals(['contact', 'user']).annotate({
      description: 'Type of the contact: contact (lead) or user.',
      jsonSchemaExamples: ['contact'],
    }),
  ),
  count: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        "The number of items in the user segment. It's returned when the request has `include_count` with a value. A company segment only gets a count when a contact segment has the same name, and it shows that segment's count.",
      jsonSchemaExamples: [3],
    }),
  ),
}).annotate({
  description: 'A segment is a group of your contacts defined by the rules that you set.',
})

export type Segment = Schema.Schema.Type<typeof SegmentSchema>

export const CompanyNoteSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: "String representing the object's type. Always has the value `note`.",
      jsonSchemaExamples: ['note'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the note.',
      jsonSchemaExamples: ['17495962'],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The relative URL of the note.',
      jsonSchemaExamples: ['/notes/17495962'],
    }),
  ),
  body: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The body text of the note.',
      jsonSchemaExamples: ['<p>Text for the note.</p>'],
    }),
  ),
}).annotate({
  description:
    "A note as it appears inside a company's `notes` list. Fetch the full note with the retrieve note endpoint.",
})

export type CompanyNote = Schema.Schema.Type<typeof CompanyNoteSchema>

export const CompanySchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('company').annotate({
      description: 'Value is `company`',
      jsonSchemaExamples: ['company'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Intercom defined id representing the company.',
      jsonSchemaExamples: ['531ee472cce572a6ec000006'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the company. Returned HTML-escaped, for example `&` as `&amp;`.',
      jsonSchemaExamples: ['Blue Sun'],
    }),
  ),
  app_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Intercom defined code of the workspace the company is associated to.',
      jsonSchemaExamples: ['ecahpwf5'],
    }),
  ),
  plan: Schema.optionalKey(
    Schema.Struct({
      type: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Value is always "plan"',
          jsonSchemaExamples: ['plan'],
        }),
      ),
      id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The id of the plan',
          jsonSchemaExamples: ['269315'],
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The name of the plan',
          jsonSchemaExamples: ['Pro'],
        }),
      ),
    }),
  ),
  company_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The company id you have defined for the company. Returned HTML-escaped, for example `&` as `&amp;`.',
      jsonSchemaExamples: ['6'],
    }),
  ),
  remote_created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The time the company was created by you.',
      jsonSchemaExamples: [1663597223],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The time the company was added in Intercom.',
      jsonSchemaExamples: [1663597223],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The last time the company was updated.',
      jsonSchemaExamples: [1663597223],
    }),
  ),
  last_request_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The time the company last recorded making a request.',
      jsonSchemaExamples: [1663597223],
    }),
  ),
  size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of employees in the company.',
      jsonSchemaExamples: [100],
    }),
  ),
  website: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL for the company website.',
      jsonSchemaExamples: ['https://www.intercom.com'],
    }),
  ),
  industry: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The industry that the company operates in.',
      jsonSchemaExamples: ['Software'],
    }),
  ),
  monthly_spend: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'How much revenue the company generates for your business.',
      jsonSchemaExamples: [100],
    }),
  ),
  session_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'How many sessions the company has recorded.',
      jsonSchemaExamples: [100],
    }),
  ),
  user_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of users in the company.',
      jsonSchemaExamples: [100],
    }),
  ),
  custom_attributes: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Union([
        Schema.NullOr(Schema.String),
        Schema.Number.check(Schema.isInt()),
        Schema.Number,
        Schema.Boolean,
      ]),
    ).annotate({
      description: 'The custom attributes you have set on the company.',
      jsonSchemaExamples: [{ paid_subscriber: true, monthly_spend: 155.5, team_mates: 9 }],
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Struct({
      type: Schema.optionalKey(
        Schema.Literal('tag.list').annotate({ description: 'The type of the object' }),
      ),
      tags: Schema.optionalKey(Schema.Array(TagBasicSchema)),
    }).annotate({ description: 'The list of tags associated with the company' }),
  ),
  segments: Schema.optionalKey(
    Schema.Struct({
      type: Schema.optionalKey(
        Schema.Literal('segment.list').annotate({ description: 'The type of the object' }),
      ),
      segments: Schema.optionalKey(Schema.Array(SegmentSchema)),
    }).annotate({
      description:
        "Always returned empty. Fetch a company's segments with the list attached segments endpoint.",
    }),
  ),
  notes: Schema.optionalKey(
    Schema.Struct({
      type: Schema.optionalKey(
        Schema.Literal('note.list').annotate({ description: 'The type of the object' }),
      ),
      data: Schema.optionalKey(
        Schema.Array(CompanyNoteSchema).annotate({
          description: 'The notes on the company, newest first.',
        }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({
          description: "The relative URL of the company's notes.",
          jsonSchemaExamples: ['/companies/531ee472cce572a6ec000006/notes'],
        }),
      ),
      total_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The number of notes in `data`.',
          jsonSchemaExamples: [1],
        }),
      ),
      has_more: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Always `false`. Every note on the company is returned in `data`.',
          jsonSchemaExamples: [false],
        }),
      ),
    }).annotate({ description: 'The list of notes associated with the company' }),
  ),
}).annotate({
  description:
    'Companies allow you to represent organizations using your product. Each company will have its own description and be associated with contacts. You can fetch, create, update and list companies.',
})

export type Company = Schema.Schema.Type<typeof CompanySchema>

export const ContactTagsSchema = Schema.NullOr(
  Schema.Struct({
    data: Schema.optionalKey(
      Schema.Array(AddressableListSchema).annotate({
        description: 'This object represents the tags attached to a contact.',
      }),
    ),
    url: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'url to get more tag resources for this contact',
        jsonSchemaExamples: ['/contacts/5ba682d23d7cf92bef87bfd4/tags'],
      }),
    ),
    total_count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Int representing the total number of tags attached to this contact',
        jsonSchemaExamples: [100],
      }),
    ),
    has_more: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether there's more Addressable Objects to be viewed. If true, use the url to view all",
        jsonSchemaExamples: [true],
      }),
    ),
  }),
).annotate({
  description:
    'An object containing tags meta data about the tags that a contact has. Up to 10 will be displayed here. Use the url to get more.',
})

export type ContactTags = Schema.Schema.Type<typeof ContactTagsSchema>

export const ContactNotesSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(AddressableListSchema).annotate({
      description: 'This object represents the notes attached to a contact.',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'Url to get more company resources for this contact',
      jsonSchemaExamples: ['/contacts/5ba682d23d7cf92bef87bfd4/notes'],
    }),
  ),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Int representing the total number of companyies attached to this contact',
      jsonSchemaExamples: [100],
    }),
  ),
  has_more: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether there's more Addressable Objects to be viewed. If true, use the url to view all",
      jsonSchemaExamples: [true],
    }),
  ),
}).annotate({
  description:
    'An object containing notes meta data about the notes that a contact has. Up to 10 will be displayed here. Use the url to get more.',
})

export type ContactNotes = Schema.Schema.Type<typeof ContactNotesSchema>

export const CompanyDataSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the company which is given by Intercom.',
      jsonSchemaExamples: ['5ba682d23d7cf92bef87bfd4'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('company').annotate({
      description: 'The type of the object. Always company.',
      jsonSchemaExamples: ['company'],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The relative URL of the company.',
      jsonSchemaExamples: ['/companies/5ba682d23d7cf92bef87bfd4'],
    }),
  ),
}).annotate({
  description: 'An object containing data about the companies that a contact is associated with.',
})

export type CompanyData = Schema.Schema.Type<typeof CompanyDataSchema>

export const ContactCompaniesSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(CompanyDataSchema).annotate({
      description: 'An array of company data objects attached to the contact.',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'Url to get more company resources for this contact',
      jsonSchemaExamples: ['/contacts/5ba682d23d7cf92bef87bfd4/companies'],
    }),
  ),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Integer representing the total number of companies attached to this contact',
      jsonSchemaExamples: [100],
    }),
  ),
  has_more: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether there's more Addressable Objects to be viewed. If true, use the url to view all",
      jsonSchemaExamples: [true],
    }),
  ),
}).annotate({
  description:
    'An object with metadata about companies attached to a contact . Up to 10 will be displayed here. Use the url to get more.',
})

export type ContactCompanies = Schema.Schema.Type<typeof ContactCompaniesSchema>

export const ContactLocationSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Always location',
      jsonSchemaExamples: ['location'],
    }),
  ),
  country: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The country that the contact is located in',
      jsonSchemaExamples: ['Ireland'],
    }),
  ),
  region: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The overal region that the contact is located in',
      jsonSchemaExamples: ['Dublin'],
    }),
  ),
  city: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The city that the contact is located in',
      jsonSchemaExamples: ['Dublin'],
    }),
  ),
  country_code: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The ISO 3166-1 alpha-3 code of the country that the contact is located in',
      jsonSchemaExamples: ['IRL'],
    }),
  ),
  continent_code: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The code of the continent that the contact is located in',
      jsonSchemaExamples: ['EU'],
    }),
  ),
}).annotate({ description: 'An object containing location meta data about a Intercom contact.' })

export type ContactLocation = Schema.Schema.Type<typeof ContactLocationSchema>

export const SocialProfileSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'value is "social_profile"',
      jsonSchemaExamples: ['social_profile'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the Social media profile',
      jsonSchemaExamples: ['Facebook'],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The name of the Social media profile',
      jsonSchemaExamples: ['http://twitter.com/th1sland'],
    }),
  ),
}).annotate({
  description:
    'A Social Profile allows you to label your contacts, companies, and conversations and list them using that Social Profile.',
})

export type SocialProfile = Schema.Schema.Type<typeof SocialProfileSchema>

export const ContactSocialProfilesSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(SocialProfileSchema).annotate({
      description: 'A list of social profiles objects associated with the contact.',
    }),
  ),
}).annotate({ description: 'An object containing social profiles that a contact has.' })

export type ContactSocialProfiles = Schema.Schema.Type<typeof ContactSocialProfilesSchema>

export const ContactSubscriptionTypesSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('list').annotate({
      description: 'The type of the object',
      jsonSchemaExamples: ['list'],
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(AddressableListSchema).annotate({
      description: 'This object represents the subscriptions attached to a contact.',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'Url to get more subscription type resources for this contact',
      jsonSchemaExamples: ['/contacts/5ba682d23d7cf92bef87bfd4/subscriptions'],
    }),
  ),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Int representing the total number of subscription types attached to this contact',
      jsonSchemaExamples: [100],
    }),
  ),
  has_more: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether there's more Addressable Objects to be viewed. If true, use the url to view all",
      jsonSchemaExamples: [true],
    }),
  ),
}).annotate({
  description:
    'An object containing Subscription Types meta data about the SubscriptionTypes that a contact has.',
})

export type ContactSubscriptionTypes = Schema.Schema.Type<typeof ContactSubscriptionTypesSchema>

export const MergeHistoryItemSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of object.',
      jsonSchemaExamples: ['merge_history'],
    }),
  ),
  source_contact_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Intercom ID of the contact that was merged into this contact.',
      jsonSchemaExamples: ['5ba682d23d7cf92bef87bfd3'],
    }),
  ),
  source_contact_role: Schema.optionalKey(
    Schema.Literals(['lead', 'user']).annotate({
      description: 'The role of the contact that was merged in.',
      jsonSchemaExamples: ['lead'],
    }),
  ),
  merged_at: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: '(Unix timestamp in seconds) The time when the merge occurred.',
      jsonSchemaExamples: [1571672154],
    }),
  ),
}).annotate({ description: 'A record of a contact that was merged into another contact.' })

export type MergeHistoryItem = Schema.Schema.Type<typeof MergeHistoryItemSchema>

export const ContactSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of object.', jsonSchemaExamples: ['contact'] }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the contact which is given by Intercom.',
      jsonSchemaExamples: ['5ba682d23d7cf92bef87bfd4'],
    }),
  ),
  external_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The unique identifier for the contact which is provided by the Client.',
      jsonSchemaExamples: ['f3b87a2e09d514c6c2e79b9a'],
    }),
  ),
  workspace_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the workspace which the contact belongs to.',
      jsonSchemaExamples: ['ecahpwf5'],
    }),
  ),
  role: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The role of the contact.',
      jsonSchemaExamples: ['user'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: "The contact's email.",
      jsonSchemaExamples: ['joe@example.com'],
    }),
  ),
  email_domain: Schema.optionalKey(
    Schema.String.annotate({
      description: "The contact's email domain.",
      jsonSchemaExamples: ['example.com'],
    }),
  ),
  email_verified: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether the contact has proved they own their current email address. `true` only when this address was marked verified through the Contacts API (`email_verified: true` on create or update) and has not changed since; it becomes `false` again if the contact's email changes, until the new address is verified. Intercom reuses a lead with a verified email when it later matches an inbound email, or an outbound conversation or ticket, to that address, instead of creating a new lead. In List contacts and Search contacts responses it is left out only if the contact can't be loaded, for example when it is deleted while the request runs.",
      jsonSchemaExamples: [true],
    }),
  ),
  phone: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The contacts phone.',
      jsonSchemaExamples: ['+1123456789'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The contacts name.',
      jsonSchemaExamples: ['John Doe'],
    }),
  ),
  owner_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The id of an admin that has been assigned account ownership of the contact.',
      jsonSchemaExamples: ['321'],
    }),
  ),
  has_hard_bounced: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the contact has had an email sent to them hard bounce.',
      jsonSchemaExamples: [true],
    }),
  ),
  marked_email_as_spam: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the contact has marked an email sent to them as spam.',
      jsonSchemaExamples: [true],
    }),
  ),
  unsubscribed_from_emails: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the contact is unsubscribed from emails.',
      jsonSchemaExamples: [true],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '(Unix timestamp in seconds) The time when the contact was created.',
      jsonSchemaExamples: [1571672154],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '(Unix timestamp in seconds) The time when the contact was last updated.',
      jsonSchemaExamples: [1571672154],
    }),
  ),
  signed_up_at: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: '(Unix timestamp in seconds) The time specified for when a contact signed up.',
      jsonSchemaExamples: [1571672154],
    }),
  ),
  last_seen_at: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        '(Unix timestamp in seconds) The time when the contact was last seen (either where the Intercom Messenger was installed or when specified manually).',
      jsonSchemaExamples: [1571672154],
    }),
  ),
  last_replied_at: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: '(Unix timestamp in seconds) The time when the contact last messaged in.',
      jsonSchemaExamples: [1571672154],
    }),
  ),
  last_contacted_at: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: '(Unix timestamp in seconds) The time when the contact was last messaged.',
      jsonSchemaExamples: [1571672154],
    }),
  ),
  last_email_opened_at: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: '(Unix timestamp in seconds) The time when the contact last opened an email.',
      jsonSchemaExamples: [1571672154],
    }),
  ),
  last_email_clicked_at: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        '(Unix timestamp in seconds) The time when the contact last clicked a link in an email.',
      jsonSchemaExamples: [1571672154],
    }),
  ),
  language_override: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'A preferred language setting for the contact, used by the Intercom Messenger even if their browser settings change.',
      jsonSchemaExamples: ['en'],
    }),
  ),
  browser: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The name of the browser which the contact is using.',
      jsonSchemaExamples: ['Chrome'],
    }),
  ),
  browser_version: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The version of the browser which the contact is using.',
      jsonSchemaExamples: ['80.0.3987.132'],
    }),
  ),
  browser_language: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The language set by the browser which the contact is using.',
      jsonSchemaExamples: ['en-US'],
    }),
  ),
  os: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The operating system which the contact is using.',
      jsonSchemaExamples: ['Mac OS X'],
    }),
  ),
  android_app_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The name of the Android app which the contact is using.',
      jsonSchemaExamples: ['Intercom'],
    }),
  ),
  android_app_version: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The version of the Android app which the contact is using.',
      jsonSchemaExamples: ['5.0.0'],
    }),
  ),
  android_device: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The Android device which the contact is using.',
      jsonSchemaExamples: ['Pixel 3'],
    }),
  ),
  android_os_version: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The version of the Android OS which the contact is using.',
      jsonSchemaExamples: ['10'],
    }),
  ),
  android_sdk_version: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The version of the Android SDK which the contact is using.',
      jsonSchemaExamples: ['28'],
    }),
  ),
  android_last_seen_at: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        '(Unix timestamp in seconds) The time when the contact was last seen on an Android device.',
      jsonSchemaExamples: [1571672154],
    }),
  ),
  ios_app_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The name of the iOS app which the contact is using.',
      jsonSchemaExamples: ['Intercom'],
    }),
  ),
  ios_app_version: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The version of the iOS app which the contact is using.',
      jsonSchemaExamples: ['5.0.0'],
    }),
  ),
  ios_device: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The iOS device which the contact is using.',
      jsonSchemaExamples: ['iPhone 11'],
    }),
  ),
  ios_os_version: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The version of iOS which the contact is using.',
      jsonSchemaExamples: ['13.3.1'],
    }),
  ),
  ios_sdk_version: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The version of the iOS SDK which the contact is using.',
      jsonSchemaExamples: ['13.3.1'],
    }),
  ),
  ios_last_seen_at: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: '(Unix timestamp in seconds) The last time the contact used the iOS app.',
      jsonSchemaExamples: [1571672154],
    }),
  ),
  custom_attributes: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'The custom attributes which are set for the contact.',
    }),
  ),
  avatar: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'An image URL containing the avatar of a contact.',
      jsonSchemaExamples: ['https://example.org/128Wash.jpg'],
    }),
  ),
  tags: Schema.optionalKey(ContactTagsSchema),
  notes: Schema.optionalKey(ContactNotesSchema),
  companies: Schema.optionalKey(ContactCompaniesSchema),
  location: Schema.optionalKey(ContactLocationSchema),
  social_profiles: Schema.optionalKey(ContactSocialProfilesSchema),
  opted_out_subscription_types: Schema.optionalKey(ContactSubscriptionTypesSchema),
  opted_in_subscription_types: Schema.optionalKey(ContactSubscriptionTypesSchema),
  utm_campaign: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The `utm_campaign` value recorded for the contact.',
      jsonSchemaExamples: ['spring_launch'],
    }),
  ),
  utm_content: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The `utm_content` value recorded for the contact.',
      jsonSchemaExamples: ['banner_ad'],
    }),
  ),
  utm_medium: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The `utm_medium` value recorded for the contact.',
      jsonSchemaExamples: ['email'],
    }),
  ),
  utm_source: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The `utm_source` value recorded for the contact.',
      jsonSchemaExamples: ['newsletter'],
    }),
  ),
  utm_term: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The `utm_term` value recorded for the contact.',
      jsonSchemaExamples: ['support_software'],
    }),
  ),
  referrer: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The URL of the page the contact came from, as recorded by the Messenger.',
      jsonSchemaExamples: ['https://example.com/pricing'],
    }),
  ),
  sms_consent: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the contact has consented to receive SMS messages.',
      jsonSchemaExamples: [false],
    }),
  ),
  unsubscribed_from_sms: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the contact is unsubscribed from SMS messages.',
      jsonSchemaExamples: [false],
    }),
  ),
  enabled_push_messaging: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Whether the contact has a mobile device registered to receive push messages.',
      jsonSchemaExamples: [true],
    }),
  ),
  merge_history: Schema.optionalKey(
    Schema.NullOr(Schema.Array(MergeHistoryItemSchema)).annotate({
      description:
        'A list of contacts that were merged into this contact, most recent first, capped at 10. Only included in the response when `include_merge_history=true` is passed as a query parameter.',
    }),
  ),
}).annotate({ description: 'Contacts represent your leads and users in Intercom.' })

export type Contact = Schema.Schema.Type<typeof ContactSchema>

export const CursorPagesSchema = Schema.NullOr(
  Schema.Struct({
    type: Schema.optionalKey(
      Schema.Literal('pages').annotate({
        description: 'the type of object `pages`.',
        jsonSchemaExamples: ['pages'],
      }),
    ),
    page: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The current page',
        jsonSchemaExamples: [1],
      }),
    ),
    next: Schema.optionalKey(
      Schema.NullOr(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of the next page',
              jsonSchemaExamples: [2],
            }),
          ),
          starting_after: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The cursor to send in the next request to get the next page of results.',
              jsonSchemaExamples: ['your-cursor-from-response'],
            }),
          ),
        }),
      ).annotate({
        description:
          'Fetch the next page by sending this `starting_after` cursor. Omitted on the last page.',
      }),
    ),
    per_page: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Number of results per page',
        jsonSchemaExamples: [2],
      }),
    ),
    total_pages: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Total number of pages',
        jsonSchemaExamples: [13],
      }),
    ),
  }),
).annotate({
  description:
    'Cursor-based pagination is a technique used in the Intercom API to navigate through large amounts of data.\nA "cursor" or pointer is used to keep track of the current position in the result set, allowing the API to return the data in small chunks or "pages" as needed.\n',
})

export type CursorPages = Schema.Schema.Type<typeof CursorPagesSchema>

export const CompanyAttachedContactsSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('list').annotate({
      description: 'The type of object - `list`',
      jsonSchemaExamples: ['list'],
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(ContactSchema).annotate({ description: 'An array containing Contact Objects' }),
  ),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of contacts',
      jsonSchemaExamples: [100],
    }),
  ),
  pages: Schema.optionalKey(CursorPagesSchema),
}).annotate({ description: 'A list of Contact Objects' })

export type CompanyAttachedContacts = Schema.Schema.Type<typeof CompanyAttachedContactsSchema>

export const CompanyAttachedSegmentsSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('list').annotate({
      description: 'The type of object - `list`',
      jsonSchemaExamples: ['list'],
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(SegmentSchema).annotate({ description: 'An array containing Segment Objects' }),
  ),
}).annotate({ description: 'A list of Segment Objects' })

export type CompanyAttachedSegments = Schema.Schema.Type<typeof CompanyAttachedSegmentsSchema>

export const CompanyListSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('list').annotate({
      description: 'The type of object - `list`.',
      jsonSchemaExamples: ['list'],
    }),
  ),
  pages: Schema.optionalKey(PagesLinkSchema),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of companies.',
      jsonSchemaExamples: [100],
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(CompanySchema).annotate({ description: 'An array containing Company Objects.' }),
  ),
}).annotate({
  description:
    'This will return a list of companies for the App. On the last page, `pages.next` is `null`.',
})

export type CompanyList = Schema.Schema.Type<typeof CompanyListSchema>

export const CompanySearchResponseSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('list').annotate({
      description: 'The type of object - `list`.',
      jsonSchemaExamples: ['list'],
    }),
  ),
  pages: Schema.optionalKey(CursorPagesSchema),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of companies.',
      jsonSchemaExamples: [100],
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(CompanySchema).annotate({ description: 'An array containing Company Objects.' }),
  ),
}).annotate({ description: 'This will return a list of companies matching a search query.' })

export type CompanySearchResponse = Schema.Schema.Type<typeof CompanySearchResponseSchema>

export const CompanyScrollSchema = Schema.NullOr(
  Schema.Struct({
    type: Schema.optionalKey(
      Schema.Literal('list').annotate({
        description: 'The type of object - `list`',
        jsonSchemaExamples: ['list'],
      }),
    ),
    data: Schema.optionalKey(Schema.Array(CompanySchema)),
    pages: Schema.optionalKey(
      Schema.NullOr(Schema.Struct({})).annotate({
        description: 'Always `null`. Page through a scroll with `scroll_param` instead.',
      }),
    ),
    total_count: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description: 'Always `null`. The scroll endpoint does not count the companies it returns.',
      }),
    ),
    scroll_param: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The scroll parameter to use in the next request to fetch the next page of results.',
        jsonSchemaExamples: ['25b649f7-4d33-4ef6-88f5-60e5b8244309'],
      }),
    ),
  }),
).annotate({
  description:
    'Companies allow you to represent organizations using your product. Each company will have its own description and be associated with contacts. You can fetch, create, update and list companies.',
})

export type CompanyScroll = Schema.Schema.Type<typeof CompanyScrollSchema>

export const CompanyUserListSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('user.list').annotate({
      description: 'The type of object - `user.list`.',
      jsonSchemaExamples: ['user.list'],
    }),
  ),
  users: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({
      description: 'The contacts attached to the company, in the legacy user format.',
    }),
  ),
  pages: Schema.optionalKey(PagesLinkSchema),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of contacts attached to the company.',
      jsonSchemaExamples: [1],
    }),
  ),
  limited: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Always `false` for this list.',
      jsonSchemaExamples: [false],
    }),
  ),
}).annotate({
  description:
    'The contacts attached to one company, returned when `type` is `user` or `users` and the request names a single company. Contacts are in the legacy user format. On the last page, `pages.next` is `null`.',
})

export type CompanyUserList = Schema.Schema.Type<typeof CompanyUserListSchema>

export const ContactAttachedCompaniesSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('list').annotate({
      description: 'The type of object',
      jsonSchemaExamples: ['list'],
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(CompanySchema).annotate({ description: 'An array containing Company Objects' }),
  ),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of companies associated to this contact',
      jsonSchemaExamples: [100],
    }),
  ),
  pages: Schema.optionalKey(PagesLinkSchema),
}).annotate({ description: 'A list of Company Objects' })

export type ContactAttachedCompanies = Schema.Schema.Type<typeof ContactAttachedCompaniesSchema>

export const ContactReferenceSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('contact').annotate({
      description: 'always contact',
      jsonSchemaExamples: ['contact'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the contact which is given by Intercom.',
      jsonSchemaExamples: ['5ba682d23d7cf92bef87bfd4'],
    }),
  ),
  external_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The unique identifier for the contact which is provided by the Client.',
      jsonSchemaExamples: ['70'],
    }),
  ),
}).annotate({ description: 'reference to contact object' })

export type ContactReference = Schema.Schema.Type<typeof ContactReferenceSchema>

export const ContactDeletedSchema = ContactReferenceSchema.annotate({
  description: 'deleted contact object',
})

export type ContactDeleted = Schema.Schema.Type<typeof ContactDeletedSchema>

export const ContactActivitySchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('contact_activity').annotate({
      description: 'Always contact_activity',
      jsonSchemaExamples: ['contact_activity'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the activity event.',
      jsonSchemaExamples: ['1717000000000.0000a1'],
    }),
  ),
  event_type: Schema.optionalKey(
    Schema.Literals([
      'contact.created',
      'contact.role_updated',
      'contact.deleted',
      'contact.merged',
      'contact.merge_failed',
    ]).annotate({
      description: 'The type of activity event.',
      jsonSchemaExamples: ['contact.created'],
    }),
  ),
  contact_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the contact the event relates to.',
      jsonSchemaExamples: ['6329bd9ffe4e2e91dc5d6a1e'],
    }),
  ),
  external_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The external identifier of the contact. Omitted when not set.',
      jsonSchemaExamples: ['user-42'],
    }),
  ),
  role: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The role of the contact at the time of the event, either user, lead, or visitor. Omitted when not recorded.',
      jsonSchemaExamples: ['user'],
    }),
  ),
  merge_source_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'For merge events, the identifier of the contact that was merged away. Omitted on other events.',
      jsonSchemaExamples: ['5f7f0d217c3f2e001a4e8b12'],
    }),
  ),
  merge_target_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'For merge events, the identifier of the contact that was merged into. Omitted on other events.',
      jsonSchemaExamples: ['6329bd9ffe4e2e91dc5d6a1e'],
    }),
  ),
  failure_reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'For failed events, the reason the activity did not succeed. Omitted on other events.',
      jsonSchemaExamples: ['duplicate_external_id'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The time the activity event occurred, as a Unix timestamp in seconds.',
      jsonSchemaExamples: [1717000000],
    }),
  ),
}).annotate({
  description:
    'An activity event that occurred for a contact, such as creation, merge, or deletion.',
})

export type ContactActivity = Schema.Schema.Type<typeof ContactActivitySchema>

export const ContactActivityListSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('list').annotate({ description: 'Always list', jsonSchemaExamples: ['list'] }),
  ),
  data: Schema.optionalKey(
    Schema.Array(ContactActivitySchema).annotate({
      description: 'The list of contact activity objects.',
    }),
  ),
  pages: Schema.optionalKey(
    Schema.Struct({
      type: Schema.optionalKey(Schema.Literal('pages').annotate({ jsonSchemaExamples: ['pages'] })),
      per_page: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The number of results per page.',
          jsonSchemaExamples: [10],
        }),
      ),
      next: Schema.optionalKey(
        Schema.Struct({
          starting_after: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The cursor value to use for the next page.',
              jsonSchemaExamples: ['1717000000000.0000a1'],
            }),
          ),
        }).annotate({
          description: 'Cursor for the next page of results. Omitted on the last page.',
        }),
      ),
    }).annotate({ description: 'Pagination information.' }),
  ),
}).annotate({ description: 'A paginated list of contact activity events.' })

export type ContactActivityList = Schema.Schema.Type<typeof ContactActivityListSchema>

export const ContactListSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('list').annotate({ description: 'Always list', jsonSchemaExamples: ['list'] }),
  ),
  data: Schema.optionalKey(
    Schema.Array(ContactSchema).annotate({ description: 'The list of contact objects' }),
  ),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'A count of the total number of objects.',
      jsonSchemaExamples: [100],
    }),
  ),
  pages: Schema.optionalKey(CursorPagesSchema),
}).annotate({ description: 'Contacts are your users in Intercom.' })

export type ContactList = Schema.Schema.Type<typeof ContactListSchema>

export const ContactsBulkJobSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the bulk job.',
      jsonSchemaExamples: ['job_v2_1'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('contacts.bulk.job').annotate({
      description: 'The type of the object.',
      jsonSchemaExamples: ['contacts.bulk.job'],
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['running', 'completed', 'completed_with_errors']).annotate({
      description: 'The current state of the job.',
      jsonSchemaExamples: ['running'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The time the job was created as a Unix timestamp.',
      jsonSchemaExamples: [1713360000],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The time the job was last updated as a Unix timestamp.',
      jsonSchemaExamples: [1713360060],
    }),
  ),
  completed_at: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'The time the most recent task completed as a Unix timestamp. Set as soon as any task completes, so check `state` to know whether the whole job has finished. Null until a task completes.',
      jsonSchemaExamples: [1713360120],
    }),
  ),
  tasks: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The unique identifier for the task.',
            jsonSchemaExamples: ['task_v2_1'],
          }),
        ),
        item_count: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'The number of items in this task.',
            jsonSchemaExamples: [3],
          }),
        ),
        state: Schema.optionalKey(
          Schema.Literals(['pending', 'running', 'completed', 'completed_with_errors']).annotate({
            description: 'The current state of the task.',
            jsonSchemaExamples: ['pending'],
          }),
        ),
        created_at: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'The time the task was created as a Unix timestamp.',
            jsonSchemaExamples: [1713360000],
          }),
        ),
        started_at: Schema.optionalKey(
          Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
            description: 'The time the task started as a Unix timestamp. Null if not yet started.',
            jsonSchemaExamples: [1713360060],
          }),
        ),
        completed_at: Schema.optionalKey(
          Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
            description:
              'The time the task completed as a Unix timestamp. Null if not yet completed.',
            jsonSchemaExamples: [1713360120],
          }),
        ),
      }),
    ).annotate({ description: 'The tasks that make up this bulk job.' }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL to check the job status.',
      jsonSchemaExamples: ['https://api.intercom.io/contacts/bulk/job_v2_1'],
    }),
  ),
}).annotate({
  description:
    'A bulk job for updating contacts asynchronously. Track the job status using the `state` field.',
})

export type ContactsBulkJob = Schema.Schema.Type<typeof ContactsBulkJobSchema>

export const ContactReplyBaseRequestSchema = Schema.Struct({
  message_type: Schema.Literal('comment'),
  type: Schema.Literal('user'),
  body: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The text body of the comment. Required unless the reply includes attachments. Always required when replying to a ticket.',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The time the reply was created. If not provided, the current time will be used.',
      jsonSchemaExamples: [1590000000],
    }),
  ),
  attachment_urls: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))))
      .check(Schema.isMaxLength(10))
      .annotate({
        description:
          'A list of image URLs that will be added as attachments. You can include up to 10 URLs.',
      }),
  ),
  reply_options: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        text: Schema.String.annotate({ description: 'The text of the chosen reply option.' }),
        uuid: Schema.String.check(Schema.isUUID()).annotate({
          description: 'The unique identifier for the quick reply option selected.',
        }),
      }),
    ).annotate({
      description:
        'The quick reply selection the contact wishes to respond with. These map to buttons displayed in the Messenger UI if sent by a bot, or the reply options sent by an Admin via the API.',
    }),
  ),
})

export type ContactReplyBaseRequest = Schema.Schema.Type<typeof ContactReplyBaseRequestSchema>

export const ContactReplyIntercomUserIdRequestSchema = ContactReplyBaseRequestSchema.annotate({
  description:
    'Payload of the request to reply on behalf of a contact using their `intercom_user_id`',
})

export type ContactReplyIntercomUserIdRequest = Schema.Schema.Type<
  typeof ContactReplyIntercomUserIdRequestSchema
>

export const ContactReplyEmailRequestSchema = ContactReplyBaseRequestSchema.annotate({
  description: 'Payload of the request to reply on behalf of a contact using their `email`',
})

export type ContactReplyEmailRequest = Schema.Schema.Type<typeof ContactReplyEmailRequestSchema>

export const ContactReplyUserIdRequestSchema = ContactReplyBaseRequestSchema.annotate({
  description: 'Payload of the request to reply on behalf of a contact using their `user_id`',
})

export type ContactReplyUserIdRequest = Schema.Schema.Type<typeof ContactReplyUserIdRequestSchema>

export const ContactReplyConversationRequestSchema = Schema.Union([
  ContactReplyIntercomUserIdRequestSchema,
  ContactReplyEmailRequestSchema,
  ContactReplyUserIdRequestSchema,
])

export type ContactReplyConversationRequest = Schema.Schema.Type<
  typeof ContactReplyConversationRequestSchema
>

export const ContactReplyTicketEmailRequestSchema = ContactReplyBaseRequestSchema.annotate({
  description: 'Payload of the request to reply on behalf of a contact using their `email`',
})

export type ContactReplyTicketEmailRequest = Schema.Schema.Type<
  typeof ContactReplyTicketEmailRequestSchema
>

export const ContactReplyTicketIntercomUserIdRequestSchema = ContactReplyBaseRequestSchema.annotate(
  {
    description:
      'Payload of the request to reply on behalf of a contact using their `intercom_user_id`',
  },
)

export type ContactReplyTicketIntercomUserIdRequest = Schema.Schema.Type<
  typeof ContactReplyTicketIntercomUserIdRequestSchema
>

export const ContactReplyTicketUserIdRequestSchema = ContactReplyBaseRequestSchema.annotate({
  description: 'Payload of the request to reply on behalf of a contact using their `user_id`',
})

export type ContactReplyTicketUserIdRequest = Schema.Schema.Type<
  typeof ContactReplyTicketUserIdRequestSchema
>

export const ContactReplyTicketRequestSchema = Schema.Union([
  ContactReplyTicketIntercomUserIdRequestSchema,
  ContactReplyTicketUserIdRequestSchema,
  ContactReplyTicketEmailRequestSchema,
])

export type ContactReplyTicketRequest = Schema.Schema.Type<typeof ContactReplyTicketRequestSchema>

export const SingleFilterSearchRequestSchema = Schema.Struct({
  field: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The accepted field that you want to search on.',
      jsonSchemaExamples: ['created_at'],
    }),
  ),
  operator: Schema.optionalKey(
    Schema.Literals(['=', '!=', 'IN', 'NIN', '<', '<=', '>', '>=', '~', '!~', '^', '$']).annotate({
      description:
        "The accepted operators you can use to define how you want to search for the value. Operator support depends on the field's data type. The breakdown below is for Contacts search; the other search endpoints that share this schema accept a different set per field:\n- `string` fields: `=`, `!=`, `IN`, `NIN`, `~`, `!~`, `^`, `$`\n- `tag_id`: `=` and `!=` only. Every other operator returns an error.\n- `boolean` fields: `=`, `!=`, `IN`, `NIN`\n- `integer` fields: `=`, `!=`, `IN`, `NIN`, `<`, `>`, `<=`, `>=`\n- `datetime` fields (standard contact timestamps such as `created_at` and `last_seen_at`): `=`, `!=`, `<`, `>`, `<=`, `>=`. Filtering is on the exact second, in UTC.\n- `date` fields (Date custom attributes): `=`, `<`, `>` only. `!=`, `<=`, and `>=` are not supported and return an error. Values are truncated to a whole UTC day.",
      jsonSchemaExamples: ['>'],
    }),
  ),
  value: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.String,
        Schema.Number.check(Schema.isInt()),
        Schema.Boolean,
        Schema.Array(Schema.Union([Schema.String, Schema.Number.check(Schema.isInt())])),
      ]),
    ).annotate({
      description: 'The value that you want to search on.',
      jsonSchemaExamples: ['73732934'],
    }),
  ),
}).annotate({ description: 'Search using Intercoms Search APIs with a single filter.' })

export type SingleFilterSearchRequest = Schema.Schema.Type<typeof SingleFilterSearchRequestSchema>

type MultipleFilterSearchRequestType = {
  operator?: 'AND' | 'OR'
  value?:
    | readonly MultipleFilterSearchRequestType[]
    | readonly Schema.Schema.Type<typeof SingleFilterSearchRequestSchema>[]
}

export const MultipleFilterSearchRequestSchema: Schema.Codec<
  MultipleFilterSearchRequestType,
  unknown
> = Schema.Struct({
  operator: Schema.optionalKey(
    Schema.Literals(['AND', 'OR']).annotate({
      description: 'An operator to allow boolean inspection between multiple fields.',
      jsonSchemaExamples: ['AND'],
    }),
  ),
  value: Schema.optionalKey(
    Schema.Union([
      Schema.Array(Schema.suspend(() => MultipleFilterSearchRequestSchema)).annotate({
        description: 'Add mutiple filters.',
      }),
      Schema.Array(SingleFilterSearchRequestSchema).annotate({
        description: 'Add a single filter field.',
      }),
    ]),
  ),
}).annotate({ description: 'Search using Intercoms Search APIs with more than one filter.' })

export type MultipleFilterSearchRequest = Schema.Schema.Type<
  typeof MultipleFilterSearchRequestSchema
>

export const StartingAfterPagingSchema = Schema.NullOr(
  Schema.Struct({
    per_page: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of results to fetch per page.',
        jsonSchemaExamples: [2],
      }),
    ),
    starting_after: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The cursor to use in the next request to get the next page of results.',
        jsonSchemaExamples: ['your-cursor-from-response'],
      }),
    ),
  }),
)

export type StartingAfterPaging = Schema.Schema.Type<typeof StartingAfterPagingSchema>

export const ContactSearchRequestSchema = Schema.Struct({
  query: Schema.Union([SingleFilterSearchRequestSchema, MultipleFilterSearchRequestSchema]),
  pagination: Schema.optionalKey(StartingAfterPagingSchema),
  sort: Schema.Struct({
    field: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The field to sort the results on.',
        jsonSchemaExamples: ['created_at'],
      }),
    ),
    order: Schema.Literals(['ascending', 'descending'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('descending')))
      .annotate({
        description:
          'The order to sort the results in. Defaults to `descending` when omitted. Values other than `ascending` or `descending` return a `400` error with code `invalid_sort_order`.',
        jsonSchemaExamples: ['descending'],
      }),
  }).annotate({ description: 'An optional object to sort the results by.' }),
}).annotate({ description: "Search for contacts using Intercom's Search API." })

export type ContactSearchRequest = Schema.Schema.Type<typeof ContactSearchRequestSchema>

export const ContactSegmentsSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('list').annotate({
      description: 'The type of the object',
      jsonSchemaExamples: ['list'],
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(SegmentSchema).annotate({
      description: 'Segment objects associated with the contact.',
    }),
  ),
}).annotate({ description: 'A list of segments objects attached to a specific contact.' })

export type ContactSegments = Schema.Schema.Type<typeof ContactSegmentsSchema>

export const ContactArchivedSchema = ContactReferenceSchema.annotate({
  description: 'archived contact object',
})

export type ContactArchived = Schema.Schema.Type<typeof ContactArchivedSchema>

export const ContactUnarchivedSchema = ContactReferenceSchema.annotate({
  description: 'unarchived contact object',
})

export type ContactUnarchived = Schema.Schema.Type<typeof ContactUnarchivedSchema>

export const DeletedContactSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('contact').annotate({
      description: 'always contact',
      jsonSchemaExamples: ['contact'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the contact which is given by Intercom.',
      jsonSchemaExamples: ['5ba682d23d7cf92bef87bfd4'],
    }),
  ),
  external_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The unique identifier for the contact which is provided by the Client. `null` for permanently deleted contacts.',
      jsonSchemaExamples: ['70'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: "The contact's email address. `null` for permanently deleted contacts.",
      jsonSchemaExamples: ['joe@example.com'],
    }),
  ),
  role: Schema.optionalKey(
    Schema.Literals(['user', 'lead']).annotate({
      description: 'The role of the contact.',
      jsonSchemaExamples: ['user'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
      'archived',
      'blocked',
      'merged',
      'pending_deletion',
      'permanently_deleted',
    ]).annotate({
      description: 'Why the contact is no longer active.',
      jsonSchemaExamples: ['archived'],
    }),
  ),
  merged_into_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The id of the contact this one was merged into. Present only when `status` is `merged`.',
      jsonSchemaExamples: ['5ba682d23d7cf92bef87bfd9'],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The time the contact record was last updated as a UNIX timestamp. This is a last-modified time, not a deletion time.',
      jsonSchemaExamples: [1756636800],
    }),
  ),
}).annotate({
  description:
    'A contact that is no longer active, returned by the list deleted contacts endpoint.',
})

export type DeletedContact = Schema.Schema.Type<typeof DeletedContactSchema>

export const DeletedContactListSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('list').annotate({ description: 'Always list', jsonSchemaExamples: ['list'] }),
  ),
  data: Schema.optionalKey(
    Schema.Array(DeletedContactSchema).annotate({
      description: 'The list of deleted contact objects.',
      jsonSchemaExamples: [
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
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'A count of the total number of deleted contacts.',
      jsonSchemaExamples: [100],
    }),
  ),
  pages: Schema.optionalKey(
    Schema.Struct({
      type: Schema.optionalKey(Schema.Literal('pages').annotate({ jsonSchemaExamples: ['pages'] })),
      page: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [10] }),
      ),
      total_pages: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
      ),
    }).annotate({
      description: 'Offset-based pagination metadata.',
      jsonSchemaExamples: [{ type: 'pages', page: 1, per_page: 10, total_pages: 1 }],
    }),
  ),
}).annotate({ description: 'A paginated list of deleted contacts.' })

export type DeletedContactList = Schema.Schema.Type<typeof DeletedContactListSchema>

export const ContactBlockedSchema = ContactReferenceSchema.annotate({
  description: 'blocked contact object',
})

export type ContactBlocked = Schema.Schema.Type<typeof ContactBlockedSchema>

export const ContentBulkActionRequestSchema = Schema.Struct({
  action: Schema.Literals([
    'publish',
    'unpublish',
    'delete',
    'set_availability',
    'set_audience',
    'update_tags',
  ]).annotate({
    description:
      'The bulk action to perform. Allowed `content_ids[].type` values vary per action:\n  * `publish`, `unpublish`: `article_content`\n  * `delete`: `article_content`, `content_snippet`, `file_source_content`, `internal_article`\n  * `set_availability`, `set_audience`: `article_content`, `content_snippet`, `external_content`, `file_source_content`, `internal_article`\n  * `update_tags`: `article` (the parent Article id, not `article_content`), `content_snippet`, `external_content`, `file_source_content`, `internal_article`\n',
    jsonSchemaExamples: ['publish'],
  }),
  content_ids: Schema.Array(
    Schema.Struct({
      type: Schema.Literals([
        'article',
        'article_content',
        'content_snippet',
        'external_content',
        'file_source_content',
        'internal_article',
      ]).annotate({ jsonSchemaExamples: ['article_content'] }),
      id: Schema.String.annotate({ jsonSchemaExamples: ['12345678'] }),
    }),
  )
    .check(Schema.isMaxLength(1000))
    .annotate({ description: 'Up to 1,000 content items to apply the action to.' }),
  availability: Schema.optionalKey(
    Schema.Struct({
      ai_agent: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Toggle Fin AI Agent availability.' }),
      ),
      copilot: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Toggle Copilot availability.' }),
      ),
      sales_agent: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Toggle Sales Agent availability.' }),
      ),
    }).annotate({
      description:
        'Required when `action` is `set_availability`. Each field is optional — only the\nproperties present in the request are toggled.\n',
    }),
  ),
  audience: Schema.optionalKey(
    Schema.Struct({
      add_segment_ids: Schema.optionalKey(
        Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
          description: 'Segment IDs to assign to the selected content.',
          jsonSchemaExamples: [[100]],
        }),
      ),
      remove_segment_ids: Schema.optionalKey(
        Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
          description: 'Segment IDs to remove from the selected content.',
          jsonSchemaExamples: [[200]],
        }),
      ),
      remove_all: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'When `true`, removes all segments from the selected content.',
          jsonSchemaExamples: [false],
        }),
      ),
    }).annotate({
      description: 'Required when `action` is `set_audience`. Manages segment membership.',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Struct({
      add_tag_ids: Schema.optionalKey(
        Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
          description: 'Tag IDs to apply to the selected content.',
          jsonSchemaExamples: [[100]],
        }),
      ),
      remove_tag_ids: Schema.optionalKey(
        Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
          description: 'Tag IDs to remove from the selected content.',
          jsonSchemaExamples: [[200]],
        }),
      ),
    }).annotate({
      description:
        'Required when `action` is `update_tags`. Applies and/or removes existing tags.\nSupply at least one of `add_tag_ids` / `remove_tag_ids`. At most 100 distinct tag IDs\nmay be supplied across `add_tag_ids` and `remove_tag_ids` combined. Tag IDs must\nreference existing, non-archived tags; exceeding the limit or referencing unknown or\narchived IDs is rejected with `parameter_invalid` (HTTP 422).\n',
    }),
  ),
})

export type ContentBulkActionRequest = Schema.Schema.Type<typeof ContentBulkActionRequestSchema>

export const ContentBulkActionResponseSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['content_bulk_action'] })),
  status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['queued'] })),
}).annotate({
  description:
    'Phase 1 envelope returned immediately after the request is enqueued. A future\nPreview release will replace this with a polling-friendly job resource that\nsurfaces progress and per-item results (updated, unchanged, skipped, failed).\n',
})

export type ContentBulkActionResponse = Schema.Schema.Type<typeof ContentBulkActionResponseSchema>

export const ContentImportSourceSchema = Schema.Struct({
  type: Schema.Literal('content_import_source')
    .pipe(Schema.withDecodingDefault(Effect.succeed('content_import_source')))
    .annotate({
      description: 'Always content_import_source',
      jsonSchemaExamples: ['content_import_source'],
    }),
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The unique identifier for the content import source which is given by Intercom.',
    jsonSchemaExamples: [1234],
  }),
  last_synced_at: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The time when the content import source was last synced.',
    jsonSchemaExamples: [1672928610],
  }),
  sync_behavior: Schema.Literals(['api', 'automatic', 'manual']).annotate({
    description:
      'If you intend to create or update External Pages via the API, this should be set to `api`.',
    jsonSchemaExamples: ['api'],
  }),
  status: Schema.Literals(['active', 'deactivated', 'deletion_in_progress'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('active')))
    .annotate({
      description:
        'The status of the content import source. A source that is being deleted has the status `deletion_in_progress`.',
      jsonSchemaExamples: ['active'],
    }),
  url: Schema.String.annotate({
    description: 'The URL of the root of the external source.',
    jsonSchemaExamples: ['https://help.example.com/'],
  }),
  created_at: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The time when the content import source was created.',
    jsonSchemaExamples: [1672928359],
  }),
  updated_at: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The time when the content import source was last updated.',
    jsonSchemaExamples: [1672928610],
  }),
  audience_ids: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt()))).annotate({
      description:
        'The unique identifiers for the audiences associated with this content import source.',
      jsonSchemaExamples: [[5678]],
    }),
  ),
}).annotate({
  description: 'An external source for External Pages that you add to your Fin Content Library.',
})

export type ContentImportSource = Schema.Schema.Type<typeof ContentImportSourceSchema>

export const ContentImportSourcesListSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('list').annotate({
      description: 'The type of the object - `list`.',
      jsonSchemaExamples: ['list'],
    }),
  ),
  pages: Schema.optionalKey(PagesLinkSchema),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'A count of the total number of content import sources, including deleted ones that the list leaves out.',
      jsonSchemaExamples: [1],
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(ContentImportSourceSchema).annotate({
      description: 'An array of Content Import Source objects',
    }),
  ),
}).annotate({ description: 'This will return a list of the content import sources for the App.' })

export type ContentImportSourcesList = Schema.Schema.Type<typeof ContentImportSourcesListSchema>

export const ContentSnippetSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: "String representing the object's type. Always has the value `content_snippet`.",
      jsonSchemaExamples: ['content_snippet'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the content snippet.',
      jsonSchemaExamples: ['123'],
    }),
  ),
  title: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The title of the content snippet.',
      jsonSchemaExamples: ['How to reset your password'],
    }),
  ),
  locale: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The locale of the content snippet.',
      jsonSchemaExamples: ['en'],
    }),
  ),
  json_blocks: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({
      description:
        'The content blocks that make up the body of the snippet. In responses, the blocks are returned as a JSON-encoded string rather than as an array.',
      jsonSchemaExamples: [
        [{ type: 'paragraph', text: 'Navigate to Settings > Security > Reset password.' }],
      ],
    }),
  ),
  body_markdown: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The body of the content snippet in markdown.',
      jsonSchemaExamples: ['Navigate to Settings \\> Security \\> Reset password.\n'],
    }),
  ),
  chatbot_availability: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Deprecated. Use ai_chatbot_availability instead.',
      jsonSchemaExamples: [2],
      jsonSchemaDeprecated: true,
    }),
  ),
  copilot_availability: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Deprecated. Use ai_copilot_availability instead.',
      jsonSchemaExamples: [2],
      jsonSchemaDeprecated: true,
    }),
  ),
  ai_chatbot_availability: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the content snippet is available for AI Chatbot (Fin).',
      jsonSchemaExamples: [true],
    }),
  ),
  ai_copilot_availability: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the content snippet is available for AI Copilot.',
      jsonSchemaExamples: [true],
    }),
  ),
  ai_sales_agent_availability: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the content snippet is available for AI Sales Agent.',
      jsonSchemaExamples: [true],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The time the snippet was created as a UNIX timestamp.',
      jsonSchemaExamples: [1663597223],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The time the snippet was last updated as a UNIX timestamp.',
      jsonSchemaExamples: [1663597223],
    }),
  ),
  audience_ids: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt()))).annotate({
      description:
        'The list of audience IDs this content snippet is targeted to for Fin AI Agent. Empty array means no audience targeting is set.',
      jsonSchemaExamples: [[1, 2]],
    }),
  ),
}).annotate({
  description: 'A content snippet is a reusable piece of content for your AI agent and Copilot.',
})

export type ContentSnippet = Schema.Schema.Type<typeof ContentSnippetSchema>

export const ContentSnippetListSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.Literal('list').annotate({ jsonSchemaExamples: ['list'] })),
  data: Schema.optionalKey(
    Schema.Array(ContentSnippetSchema).annotate({
      description: 'An array of content snippet objects.',
    }),
  ),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of content snippets.',
      jsonSchemaExamples: [1],
    }),
  ),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The current page number.',
      jsonSchemaExamples: [1],
    }),
  ),
  per_page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of results per page.',
      jsonSchemaExamples: [50],
    }),
  ),
  total_pages: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of pages.',
      jsonSchemaExamples: [1],
    }),
  ),
}).annotate({ description: 'A paginated list of content snippets.' })

export type ContentSnippetList = Schema.Schema.Type<typeof ContentSnippetListSchema>

export const ContentSnippetCreateRequestSchema = Schema.Struct({
  title: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({
    description:
      'The title of the content snippet. The API accepts a missing, `null` or empty title.',
    jsonSchemaExamples: ['How to reset your password'],
  }),
  json_blocks: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({
      description:
        'The content blocks that make up the body of the snippet. Mutually exclusive with `body_markdown`.',
      jsonSchemaExamples: [
        [{ type: 'paragraph', text: 'Navigate to Settings > Security > Reset password.' }],
      ],
    }),
  ),
  body_markdown: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The content of the snippet in markdown. An alternative to `json_blocks` — you can provide content as markdown instead of structured blocks. Mutually exclusive with `json_blocks`.',
      jsonSchemaExamples: ['# Hello\n\nSome content.\n'],
    }),
  ),
  locale: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en'))).annotate({
    description: 'The locale of the content snippet. Defaults to `en`.',
    jsonSchemaExamples: ['en'],
  }),
  audience_ids: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt()))).annotate({
      description:
        'The list of audience IDs to target this content snippet to for Fin AI Agent. Pass an empty array or omit the field for no audience targeting. Unknown audience IDs return a `404` error with no partial commit.',
      jsonSchemaExamples: [[1, 2]],
    }),
  ),
  ai_chatbot_availability: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({
    description:
      'Whether the content snippet should be available for AI Chatbot (Fin). Defaults to true.',
    jsonSchemaExamples: [true],
  }),
  ai_copilot_availability: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({
    description:
      'Whether the content snippet should be available for AI Copilot. Defaults to true.',
    jsonSchemaExamples: [true],
  }),
  ai_sales_agent_availability: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({
    description:
      'Whether the content snippet should be available for AI Sales Agent. Defaults to true.',
    jsonSchemaExamples: [true],
  }),
}).annotate({
  description:
    'The request payload for creating a content snippet. You can provide either `json_blocks` or `body_markdown` for the snippet content — they are mutually exclusive. When `json_blocks` is omitted or `null` and `body_markdown` is omitted or blank, the snippet is created with a single empty paragraph.',
})

export type ContentSnippetCreateRequest = Schema.Schema.Type<
  typeof ContentSnippetCreateRequestSchema
>

export const ContentSnippetUpdateRequestSchema = Schema.Struct({
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description: 'The title of the content snippet.',
      jsonSchemaExamples: ['How to reset your password'],
    }),
  ),
  json_blocks: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({
      description:
        'The content blocks that make up the body of the snippet. Mutually exclusive with `body_markdown`.',
      jsonSchemaExamples: [
        [{ type: 'paragraph', text: 'Navigate to Settings > Security > Reset password.' }],
      ],
    }),
  ),
  body_markdown: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The content of the snippet in markdown. An alternative to `json_blocks` — you can provide content as markdown instead of structured blocks. Mutually exclusive with `json_blocks`.',
      jsonSchemaExamples: ['## Updated heading\n\nNew content.\n'],
    }),
  ),
  locale: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The locale of the content snippet.',
      jsonSchemaExamples: ['en'],
    }),
  ),
  audience_ids: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt()))).annotate({
      description:
        'The list of audience IDs to target this content snippet to for Fin AI Agent. Omitting the field leaves existing audience memberships unchanged (PATCH semantics). Pass `[]` to clear all audience memberships. Unknown audience IDs return a `404` error with no partial commit.',
      jsonSchemaExamples: [[1, 2]],
    }),
  ),
  ai_chatbot_availability: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the content snippet should be available for AI Chatbot (Fin).',
      jsonSchemaExamples: [true],
    }),
  ),
  ai_copilot_availability: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the content snippet should be available for AI Copilot.',
      jsonSchemaExamples: [true],
    }),
  ),
  ai_sales_agent_availability: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the content snippet should be available for AI Sales Agent.',
      jsonSchemaExamples: [true],
    }),
  ),
}).annotate({
  description:
    'The request payload for updating a content snippet. All fields are optional — only provided fields will be updated. `json_blocks` and `body_markdown` are mutually exclusive.',
})

export type ContentSnippetUpdateRequest = Schema.Schema.Type<
  typeof ContentSnippetUpdateRequestSchema
>

export const DynamicContentVariationSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "String representing the object's type. Always has the value `dynamic_content_variation`.",
      jsonSchemaExamples: ['dynamic_content_variation'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the variation.',
      jsonSchemaExamples: ['456'],
    }),
  ),
  locale: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The locale of the variation.',
      jsonSchemaExamples: ['en'],
    }),
  ),
  brand_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The unique identifier for the brand the variation applies to. `null` for a variation that applies to all brands.',
      jsonSchemaExamples: ['42'],
    }),
  ),
  text_content: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The value of an inline variation. `null` for block dynamic content.',
      jsonSchemaExamples: ['+1-555-0100'],
    }),
  ),
  json_blocks: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Struct({}))).annotate({
      description: 'The content blocks of a block variation. `null` for inline dynamic content.',
      jsonSchemaExamples: [
        [{ type: 'paragraph', text: 'You can request a refund within 30 days of purchase.' }],
      ],
    }),
  ),
  intentionally_empty: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the variation is intentionally empty. An intentionally empty variation shows nothing instead of falling back to the default content, and has an empty `text_content` or `json_blocks`.',
      jsonSchemaExamples: [false],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The time the variation was created as a Unix timestamp.',
      jsonSchemaExamples: [1663597223],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The time the variation was last updated as a Unix timestamp.',
      jsonSchemaExamples: [1663597223],
    }),
  ),
}).annotate({
  description: 'The value of a dynamic content for one locale, and optionally one brand.',
})

export type DynamicContentVariation = Schema.Schema.Type<typeof DynamicContentVariationSchema>

export const DynamicContentSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: "String representing the object's type. Always has the value `dynamic_content`.",
      jsonSchemaExamples: ['dynamic_content'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the dynamic content.',
      jsonSchemaExamples: ['123'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the dynamic content. Returned HTML-escaped, for example `&` as `&amp;`.',
      jsonSchemaExamples: ['Support phone number'],
    }),
  ),
  key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The identifier that articles use to reference the dynamic content. Derived from the name when the dynamic content is created, and never changes.',
      jsonSchemaExamples: ['support-phone-number'],
    }),
  ),
  content_type: Schema.optionalKey(
    Schema.Literals(['inline', 'block']).annotate({
      description:
        'Whether the dynamic content is a short inline value (`inline`) or one or more blocks of content (`block`).',
      jsonSchemaExamples: ['inline'],
    }),
  ),
  default_locale: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The locale whose variation is used when there's no variation for the requested locale.",
      jsonSchemaExamples: ['en'],
    }),
  ),
  variations: Schema.optionalKey(
    Schema.Array(DynamicContentVariationSchema).annotate({
      description: 'The variations of the dynamic content.',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The time the dynamic content was created as a Unix timestamp.',
      jsonSchemaExamples: [1663597223],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The time the dynamic content was last updated as a Unix timestamp.',
      jsonSchemaExamples: [1663597223],
    }),
  ),
}).annotate({
  description:
    'Dynamic content is a reusable piece of content that you can insert into Help Center articles. It holds one variation per locale, and optionally per brand.',
})

export type DynamicContent = Schema.Schema.Type<typeof DynamicContentSchema>

export const DynamicContentListSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.Literal('list').annotate({ jsonSchemaExamples: ['list'] })),
  data: Schema.optionalKey(
    Schema.Array(DynamicContentSchema).annotate({
      description: 'An array of dynamic content objects.',
    }),
  ),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of dynamic content.',
      jsonSchemaExamples: [1],
    }),
  ),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The current page number.',
      jsonSchemaExamples: [1],
    }),
  ),
  per_page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of results per page.',
      jsonSchemaExamples: [50],
    }),
  ),
  total_pages: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of pages.',
      jsonSchemaExamples: [1],
    }),
  ),
}).annotate({ description: 'A paginated list of dynamic content.' })

export type DynamicContentList = Schema.Schema.Type<typeof DynamicContentListSchema>

export const DynamicContentVariationRequestSchema = Schema.Struct({
  locale: Schema.String.annotate({
    description: 'The locale of the variation. Each locale can appear once per brand.',
    jsonSchemaExamples: ['en'],
  }),
  brand_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The unique identifier for the brand the variation applies to. Omit for a variation that applies to all brands.',
      jsonSchemaExamples: ['42'],
    }),
  ),
  text_content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The value of an inline variation.',
      jsonSchemaExamples: ['+1-555-0100'],
    }),
  ),
  body: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of a block variation in HTML.',
      jsonSchemaExamples: ['<p>You can request a refund within 30 days of purchase.</p>'],
    }),
  ),
  intentionally_empty: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Set to `true` to make the variation show nothing instead of falling back to the default content. Any `text_content` or `body` sent with it is ignored.',
    jsonSchemaExamples: [false],
  }),
}).annotate({
  description:
    'A variation of a dynamic content. Provide `text_content` for inline dynamic content, or `body` for block dynamic content.',
})

export type DynamicContentVariationRequest = Schema.Schema.Type<
  typeof DynamicContentVariationRequestSchema
>

export const DynamicContentCreateRequestSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({
    description: 'The name of the dynamic content. Must be unique in the workspace.',
    jsonSchemaExamples: ['Support phone number'],
  }),
  content_type: Schema.Literals(['inline', 'block']).annotate({
    description:
      "Whether the dynamic content is a short inline value (`inline`) or one or more blocks of content (`block`). Can't be changed later.",
    jsonSchemaExamples: ['inline'],
  }),
  default_locale: Schema.String.annotate({
    description:
      "The locale whose variation is used when there's no variation for the requested locale. `variations` must include a variation for this locale that applies to all brands.",
    jsonSchemaExamples: ['en'],
  }),
  variations: Schema.Array(DynamicContentVariationRequestSchema)
    .check(Schema.isMinLength(1))
    .annotate({
      description:
        'The variations of the dynamic content, one per locale and optionally per brand. Set `brand_id` on a variation to override the all-brands value for that brand. At least one is required.',
    }),
}).annotate({ description: 'The request payload for creating dynamic content.' })

export type DynamicContentCreateRequest = Schema.Schema.Type<
  typeof DynamicContentCreateRequestSchema
>

export const DynamicContentUpdateRequestSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        "The name of the dynamic content. Must be unique in the workspace. Renaming doesn't change the `key`.",
      jsonSchemaExamples: ['Support phone number'],
    }),
  ),
  default_locale: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The locale whose variation is used when there's no variation for the requested locale. The dynamic content must have a variation for this locale that applies to all brands.",
      jsonSchemaExamples: ['en'],
    }),
  ),
  variations: Schema.optionalKey(
    Schema.Array(DynamicContentVariationRequestSchema)
      .check(Schema.isMinLength(1))
      .annotate({
        description:
          "The full set of variations. Existing variations that aren't included are deleted.",
      }),
  ),
}).annotate({
  description:
    'The request payload for updating dynamic content. All fields are optional — only provided fields are updated.',
})

export type DynamicContentUpdateRequest = Schema.Schema.Type<
  typeof DynamicContentUpdateRequestSchema
>

export const ContentSearchArticleContentItemSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('article_content').annotate({
      description: 'Always `article_content`.',
      jsonSchemaExamples: ['article_content'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the article content.',
      jsonSchemaExamples: ['678'],
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The localized title of the article.',
      jsonSchemaExamples: ['Billing FAQ'],
    }),
  ),
  locale: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The locale of this article content.',
      jsonSchemaExamples: ['en'],
    }),
  ),
}).annotate({
  description:
    'A single locale variant of a help center article returned from Knowledge Hub search.',
})

export type ContentSearchArticleContentItem = Schema.Schema.Type<
  typeof ContentSearchArticleContentItemSchema
>

export const ContentSearchArticleItemSchema = Schema.Struct({
  type: Schema.Literal('article').annotate({
    description: 'Always `article`.',
    jsonSchemaExamples: ['article'],
  }),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the article.',
      jsonSchemaExamples: ['345'],
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: "The article's canonical title.",
      jsonSchemaExamples: ['Billing FAQ'],
    }),
  ),
  contents: Schema.optionalKey(
    Schema.Array(ContentSearchArticleContentItemSchema).annotate({
      description: 'One entry per locale of the article.',
    }),
  ),
}).annotate({
  description:
    'A help center article result from Knowledge Hub search, with one nested `article_content` entry per locale.',
})

export type ContentSearchArticleItem = Schema.Schema.Type<typeof ContentSearchArticleItemSchema>

export const ContentSearchDefaultItemSchema = Schema.Struct({
  type: Schema.Literals([
    'content_snippet',
    'external_content',
    'file_source_content',
    'internal_article',
  ]).annotate({
    description: 'The kind of content item.',
    jsonSchemaExamples: ['content_snippet'],
  }),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the content item.',
      jsonSchemaExamples: ['123'],
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The display title of the content item.',
      jsonSchemaExamples: ['Billing FAQ'],
    }),
  ),
}).annotate({
  description:
    'The flat result shape returned from Knowledge Hub search for content snippets, external pages, uploaded files, and internal articles.',
})

export type ContentSearchDefaultItem = Schema.Schema.Type<typeof ContentSearchDefaultItemSchema>

export const ContentSearchResultSchema = Schema.Union([
  (() => {
    const M0 = ContentSearchDefaultItemSchema
    const M1 = Schema.Struct({
      type: Schema.Literals([
        'content_snippet',
        'external_content',
        'file_source_content',
        'internal_article',
      ]),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = ContentSearchArticleItemSchema
    const M1 = Schema.Struct({ type: Schema.Literal('article') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
]).annotate({
  description:
    'A single search result. The `type` field discriminates between the flat shape used for snippets, external pages, files, and internal articles, and the nested shape used for help center articles.',
})

export type ContentSearchResult = Schema.Schema.Type<typeof ContentSearchResultSchema>

export const ContentSearchResponseSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('list').annotate({
      description: 'Always `list`.',
      jsonSchemaExamples: ['list'],
    }),
  ),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of results matching the query.',
      jsonSchemaExamples: [5],
    }),
  ),
  pages: Schema.optionalKey(
    Schema.Struct({
      type: Schema.optionalKey(Schema.Literal('pages').annotate({ jsonSchemaExamples: ['pages'] })),
      page: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The current page number.',
          jsonSchemaExamples: [1],
        }),
      ),
      per_page: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Number of results per page.',
          jsonSchemaExamples: [10],
        }),
      ),
      total_pages: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Total number of pages of results.',
          jsonSchemaExamples: [1],
        }),
      ),
      next: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description: 'A link to the next page of results. Omitted when on the last page.',
          jsonSchemaExamples: [
            'https://api.intercom.io/content/search?query=billing&per_page=10&page=2',
          ],
        }),
      ),
      prev: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description: 'A link to the previous page of results. Omitted when on the first page.',
          jsonSchemaExamples: [
            'https://api.intercom.io/content/search?query=billing&per_page=10&page=1',
          ],
        }),
      ),
    }).annotate({ description: 'Pagination metadata, including links to neighbouring pages.' }),
  ),
  data: Schema.optionalKey(
    Schema.Array(ContentSearchResultSchema).annotate({
      description:
        "The list of matched content items. Each item's `type` field determines its shape.",
    }),
  ),
}).annotate({
  description: 'A paginated list of Knowledge Hub content results matching a search query.',
})

export type ContentSearchResponse = Schema.Schema.Type<typeof ContentSearchResponseSchema>

export const ConversationRatingSchema = Schema.NullOr(
  Schema.Struct({
    rating: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The rating, between 1 and 5, for the conversation.',
        jsonSchemaExamples: [5],
      }),
    ),
    remark: Schema.optionalKey(
      Schema.String.annotate({
        description: 'An optional field to add a remark to correspond to the number rating',
        jsonSchemaExamples: [''],
      }),
    ),
    created_at: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The time the rating was requested in the conversation being rated.',
        jsonSchemaExamples: [1671028894],
      }),
    ),
    updated_at: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The time the rating was last updated.',
        jsonSchemaExamples: [1671028894],
      }),
    ),
    contact: Schema.optionalKey(ContactReferenceSchema),
    teammate: Schema.optionalKey(
      Schema.NullOr(
        Schema.Struct({
          type: Schema.optionalKey(
            Schema.Literals(['admin', 'team', 'bot', 'workflow']).annotate({
              description:
                'The type of the rated actor. `workflow` when a workflow requested the rating and no teammate took part.',
              jsonSchemaExamples: ['admin'],
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The unique identifier for the rated actor.',
              jsonSchemaExamples: ['123'],
            }),
          ),
        }),
      ).annotate({ description: 'The teammate, bot or workflow the rating is attributed to.' }),
    ),
  }),
).annotate({
  description:
    'The Conversation Rating object which contains information on the rating and/or remark added by a Contact and the Admin assigned to the conversation.',
})

export type ConversationRating = Schema.Schema.Type<typeof ConversationRatingSchema>

export const ConversationSourceAuthorSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the author.',
      jsonSchemaExamples: ['admin'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The id of the author.',
      jsonSchemaExamples: ['274'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The name of the author.',
      jsonSchemaExamples: ['Jane Doe'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
    ).annotate({
      description: 'The email of the author.',
      jsonSchemaExamples: ['jane.doe@example.com'],
    }),
  ),
}).annotate({
  description: 'The author who started the conversation. Can be a Contact, Admin, or Bot.',
})

export type ConversationSourceAuthor = Schema.Schema.Type<typeof ConversationSourceAuthorSchema>

export const PartAttachmentSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of attachment',
      jsonSchemaExamples: ['upload'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the attachment',
      jsonSchemaExamples: ['example.png'],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL of the attachment',
      jsonSchemaExamples: ['https://picsum.photos/200/300'],
    }),
  ),
  content_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content type of the attachment',
      jsonSchemaExamples: ['image/png'],
    }),
  ),
  filesize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The size of the attachment',
      jsonSchemaExamples: [100],
    }),
  ),
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The width of the attachment',
      jsonSchemaExamples: [100],
    }),
  ),
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The height of the attachment',
      jsonSchemaExamples: [100],
    }),
  ),
}).annotate({ description: 'The file attached to a part' })

export type PartAttachment = Schema.Schema.Type<typeof PartAttachmentSchema>

export const EmailAddressHeaderSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of email address header',
      jsonSchemaExamples: ['from'],
    }),
  ),
  email_address: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The email address',
      jsonSchemaExamples: ['jdoe@example.com'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The name associated with the email address',
      jsonSchemaExamples: ['Joe Example'],
    }),
  ),
}).annotate({
  description:
    'Contains data for an email address header for a conversation part that was sent as an email.',
})

export type EmailAddressHeader = Schema.Schema.Type<typeof EmailAddressHeaderSchema>

export const SourceEmailMessageMetadataSchema = Schema.Struct({
  message_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The unique identifier for the email message as specified in the Message-ID header',
      jsonSchemaExamples: ['<CADKw7xrXzqSn8v3mP8K8Q8yZ6K8Q8yZ6@mail.gmail.com>'],
    }),
  ),
  subject: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The subject of the email',
      jsonSchemaExamples: ['Question about my order'],
    }),
  ),
  email_address_headers: Schema.optionalKey(
    Schema.Array(EmailAddressHeaderSchema).annotate({
      description: 'A list of an email address headers.',
    }),
  ),
  history: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The HTML content of any quoted or forwarded email history from the initial inbound message',
      jsonSchemaExamples: [
        '<div><span>On Jan 28, wrote:</span><blockquote>Previous thread</blockquote></div>',
      ],
    }),
  ),
}).annotate({ description: 'Contains metadata if the message was sent as an email' })

export type SourceEmailMessageMetadata = Schema.Schema.Type<typeof SourceEmailMessageMetadataSchema>

export const ConversationSourceSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The origin of this conversation.',
      jsonSchemaExamples: ['email'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The id of the source message.',
      jsonSchemaExamples: ['3'],
    }),
  ),
  delivered_as: Schema.optionalKey(
    Schema.String.annotate({
      description: 'How the conversation was initiated.',
      jsonSchemaExamples: ['operator_initiated'],
    }),
  ),
  recipients: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Struct({
          type: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The recipient type. One of `to`, `cc`, or `bcc`.',
              jsonSchemaExamples: ['to'],
            }),
          ),
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description: 'The recipient email address.',
              jsonSchemaExamples: ['user@example.com'],
            }),
          ),
          drop_reason: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The reason this recipient was dropped, if applicable.',
              jsonSchemaExamples: [null],
            }),
          ),
        }),
      ),
    ).annotate({
      description: 'The recipients of the source message. Only present for email conversations.',
    }),
  ),
  reply_to: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Struct({
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description: 'The Reply-To email address.',
              jsonSchemaExamples: ['replies@example.com'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The display name associated with the Reply-To address.',
              jsonSchemaExamples: ['Support Team'],
            }),
          ),
        }),
      ),
    ).annotate({
      description:
        "The Reply-To header addresses of the source message, where a reply will be routed. Can differ from the sender's From address. Only present for email conversations.",
    }),
  ),
  subject: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The message subject. For Twitter, this will show a generic message regarding why the subject is obscured. In webhook payloads for API version 2.15+, this field returns plain text.',
      jsonSchemaExamples: [''],
    }),
  ),
  body: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The message body, which may contain HTML. For Twitter, this will show a generic message regarding why the body is obscured. In webhook payloads for API version 2.15+, this field returns plain text.',
      jsonSchemaExamples: ['<p>Hey there!</p>'],
    }),
  ),
  author: Schema.optionalKey(ConversationSourceAuthorSchema),
  attachments: Schema.optionalKey(
    Schema.Array(PartAttachmentSchema).annotate({
      description: 'A list of attachments for the part.',
    }),
  ),
  url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The URL where the conversation was started. For Twitter, Email, and Bots, this will be blank.',
      jsonSchemaExamples: [null],
    }),
  ),
  redacted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether or not the source message has been redacted. Only applicable for contact initiated messages.',
      jsonSchemaExamples: [false],
    }),
  ),
  email_message_metadata: Schema.optionalKey(SourceEmailMessageMetadataSchema),
}).annotate({
  description:
    'The type of the conversation part that started this conversation. Can be Contact, Admin, Campaign, Automated or Operator initiated.',
})

export type ConversationSource = Schema.Schema.Type<typeof ConversationSourceSchema>

export const ConversationContactsSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('contact.list').annotate({
      description: '',
      jsonSchemaExamples: ['contact.list'],
    }),
  ),
  contacts: Schema.optionalKey(
    Schema.Array(ContactReferenceSchema).annotate({
      description:
        'The list of contacts (users or leads) involved in this conversation. This will only contain one customer unless more were added via the group conversation feature.',
    }),
  ),
}).annotate({
  description:
    'The list of contacts (users or leads) involved in this conversation. This will only contain one customer unless more were added via the group conversation feature.',
})

export type ConversationContacts = Schema.Schema.Type<typeof ConversationContactsSchema>

export const ConversationTeammatesSchema = Schema.NullOr(
  Schema.Struct({
    type: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The type of the object - `admin.list`.',
        jsonSchemaExamples: ['admin.list'],
      }),
    ),
    admins: Schema.optionalKey(
      Schema.Array(ReferenceSchema).annotate({
        description:
          'The list of teammates who participated in the conversation (wrote at least one conversation part).',
      }),
    ),
  }),
).annotate({
  description:
    'The list of teammates who participated in the conversation (wrote at least one conversation part).',
})

export type ConversationTeammates = Schema.Schema.Type<typeof ConversationTeammatesSchema>

export const AiTopicSubtopicSchema = Schema.Struct({
  topic_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the AI-generated topic.',
      jsonSchemaExamples: ['Billing'],
    }),
  ),
  subtopic_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The name of the AI-generated subtopic, if any.',
      jsonSchemaExamples: ['Payment Issues'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The id of the subtopic.',
      jsonSchemaExamples: [42],
    }),
  ),
}).annotate({
  description:
    'A single AI-generated topic and subtopic classification for a conversation. Surfaced inside `custom_attributes` under the "AI Topic and Subtopic" key as an array of these objects. Requires the AI add-on; the key is omitted when the conversation has no classification.',
})

export type AiTopicSubtopic = Schema.Schema.Type<typeof AiTopicSubtopicSchema>

export const CxScoreReasonSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the reason.',
      jsonSchemaExamples: ['Resolution speed'],
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The value recorded for the reason.',
      jsonSchemaExamples: ['Fast'],
    }),
  ),
}).annotate({
  description:
    'A single reason behind a conversation\'s CX Score. Surfaced inside `custom_attributes` under the "CX Score reasons" key as an array of these objects.',
})

export type CxScoreReason = Schema.Schema.Type<typeof CxScoreReasonSchema>

export const CustomObjectInstanceSchema = Schema.NullOr(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The Intercom defined id representing the custom object instance.',
        jsonSchemaExamples: [16032025],
      }),
    ),
    external_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The id you have defined for the custom object instance.',
        jsonSchemaExamples: ['0001d1c1e65a7a19e9f59ae2'],
      }),
    ),
    external_created_at: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description:
          'The time when the Custom Object instance was created in the external system it originated from.',
        jsonSchemaExamples: [1571672154],
      }),
    ),
    external_updated_at: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description:
          'The time when the Custom Object instance was last updated in the external system it originated from.',
        jsonSchemaExamples: [1571672154],
      }),
    ),
    created_at: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The time the attribute was created as a UTC Unix timestamp',
        jsonSchemaExamples: [1671028894],
      }),
    ),
    updated_at: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The time the attribute was last updated as a UTC Unix timestamp',
        jsonSchemaExamples: [1671028894],
      }),
    ),
    type: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The identifier of the custom object type that defines the structure of the custom object instance.',
        jsonSchemaExamples: ['Order'],
      }),
    ),
    custom_attributes: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Union([
          Schema.NullOr(Schema.String),
          Schema.Number.check(Schema.isInt()),
          Schema.Number,
          Schema.Boolean,
          Schema.Struct({}),
        ]),
      ).annotate({
        description:
          'The custom attributes you have set on the custom object instance.\n\nEach value is returned with the type of the attribute it is set on: a string, integer, number or boolean, or `null` when the attribute is unset. A list attribute returns the label of the selected option. A reference attribute returns an object holding the referenced records, under `contacts` for a contact reference, `conversations` for a conversation reference, or `instances` for a reference to another custom object type.',
        jsonSchemaExamples: [{ order_number: 'ORDER-12345', total_amount: 99.99 }],
      }),
    ),
  }),
).annotate({
  description:
    'A Custom Object Instance represents an instance of a custom object type. This allows you to create and set custom attributes to store data about your customers that is not already captured by Intercom. The parent object includes recommended default attributes and you can add your own custom attributes.',
})

export type CustomObjectInstance = Schema.Schema.Type<typeof CustomObjectInstanceSchema>

export const CustomObjectInstanceListSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['order.list'] })),
  instances: Schema.optionalKey(
    Schema.Array(CustomObjectInstanceSchema).annotate({
      description:
        'The list of associated custom object instances for a given reference attribute on the parent object.',
    }),
  ),
}).annotate({
  description:
    'The list of associated custom object instances for a given reference attribute on the parent object.',
})

export type CustomObjectInstanceList = Schema.Schema.Type<typeof CustomObjectInstanceListSchema>

export const CustomAttributesSchema = Schema.StructWithRest(
  Schema.Struct({
    'AI Topic and Subtopic': Schema.optionalKey(
      Schema.Array(AiTopicSubtopicSchema).annotate({
        description:
          'Read-only AI Insights classification of the conversation. Present only with the AI add-on; omitted when the conversation has no classification.',
        jsonSchemaExamples: [[{ topic_name: 'Billing', subtopic_name: 'Payment Issues', id: 42 }]],
        readOnly: true,
      }),
    ),
    'CX Score reasons': Schema.optionalKey(
      Schema.Array(CxScoreReasonSchema).annotate({
        description:
          "Read-only reasons behind the conversation's CX Score. Intercom generates this attribute, so it cannot be set. Omitted when the conversation has no CX Score reasons.",
        jsonSchemaExamples: [[{ name: 'Resolution speed', value: 'Fast' }]],
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['AI Topic and Subtopic', 'CX Score reasons'].includes(key) ||
          Schema.is(
            Schema.toEncoded(
              Schema.Union([
                Schema.String,
                Schema.Number.check(Schema.isInt()),
                Schema.Number,
                Schema.Boolean,
                DatetimeSchema,
                CustomObjectInstanceListSchema,
              ]),
            ),
          )(value),
      ),
    ),
  )
  .annotate({
    description:
      'An object containing the custom attributes on a conversation as key-value pairs. For relationship attributes the value is a list of custom object instance models. System-defined attributes such as "AI Topic and Subtopic", "CX Score rating", "CX Score explanation" and "CX Score reasons" may also be included.',
    jsonSchemaExamples: [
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

export type CustomAttributes = Schema.Schema.Type<typeof CustomAttributesSchema>

export const ConversationFirstContactReplySchema = Schema.NullOr(
  Schema.Struct({
    created_at: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: '',
        jsonSchemaExamples: [1663597223],
      }),
    ),
    type: Schema.optionalKey(
      Schema.String.annotate({ description: '', jsonSchemaExamples: ['conversation'] }),
    ),
    url: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: '',
        jsonSchemaExamples: ['https://developers.intercom.com/'],
      }),
    ),
  }),
).annotate({
  description:
    'An object containing information on the first users message. For a contact initiated message this will represent the users original message.',
})

export type ConversationFirstContactReply = Schema.Schema.Type<
  typeof ConversationFirstContactReplySchema
>

export const SlaAppliedSchema = Schema.NullOr(
  Schema.Struct({
    type: Schema.optionalKey(
      Schema.String.annotate({
        description: 'object type',
        jsonSchemaExamples: ['conversation_sla_summary'],
      }),
    ),
    sla_name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the SLA as given by the teammate when it was created.',
        jsonSchemaExamples: [''],
      }),
    ),
    sla_status: Schema.optionalKey(
      Schema.Literals(['hit', 'missed', 'canceled', 'active']).annotate({
        description:
          'SLA statuses:\n            - `hit`: If there’s at least one hit event in the underlying sla_events table, and no “missed” or “canceled” events for the conversation.\n            - `missed`: If there are any missed sla_events for the conversation and no canceled events. If there’s even a single missed sla event, the status will always be missed. A missed status is not applied when the SLA expires, only the next time a teammate replies.\n            - `active`: An SLA has been applied to a conversation, but has not yet been fulfilled. SLA status is active only if there are no “hit, “missed”, or “canceled” events.',
        jsonSchemaExamples: ['hit'],
      }),
    ),
  }),
).annotate({
  description:
    'The SLA Applied object contains the details for which SLA has been applied to this conversation.\nImportant: if there are any canceled sla_events for the conversation - meaning an SLA has been manually removed from a conversation, the sla_status will always be returned as null.\n',
})

export type SlaApplied = Schema.Schema.Type<typeof SlaAppliedSchema>

export const ConversationResponseTimeSchema = Schema.Struct({
  team_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Id of the assigned team.',
      jsonSchemaExamples: [100],
    }),
  ),
  team_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the assigned Team, null if team does not exist, Unassigned if no team is assigned.',
      jsonSchemaExamples: ['Team One'],
    }),
  ),
  response_time: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'First response time of assigned team in seconds.',
      jsonSchemaExamples: [2310],
    }),
  ),
}).annotate({ description: 'Details of first response time of assigned team in seconds.' })

export type ConversationResponseTime = Schema.Schema.Type<typeof ConversationResponseTimeSchema>

export const ConversationStatisticsSchema = Schema.NullOr(
  Schema.Struct({
    type: Schema.optionalKey(
      Schema.String.annotate({ description: '', jsonSchemaExamples: ['conversation_statistics'] }),
    ),
    time_to_assignment: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Duration until last assignment before first admin reply. In seconds.',
        jsonSchemaExamples: [2310],
      }),
    ),
    time_to_admin_reply: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'Duration until first admin reply. Subtracts out of business hours. In seconds.',
        jsonSchemaExamples: [2310],
      }),
    ),
    time_to_first_close: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'Duration until conversation was closed first time. Subtracts out of business hours. In seconds.',
        jsonSchemaExamples: [2310],
      }),
    ),
    time_to_last_close: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'Duration until conversation was closed last time. Subtracts out of business hours. In seconds.',
        jsonSchemaExamples: [2310],
      }),
    ),
    median_time_to_reply: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'Median based on all admin replies after a contact reply. Subtracts out of business hours. In seconds.',
        jsonSchemaExamples: [2310],
      }),
    ),
    first_contact_reply_at: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Time of first text conversation part from a contact.',
        jsonSchemaExamples: [1663597233],
      }),
    ),
    first_assignment_at: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Time of first assignment after first_contact_reply_at.',
        jsonSchemaExamples: [1663597233],
      }),
    ),
    first_admin_reply_at: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Time of first admin reply after first_contact_reply_at.',
        jsonSchemaExamples: [1663597233],
      }),
    ),
    first_close_at: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Time of first close after first_contact_reply_at.',
        jsonSchemaExamples: [1663597233],
      }),
    ),
    last_assignment_at: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Time of last assignment after first_contact_reply_at.',
        jsonSchemaExamples: [1663597233],
      }),
    ),
    last_assignment_admin_reply_at: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Time of first admin reply since most recent assignment.',
        jsonSchemaExamples: [1663597233],
      }),
    ),
    last_contact_reply_at: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Time of the last conversation part from a contact.',
        jsonSchemaExamples: [1663597233],
      }),
    ),
    last_admin_reply_at: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Time of the last conversation part from an admin.',
        jsonSchemaExamples: [1663597233],
      }),
    ),
    last_close_at: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Time of the last conversation close.',
        jsonSchemaExamples: [1663597233],
      }),
    ),
    last_closed_by_id: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The last admin who closed the conversation. Returns a reference to an Admin object.',
        jsonSchemaExamples: ['c3po'],
      }),
    ),
    count_reopens: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Number of reopens after first_contact_reply_at.',
        jsonSchemaExamples: [1],
      }),
    ),
    count_assignments: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Number of assignments after first_contact_reply_at.',
        jsonSchemaExamples: [1],
      }),
    ),
    count_conversation_parts: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Total number of conversation parts.',
        jsonSchemaExamples: [1],
      }),
    ),
    assigned_team_first_response_time: Schema.optionalKey(
      Schema.Array(ConversationResponseTimeSchema).annotate({
        description: 'An array of conversation response time objects',
      }),
    ),
    assigned_team_first_response_time_in_office_hours: Schema.optionalKey(
      Schema.Array(ConversationResponseTimeSchema).annotate({
        description: 'An array of conversation response time objects within office hours',
      }),
    ),
    handling_time: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Time from conversation assignment to conversation close in seconds.',
        jsonSchemaExamples: [2310],
      }),
    ),
    adjusted_handling_time: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description:
          'Adjusted handling time for conversation in seconds. This is the active handling time excluding idle periods when teammates are not actively working on the conversation.',
        jsonSchemaExamples: [1800],
      }),
    ),
  }),
).annotate({
  description:
    'A Statistics object containing all information required for reporting, with timestamps and calculated metrics.',
})

export type ConversationStatistics = Schema.Schema.Type<typeof ConversationStatisticsSchema>

export const LinkedObjectSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals(['ticket', 'conversation']).annotate({
      description: 'ticket or conversation',
      jsonSchemaExamples: ['ticket'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the linked object',
      jsonSchemaExamples: ['7583'],
    }),
  ),
  category: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['Customer', 'Back-office', 'Tracker'])).annotate({
      description: 'Category of the Linked Ticket Object.',
      jsonSchemaExamples: ['Customer'],
    }),
  ),
}).annotate({ description: 'A linked conversation or ticket.' })

export type LinkedObject = Schema.Schema.Type<typeof LinkedObjectSchema>

export const LinkedObjectListSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('list').annotate({ description: 'Always list.', jsonSchemaExamples: ['list'] }),
  ),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of linked objects.',
      jsonSchemaExamples: [100],
    }),
  ),
  has_more: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not there are more linked objects than returned.',
      jsonSchemaExamples: [false],
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(LinkedObjectSchema).annotate({
      description: 'An array containing the linked conversations and linked tickets.',
    }),
  ),
}).annotate({
  description:
    'An object containing metadata about linked conversations and linked tickets. Up to 1000 can be returned.',
})

export type LinkedObjectList = Schema.Schema.Type<typeof LinkedObjectListSchema>

export const ConversationChannelSchema = Schema.Struct({
  initial: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The channel through which the conversation was originally initiated. Possible values include `messenger`, `zendesk_sunshine`, `zendesk_ticket`, `twitter`, `email`. Returns `null` if channel data is unavailable.',
      jsonSchemaExamples: ['messenger'],
    }),
  ),
  current: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The current channel of the conversation. May differ from `initial` if the conversation was migrated between channels. Returns `null` if channel data is unavailable.',
      jsonSchemaExamples: ['messenger'],
    }),
  ),
}).annotate({
  description:
    'The channel through which a conversation was originally initiated and its current channel.',
})

export type ConversationChannel = Schema.Schema.Type<typeof ConversationChannelSchema>

export const FileAttributeSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['upload'] })),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the file',
      jsonSchemaExamples: ['Screenshot.png'],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The url of the file. This is a temporary URL and will expire after 30 minutes.',
      jsonSchemaExamples: ['https://intercom-attachments-1.com/.../Screenshot.png'],
    }),
  ),
  content_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of file', jsonSchemaExamples: ['image/png'] }),
  ),
  filesize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The size of the file in bytes',
      jsonSchemaExamples: [11308309],
    }),
  ),
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The width of the file in pixels, if applicable',
      jsonSchemaExamples: [3024],
    }),
  ),
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The height of the file in pixels, if applicable',
      jsonSchemaExamples: [1964],
    }),
  ),
}).annotate({ description: 'The value describing a file upload set for a custom attribute' })

export type FileAttribute = Schema.Schema.Type<typeof FileAttributeSchema>

export const ConversationExternalReferenceSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of external system the reference points to. Possible values include `zendesk_ticket`, `zendesk_sunshine_conversation`, `salesforce_case`, `salesforce_in_app_message_conversation`, `freshdesk_ticket`, `freshchat_conversation`, `hubspot_conversation`, `custom_helpdesk_conversation`, `api_conversation`.',
      jsonSchemaExamples: ['zendesk_ticket'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The identifier of the record in the external system. Always serialized as a string, since some external IDs exceed 32-bit integer range.',
      jsonSchemaExamples: ['3633338'],
    }),
  ),
}).annotate({
  description:
    'A reference linking a conversation to a record in an external helpdesk or CRM system, surfaced for Fin Standalone workspaces.',
})

export type ConversationExternalReference = Schema.Schema.Type<
  typeof ConversationExternalReferenceSchema
>

export const ConversationMonitorEvaluationSchema = Schema.Struct({
  monitor_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the monitor that produced this evaluation.',
      jsonSchemaExamples: ['12345'],
    }),
  ),
  monitor_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The name of the monitor at the time of evaluation. Null if the monitor has since been deleted.',
      jsonSchemaExamples: ['Customer complaint handling'],
    }),
  ),
  monitor_type: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The type of the monitor. Null if the monitor has since been deleted.',
      jsonSchemaExamples: ['prompt'],
    }),
  ),
  result: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The evaluation outcome reported by the monitor: `included` (the conversation matches the monitor's criteria), `excluded`, `error` or `awaiting_async_data`.",
      jsonSchemaExamples: ['included'],
    }),
  ),
  explanation: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The reasoning provided by the monitor for its result. May be null if no reasoning was generated.',
      jsonSchemaExamples: ['The customer mentioned wanting a refund without resolution.'],
    }),
  ),
  evaluated_at: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        "The time the monitor evaluated this conversation. Null in the rare case the underlying record's timestamp is not yet set.",
      jsonSchemaExamples: [1719493065],
    }),
  ),
}).annotate({
  description:
    'A QA monitor evaluation of this conversation. Returned in the `monitor_evaluations` array on conversation responses when `include_monitors=true` is passed.',
})

export type ConversationMonitorEvaluation = Schema.Schema.Type<
  typeof ConversationMonitorEvaluationSchema
>

export const ConversationScorecardReviewedTeammateSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals(['ai', 'admin']).annotate({
      description:
        'The kind of reviewee. `ai` if the conversation was handled by Fin or scored without a specific teammate; `admin` if a specific teammate was reviewed.',
      jsonSchemaExamples: ['admin'],
    }),
  ),
  admin_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The id of the admin who was reviewed. Present only when `type` is `admin`.',
      jsonSchemaExamples: ['991267715'],
    }),
  ),
}).annotate({
  description:
    'The teammate (or AI agent) whose handling of the conversation was reviewed by this scorecard.',
})

export type ConversationScorecardReviewedTeammate = Schema.Schema.Type<
  typeof ConversationScorecardReviewedTeammateSchema
>

export const ConversationScorecardReviewerSchema = Schema.NullOr(
  Schema.Struct({
    type: Schema.optionalKey(
      Schema.Literals(['ai', 'admin']).annotate({
        description:
          'The kind of reviewer. `ai` if the review is assigned to Fin; `admin` if it is assigned to a teammate.',
        jsonSchemaExamples: ['admin'],
      }),
    ),
    admin_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The id of the admin the review is assigned to. Present only when `type` is `admin`.',
        jsonSchemaExamples: ['884120017'],
      }),
    ),
  }),
).annotate({
  description:
    'Who the review of this scorecard is assigned to. `ai` when it is assigned to Fin; `admin` when it is assigned to a teammate. Null when no review exists for this scorecard or the review is unassigned.',
})

export type ConversationScorecardReviewer = Schema.Schema.Type<
  typeof ConversationScorecardReviewerSchema
>

export const ConversationScorecardSubmittedBySchema = Schema.NullOr(
  Schema.Struct({
    type: Schema.optionalKey(
      Schema.Literals(['ai', 'admin']).annotate({
        description:
          'The kind of submitter. `ai` if Fin submitted the review; `admin` if a teammate did.',
        jsonSchemaExamples: ['admin'],
      }),
    ),
    admin_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The id of the admin who submitted the review. Present only when `type` is `admin`.',
        jsonSchemaExamples: ['884120017'],
      }),
    ),
  }),
).annotate({
  description:
    'Who last submitted the review of this scorecard, which can differ from the `reviewer` it is assigned to. `ai` when Fin submitted it; `admin` when a teammate did. Null while the review is unreviewed or when no review exists for this scorecard.',
})

export type ConversationScorecardSubmittedBy = Schema.Schema.Type<
  typeof ConversationScorecardSubmittedBySchema
>

export const ConversationScorecardRevisedBySchema = Schema.NullOr(
  Schema.Struct({
    type: Schema.optionalKey(
      Schema.Literals(['ai', 'admin']).annotate({
        description:
          'The kind of reviser. `ai` if Fin changed the review; `admin` if a teammate did.',
        jsonSchemaExamples: ['admin'],
      }),
    ),
    admin_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The id of the admin who last changed the review. Present only when `type` is `admin`.',
        jsonSchemaExamples: ['884120017'],
      }),
    ),
  }),
).annotate({
  description:
    'Who last changed the review of this scorecard after it was submitted. `ai` when Fin made the change; `admin` when a teammate did. Null while the review is unreviewed, when it has not been changed since it was submitted, or when no review exists for this scorecard.',
})

export type ConversationScorecardRevisedBy = Schema.Schema.Type<
  typeof ConversationScorecardRevisedBySchema
>

export const ConversationScorecardNoteAuthorSchema = Schema.NullOr(
  Schema.Struct({
    type: Schema.optionalKey(
      Schema.Literals(['ai', 'admin']).annotate({
        description:
          'The kind of author. `admin` when a teammate wrote the note; `ai` when Fin did.',
        jsonSchemaExamples: ['admin'],
      }),
    ),
    admin_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The id of the admin who wrote the note. Present only when `type` is `admin`.',
        jsonSchemaExamples: ['884120017'],
      }),
    ),
  }),
).annotate({
  description: 'Who wrote the note. Null when the teammate who wrote it has since been deleted.',
})

export type ConversationScorecardNoteAuthor = Schema.Schema.Type<
  typeof ConversationScorecardNoteAuthorSchema
>

export const ConversationScorecardNoteSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the note.', jsonSchemaExamples: ['9001'] }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The time the note was created.',
      jsonSchemaExamples: [1734537900],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The time the note was last edited. Equal to `created_at` when the note has never been edited.',
      jsonSchemaExamples: [1734537900],
    }),
  ),
  author: Schema.optionalKey(ConversationScorecardNoteAuthorSchema),
  body: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The text of the note exactly as the teammate entered it. Plain text; it is not rendered as HTML.',
      jsonSchemaExamples: ['Great empathy in the second reply.'],
    }),
  ),
}).annotate({ description: 'A note a teammate left on the QA review of this scorecard.' })

export type ConversationScorecardNote = Schema.Schema.Type<typeof ConversationScorecardNoteSchema>

export const ConversationScorecardEvaluatorReasonSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: "The name of the reason. Null if the reason's name could not be resolved.",
      jsonSchemaExamples: ['Clear and concise'],
    }),
  ),
}).annotate({ description: "A single structured reason assigned to an evaluator's result." })

export type ConversationScorecardEvaluatorReason = Schema.Schema.Type<
  typeof ConversationScorecardEvaluatorReasonSchema
>

export const ConversationScorecardEvaluatorResultSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "The evaluator's selected value (typically a label such as `pass`, `fail`, or a category identifier).",
      jsonSchemaExamples: ['pass'],
    }),
  ),
  value_label: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The label of the rating option matching `value` (for example `Needs improvement`). Omitted when the label could not be resolved.',
      jsonSchemaExamples: ['Pass'],
    }),
  ),
  source: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The origin of the result (for example, `ai` or `human`).',
      jsonSchemaExamples: ['ai'],
    }),
  ),
  reasoning: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A free-text explanation of the result.',
      jsonSchemaExamples: [
        'The agent acknowledged the issue and resolved it within the same response.',
      ],
    }),
  ),
  reason_ids: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description: 'Identifiers for structured reasons assigned to the result, if any.',
      jsonSchemaExamples: [['101', '102']],
    }),
  ),
  reasons: Schema.optionalKey(
    Schema.Array(ConversationScorecardEvaluatorReasonSchema).annotate({
      description: 'The structured reasons chosen for this result. Omitted when none were chosen.',
      jsonSchemaExamples: [[{ name: 'Clear and concise' }, { name: 'Empathetic tone' }]],
    }),
  ),
  other_text: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Free-text entered by the reviewer to supplement or stand in for the structured `reason_ids` — typically captured when the reviewer selects an "Other" option or adds a custom note. Null when not provided.',
      jsonSchemaExamples: [
        'Agent acknowledged the issue but missed the follow-up question about billing.',
      ],
    }),
  ),
}).annotate({ description: 'The outcome of a single evaluator within a scorecard.' })

export type ConversationScorecardEvaluatorResult = Schema.Schema.Type<
  typeof ConversationScorecardEvaluatorResultSchema
>

export const ConversationScorecardEvaluatorSchema = Schema.Struct({
  evaluator_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the evaluator (criterion) within the scorecard.',
      jsonSchemaExamples: ['54321'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "The name of the evaluator (criterion). Null if the evaluator's name could not be resolved.",
      jsonSchemaExamples: ['Tone of voice'],
    }),
  ),
  result: Schema.optionalKey(
    Schema.NullOr(ConversationScorecardEvaluatorResultSchema).annotate({
      description:
        "The evaluator's result for this conversation. Null if the evaluator was not scored.",
    }),
  ),
}).annotate({
  description: 'A single evaluator within a scorecard, including its result for this conversation.',
})

export type ConversationScorecardEvaluator = Schema.Schema.Type<
  typeof ConversationScorecardEvaluatorSchema
>

export const ConversationScorecardSchema = Schema.Struct({
  scorecard_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the scorecard definition.',
      jsonSchemaExamples: ['67890'],
    }),
  ),
  scorecard_version_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier of the specific scorecard version that produced this result.',
      jsonSchemaExamples: ['67891'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the scorecard.',
      jsonSchemaExamples: ['Standard QA Review'],
    }),
  ),
  scorecard_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of scorecard.',
      jsonSchemaExamples: ['human'],
    }),
  ),
  passed: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Whether the conversation passed the scorecard. Null when the scorecard has not been scored.',
      jsonSchemaExamples: [true],
    }),
  ),
  score: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'The numeric score for the scorecard. Null when the scorecard has not been scored.',
      jsonSchemaExamples: [0.85],
    }),
  ),
  ai_score: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'The numeric score produced by AI evaluation, if applicable. Null when not AI-scored.',
      jsonSchemaExamples: [0.9],
    }),
  ),
  evaluated_at: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        "The time the scorecard was last evaluated. Null in the rare case the underlying record's timestamp is not yet set.",
      jsonSchemaExamples: [1719493065],
    }),
  ),
  reviewed_teammate: Schema.optionalKey(ConversationScorecardReviewedTeammateSchema),
  reviewer: Schema.optionalKey(ConversationScorecardReviewerSchema),
  review_status: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals([
        'unreviewed',
        'submitted',
        'passed_review',
        'needs_fix',
        'wont_fix',
        'fix_complete',
      ]),
    ).annotate({
      description:
        "The status of the review of this scorecard, as shown in the QA reviews list in Intercom. `unreviewed` while the review is waiting for a reviewer's verdict; `submitted` once the review has been submitted; `passed_review`, `needs_fix`, `wont_fix` or `fix_complete` when a teammate set a specific outcome. Null when no review exists for this scorecard.",
      jsonSchemaExamples: ['submitted'],
    }),
  ),
  submitted_by: Schema.optionalKey(ConversationScorecardSubmittedBySchema),
  revised_by: Schema.optionalKey(ConversationScorecardRevisedBySchema),
  notes: Schema.optionalKey(
    Schema.Array(ConversationScorecardNoteSchema).annotate({
      description:
        'The notes teammates left on the QA review linked to this scorecard entry. Empty when the scorecard has no linked review.',
      jsonSchemaExamples: [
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
  evaluators: Schema.optionalKey(
    Schema.Array(ConversationScorecardEvaluatorSchema).annotate({
      description: 'Per-evaluator results within this scorecard.',
    }),
  ),
}).annotate({
  description:
    'A QA scorecard result for this conversation. Returned in the `scorecards` array on conversation responses when `include_scorecards=true` is passed.',
})

export type ConversationScorecard = Schema.Schema.Type<typeof ConversationScorecardSchema>

export const ConversationListItemSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Always conversation.',
      jsonSchemaExamples: ['conversation'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id representing the conversation.',
      jsonSchemaExamples: ['1295'],
    }),
  ),
  title: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The title given to the conversation.',
      jsonSchemaExamples: ['Conversation Title'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The time the conversation was created.',
      jsonSchemaExamples: [1663597223],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The last time the conversation was updated.',
      jsonSchemaExamples: [1663597260],
    }),
  ),
  waiting_since: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'The last time a Contact responded to an Admin. In other words, the time a customer started waiting for a response. Set to null if last reply is from an Admin.',
      jsonSchemaExamples: [1663597260],
    }),
  ),
  snoozed_until: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'If set this is the time in the future when this conversation will be marked as open. i.e. it will be in a snoozed state until this time. i.e. it will be in a snoozed state until this time.',
      jsonSchemaExamples: [1663597260],
    }),
  ),
  open: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether a conversation is open (true) or closed (false).',
      jsonSchemaExamples: [true],
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['open', 'closed', 'snoozed']).annotate({
      description: 'Can be set to "open", "closed" or "snoozed".',
      jsonSchemaExamples: ['open'],
    }),
  ),
  read: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether a conversation has been read.',
      jsonSchemaExamples: [true],
    }),
  ),
  priority: Schema.optionalKey(
    Schema.Literals(['none', 'low', 'medium', 'high', 'urgent']).annotate({
      description:
        'The priority level of the conversation. Returns one of none, low, medium, high, or urgent.',
      jsonSchemaExamples: ['high'],
    }),
  ),
  admin_assignee_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "The id of the admin assigned to the conversation. If it's not assigned to an admin it will return 0.",
      jsonSchemaExamples: [0],
    }),
  ),
  team_assignee_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "The id of the team assigned to the conversation. If it's not assigned to a team it will return 0.",
      jsonSchemaExamples: [5017691],
    }),
  ),
  company: Schema.optionalKey(
    Schema.NullOr(CompanySchema).annotate({
      description: 'The company associated with the conversation.',
    }),
  ),
  tags: Schema.optionalKey(TagsSchema),
  conversation_rating: Schema.optionalKey(ConversationRatingSchema),
  source: Schema.optionalKey(ConversationSourceSchema),
  contacts: Schema.optionalKey(ConversationContactsSchema),
  teammates: Schema.optionalKey(ConversationTeammatesSchema),
  custom_attributes: Schema.optionalKey(CustomAttributesSchema),
  first_contact_reply: Schema.optionalKey(ConversationFirstContactReplySchema),
  sla_applied: Schema.optionalKey(SlaAppliedSchema),
  statistics: Schema.optionalKey(ConversationStatisticsSchema),
  linked_objects: Schema.optionalKey(LinkedObjectListSchema),
  ai_agent_participated: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the AI Agent participated in the conversation.',
      jsonSchemaExamples: [true],
    }),
  ),
  ai_agent: Schema.optionalKey(Schema.NullOr(AiAgentSchema)),
  sales_agent_participated: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the Sales Agent participated in the conversation.',
      jsonSchemaExamples: [false],
    }),
  ),
  sales_agent: Schema.optionalKey(Schema.NullOr(SalesAgentSchema)),
  channel: Schema.optionalKey(
    Schema.NullOr(ConversationChannelSchema).annotate({
      description:
        'The channel through which the conversation was initiated and its current channel.',
    }),
  ),
  topics: Schema.optionalKey(
    Schema.Struct({
      type: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Always `topic.list`.',
          jsonSchemaExamples: ['topic.list'],
        }),
      ),
      topics: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            type: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Always `topic`.',
                jsonSchemaExamples: ['topic'],
              }),
            ),
            id: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The id of the topic.',
                jsonSchemaExamples: [4521],
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The name of the topic.',
                jsonSchemaExamples: ['Billing'],
              }),
            ),
          }),
        ).annotate({ description: 'The topics of the conversation.' }),
      ),
      total_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The number of topics.',
          jsonSchemaExamples: [1],
        }),
      ),
    }).annotate({
      description:
        "The topics of the conversation. An empty object when the workspace doesn't use topics.",
    }),
  ),
  ticket: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        type: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Always `ticket`.',
            jsonSchemaExamples: ['ticket'],
          }),
        ),
        id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: "The id of the ticket's conversation.",
            jsonSchemaExamples: [1295],
          }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The link to the ticket in the inbox.',
            jsonSchemaExamples: ['https://app.intercom.com/a/apps/abcd1234/conversations/1295'],
          }),
        ),
        custom_attributes: Schema.optionalKey(
          Schema.Record(
            Schema.String,
            Schema.Struct({
              value: Schema.optionalKey(
                Schema.Union([
                  Schema.NullOr(Schema.String),
                  Schema.Number,
                  Schema.Boolean,
                  Schema.Array(Schema.Number.check(Schema.isInt())),
                  FileAttributeSchema,
                ]).annotate({ description: 'The value of the attribute.' }),
              ),
              type: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The data type of the attribute.',
                  jsonSchemaExamples: ['string'],
                }),
              ),
            }),
          ).annotate({ description: "The ticket's attributes, keyed by attribute name." }),
        ),
        state: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The current state of the ticket.',
            jsonSchemaExamples: ['submitted'],
          }),
        ),
        ticket_type: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The name of the ticket type.',
            jsonSchemaExamples: ['Bug report'],
          }),
        ),
        ticket_type_description: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The description of the ticket type.',
            jsonSchemaExamples: ['Something is broken'],
          }),
        ),
        ticket_type_emoji: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'The emoji of the ticket type.',
            jsonSchemaExamples: ['🐛'],
          }),
        ),
        ticket_custom_state_admin_label: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: "The label of the ticket's state as teammates see it.",
            jsonSchemaExamples: ['Submitted'],
          }),
        ),
        ticket_custom_state_user_label: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: "The label of the ticket's state as the customer sees it.",
            jsonSchemaExamples: ['Received'],
          }),
        ),
      }),
    ).annotate({
      description:
        'The ticket details when the conversation is a ticket. `null` for any other conversation.',
    }),
  ),
  external_references: Schema.optionalKey(
    Schema.Array(ConversationExternalReferenceSchema).annotate({
      description:
        'References linking this conversation to records in an external helpdesk or CRM system. Populated for Fin Standalone workspaces synced from an external platform; an empty array otherwise. Sorted alphabetically by `type` and capped at 20 entries.',
      jsonSchemaExamples: [
        [
          { type: 'zendesk_ticket', id: '3633338' },
          { type: 'zendesk_sunshine_conversation', id: 'abc-def-uuid' },
        ],
      ],
    }),
  ),
  monitor_evaluations: Schema.optionalKey(
    Schema.Array(ConversationMonitorEvaluationSchema).annotate({
      description:
        'The latest QA monitor evaluation for each monitor that has evaluated this conversation, whatever its result. Only included when `include_monitors=true` is passed as a query parameter.',
    }),
  ),
  scorecards: Schema.optionalKey(
    Schema.Array(ConversationScorecardSchema).annotate({
      description:
        'QA scorecard results for this conversation. Only included when `include_scorecards=true` is passed as a query parameter.',
    }),
  ),
}).annotate({
  description: 'The data returned about your conversations when you list or search them.',
})

export type ConversationListItem = Schema.Schema.Type<typeof ConversationListItemSchema>

export const ConversationPartAuthorSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the author',
      jsonSchemaExamples: ['admin'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the author', jsonSchemaExamples: ['274'] }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The name of the author. `null` if the author is a contact that has since been archived or deleted.',
      jsonSchemaExamples: ['Operator'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
    ).annotate({
      description:
        'The email of the author. `null` if the author is a contact that has since been archived or deleted.',
      jsonSchemaExamples: ['operator+abcd1234@intercom.io'],
    }),
  ),
  from_ai_agent: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If this conversation part was sent by the AI Agent',
      jsonSchemaExamples: [true],
    }),
  ),
  is_ai_answer: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If this conversation part body was generated by the AI Agent',
      jsonSchemaExamples: [false],
    }),
  ),
}).annotate({
  description:
    'The object who initiated the conversation, which can be a Contact, Admin or Team. Bots and campaigns send messages on behalf of Admins or Teams. For Twitter, this will be blank.',
})

export type ConversationPartAuthor = Schema.Schema.Type<typeof ConversationPartAuthorSchema>

export const EmailMessageMetadataSchema = Schema.Struct({
  subject: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The subject of the email',
      jsonSchemaExamples: ['Question about my order'],
    }),
  ),
  email_address_headers: Schema.optionalKey(
    Schema.Array(EmailAddressHeaderSchema).annotate({
      description: 'A list of an email address headers.',
    }),
  ),
  message_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The unique identifier for the email message as specified in the Message-ID header',
      jsonSchemaExamples: ['<CADKw7xrXzqSn8v3mP8K8Q8yZ6K8Q8yZ6@mail.gmail.com>'],
    }),
  ),
}).annotate({ description: 'Contains metadata if the message was sent as an email' })

export type EmailMessageMetadata = Schema.Schema.Type<typeof EmailMessageMetadataSchema>

export const ConversationPartMetadataSchema = Schema.Struct({
  quick_reply_options: Schema.optionalKey(
    Schema.Array(QuickReplyOptionSchema).annotate({
      description:
        'The quick reply options sent by the Admin or bot, presented in this conversation part.',
    }),
  ),
  quick_reply_option_uuid: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The unique identifier for the quick reply option that was clicked by the end user.',
      jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426614174000'],
    }),
  ),
}).annotate({ description: 'Metadata for a conversation part' })

export type ConversationPartMetadata = Schema.Schema.Type<typeof ConversationPartMetadataSchema>

export const ConversationAttributeUpdatedByWorkflowSchema = Schema.Struct({
  workflow: Schema.optionalKey(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Name of the workflow',
          jsonSchemaExamples: ['Workflow 1'],
        }),
      ),
    }),
  ),
  attribute: Schema.optionalKey(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Name of the CDA updated',
          jsonSchemaExamples: ['flight_category'],
        }),
      ),
    }),
  ),
  value: Schema.optionalKey(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Value of the CDA updated',
          jsonSchemaExamples: ['vip_status'],
        }),
      ),
    }),
  ),
}).annotate({
  description:
    'Contains details about the workflow that was triggered and any Custom Data Attributes (CDAs) that were modified during the workflow execution for conversation part type <code>conversation_attribute_updated_by_workflow</code>.',
})

export type ConversationAttributeUpdatedByWorkflow = Schema.Schema.Type<
  typeof ConversationAttributeUpdatedByWorkflowSchema
>

export const ConversationAttributeUpdatedByAdminSchema = Schema.Struct({
  attribute: Schema.optionalKey(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Name of the CDA updated',
          jsonSchemaExamples: ['jira_issue_key'],
        }),
      ),
    }),
  ),
  value: Schema.optionalKey(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Current value of the CDA updated',
          jsonSchemaExamples: ['PROJ-007'],
        }),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Previous value of the CDA',
          jsonSchemaExamples: ['PROJ-006'],
        }),
      ),
    }),
  ),
}).annotate({
  description:
    'Contains details about Custom Data Attributes (CDAs) that were modified by an admin (operator) for conversation part type <code>conversation_attribute_updated_by_admin</code>.',
})

export type ConversationAttributeUpdatedByAdmin = Schema.Schema.Type<
  typeof ConversationAttributeUpdatedByAdminSchema
>

export const ConversationAttributeUpdatedByUserSchema = Schema.Struct({
  attribute: Schema.optionalKey(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Name of the CDA updated',
          jsonSchemaExamples: ['Priority'],
        }),
      ),
    }),
  ),
  value: Schema.optionalKey(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Current value of the CDA updated',
          jsonSchemaExamples: ['High'],
        }),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Previous value of the CDA (null for older events)',
          jsonSchemaExamples: ['Medium'],
        }),
      ),
    }),
  ),
}).annotate({
  description:
    'Contains details about Custom Data Attributes (CDAs) that were modified by a user for conversation part type <code>conversation_attribute_updated_by_user</code>.',
})

export type ConversationAttributeUpdatedByUser = Schema.Schema.Type<
  typeof ConversationAttributeUpdatedByUserSchema
>

export const CustomActionStartedSchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Name of the action',
          jsonSchemaExamples: ['Jira Create Issue'],
        }),
      ),
    }),
  ),
}).annotate({
  description:
    'Contains details about name of the action that was initiated for conversation part type <code>custom_action_started</code>.',
})

export type CustomActionStarted = Schema.Schema.Type<typeof CustomActionStartedSchema>

export const CustomActionFinishedSchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Name of the action',
          jsonSchemaExamples: ['Jira Create Issue'],
        }),
      ),
      result: Schema.optionalKey(
        Schema.Literals(['success', 'failed']).annotate({
          description: 'Status of the action',
          jsonSchemaExamples: ['success'],
        }),
      ),
    }),
  ),
}).annotate({
  description:
    'Contains details about final status of the completed action for conversation part type <code>custom_action_finished</code>.',
})

export type CustomActionFinished = Schema.Schema.Type<typeof CustomActionFinishedSchema>

export const OperatorWorkflowEventSchema = Schema.Struct({
  workflow: Schema.optionalKey(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The name of the workflow',
          jsonSchemaExamples: ['Custom Bot 1'],
        }),
      ),
    }),
  ),
  event: Schema.optionalKey(
    Schema.Struct({
      type: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Type of the workflow event initiated',
          jsonSchemaExamples: ['wait_finished'],
        }),
      ),
      result: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Result of the workflow event',
          jsonSchemaExamples: ['Finsihed waiting'],
        }),
      ),
    }),
  ),
}).annotate({
  description:
    'Contains details about name of the workflow for conversation part type <code>operator_workflow_event</code>.',
})

export type OperatorWorkflowEvent = Schema.Schema.Type<typeof OperatorWorkflowEventSchema>

export const CallSummarySchema = Schema.Struct({
  call_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the call the summary describes',
      jsonSchemaExamples: ['3822007689'],
    }),
  ),
}).annotate({
  description:
    'Contains the id of the call the summary describes, for conversation part type <code>call_summary</code>. A conversation can contain several calls, and therefore several call summaries, so this identifies which call each summary belongs to. The id matches the <code>id</code> returned by the Calls API and by the <code>call.started</code>, <code>call.ended</code>, <code>call.recording_available</code> and <code>call.transcription_available</code> webhook topics.',
})

export type CallSummary = Schema.Schema.Type<typeof CallSummarySchema>

export const AiAgentEventOtpEmailVerificationFailedSchema = Schema.Struct({
  event: Schema.optionalKey(
    Schema.Struct({
      type: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The event type',
          jsonSchemaExamples: ['otp_email_verification_failed'],
        }),
      ),
      value: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A readable label for the event',
          jsonSchemaExamples: ['OTP email verification failed'],
        }),
      ),
      data: Schema.optionalKey(
        Schema.Struct({
          otp_email_verification_failed: Schema.optionalKey(
            Schema.Struct({
              reason: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Why the one-time passcode email could not verify the contact. Treat this as a free-form string and fall back to <code>value</code> for a reason you do not recognise. <code>no_email</code> means the contact has no email address on record.',
                  jsonSchemaExamples: ['no_email'],
                }),
              ),
            }).annotate({
              description: 'Details of the failed verification',
              jsonSchemaExamples: [{ reason: 'no_email' }],
            }),
          ),
        }).annotate({
          description:
            'Data recorded with the event. Empty when the failure was recorded without a reason.',
          jsonSchemaExamples: [{ otp_email_verification_failed: { reason: 'no_email' } }],
        }),
      ),
    }).annotate({
      description: 'The event the part records',
      jsonSchemaExamples: [
        {
          type: 'otp_email_verification_failed',
          value: 'OTP email verification failed',
          data: { otp_email_verification_failed: { reason: 'no_email' } },
        },
      ],
    }),
  ),
}).annotate({
  description:
    'Contains the reason Fin could not verify a contact by one-time passcode email, for conversation part type <code>ai_agent_event</code> when the event type is <code>otp_email_verification_failed</code>. Other <code>ai_agent_event</code> event types are not described here.',
})

export type AiAgentEventOtpEmailVerificationFailed = Schema.Schema.Type<
  typeof AiAgentEventOtpEmailVerificationFailedSchema
>

export const EventDetailsSchema = Schema.Union([
  ConversationAttributeUpdatedByWorkflowSchema,
  ConversationAttributeUpdatedByAdminSchema,
  ConversationAttributeUpdatedByUserSchema,
  CustomActionStartedSchema,
  CustomActionFinishedSchema,
  OperatorWorkflowEventSchema,
  CallSummarySchema,
  AiAgentEventOtpEmailVerificationFailedSchema,
])

export type EventDetails = Schema.Schema.Type<typeof EventDetailsSchema>

export const ConversationPartSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Always conversation_part',
      jsonSchemaExamples: ['conversation_part'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id representing the conversation part.',
      jsonSchemaExamples: ['3'],
    }),
  ),
  part_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of conversation part.',
      jsonSchemaExamples: ['comment'],
    }),
  ),
  body: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The message body, which may contain HTML. For Twitter, this will show a generic message regarding why the body is obscured. In webhook payloads for API version 2.15+, this field returns plain text.',
      jsonSchemaExamples: ['<p>Okay!</p>'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The time the conversation part was created.',
      jsonSchemaExamples: [1663597223],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The last time the conversation part was updated.',
      jsonSchemaExamples: [1663597260],
    }),
  ),
  notified_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The time the user was notified with the conversation part.',
      jsonSchemaExamples: [1663597260],
    }),
  ),
  assigned_to: Schema.optionalKey(
    Schema.NullOr(ReferenceSchema).annotate({
      description:
        'The assignee this conversation_part assigned the conversation to, as a reference whose `type` is `admin`, `team` or `bot`. When the part unassigned the conversation, `type` is `nobody_admin` and `id` is `null`. Null when the part did not change the assignment, or when the assignee has since been deleted.',
    }),
  ),
  admin_assignee_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'The id of the teammate that this conversation_part assigned the conversation to, or 0 if the part removed the teammate. Null or absent when the part did not change the teammate, including an unassignment that did not name which assignee it cleared. A bot is reported here, because assignment treats anything that is not a team as a teammate.',
      jsonSchemaExamples: [991267715],
    }),
  ),
  team_assignee_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'The id of the team that this conversation_part assigned the conversation to, or 0 if the part removed the team. Null or absent when the part did not change the team, including an unassignment that did not name which assignee it cleared. A part can assign a team and a teammate at the same time, for example when the team uses Round Robin distribution and the teammate is resolved inline. In that case assigned_to reports only the teammate, and these two fields report each assignee separately.',
      jsonSchemaExamples: [5017691],
    }),
  ),
  author: Schema.optionalKey(ConversationPartAuthorSchema),
  attachments: Schema.optionalKey(
    Schema.Array(PartAttachmentSchema).annotate({
      description: 'A list of attachments for the part.',
    }),
  ),
  external_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The external id of the conversation part',
      jsonSchemaExamples: ['abcd1234'],
    }),
  ),
  redacted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not the conversation part has been redacted.',
      jsonSchemaExamples: [false],
    }),
  ),
  email_message_metadata: Schema.optionalKey(Schema.NullOr(EmailMessageMetadataSchema)),
  metadata: Schema.optionalKey(Schema.NullOr(ConversationPartMetadataSchema)),
  state: Schema.optionalKey(
    Schema.Literals(['open', 'closed', 'snoozed']).annotate({
      description:
        'Indicates the current state of conversation when the conversation part was created.',
      jsonSchemaExamples: ['open'],
    }),
  ),
  tags: Schema.optionalKey(
    Schema.NullOr(Schema.Array(TagBasicSchema)).annotate({
      description: 'A list of tags objects associated with the conversation part.',
    }),
  ),
  event_details: Schema.optionalKey(Schema.NullOr(EventDetailsSchema)),
  app_package_code: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The app package code if this part was created via API. null if the part was not created via API.',
      jsonSchemaExamples: ['test-integration'],
    }),
  ),
  translations: Schema.optionalKey(
    Schema.NullOr(
      Schema.StructWithRest(
        Schema.Struct({
          original: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The locale code identifying the language the reply was originally written in.',
              jsonSchemaExamples: ['en'],
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.entries(input).every(
            ([key, value]) =>
              ['original'].includes(key) || Schema.is(Schema.toEncoded(Schema.String))(value),
          ),
        ),
      ),
    ).annotate({
      description:
        'A map of the reply text keyed by locale code. Backs the `conversation.admin.replied.translated` webhook topic. `original` holds the locale code the reply was written in, when it is known; every other key holds the reply translated into that locale.',
      jsonSchemaExamples: [{ original: 'en', en: '<p>Hello</p>', fr: '<p>Bonjour</p>' }],
    }),
  ),
}).annotate({ description: 'A Conversation Part represents a message in the conversation.' })

export type ConversationPart = Schema.Schema.Type<typeof ConversationPartSchema>

export const ConversationPartsSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('conversation_part.list').annotate({
      description: '',
      jsonSchemaExamples: ['conversation_part.list'],
    }),
  ),
  conversation_parts: Schema.optionalKey(
    Schema.Array(ConversationPartSchema).annotate({
      description:
        'A list of Conversation Part objects for each part message in the conversation. This is only returned when Retrieving a Conversation, and ignored when Listing all Conversations. There is a limit of 500 parts.',
    }),
  ),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '', jsonSchemaExamples: [1] }),
  ),
}).annotate({
  description:
    'A list of Conversation Part objects for each part message in the conversation. This is only returned when Retrieving a Conversation, and ignored when Listing all Conversations. There is a limit of 500 parts.',
})

export type ConversationParts = Schema.Schema.Type<typeof ConversationPartsSchema>

export const ConversationSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Always conversation.',
      jsonSchemaExamples: ['conversation'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id representing the conversation.',
      jsonSchemaExamples: ['1295'],
    }),
  ),
  title: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The title given to the conversation.',
      jsonSchemaExamples: ['Conversation Title'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The time the conversation was created.',
      jsonSchemaExamples: [1663597223],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The last time the conversation was updated.',
      jsonSchemaExamples: [1663597260],
    }),
  ),
  waiting_since: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'The last time a Contact responded to an Admin. In other words, the time a customer started waiting for a response. Set to null if last reply is from an Admin.',
      jsonSchemaExamples: [1663597260],
    }),
  ),
  snoozed_until: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'If set this is the time in the future when this conversation will be marked as open. i.e. it will be in a snoozed state until this time. i.e. it will be in a snoozed state until this time.',
      jsonSchemaExamples: [1663597260],
    }),
  ),
  open: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether a conversation is open (true) or closed (false).',
      jsonSchemaExamples: [true],
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['open', 'closed', 'snoozed']).annotate({
      description: 'Can be set to "open", "closed" or "snoozed".',
      jsonSchemaExamples: ['open'],
    }),
  ),
  read: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether a conversation has been read.',
      jsonSchemaExamples: [true],
    }),
  ),
  priority: Schema.optionalKey(
    Schema.Literals(['none', 'low', 'medium', 'high', 'urgent']).annotate({
      description:
        'The priority level of the conversation. Returns one of none, low, medium, high, or urgent.',
      jsonSchemaExamples: ['high'],
    }),
  ),
  admin_assignee_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "The id of the admin assigned to the conversation. If it's not assigned to an admin it will return 0.",
      jsonSchemaExamples: [0],
    }),
  ),
  team_assignee_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "The id of the team assigned to the conversation. If it's not assigned to a team it will return 0.",
      jsonSchemaExamples: [5017691],
    }),
  ),
  company: Schema.optionalKey(
    Schema.NullOr(CompanySchema).annotate({
      description: 'The company associated with the conversation.',
    }),
  ),
  tags: Schema.optionalKey(TagsSchema),
  conversation_rating: Schema.optionalKey(ConversationRatingSchema),
  source: Schema.optionalKey(ConversationSourceSchema),
  contacts: Schema.optionalKey(ConversationContactsSchema),
  teammates: Schema.optionalKey(ConversationTeammatesSchema),
  custom_attributes: Schema.optionalKey(CustomAttributesSchema),
  first_contact_reply: Schema.optionalKey(ConversationFirstContactReplySchema),
  sla_applied: Schema.optionalKey(SlaAppliedSchema),
  statistics: Schema.optionalKey(ConversationStatisticsSchema),
  conversation_parts: Schema.optionalKey(ConversationPartsSchema),
  linked_objects: Schema.optionalKey(LinkedObjectListSchema),
  ai_agent_participated: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the AI Agent participated in the conversation.',
      jsonSchemaExamples: [true],
    }),
  ),
  ai_agent: Schema.optionalKey(Schema.NullOr(AiAgentSchema)),
  sales_agent_participated: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the Sales Agent participated in the conversation.',
      jsonSchemaExamples: [false],
    }),
  ),
  sales_agent: Schema.optionalKey(Schema.NullOr(SalesAgentSchema)),
  channel: Schema.optionalKey(
    Schema.NullOr(ConversationChannelSchema).annotate({
      description:
        'The channel through which the conversation was initiated and its current channel.',
    }),
  ),
  external_references: Schema.optionalKey(
    Schema.Array(ConversationExternalReferenceSchema).annotate({
      description:
        'References linking this conversation to records in an external helpdesk or CRM system. Populated for Fin Standalone workspaces synced from an external platform; an empty array otherwise. Sorted alphabetically by `type` and capped at 20 entries.',
      jsonSchemaExamples: [
        [
          { type: 'zendesk_ticket', id: '3633338' },
          { type: 'zendesk_sunshine_conversation', id: 'abc-def-uuid' },
        ],
      ],
    }),
  ),
  monitor_evaluations: Schema.optionalKey(
    Schema.Array(ConversationMonitorEvaluationSchema).annotate({
      description:
        'The latest QA monitor evaluation for each monitor that has evaluated this conversation, whatever its result. Only included when `include_monitors=true` is passed as a query parameter.',
    }),
  ),
  scorecards: Schema.optionalKey(
    Schema.Array(ConversationScorecardSchema).annotate({
      description:
        'QA scorecard results for this conversation. Only included when `include_scorecards=true` is passed as a query parameter.',
    }),
  ),
}).annotate({
  description:
    'Conversations are how you can communicate with users in Intercom. They are created when a contact replies to an outbound message, or when one admin directly sends a message to a single contact.',
})

export type Conversation = Schema.Schema.Type<typeof ConversationSchema>

export const ConversationDeletedSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the conversation.',
      jsonSchemaExamples: ['5ba682d23d7cf92bef87bfd4'],
    }),
  ),
  object: Schema.optionalKey(
    Schema.Literals(['conversation', 'ticket']).annotate({
      description: '`conversation`, or `ticket` when the deleted item is a ticket.',
      jsonSchemaExamples: ['conversation'],
    }),
  ),
  deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the conversation is deleted or not.',
      jsonSchemaExamples: [true],
    }),
  ),
}).annotate({ description: 'deleted conversation object' })

export type ConversationDeleted = Schema.Schema.Type<typeof ConversationDeletedSchema>

export const DeletedConversationItemSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: "String representing the object's type. Always has the value `conversation`.",
      jsonSchemaExamples: ['conversation'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the deleted conversation.',
      jsonSchemaExamples: ['512'],
    }),
  ),
  metrics_retained: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether reporting metrics are retained for this conversation ID',
      jsonSchemaExamples: [true],
    }),
  ),
  deleted_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The time when the conversation was deleted.',
      jsonSchemaExamples: [1734537745],
    }),
  ),
}).annotate({
  description:
    'A deleted conversation record containing its ID, metrics retained status and deletion timestamp.',
})

export type DeletedConversationItem = Schema.Schema.Type<typeof DeletedConversationItemSchema>

export const CreateConversationStreamTokenRequestSchema = Schema.Struct({
  external_id: Schema.String.annotate({
    description: 'The external ID of the contact to issue a token for.',
    jsonSchemaExamples: ['contact-1234'],
  }),
})

export type CreateConversationStreamTokenRequest = Schema.Schema.Type<
  typeof CreateConversationStreamTokenRequestSchema
>

export const ConversationStreamTokenSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('conversation_stream_token').annotate({
      description:
        "String representing the object's type. Always has the value `conversation_stream_token`.",
      jsonSchemaExamples: ['conversation_stream_token'],
    }),
  ),
  expires_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The time the token expires, as a UNIX timestamp.',
      jsonSchemaExamples: [1731241200],
    }),
  ),
  stream: Schema.optionalKey(
    Schema.Struct({
      provider: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The realtime provider that delivers the stream.',
          jsonSchemaExamples: ['ably'],
        }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The host to connect to.',
          jsonSchemaExamples: ['main.realtime.ably.net'],
        }),
      ),
      channel: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The channel to subscribe to.',
          jsonSchemaExamples: ['conversation_stream:abc123:6710a1b2c3d4e5f6a7b8c9d0'],
        }),
      ),
      token: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The token to connect with.',
          jsonSchemaExamples: ['<stream token>'],
        }),
      ),
    }).annotate({ description: 'What the client needs to connect to the stream.' }),
  ),
  links: Schema.optionalKey(
    Schema.Struct({
      self: Schema.optionalKey(
        Schema.Struct({
          href: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The URL to request.',
              jsonSchemaExamples: ['https://api.intercom.io/conversations/stream/token'],
            }),
          ),
          method: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The HTTP method to use.',
              jsonSchemaExamples: ['POST'],
            }),
          ),
        }).annotate({ description: 'The request that issues a new token for the contact.' }),
      ),
      revoke: Schema.optionalKey(
        Schema.Struct({
          href: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The URL to request.',
              jsonSchemaExamples: [
                'https://api.intercom.io/conversations/stream/token?external_id=contact-1234',
              ],
            }),
          ),
          method: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The HTTP method to use.',
              jsonSchemaExamples: ['DELETE'],
            }),
          ),
        }).annotate({
          description: 'The request that revokes every active token for the contact.',
        }),
      ),
    }).annotate({ description: 'The requests you can make with this token.' }),
  ),
}).annotate({
  description:
    "A token that lets a contact's client subscribe to a realtime stream of their conversation events.",
})

export type ConversationStreamToken = Schema.Schema.Type<typeof ConversationStreamTokenSchema>

export const DeletedConversationListSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "String representing the object's type. Always has the value `conversations.list`.",
      jsonSchemaExamples: ['conversations.list'],
    }),
  ),
  conversations: Schema.optionalKey(
    Schema.Array(DeletedConversationItemSchema).annotate({
      description: 'The list of deleted conversation IDs.',
    }),
  ),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of items available.',
      jsonSchemaExamples: [10],
    }),
  ),
  pages: Schema.optionalKey(PagesLinkSchema),
}).annotate({ description: 'A paginated list of deleted conversation IDs.' })

export type DeletedConversationList = Schema.Schema.Type<typeof DeletedConversationListSchema>

export const ConversationListSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('conversation.list').annotate({
      description: 'Always conversation.list',
      jsonSchemaExamples: ['conversation.list'],
    }),
  ),
  conversations: Schema.optionalKey(
    Schema.Array(ConversationListItemSchema).annotate({
      description: 'The list of conversation objects',
    }),
  ),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'A count of the total number of objects.',
      jsonSchemaExamples: [12345],
    }),
  ),
  pages: Schema.optionalKey(CursorPagesSchema),
}).annotate({
  description:
    'Conversations are how you can communicate with users in Intercom. They are created when a contact replies to an outbound message, or when one admin directly sends a message to a single contact.',
})

export type ConversationList = Schema.Schema.Type<typeof ConversationListSchema>

export const RateConversationRequestSchema = Schema.Struct({
  intercom_user_id: Schema.String.annotate({
    description: 'The unique identifier for the contact the rating request was sent to.',
    jsonSchemaExamples: ['6541f0a2c3d4e5f607182930'],
  }),
  rating: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(5),
  ).annotate({ description: 'The rating, from 1 to 5.', jsonSchemaExamples: [4] }),
  remark: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Free text from the contact to go with the rating.',
      jsonSchemaExamples: ['Fast and friendly'],
    }),
  ),
})

export type RateConversationRequest = Schema.Schema.Type<typeof RateConversationRequestSchema>

export const RatedConversationSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('conversation_rating').annotate({
      description:
        "String representing the object's type. Always has the value `conversation_rating`.",
      jsonSchemaExamples: ['conversation_rating'],
    }),
  ),
  conversation_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the conversation.',
      jsonSchemaExamples: ['215471234567890'],
    }),
  ),
  rating: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The rating, from 1 to 5.',
      jsonSchemaExamples: [4],
    }),
  ),
  remark: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The free text left with the rating.',
      jsonSchemaExamples: ['Fast and friendly'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The time the rating request was created, as a UNIX timestamp.',
      jsonSchemaExamples: [1793664000],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The time the rating or remark last changed, as a UNIX timestamp.',
      jsonSchemaExamples: [1793664120],
    }),
  ),
  customer: Schema.optionalKey(
    Schema.Struct({
      type: Schema.optionalKey(
        Schema.Literals(['user', 'lead', 'visitor']).annotate({
          description: 'The type of contact.',
          jsonSchemaExamples: ['user'],
        }),
      ),
      id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The unique identifier for the contact.',
          jsonSchemaExamples: ['6541f0a2c3d4e5f607182930'],
        }),
      ),
    }).annotate({ description: 'The contact who answered.' }),
  ),
  teammate: Schema.optionalKey(
    Schema.Struct({
      type: Schema.optionalKey(
        Schema.Literals(['admin', 'bot', 'workflow']).annotate({
          description: '`admin` for a teammate, `bot` for Fin, or `workflow` for a workflow.',
          jsonSchemaExamples: ['admin'],
        }),
      ),
      id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The unique identifier for the teammate, Fin or workflow. For a deleted workflow, this is the identifier recorded with the rating.',
          jsonSchemaExamples: ['12345'],
        }),
      ),
    }).annotate({ description: 'Who was rated.' }),
  ),
}).annotate({ description: 'The CSAT rating recorded on a conversation.' })

export type RatedConversation = Schema.Schema.Type<typeof RatedConversationSchema>

export const TicketRequestCustomAttributesSchema = Schema.Record(
  Schema.String,
  Schema.Union([
    Schema.NullOr(Schema.String),
    Schema.Number,
    Schema.Boolean,
    Schema.Array(Schema.Number.check(Schema.isInt())),
    Schema.Array(Schema.String),
  ]),
).annotate({
  description:
    'The attributes set on the ticket. When setting the default title and description attributes, the attribute keys that should be used are `_default_title_` and `_default_description_`. When setting ticket type attributes of the list attribute type, the key should be the attribute name and the value of the attribute should be the list item id, obtainable by [listing the ticket type](ref:get_ticket-types). For example, if the ticket type has an attribute called `priority` of type `list`, the key should be `priority` and the value of the attribute should be the guid of the list item (e.g. `de1825a0-0164-4070-8ca6-13e22462fa7e`). For a `files` attribute, pass an array of upload ids; for a `relationship` attribute, pass an array of related object ids as strings.',
  jsonSchemaExamples: [
    { _default_title_: 'Found a bug', _default_description_: 'The button is not working' },
  ],
})

export type TicketRequestCustomAttributes = Schema.Schema.Type<
  typeof TicketRequestCustomAttributesSchema
>

export const ConvertConversationToTicketRequestSchema = Schema.Struct({
  ticket_type_id: Schema.String.annotate({
    description: 'The ID of the type of ticket you want to convert the conversation to',
    jsonSchemaExamples: ['1234'],
  }),
  ticket_state_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the ticket state associated with the ticket type.',
    }),
  ),
  attributes: Schema.optionalKey(TicketRequestCustomAttributesSchema),
}).annotate({ description: 'You can convert a Conversation to a Ticket' })

export type ConvertConversationToTicketRequest = Schema.Schema.Type<
  typeof ConvertConversationToTicketRequestSchema
>

export const ConvertVisitorRequestSchema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'Represents the role of the Contact model. Accepts `lead` or `user`.',
    jsonSchemaExamples: ['user'],
  }),
  user: Schema.optionalKey(
    Schema.Union([Schema.Unknown, Schema.Unknown, Schema.Unknown]).annotate({
      description:
        'The unique identifiers retained after converting or merging. Required when `type` is `user`; not read when `type` is `lead`.',
    }),
  ),
  visitor: Schema.Union([Schema.Unknown, Schema.Unknown]).annotate({
    description:
      'The unique identifiers to convert a single Visitor. One of `id` or `user_id` is required; an `email` on its own does not identify a visitor.',
  }),
}).annotate({ description: 'You can merge a Visitor to a Contact of role type lead or user.' })

export type ConvertVisitorRequest = Schema.Schema.Type<typeof ConvertVisitorRequestSchema>

export const CreateAudienceRequestSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'The name of the audience.',
    jsonSchemaExamples: ['VIP Customers'],
  }),
  predicates: Schema.optionalKey(
    Schema.Array(PredicateSchema).annotate({
      description: 'The predicates that define which contacts belong to the audience.',
      jsonSchemaExamples: [
        [{ attribute: 'company.name', type: 'string', comparison: 'contains', value: 'Acme' }],
      ],
    }),
  ),
  role_predicates: Schema.optionalKey(
    Schema.Array(PredicateSchema).annotate({
      description:
        'Role-based predicates that further filter audience membership by contact role. Defaults to all three contact roles when omitted.',
      jsonSchemaExamples: [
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
}).annotate({ description: 'The request payload for creating an audience.' })

export type CreateAudienceRequest = Schema.Schema.Type<typeof CreateAudienceRequestSchema>

export const CreateArticleRequestSchema = Schema.NullOr(
  Schema.Struct({
    title: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The title of the article. For multilingual articles, this will be the title of the default language's content. Required unless a title is provided in `translated_content` under the workspace's default Help Center locale.",
        jsonSchemaExamples: ['Thanks for everything'],
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The description of the article. For multilingual articles, this will be the description of the default language's content.",
        jsonSchemaExamples: ['Description of the Article'],
      }),
    ),
    body: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The content of the article in HTML. For multilingual articles, this will be the body of the default language's content. Mutually exclusive with `body_markdown`.",
        jsonSchemaExamples: ['<p>This is the body in html</p>'],
      }),
    ),
    body_markdown: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The content of the article in markdown. For multilingual articles, this will be the body of the default language's content. An alternative to `body` — you can provide content as markdown instead of HTML. Mutually exclusive with `body`.",
        jsonSchemaExamples: ['# Hello\n\nA paragraph with **bold** text.\n'],
      }),
    ),
    author_id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          "The id of the author of the article. For multilingual articles, this will be the id of the author of the default language's content. Must be a teammate on the help center's workspace. Required unless an `author_id` is provided in `translated_content` under the workspace's default Help Center locale.",
        jsonSchemaExamples: [1295],
      }),
    ),
    state: Schema.optionalKey(
      Schema.Literals(['published', 'draft']).annotate({
        description:
          "Whether the article will be `published` or will be a `draft`. Defaults to draft. For multilingual articles, this will be the state of the default language's content.",
        jsonSchemaExamples: ['draft'],
      }),
    ),
    parent_id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          "The id of the article's parent collection or section. An article without this field stands alone.",
        jsonSchemaExamples: [18],
      }),
    ),
    parent_ids: Schema.optionalKey(
      Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
        description:
          'The ids of the parent collections to place this article in. Send an empty array to leave the article without a collection. When provided, this takes precedence over `parent_id`.',
        jsonSchemaExamples: [[18, 19]],
      }),
    ),
    locale: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The locale of the article's default content, for example `en`. Defaults to the locale of the help center that the parent collection belongs to when `parent_id` is sent, and otherwise to the default Help Center locale. Must be a locale supported by the workspace's Help Center.",
        jsonSchemaExamples: ['en'],
      }),
    ),
    translated_content: Schema.optionalKey(
      ArticleTranslatedContentSchema.annotate({
        description:
          "Content for other locales, keyed by locale code. Content for the article's default locale can also be given here instead of at the top level. If it is given in both places, the values must match.",
      }),
    ),
    folder_id: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description:
          'The ID of the folder to place this article in, or null to leave it without a folder.',
        jsonSchemaExamples: [6],
      }),
    ),
    audience_ids: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt()))).annotate({
        description:
          'The list of audience IDs to assign to this article for Fin AI Agent targeting. Sending a top-level `audience_ids` broadcasts the same set to every locale. For per-locale targeting, use `translated_content.<locale>.audience_ids` instead. Sending both top-level and per-locale in the same request causes top-level to win. Unknown audience IDs return a 404 error. No partial commit occurs.',
        jsonSchemaExamples: [[1, 2]],
      }),
    ),
    ai_chatbot_availability: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether the article should be available for AI Chatbot (Fin). For multilingual articles, this sets the default language's availability.",
        jsonSchemaExamples: [true],
      }),
    ),
    ai_copilot_availability: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether the article should be available for AI Copilot. For multilingual articles, this sets the default language's availability.",
        jsonSchemaExamples: [true],
      }),
    ),
    ai_sales_agent_availability: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether the article should be available for AI Sales Agent. For multilingual articles, this sets the default language's availability.",
        jsonSchemaExamples: [true],
      }),
    ),
    scheduled_publish_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          'ISO 8601 timestamp at which to schedule a future publish of the article. When set together with `state: "published"`, the article is scheduled instead of published immediately. Setting `null` cancels a pending publish schedule. Timestamps in the past or equal to the current time are rejected with 400 `parameter_invalid` — the value must be strictly in the future. Combining with `state: "draft"` returns 400 `parameter_invalid`. Sending in the same request as `scheduled_unpublish_at` returns 400 — only one pending schedule per article. Empty string returns 400 `parameter_invalid`.',
        jsonSchemaExamples: ['2026-12-31T09:00:00Z'],
      }),
    ),
    scheduled_unpublish_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          'ISO 8601 timestamp at which to schedule a future unpublish of the article. The same request must also publish the article (`state: "published"`), otherwise it returns 400 `parameter_invalid`. The value must be strictly in the future; timestamps in the past or equal to the current time are rejected with 400 `parameter_invalid`. Setting `null` cancels a pending unpublish schedule. Sending in the same request as `scheduled_publish_at` returns 400 — only one pending schedule per article. Empty string returns 400 `parameter_invalid`.',
        jsonSchemaExamples: ['2026-12-31T17:00:00Z'],
      }),
    ),
  }),
).annotate({ description: 'You can create an Article' })

export type CreateArticleRequest = Schema.Schema.Type<typeof CreateArticleRequestSchema>

export const CreateInternalArticleRequestSchema = Schema.NullOr(
  Schema.Struct({
    title: Schema.String.annotate({
      description: 'The title of the article.',
      jsonSchemaExamples: ['Thanks for everything'],
    }),
    body: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The content of the article in HTML. Mutually exclusive with `body_markdown`.',
        jsonSchemaExamples: ['<p>This is the body in html</p>'],
      }),
    ),
    body_markdown: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The content of the article in markdown. An alternative to `body` — you can provide content as markdown instead of HTML. Mutually exclusive with `body` and `json_blocks`.',
        jsonSchemaExamples: ['# Internal Guide\n\nSome instructions.\n'],
      }),
    ),
    json_blocks: Schema.optionalKey(
      Schema.Array(Schema.Struct({})).annotate({
        description:
          'The content of the article as a list of content blocks. Used only when `body` is not provided. Cannot be combined with `body_markdown`.',
      }),
    ),
    locale: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The locale of the article. Defaults to `en`.',
        jsonSchemaExamples: ['en'],
      }),
    ),
    author_id: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the author of the article.',
      jsonSchemaExamples: [1295],
    }),
    owner_id: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the owner of the article.',
      jsonSchemaExamples: [1295],
    }),
    folder_id: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description:
          'The ID of the folder to place this article in. Pass `null` to leave it without a folder.',
        jsonSchemaExamples: [6],
      }),
    ),
    audience_ids: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt()))).annotate({
        description:
          'The list of audience IDs to target this internal article to for Fin AI Agent. Pass an empty array or omit the field for no audience targeting. Unknown audience IDs return a `404` error with no partial commit.',
        jsonSchemaExamples: [[1, 2]],
      }),
    ),
    ai_chatbot_availability: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description:
        'Whether the internal article should be available for AI Chatbot (Fin). Defaults to false.',
      jsonSchemaExamples: [true],
    }),
    ai_copilot_availability: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description:
        'Whether the internal article should be available for AI Copilot. Defaults to false.',
      jsonSchemaExamples: [true],
    }),
    ai_sales_agent_availability: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description:
        'Whether the internal article should be available for AI Sales Agent. Defaults to false.',
      jsonSchemaExamples: [true],
    }),
  }),
).annotate({ description: 'You can create an Internal Article' })

export type CreateInternalArticleRequest = Schema.Schema.Type<
  typeof CreateInternalArticleRequestSchema
>

export const CreateCollectionRequestSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the collection. For multilingual collections, this will be the name of the default language's content. Required unless a name is provided in `translated_content` under the workspace's default Help Center locale.",
      jsonSchemaExamples: ['collection 51'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The description of the collection. For multilingual collections, this will be the description of the default language's content.",
      jsonSchemaExamples: ['English description'],
    }),
  ),
  icon: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The icon of the collection, for example `book-bookmark`. Defaults to `book-bookmark`.',
      jsonSchemaExamples: ['book-bookmark'],
    }),
  ),
  translated_content: Schema.optionalKey(Schema.NullOr(GroupTranslatedContentSchema)),
  parent_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The id of the parent collection. If `null` then it will be created as the first level collection.',
      jsonSchemaExamples: ['6871118'],
    }),
  ),
  help_center_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'The id of the help center where the collection will be created. If `null` then it will be created in the default help center.',
      jsonSchemaExamples: ['123'],
    }),
  ),
}).annotate({ description: 'You can create a collection' })

export type CreateCollectionRequest = Schema.Schema.Type<typeof CreateCollectionRequestSchema>

export const CreateContactRequestSchema = Schema.Union([
  Schema.Unknown,
  Schema.Unknown,
  Schema.Unknown,
]).annotate({ description: 'Payload to create a contact' })

export type CreateContactRequest = Schema.Schema.Type<typeof CreateContactRequestSchema>

export const CreateContentImportSourceRequestSchema = Schema.Struct({
  sync_behavior: Schema.Literal('api').annotate({
    description:
      'If you intend to create or update External Pages via the API, this should be set to `api`.',
    jsonSchemaExamples: ['api'],
  }),
  status: Schema.Literals(['active', 'deactivated'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('active')))
    .annotate({
      description: 'The status of the content import source.',
      jsonSchemaExamples: ['active'],
    }),
  url: Schema.String.annotate({
    description:
      'The URL of the content import source. It must be an http or https URL whose host is a valid public domain name.',
    jsonSchemaExamples: ['https://help.example.com'],
  }),
  audience_ids: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.Number.check(Schema.isInt()),
        Schema.Array(Schema.Number.check(Schema.isInt())),
      ]),
    ).annotate({
      description:
        'The unique identifiers for the audiences to associate with this content import source. Can be a single integer or an array of integers.',
      jsonSchemaExamples: [[5678]],
    }),
  ),
}).annotate({ description: 'You can add an Content Import Source to your Fin Content Library.' })

export type CreateContentImportSourceRequest = Schema.Schema.Type<
  typeof CreateContentImportSourceRequestSchema
>

export const CreateConversationRequestSchema = Schema.Struct({
  from: Schema.Struct({
    type: Schema.Literals(['lead', 'user']).annotate({
      description: 'The role associated to the contact - user or lead.',
      jsonSchemaExamples: ['user'],
    }),
    id: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 24, {
          expected: 'a string of 24 characters',
        }),
      ).annotate({
        description:
          'The identifier for the contact which is given by Intercom. Provide one of `id`, `user_id` or `email`. If you send more than one, `id` is used first, then `user_id`.',
        jsonSchemaExamples: ['536e564f316c83104c000020'],
      }),
    ),
    user_id: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The external identifier you gave the user. Matches users only; for a lead, use `id` or `email`.',
        jsonSchemaExamples: ['25'],
      }),
    ),
    email: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The contact's email. Matches a user or a lead, depending on `type`. Used only when `user_id` isn't sent. If several leads share the email and it's the only identifier sent, the request fails with `multiple_users`; use `id` instead.",
        jsonSchemaExamples: ['joe@example.com'],
      }),
    ),
  }),
  body: Schema.String.annotate({
    description: 'The content of the message. HTML is not supported.',
    jsonSchemaExamples: ['Hello'],
  }),
  subject: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The title of the email. Only applicable if the message type is email.',
      jsonSchemaExamples: ['Thanks for everything'],
    }),
  ),
  attachment_urls: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))))
      .check(Schema.isMaxLength(10))
      .annotate({
        description:
          'A list of image URLs that will be added as attachments. You can include up to 10 URLs.',
      }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The time the conversation was created as a UTC Unix timestamp. If not provided, the current time will be used. This field is only recommneded for migrating past conversations from another source into Intercom.',
      jsonSchemaExamples: [1671028894],
    }),
  ),
  brand_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the brand to associate with this conversation.',
      jsonSchemaExamples: ['123'],
    }),
  ),
}).annotate({
  description:
    'Conversations are how you can communicate with users in Intercom. They are created when a contact replies to an outbound message, or when one admin directly sends a message to a single contact.',
})

export type CreateConversationRequest = Schema.Schema.Type<typeof CreateConversationRequestSchema>

export const CreateDataAttributeRequestSchema = Schema.Union([
  Schema.Struct({
    data_type: Schema.optionalKey(Schema.Literal('options')),
    options: Schema.Array(Schema.Struct({ value: Schema.optionalKey(Schema.String) })).annotate({
      description:
        'Array of objects representing the options of the list, with `value` as the key and the option as the value. At least two options are required.',
      jsonSchemaExamples: [[{ value: '1-10' }, { value: '11-50' }]],
    }),
  }),
  Schema.Struct({
    data_type: Schema.optionalKey(
      Schema.Literals(['string', 'integer', 'float', 'boolean', 'date']),
    ),
  }),
]).annotate({ description: '' })

export type CreateDataAttributeRequest = Schema.Schema.Type<typeof CreateDataAttributeRequestSchema>

export const CreateDataEventRequestSchema = Schema.Union([
  Schema.Unknown,
  Schema.Unknown,
  Schema.Unknown,
]).annotate({ description: '' })

export type CreateDataEventRequest = Schema.Schema.Type<typeof CreateDataEventRequestSchema>

export const CreateDataEventSummariesRequestSchema = Schema.Union([
  Schema.Unknown,
  Schema.Unknown,
  Schema.Unknown,
]).annotate({
  description:
    'You can send a list of event summaries for a user. Each event summary should contain the event name, the time the event occurred, and the number of times the event occurred. The event name should be a past tense "verb-noun" combination, to improve readability, for example `updated-plan`.',
})

export type CreateDataEventSummariesRequest = Schema.Schema.Type<
  typeof CreateDataEventSummariesRequestSchema
>

export const CreateDataExportsRequestSchema = Schema.Struct({
  created_at_after: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The start date that you request data for. It must be formatted as a unix timestamp.',
    jsonSchemaExamples: [1527811200],
  }),
  created_at_before: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The end date that you request data for. It must be formatted as a unix timestamp.',
    jsonSchemaExamples: [1527811200],
  }),
}).annotate({ description: 'Request for creating a data export' })

export type CreateDataExportsRequest = Schema.Schema.Type<typeof CreateDataExportsRequestSchema>

export const CreateExternalPageRequestSchema = Schema.Struct({
  title: Schema.String.annotate({
    description: 'The title of the external page.',
    jsonSchemaExamples: ['Getting started with...'],
  }),
  html: Schema.String.annotate({
    description: 'The body of the external page in HTML.',
    jsonSchemaExamples: ['<p>Hello world!</p>'],
  }),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URL of the external page. This will be used by Fin to link end users to the page it based its answer on. When a URL is not present, Fin will not reference the source.',
      jsonSchemaExamples: ['https://help.example.com/en/articles/1234-getting-started'],
    }),
  ),
  ai_agent_availability: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Whether the external page should be used to answer questions by AI Agent. Will not default when updating an existing external page.',
    jsonSchemaExamples: [true],
  }),
  ai_copilot_availability: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Whether the external page should be used to answer questions by AI Copilot. Will not default when updating an existing external page.',
    jsonSchemaExamples: [true],
  }),
  ai_sales_agent_availability: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Whether the external page should be used to answer questions by AI Sales Agent. Will not default when updating an existing external page.',
    jsonSchemaExamples: [true],
  }),
  locale: Schema.String.annotate({
    description:
      'The language code of the external page, for example `en` or `fr`. It must be a language supported by the workspace.',
    jsonSchemaExamples: ['en'],
  }),
  source_id: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The unique identifier for the source of the external page which was given by Intercom. Every external page must be associated with a Content Import Source which represents the place it comes from and from which it inherits a default audience (configured in the UI). For a new source, make a POST request to the Content Import Source endpoint and an ID for the source will be returned in the response.',
    jsonSchemaExamples: [1234],
  }),
  external_id: Schema.String.annotate({
    description:
      'The identifier for the external page which was given by the source. Must be unique for the source.',
    jsonSchemaExamples: ['5678'],
  }),
  audience_ids: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt()))).annotate({
      description:
        'The list of audience IDs to target this external page to for Fin AI Agent. Omitting the field keeps the default audience inherited from the source. Pass `[]` to clear all audience memberships, including the inherited ones. If an external page already exists with the specified source_id and external_id, omitting the field leaves its audience memberships unchanged. Unknown audience IDs return a `404` error.',
      jsonSchemaExamples: [[1, 2]],
    }),
  ),
}).annotate({ description: 'You can add an External Page to your Fin Content Library.' })

export type CreateExternalPageRequest = Schema.Schema.Type<typeof CreateExternalPageRequestSchema>

export const RecipientSchema = Schema.Struct({
  type: Schema.Literals(['user', 'lead']).annotate({
    description: 'The role associated to the contact - `user` or `lead`.',
    jsonSchemaExamples: ['user'],
  }),
  id: Schema.String.annotate({
    description: 'The identifier for the contact which is given by Intercom.',
    jsonSchemaExamples: ['536e564f316c83104c000020'],
  }),
}).annotate({ description: 'A recipient of a message' })

export type Recipient = Schema.Schema.Type<typeof RecipientSchema>

export const CreateMessageRequestSchema = Schema.NullOr(
  Schema.Union([Schema.Unknown, Schema.Unknown, Schema.Unknown]),
).annotate({ description: 'You can create a message' })

export type CreateMessageRequest = Schema.Schema.Type<typeof CreateMessageRequestSchema>

export const CreateOrUpdateCompanyRequestSchema = Schema.NullOr(
  Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the Company. Leading and trailing whitespace is removed.',
        jsonSchemaExamples: ['Intercom'],
      }),
    ),
    company_id: Schema.optionalKey(
      Schema.String.annotate({
        description: "The company id you have defined for the company. Can't be updated",
        jsonSchemaExamples: ['625e90fc55ab113b6d92175f'],
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'An alternative name for `company_id`. Supply this or `company_id`.',
        jsonSchemaExamples: ['625e90fc55ab113b6d92175f'],
      }),
    ),
    plan: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the plan you have associated with the company.',
        jsonSchemaExamples: ['Enterprise'],
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of employees in this company.',
        jsonSchemaExamples: [100],
      }),
    ),
    website: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The URL for this company's website. Please note that the value specified here is not validated. Accepts any string.",
        jsonSchemaExamples: ['https://www.example.com'],
      }),
    ),
    industry: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The industry that this company operates in.',
        jsonSchemaExamples: ['Manufacturing'],
      }),
    ),
    custom_attributes: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Union([
          Schema.NullOr(Schema.String),
          Schema.Number.check(Schema.isInt()),
          Schema.Number,
          Schema.Boolean,
        ]),
      ).annotate({
        description:
          "Values for custom attributes that already exist in your workspace. Each value can be a string, integer, number, boolean or null. Arrays and objects aren't accepted.",
        jsonSchemaExamples: [{ paid_subscriber: true, monthly_spend: 155.5, team_mates: 9 }],
      }),
    ),
    remote_created_at: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The time the company was created by you.',
        jsonSchemaExamples: [1394531169],
      }),
    ),
    update_last_request_at: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Set to true to update the company's last seen time to now.",
        jsonSchemaExamples: [true],
      }),
    ),
    monthly_spend: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'How much revenue the company generates for your business. Floats are truncated to whole integers, so 155.98 is stored as 155. A value above 2147483647 (2**31-1) is stored as 0. 2147483647 itself, or a value of -2147483648 or below, returns a `422` error.',
        jsonSchemaExamples: [1000],
      }),
    ),
  }),
).annotate({
  description:
    'You can create or update a Company. Send either `company_id` or `id`; a request with neither returns a `400` error.',
})

export type CreateOrUpdateCompanyRequest = Schema.Schema.Type<
  typeof CreateOrUpdateCompanyRequestSchema
>

export const UpdateCompanyRequestSchema = Schema.NullOr(
  Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the Company. Leading and trailing whitespace is removed.',
        jsonSchemaExamples: ['Intercom'],
      }),
    ),
    update_last_request_at: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Set to true to update the company's last seen time to now.",
        jsonSchemaExamples: [true],
      }),
    ),
    plan: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the plan you have associated with the company.',
        jsonSchemaExamples: ['Enterprise'],
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of employees in this company.',
        jsonSchemaExamples: [100],
      }),
    ),
    website: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The URL for this company's website. Please note that the value specified here is not validated. Accepts any string.",
        jsonSchemaExamples: ['https://www.example.com'],
      }),
    ),
    industry: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The industry that this company operates in.',
        jsonSchemaExamples: ['Manufacturing'],
      }),
    ),
    custom_attributes: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Union([
          Schema.NullOr(Schema.String),
          Schema.Number.check(Schema.isInt()),
          Schema.Number,
          Schema.Boolean,
        ]),
      ).annotate({
        description:
          "Values for custom attributes that already exist in your workspace. Each value can be a string, integer, number, boolean or null. Arrays and objects aren't accepted.",
        jsonSchemaExamples: [{ paid_subscriber: true, monthly_spend: 155.5, team_mates: 9 }],
      }),
    ),
    remote_created_at: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The time the company was created by you.',
        jsonSchemaExamples: [1394531169],
      }),
    ),
    monthly_spend: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'How much revenue the company generates for your business. Floats are truncated to whole integers, so 155.98 is stored as 155. A value above 2147483647 (2**31-1) is stored as 0. 2147483647 itself, or a value of -2147483648 or below, returns a `422` error.',
        jsonSchemaExamples: [1000],
      }),
    ),
  }),
).annotate({ description: 'You can update a Company' })

export type UpdateCompanyRequest = Schema.Schema.Type<typeof UpdateCompanyRequestSchema>

export const CreateOrUpdateCustomObjectInstanceRequestSchema = Schema.Struct({
  external_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique identifier for the Custom Object instance in the external system it originated from. The value `reference_not_found` is reserved and is rejected with a `400`. Omitting this field creates a new instance on every request instead of updating an existing one.',
    }),
  ),
  external_created_at: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'The time when the Custom Object instance was created in the external system it originated from. A value that cannot be read as a time is stored as `null` rather than rejected.',
      jsonSchemaExamples: [1571672154],
    }),
  ),
  external_updated_at: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'The time when the Custom Object instance was last updated in the external system it originated from. A value that cannot be read as a time is stored as `null` rather than rejected.',
      jsonSchemaExamples: [1571672154],
    }),
  ),
  custom_attributes: Schema.optionalKey(
    Schema.NullOr(
      Schema.Record(
        Schema.String,
        Schema.Union([
          Schema.NullOr(Schema.String),
          Schema.Number.check(Schema.isInt()),
          Schema.Number,
          Schema.Boolean,
          Schema.Array(Schema.String),
        ]),
      ),
    ).annotate({
      description:
        'The custom attributes which are set for the Custom Object instance.\n\nEach value must match the type of the attribute it is set on: a string, integer, number or boolean, a Unix timestamp or date string for a datetime attribute, or `null` to clear the attribute. A list attribute takes the label or id of one of its options; a value that matches no option clears the attribute rather than being rejected. A reference attribute takes the Intercom id of the record it points at, or an array of ids for a reference to several records; an id that matches no record is skipped.',
      jsonSchemaExamples: [{ order_number: 'ORDER-12345', total_amount: 99.99 }],
    }),
  ),
}).annotate({ description: 'Payload to create or update a Custom Object instance' })

export type CreateOrUpdateCustomObjectInstanceRequest = Schema.Schema.Type<
  typeof CreateOrUpdateCustomObjectInstanceRequestSchema
>

export const CreateOrUpdateTagRequestSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 191, {
      expected: 'a string of at most 191 characters',
    }),
  ).annotate({
    description:
      'The name of the tag, which will be created if not found, or the new name for the tag if this is an update request. Names are case insensitive and can be at most 191 characters long. Creating a tag with a longer name returns a 400. When updating by `id`, a longer name or one that another tag already has returns 200 with the new name, but the tag keeps its old name.',
    jsonSchemaExamples: ['Independent'],
  }),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of tag to updates.',
      jsonSchemaExamples: ['656452352'],
    }),
  ),
  ids_to_add: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The Intercom ids of the contacts or companies to apply the tag to. A contact id that does not exist returns a 404; a company id that does not exist is skipped. A 404 still leaves the tag created or renamed. The `users` and `companies` arrays in the response are always empty when this field is used.',
      jsonSchemaExamples: [['536e564f316c83104c000020']],
    }),
  ),
  taggable_type: Schema.optionalKey(
    Schema.Literals(['user', 'company']).annotate({
      description: 'Whether the ids in `ids_to_add` are contacts or companies. Defaults to `user`.',
      jsonSchemaExamples: ['user'],
    }),
  ),
}).annotate({
  description:
    'You can create or update an existing tag, and optionally apply it to a list of contact or company ids.',
})

export type CreateOrUpdateTagRequest = Schema.Schema.Type<typeof CreateOrUpdateTagRequestSchema>

export const CreatePhoneSwitchRequestSchema = Schema.NullOr(
  Schema.Struct({
    phone: Schema.String.annotate({
      description:
        'Phone number in E.164 format, that will receive the SMS to continue the conversation in the Messenger.',
      jsonSchemaExamples: ['+1 1234567890'],
    }),
    custom_attributes: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Union([Schema.NullOr(Schema.String), Schema.Number, Schema.Boolean]),
      ).annotate({
        description:
          "Custom attributes to add to the user or lead's custom data attributes. Values are strings. Numbers and booleans are converted to strings. An empty string, or any array or object value, returns a `422` error with the key `context`. A `null` value is ignored.",
        jsonSchemaExamples: [{ issue_type: 'Billing', priority: 'High' }],
      }),
    ),
    body: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The text of the contact's first message. When you send it, a conversation is created straight away with this text as its first message.",
        jsonSchemaExamples: ['I need help with my invoice'],
      }),
    ),
    send_notification: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(true)),
    ).annotate({
      description:
        'Whether to send the SMS with the link to the Messenger. When `false`, no SMS is sent.',
      jsonSchemaExamples: [true],
    }),
    user_input_phone: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The phone number as the contact typed it, in national format. When sent with `country`, used in place of `phone` to read the number. `phone` is still required.',
        jsonSchemaExamples: ['087 234 5678'],
      }),
    ),
    country: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The two-letter country code used to read `user_input_phone`. When `country` is `US`, Intercom also looks up the carrier to detect landlines.',
        jsonSchemaExamples: ['IE'],
      }),
    ),
  }),
).annotate({ description: 'You can create an phone switch' })

export type CreatePhoneSwitchRequest = Schema.Schema.Type<typeof CreatePhoneSwitchRequestSchema>

export const CreateTicketReplyWithCommentRequestSchema = Schema.Union([
  ContactReplyTicketRequestSchema,
  AdminReplyTicketRequestSchema,
])

export type CreateTicketReplyWithCommentRequest = Schema.Schema.Type<
  typeof CreateTicketReplyWithCommentRequestSchema
>

export const CreateTicketRequestSchema = Schema.Struct({
  ticket_type_id: Schema.String.annotate({
    description: 'The ID of the type of ticket you want to create',
    jsonSchemaExamples: ['1234'],
  }),
  contacts: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          id: Schema.String.annotate({
            description: 'The identifier for the contact as given by Intercom.',
          }),
        }),
        Schema.Struct({
          external_id: Schema.String.annotate({
            description:
              'The external_id you have defined for the contact who is being added as a participant.',
          }),
        }),
        Schema.Struct({
          email: Schema.String.annotate({
            description:
              'The email you have defined for the contact who is being added as a participant. If a contact with this email does not exist, one will be created.',
          }),
        }),
      ]),
    ).annotate({
      description:
        'The list of contacts (users or leads) affected by this ticket. Currently only one is allowed. Required for Customer and Back-office ticket types, and optional for Tracker ticket types.',
      jsonSchemaExamples: [[{ id: '1234' }]],
    }),
  ),
  conversation_to_link_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the conversation you want to link to the ticket. Here are the valid ways of linking two tickets:\n - conversation | back-office ticket\n - customer tickets | non-shared back-office ticket\n - conversation | tracker ticket\n - customer ticket | tracker ticket',
      jsonSchemaExamples: ['1234'],
    }),
  ),
  company_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the company that the ticket is associated with. The unique identifier for the company which is given by Intercom',
      jsonSchemaExamples: ['5f4d3c1c-7b1b-4d7d-a97e-6095715c6632'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The time the ticket was created. If not provided, the current time will be used.',
      jsonSchemaExamples: [1590000000],
    }),
  ),
  ticket_attributes: Schema.optionalKey(TicketRequestCustomAttributesSchema),
  assignment: Schema.optionalKey(
    Schema.Struct({
      admin_assignee_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The ID of the admin to which the ticket is assigned. If not provided, the ticket will be unassigned.',
          jsonSchemaExamples: ['123'],
        }),
      ),
      team_assignee_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The ID of the team to which the ticket is assigned. If not provided, the ticket will be unassigned.',
          jsonSchemaExamples: ['8'],
        }),
      ),
    }),
  ),
  channel: Schema.optionalKey(
    Schema.Literal('email').annotate({
      description:
        'The channel for the ticket. Only supported for customer ticket types. Defaults to messenger if not provided.',
      jsonSchemaExamples: ['email'],
    }),
  ),
}).annotate({ description: 'You can create a Ticket' })

export type CreateTicketRequest = Schema.Schema.Type<typeof CreateTicketRequestSchema>

export const CreateTicketTypeAttributeRequestSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'The name of the ticket type attribute',
    jsonSchemaExamples: ['Bug Priority'],
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description of the attribute presented to the teammate or contact',
      jsonSchemaExamples: ['Priority level of the bug'],
    }),
  ),
  data_type: Schema.Literals([
    'string',
    'list',
    'integer',
    'decimal',
    'boolean',
    'datetime',
    'files',
  ]).annotate({ description: 'The data type of the attribute', jsonSchemaExamples: ['string'] }),
  required_to_create: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Whether the attribute is required to be filled in when teammates are creating the ticket in Inbox.',
    jsonSchemaExamples: [false],
  }),
  required_to_create_for_contacts: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Whether the attribute is required to be filled in when contacts are creating the ticket in Messenger.',
    jsonSchemaExamples: [false],
  }),
  visible_on_create: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
    {
      description: 'Whether the attribute is visible to teammates when creating a ticket in Inbox.',
      jsonSchemaExamples: [true],
    },
  ),
  visible_to_contacts: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({
    description:
      'Whether the attribute is visible to contacts when creating a ticket in Messenger.',
    jsonSchemaExamples: [true],
  }),
  multiline: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the attribute allows multiple lines of text (only applicable to string attributes)',
      jsonSchemaExamples: [false],
    }),
  ),
  list_items: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A comma delimited list of items for the attribute value (only applicable to list attributes)',
      jsonSchemaExamples: ['Low Priority,Medium Priority,High Priority'],
    }),
  ),
  allow_multiple_values: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the attribute allows multiple files to be attached to it (only applicable to file attributes)',
      jsonSchemaExamples: [false],
    }),
  ),
}).annotate({ description: 'You can create a Ticket Type Attribute' })

export type CreateTicketTypeAttributeRequest = Schema.Schema.Type<
  typeof CreateTicketTypeAttributeRequestSchema
>

export const CreateTicketTypeRequestSchema = Schema.NullOr(
  Schema.Struct({
    name: Schema.String.annotate({
      description: 'The name of the ticket type.',
      jsonSchemaExamples: ['Bug'],
    }),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The description of the ticket type.',
        jsonSchemaExamples: ['Used for tracking bugs'],
      }),
    ),
    category: Schema.Literals(['Customer', 'Back-office', 'Tracker']).annotate({
      description: 'Category of the Ticket Type.',
      jsonSchemaExamples: ['Customer'],
    }),
    icon: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('🎟️'))).annotate({
      description: 'The icon of the ticket type.',
      jsonSchemaExamples: ['🐞'],
    }),
    is_internal: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'Whether the tickets associated with this ticket type are intended for internal use only or will be shared with customers. This is currently a limited attribute.',
      jsonSchemaExamples: [false],
    }),
  }),
).annotate({
  description:
    'The request payload for creating a ticket type.\n  You can copy the `icon` property for your ticket type from [Twemoji Cheatsheet](https://twemoji-cheatsheet.vercel.app/)\n',
})

export type CreateTicketTypeRequest = Schema.Schema.Type<typeof CreateTicketTypeRequestSchema>

export const CallSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: "String representing the object's type. Always has the value `call`.",
      jsonSchemaExamples: ['call'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the call.', jsonSchemaExamples: ['123'] }),
  ),
  conversation_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The id of the conversation associated with the call, if any.',
      jsonSchemaExamples: ['456'],
    }),
  ),
  admin_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The id of the admin associated with the call, if any.',
      jsonSchemaExamples: ['789'],
    }),
  ),
  contact_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The id of the contact associated with the call, if any.',
      jsonSchemaExamples: ['6762f0dd1bb69f9f2193bb83'],
    }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The current state of the call.',
      jsonSchemaExamples: ['ended'],
    }),
  ),
  initiated_at: Schema.optionalKey(DatetimeSchema),
  answered_at: Schema.optionalKey(DatetimeSchema),
  ended_at: Schema.optionalKey(DatetimeSchema),
  created_at: Schema.optionalKey(DatetimeSchema),
  updated_at: Schema.optionalKey(DatetimeSchema),
  recording_url: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'API URL to download or redirect to the call recording if available.',
      jsonSchemaExamples: ['https://api.intercom.io/calls/123/recording'],
    }),
  ),
  transcription_url: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'API URL to download or redirect to the call transcript if available.',
      jsonSchemaExamples: ['https://api.intercom.io/calls/123/transcript'],
    }),
  ),
  call_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of call.', jsonSchemaExamples: ['phone'] }),
  ),
  direction: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The direction of the call.',
      jsonSchemaExamples: ['outbound'],
    }),
  ),
  ended_reason: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The reason for the call end, if applicable.',
      jsonSchemaExamples: ['missed'],
    }),
  ),
  phone: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The phone number involved in the call, in E.164 format.',
      jsonSchemaExamples: ['+15551234567'],
    }),
  ),
  fin_recording_url: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'API URL to the AI Agent (Fin) call recording if available.',
    }),
  ),
  fin_transcription_url: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'API URL to the AI Agent (Fin) call transcript if available.',
    }),
  ),
  duration: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        "Total call duration in seconds from the caller's perspective. For inbound calls, measured from initiated to ended. For outbound calls, measured from answered to ended. Null until the call ends, and for outbound calls that were never answered.",
      jsonSchemaExamples: [900],
    }),
  ),
  talk_time: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Total time in seconds the agent and customer were connected.',
      jsonSchemaExamples: [300],
    }),
  ),
  queue_time: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Total time in seconds the caller waited in queue before connecting, when assigned to a team.',
      jsonSchemaExamples: [45],
    }),
  ),
  hold_time: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Total time in seconds the caller was placed on hold during the call.',
      jsonSchemaExamples: [60],
    }),
  ),
}).annotate({ description: 'Represents a phone call in Intercom' })

export type Call = Schema.Schema.Type<typeof CallSchema>

export const CallListSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: "String representing the object's type. Always has the value `list`.",
      jsonSchemaExamples: ['list'],
    }),
  ),
  data: Schema.optionalKey(Schema.Array(CallSchema).annotate({ description: 'A list of calls.' })),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of items available.',
      jsonSchemaExamples: [0],
    }),
  ),
  pages: Schema.optionalKey(PagesLinkSchema),
}).annotate({ description: 'A paginated list of calls.' })

export type CallList = Schema.Schema.Type<typeof CallListSchema>

export const CallTranscriptTurnSchema = Schema.Struct({
  start_time: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Number]).annotate({
      description:
        'The start time of the turn, as a seconds offset from the start of the call. A string on calls transcribed by Amazon Transcribe, a number on Fin Voice calls.',
      jsonSchemaExamples: ['0.0'],
    }),
  ),
  end_time: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Number]).annotate({
      description:
        'The end time of the turn, as a seconds offset from the start of the call. A string on calls transcribed by Amazon Transcribe, a number on Fin Voice calls.',
      jsonSchemaExamples: ['3.00'],
    }),
  ),
  speaker_label: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The diarization label for the speaker.',
      jsonSchemaExamples: ['Teammate 1'],
    }),
  ),
  speaker: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The diarization label for the speaker. Same value as `speaker_label`.',
      jsonSchemaExamples: ['Teammate 1'],
    }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The transcribed text spoken during this turn.',
      jsonSchemaExamples: ['Hello, thanks for calling. How can I help today?'],
    }),
  ),
  speaker_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of the speaker - either `admin` for a teammate or `user` for a contact. Absent on Fin Voice call transcripts and on calls transcribed before speaker attribution shipped, where only `speaker_label` identifies the speaker.',
      jsonSchemaExamples: ['admin'],
    }),
  ),
  speaker_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the teammate or contact who is the speaker.',
      jsonSchemaExamples: ['789'],
    }),
  ),
  article_sources: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        title: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The title of the cited source.',
            jsonSchemaExamples: ['Password Reset Guide'],
          }),
        ),
        entity_type: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'The type of the cited entity.',
            jsonSchemaExamples: [120],
          }),
        ),
        entity_id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The id of the cited entity.',
            jsonSchemaExamples: ['8185560'],
          }),
        ),
      }),
    ).annotate({
      description:
        'Sources Fin cited during this turn. Only present on Fin Voice call transcripts.',
      jsonSchemaExamples: [
        [{ title: 'Password Reset Guide', entity_type: 120, entity_id: '8185560' }],
      ],
    }),
  ),
  triggered_guidance: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        match_type: Schema.optionalKey(
          Schema.String.annotate({
            description: 'How the rule was matched.',
            jsonSchemaExamples: ['clarification'],
          }),
        ),
        rule_id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The id of the matched guidance rule.',
            jsonSchemaExamples: ['3'],
          }),
        ),
        rule_text: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The text of the matched guidance rule.',
            jsonSchemaExamples: [
              "If the customer asks about pricing, ask which plan they're interested in before answering",
            ],
          }),
        ),
      }),
    ).annotate({
      description:
        'Guidance rules that Fin matched during this turn. Only present on Fin Voice call transcripts.',
      jsonSchemaExamples: [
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
}).annotate({ description: 'A single turn in a call transcript.' })

export type CallTranscriptTurn = Schema.Schema.Type<typeof CallTranscriptTurnSchema>

export const CustomAttributesRequestSchema = Schema.Record(
  Schema.String,
  Schema.Union([
    Schema.String,
    Schema.Number.check(Schema.isInt()),
    Schema.Number,
    Schema.Boolean,
    DatetimeSchema,
    CustomObjectInstanceListSchema,
  ]),
).annotate({
  description:
    'The custom attributes which are set on this object, as key-value pairs. For relationship attributes the value should be a list of custom object instance models. Only attributes a caller may set should be sent here — attributes Intercom generates are returned in responses only.',
  jsonSchemaExamples: [
    {
      paid_subscriber: true,
      monthly_spend: 155.5,
      team_mates: 9,
      start_date_iso8601: '2023-03-04T09:46:14Z',
      end_date_timestamp: 1677923174,
    },
  ],
})

export type CustomAttributesRequest = Schema.Schema.Type<typeof CustomAttributesRequestSchema>

export const CustomObjectInstanceDeletedSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier of the Custom Object type that defines the structure of the Custom Object instance.',
      jsonSchemaExamples: ['Order'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Intercom defined id representing the Custom Object instance.',
      jsonSchemaExamples: ['123'],
    }),
  ),
  deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the Custom Object instance is deleted or not.',
      jsonSchemaExamples: [true],
    }),
  ),
}).annotate({ description: 'deleted custom object instance object' })

export type CustomObjectInstanceDeleted = Schema.Schema.Type<
  typeof CustomObjectInstanceDeletedSchema
>

export const CustomObjectInstanceNotFoundSchema = Schema.Struct({
  found: Schema.Boolean.annotate({
    description: 'Always `false`. Only present on this response.',
    jsonSchemaExamples: [false],
  }),
  id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The requested id, echoed back. Null when looked up by `external_id`.',
    }),
  ),
  external_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The requested external_id, echoed back. Null when looked up by `id`.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identifier of the custom object type that was queried.',
      jsonSchemaExamples: ['Order'],
    }),
  ),
  custom_attributes: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Always an empty object.' }),
  ),
  external_created_at: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  external_updated_at: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  created_at: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  updated_at: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
}).annotate({
  description:
    'Returned with HTTP 200 (not 404) when the custom object type exists but no instance matches the requested id or external_id.',
})

export type CustomObjectInstanceNotFound = Schema.Schema.Type<
  typeof CustomObjectInstanceNotFoundSchema
>

export const CustomObjectInstancesPaginatedListSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('list').annotate({
      description: 'The type of the object - `list`.',
      jsonSchemaExamples: ['list'],
    }),
  ),
  pages: Schema.optionalKey(PagesLinkSchema),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'A count of the total number of custom object instances.',
      jsonSchemaExamples: [2],
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(CustomObjectInstanceSchema).annotate({
      description: 'An array of Custom Object Instance objects.',
    }),
  ),
}).annotate({ description: 'A paginated list of custom object instances.' })

export type CustomObjectInstancesPaginatedList = Schema.Schema.Type<
  typeof CustomObjectInstancesPaginatedListSchema
>

export const DataAttributeSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('data_attribute').annotate({
      description: 'Value is `data_attribute`.',
      jsonSchemaExamples: ['data_attribute'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The unique identifier for the data attribute which is given by Intercom. Only available for custom attributes.',
      jsonSchemaExamples: [12878],
    }),
  ),
  model: Schema.optionalKey(
    Schema.Literals(['contact', 'company']).annotate({
      description:
        'Value is `contact` for user/lead attributes and `company` for company attributes.',
      jsonSchemaExamples: ['contact'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the attribute.',
      jsonSchemaExamples: ['paid_subscriber'],
    }),
  ),
  full_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Full name of the attribute. Should match the name unless it's a nested attribute. We can split full_name on `.` to access nested user object values.",
      jsonSchemaExamples: ['custom_attributes.paid_subscriber'],
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Readable name of the attribute (i.e. name you see in the UI)',
      jsonSchemaExamples: ['Paid Subscriber'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Readable description of the attribute.',
      jsonSchemaExamples: ['Whether the user is a paid subscriber.'],
    }),
  ),
  data_type: Schema.optionalKey(
    Schema.Literals([
      'string',
      'integer',
      'float',
      'boolean',
      'date',
      'datetime',
      'relationship',
    ]).annotate({
      description:
        'The data type of the attribute. A list attribute created with the `options` data type is returned as `string`, with its choices in `options`. `relationship` is a reference to a custom object.',
      jsonSchemaExamples: ['boolean'],
    }),
  ),
  options: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of predefined options for attribute value.',
      jsonSchemaExamples: [['true', 'false']],
    }),
  ),
  api_writable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Can this attribute be updated through API',
      jsonSchemaExamples: [true],
    }),
  ),
  messenger_writable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Can this attribute be updated by the Messenger',
      jsonSchemaExamples: [false],
    }),
  ),
  ui_writable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Can this attribute be updated in the UI',
      jsonSchemaExamples: [true],
    }),
  ),
  custom: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Set to true if this is a CDA',
      jsonSchemaExamples: [true],
    }),
  ),
  archived: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Is this attribute archived. (Only applicable to CDAs)',
      jsonSchemaExamples: [false],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The time the attribute was created as a UTC Unix timestamp',
      jsonSchemaExamples: [1671028894],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The time the attribute was last updated as a UTC Unix timestamp',
      jsonSchemaExamples: [1671028894],
    }),
  ),
  admin_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Teammate who created the attribute. Only applicable to CDAs',
      jsonSchemaExamples: ['5712945'],
    }),
  ),
}).annotate({
  description:
    'Data Attributes are metadata used to describe your contact and company models. These include standard and custom attributes. By using the data attributes endpoint, you can get the global list of attributes for your workspace, as well as create and archive custom attributes.',
})

export type DataAttribute = Schema.Schema.Type<typeof DataAttributeSchema>

export const DataAttributeListSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('list').annotate({
      description: 'The type of the object',
      jsonSchemaExamples: ['list'],
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(DataAttributeSchema).annotate({ description: 'A list of data attributes' }),
  ),
}).annotate({
  description: 'A list of all data attributes belonging to a workspace for contacts or companies.',
})

export type DataAttributeList = Schema.Schema.Type<typeof DataAttributeListSchema>

export const ConversationAttributeBaseSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('conversation_attribute').annotate({
      description: 'Value is `conversation_attribute`.',
      jsonSchemaExamples: ['conversation_attribute'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The unique identifier for the conversation attribute.',
      jsonSchemaExamples: [8],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the attribute.',
      jsonSchemaExamples: ['api_test_attr'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Readable description of the attribute.',
      jsonSchemaExamples: ['Created via API test'],
    }),
  ),
  data_type: Schema.optionalKey(
    Schema.Literals([
      'string',
      'integer',
      'list',
      'decimal',
      'boolean',
      'datetime',
      'relationship',
      'files',
    ]).annotate({
      description:
        'The data type of the attribute. Allowed types: string, integer, list, decimal, boolean, datetime, relationship, files.',
      jsonSchemaExamples: ['string'],
    }),
  ),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this attribute is required.',
      jsonSchemaExamples: [false],
    }),
  ),
  visible_to_team_ids: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Team IDs that can see this attribute. Empty array means all teams.',
      jsonSchemaExamples: [[]],
    }),
  ),
  archived: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this attribute is archived.',
      jsonSchemaExamples: [false],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The time the attribute was created as a UTC Unix timestamp.',
      jsonSchemaExamples: [1778239701],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The time the attribute was last updated as a UTC Unix timestamp.',
      jsonSchemaExamples: [1778239701],
    }),
  ),
  admin_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: "ID of the admin who created the attribute, or `null` if there isn't one.",
      jsonSchemaExamples: ['16'],
    }),
  ),
})

export type ConversationAttributeBase = Schema.Schema.Type<typeof ConversationAttributeBaseSchema>

export const ConversationAttributeStringTypeSchema = (() => {
  const M0 = ConversationAttributeBaseSchema
  const M1 = Schema.Struct({
    data_type: Schema.optionalKey(Schema.Literal('string')),
    multiline: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether this string attribute is multiline.',
        jsonSchemaExamples: [false],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ConversationAttributeStringType = Schema.Schema.Type<
  typeof ConversationAttributeStringTypeSchema
>

export const ConversationAttributeIntegerTypeSchema = (() => {
  const M0 = ConversationAttributeBaseSchema
  const M1 = Schema.Struct({ data_type: Schema.optionalKey(Schema.Literal('integer')) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ConversationAttributeIntegerType = Schema.Schema.Type<
  typeof ConversationAttributeIntegerTypeSchema
>

export const ConversationAttributeOptionSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique UUID identifier for this option. Use this value as `option_id` in the options management endpoints.',
      jsonSchemaExamples: ['a1b2c3d4-e5f6-7890-abcd-ef1234567890'],
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The display label for the option.',
      jsonSchemaExamples: ['High'],
    }),
  ),
  archived: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this option is archived (soft-deleted).',
      jsonSchemaExamples: [false],
    }),
  ),
}).annotate({ description: 'A single option on a list-type conversation attribute.' })

export type ConversationAttributeOption = Schema.Schema.Type<
  typeof ConversationAttributeOptionSchema
>

export const ConversationAttributeListTypeSchema = (() => {
  const M0 = ConversationAttributeBaseSchema
  const M1 = Schema.Struct({
    data_type: Schema.optionalKey(Schema.Literal('list')),
    options: Schema.optionalKey(
      Schema.Array(ConversationAttributeOptionSchema).annotate({
        description:
          'Predefined options for this attribute. Each option has a unique UUID used to identify it in the options management endpoints.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ConversationAttributeListType = Schema.Schema.Type<
  typeof ConversationAttributeListTypeSchema
>

export const ConversationAttributeDecimalTypeSchema = (() => {
  const M0 = ConversationAttributeBaseSchema
  const M1 = Schema.Struct({ data_type: Schema.optionalKey(Schema.Literal('decimal')) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ConversationAttributeDecimalType = Schema.Schema.Type<
  typeof ConversationAttributeDecimalTypeSchema
>

export const ConversationAttributeBooleanTypeSchema = (() => {
  const M0 = ConversationAttributeBaseSchema
  const M1 = Schema.Struct({ data_type: Schema.optionalKey(Schema.Literal('boolean')) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ConversationAttributeBooleanType = Schema.Schema.Type<
  typeof ConversationAttributeBooleanTypeSchema
>

export const ConversationAttributeDatetimeTypeSchema = (() => {
  const M0 = ConversationAttributeBaseSchema
  const M1 = Schema.Struct({ data_type: Schema.optionalKey(Schema.Literal('datetime')) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ConversationAttributeDatetimeType = Schema.Schema.Type<
  typeof ConversationAttributeDatetimeTypeSchema
>

export const ConversationAttributeRelationshipTypeSchema = (() => {
  const M0 = ConversationAttributeBaseSchema
  const M1 = Schema.Struct({
    data_type: Schema.optionalKey(Schema.Literal('relationship')),
    reference: Schema.optionalKey(
      Schema.Struct({
        type: Schema.optionalKey(
          Schema.Literals(['one', 'many']).annotate({
            description: 'The cardinality of the relationship: `one` or `many`.',
            jsonSchemaExamples: ['many'],
          }),
        ),
        object_type_id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The ID of the related custom object type.',
            jsonSchemaExamples: ['Test_Object'],
          }),
        ),
      }).annotate({ description: 'Reference configuration for related objects.' }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ConversationAttributeRelationshipType = Schema.Schema.Type<
  typeof ConversationAttributeRelationshipTypeSchema
>

export const ConversationAttributeFilesTypeSchema = (() => {
  const M0 = ConversationAttributeBaseSchema
  const M1 = Schema.Struct({ data_type: Schema.optionalKey(Schema.Literal('files')) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ConversationAttributeFilesType = Schema.Schema.Type<
  typeof ConversationAttributeFilesTypeSchema
>

export const ConversationAttributeSchema = Schema.Union([
  (() => {
    const M0 = ConversationAttributeStringTypeSchema
    const M1 = Schema.Struct({ data_type: Schema.Literal('string') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = ConversationAttributeIntegerTypeSchema
    const M1 = Schema.Struct({ data_type: Schema.Literal('integer') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = ConversationAttributeListTypeSchema
    const M1 = Schema.Struct({ data_type: Schema.Literal('list') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = ConversationAttributeDecimalTypeSchema
    const M1 = Schema.Struct({ data_type: Schema.Literal('decimal') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = ConversationAttributeBooleanTypeSchema
    const M1 = Schema.Struct({ data_type: Schema.Literal('boolean') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = ConversationAttributeDatetimeTypeSchema
    const M1 = Schema.Struct({ data_type: Schema.Literal('datetime') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = ConversationAttributeRelationshipTypeSchema
    const M1 = Schema.Struct({ data_type: Schema.Literal('relationship') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = ConversationAttributeFilesTypeSchema
    const M1 = Schema.Struct({ data_type: Schema.Literal('files') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
]).annotate({
  description:
    'Conversation Attributes represent custom metadata fields for conversations. They support type-specific properties: strings (multiline), lists (options), and relationships (reference).',
})

export type ConversationAttribute = Schema.Schema.Type<typeof ConversationAttributeSchema>

export const ConversationAttributeListSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('list').annotate({
      description: 'The type of the object.',
      jsonSchemaExamples: ['list'],
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(ConversationAttributeSchema).annotate({
      description: 'A list of conversation attributes.',
    }),
  ),
}).annotate({ description: 'A list of all conversation attributes belonging to a workspace.' })

export type ConversationAttributeList = Schema.Schema.Type<typeof ConversationAttributeListSchema>

export const CreateConversationAttributeOptionRequestSchema = Schema.Struct({
  label: Schema.String.annotate({
    description: 'The label for the new option.',
    jsonSchemaExamples: ['High'],
  }),
}).annotate({
  description: 'Payload for adding a new option to a list-type conversation attribute.',
})

export type CreateConversationAttributeOptionRequest = Schema.Schema.Type<
  typeof CreateConversationAttributeOptionRequestSchema
>

export const UpdateConversationAttributeOptionRequestSchema = Schema.Struct({
  label: Schema.String.annotate({
    description: 'The updated label for the option.',
    jsonSchemaExamples: ['Renamed'],
  }),
}).annotate({ description: 'Payload for renaming a list option on a conversation attribute.' })

export type UpdateConversationAttributeOptionRequest = Schema.Schema.Type<
  typeof UpdateConversationAttributeOptionRequestSchema
>

export const CreateConversationAttributeRequestBaseSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the attribute.',
    jsonSchemaExamples: ['api_test_attr'],
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Readable description of the attribute.',
      jsonSchemaExamples: ['Created via API test'],
    }),
  ),
  data_type: Schema.Literals([
    'string',
    'integer',
    'list',
    'decimal',
    'boolean',
    'datetime',
    'relationship',
    'files',
  ]).annotate({
    description:
      'The data type of the attribute. Allowed types: string, integer, list, decimal, boolean, datetime, relationship, files.',
    jsonSchemaExamples: ['string'],
  }),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this attribute is required.',
      jsonSchemaExamples: [false],
    }),
  ),
  visible_to_team_ids: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Team IDs that can see this attribute. Empty array means all teams.',
      jsonSchemaExamples: [[]],
    }),
  ),
})

export type CreateConversationAttributeRequestBase = Schema.Schema.Type<
  typeof CreateConversationAttributeRequestBaseSchema
>

export const CreateConversationAttributeStringRequestSchema = (() => {
  const M0 = CreateConversationAttributeRequestBaseSchema
  const M1 = Schema.Struct({
    data_type: Schema.optionalKey(Schema.Literal('string')),
    multiline: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether this string attribute is multiline.',
        jsonSchemaExamples: [false],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type CreateConversationAttributeStringRequest = Schema.Schema.Type<
  typeof CreateConversationAttributeStringRequestSchema
>

export const CreateConversationAttributeIntegerRequestSchema = (() => {
  const M0 = CreateConversationAttributeRequestBaseSchema
  const M1 = Schema.Struct({ data_type: Schema.optionalKey(Schema.Literal('integer')) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type CreateConversationAttributeIntegerRequest = Schema.Schema.Type<
  typeof CreateConversationAttributeIntegerRequestSchema
>

export const CreateConversationAttributeListRequestSchema = (() => {
  const M0 = CreateConversationAttributeRequestBaseSchema
  const M1 = Schema.Struct({
    data_type: Schema.optionalKey(Schema.Literal('list')),
    options: Schema.Array(CreateConversationAttributeOptionRequestSchema)
      .check(Schema.isMinLength(2))
      .annotate({
        description:
          'Initial options for this list attribute. Each option must have a `label`. A list attribute needs at least 2 options.',
      }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type CreateConversationAttributeListRequest = Schema.Schema.Type<
  typeof CreateConversationAttributeListRequestSchema
>

export const CreateConversationAttributeDecimalRequestSchema = (() => {
  const M0 = CreateConversationAttributeRequestBaseSchema
  const M1 = Schema.Struct({ data_type: Schema.optionalKey(Schema.Literal('decimal')) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type CreateConversationAttributeDecimalRequest = Schema.Schema.Type<
  typeof CreateConversationAttributeDecimalRequestSchema
>

export const CreateConversationAttributeBooleanRequestSchema = (() => {
  const M0 = CreateConversationAttributeRequestBaseSchema
  const M1 = Schema.Struct({ data_type: Schema.optionalKey(Schema.Literal('boolean')) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type CreateConversationAttributeBooleanRequest = Schema.Schema.Type<
  typeof CreateConversationAttributeBooleanRequestSchema
>

export const CreateConversationAttributeDatetimeRequestSchema = (() => {
  const M0 = CreateConversationAttributeRequestBaseSchema
  const M1 = Schema.Struct({ data_type: Schema.optionalKey(Schema.Literal('datetime')) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type CreateConversationAttributeDatetimeRequest = Schema.Schema.Type<
  typeof CreateConversationAttributeDatetimeRequestSchema
>

export const CreateConversationAttributeRelationshipRequestSchema = (() => {
  const M0 = CreateConversationAttributeRequestBaseSchema
  const M1 = Schema.Struct({
    data_type: Schema.optionalKey(Schema.Literal('relationship')),
    reference: Schema.Struct({
      type: Schema.Literals(['one', 'many']).annotate({
        description: 'The cardinality of the relationship: `one` or `many`.',
      }),
      object_type_id: Schema.String.annotate({
        description:
          'The ID of the related custom object type. It must match an existing custom object type.',
      }),
    }).annotate({ description: 'Reference configuration for related objects.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type CreateConversationAttributeRelationshipRequest = Schema.Schema.Type<
  typeof CreateConversationAttributeRelationshipRequestSchema
>

export const CreateConversationAttributeFilesRequestSchema = (() => {
  const M0 = CreateConversationAttributeRequestBaseSchema
  const M1 = Schema.Struct({ data_type: Schema.optionalKey(Schema.Literal('files')) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type CreateConversationAttributeFilesRequest = Schema.Schema.Type<
  typeof CreateConversationAttributeFilesRequestSchema
>

export const CreateConversationAttributeRequestSchema = Schema.Union([
  (() => {
    const M0 = CreateConversationAttributeStringRequestSchema
    const M1 = Schema.Struct({ data_type: Schema.Literal('string') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = CreateConversationAttributeIntegerRequestSchema
    const M1 = Schema.Struct({ data_type: Schema.Literal('integer') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = CreateConversationAttributeListRequestSchema
    const M1 = Schema.Struct({ data_type: Schema.Literal('list') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = CreateConversationAttributeDecimalRequestSchema
    const M1 = Schema.Struct({ data_type: Schema.Literal('decimal') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = CreateConversationAttributeBooleanRequestSchema
    const M1 = Schema.Struct({ data_type: Schema.Literal('boolean') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = CreateConversationAttributeDatetimeRequestSchema
    const M1 = Schema.Struct({ data_type: Schema.Literal('datetime') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = CreateConversationAttributeRelationshipRequestSchema
    const M1 = Schema.Struct({ data_type: Schema.Literal('relationship') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = CreateConversationAttributeFilesRequestSchema
    const M1 = Schema.Struct({ data_type: Schema.Literal('files') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
]).annotate({ description: 'Payload for creating a new conversation attribute.' })

export type CreateConversationAttributeRequest = Schema.Schema.Type<
  typeof CreateConversationAttributeRequestSchema
>

export const UpdateConversationAttributeRequestSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the attribute.',
      jsonSchemaExamples: ['api_test_renamed'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Readable description of the attribute.',
      jsonSchemaExamples: ['Updated via API'],
    }),
  ),
  multiline: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '(String data type only) Whether this string attribute is multiline.',
      jsonSchemaExamples: [false],
    }),
  ),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this attribute is required.',
      jsonSchemaExamples: [false],
    }),
  ),
  visible_to_team_ids: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Team IDs that can see this attribute. Empty array means all teams.',
      jsonSchemaExamples: [[]],
    }),
  ),
  reference: Schema.optionalKey(
    Schema.Struct({
      type: Schema.Literals(['one', 'many']).annotate({
        description: 'The cardinality of the relationship: `one` or `many`.',
      }),
      object_type_id: Schema.optionalKey(
        Schema.String.annotate({ description: 'The ID of the related custom object type.' }),
      ),
    }).annotate({
      description: '(Relationship data type only) Reference configuration for related objects.',
    }),
  ),
}).annotate({ description: 'Payload for updating a conversation attribute.' })

export type UpdateConversationAttributeRequest = Schema.Schema.Type<
  typeof UpdateConversationAttributeRequestSchema
>

export const CreateDataConnectorRequestSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'The name of the data connector.',
    jsonSchemaExamples: ['Get Order Status'],
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A description of what this data connector does.',
      jsonSchemaExamples: ['Looks up order status from an external service'],
    }),
  ),
  internal_description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The internal description of the data connector. If omitted, it is an empty string.',
    }),
  ),
  http_method: Schema.optionalKey(
    Schema.Literals(['get', 'post', 'put', 'delete', 'patch']).annotate({
      description: 'The HTTP method used when calling the external API.',
      jsonSchemaExamples: ['get'],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URL of the external API endpoint. Supports template variables like `{{order_id}}`.',
      jsonSchemaExamples: ['https://api.example.com/orders/{{order_id}}/status'],
    }),
  ),
  body: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The request body template. Supports template variables.',
    }),
  ),
  direct_fin_usage: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the connector is used directly by Fin (true) or only in workflows (false). Defaults to false.',
      jsonSchemaExamples: [false],
    }),
  ),
  audiences: Schema.optionalKey(
    Schema.Array(Schema.Literals(['leads', 'users', 'visitors'])).annotate({
      description: 'The user types this connector is available for.',
      jsonSchemaExamples: [['leads', 'visitors']],
    }),
  ),
  headers: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        name: Schema.String.annotate({
          description: 'The header name.',
          jsonSchemaExamples: ['Content-Type'],
        }),
        value: Schema.String.annotate({
          description: 'The header value. Supports template variables.',
          jsonSchemaExamples: ['application/json'],
        }),
      }),
    ).annotate({
      description:
        "HTTP headers to include in the request. Don't put credentials such as API keys here: header values are recorded unmasked in the connector's execution logs, except `Authorization`, which is always masked. Attach an authentication token with `token_ids` instead; its value is masked in execution logs.\n",
    }),
  ),
  data_inputs: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        name: Schema.String.annotate({
          description: 'The parameter name.',
          jsonSchemaExamples: ['order_id'],
        }),
        type: Schema.Literals(['string', 'integer', 'decimal', 'boolean']).annotate({
          description: 'The parameter type.',
          jsonSchemaExamples: ['string'],
        }),
        description: Schema.String.annotate({
          description: 'A description of the parameter.',
          jsonSchemaExamples: ['The order ID to look up'],
        }),
        required: Schema.Boolean.annotate({
          description: 'Whether the parameter is required.',
          jsonSchemaExamples: [true],
        }),
        default_value: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The default value for the parameter. Defaults to an empty string if omitted.',
          }),
        ),
      }),
    ).annotate({ description: 'Input parameters accepted by the connector.' }),
  ),
  customer_authentication: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the connector requires customer authentication before executing. Defaults to false.',
      jsonSchemaExamples: [false],
    }),
  ),
  bypass_authentication: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether authentication is bypassed entirely (public endpoint). Defaults to false.',
      jsonSchemaExamples: [false],
    }),
  ),
  enforce_auth: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether authentication is enforced. On workspaces where this is supported, it takes precedence over `customer_authentication` and `bypass_authentication` when sent together, and setting it to false disables OTP.',
    }),
  ),
  validate_missing_attributes: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to validate that all required data inputs have values before executing.',
      jsonSchemaExamples: [false],
    }),
  ),
  mock_response: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'A sample JSON response from the external API. Auto-generates `response_fields` and sets `configuration_response_type` to `mock_response_type`.',
      jsonSchemaExamples: [{ order: { id: 12345, status: 'shipped' } }],
    }),
  ),
  token_ids: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'IDs of authentication tokens to attach to this data connector.',
      jsonSchemaExamples: [['1234', '5678']],
    }),
  ),
}).annotate({
  description: 'You can create a data connector by providing the required parameters.',
})

export type CreateDataConnectorRequest = Schema.Schema.Type<typeof CreateDataConnectorRequestSchema>

export const UpdateDataConnectorRequestSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the data connector.',
      jsonSchemaExamples: ['Updated Connector Name'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A description of what this data connector does.',
      jsonSchemaExamples: ['Updated description'],
    }),
  ),
  internal_description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The internal description of the data connector. If omitted, it keeps its current value, unless the connector has no internal description yet, in which case it is set to the connector's `description`.",
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['draft', 'live']).annotate({
      description: 'The desired state of the connector.',
    }),
  ),
  http_method: Schema.optionalKey(
    Schema.Literals(['get', 'post', 'put', 'delete', 'patch']).annotate({
      description: 'The HTTP method used by the data connector.',
      jsonSchemaExamples: ['post'],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URL of the external API endpoint. Supports template variables like `{{order_id}}`.',
      jsonSchemaExamples: ['https://api.example.com/orders/{{order_id}}/status'],
    }),
  ),
  body: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The request body template. Supports template variables.',
    }),
  ),
  direct_fin_usage: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this connector is used directly by Fin.',
      jsonSchemaExamples: [false],
    }),
  ),
  audiences: Schema.optionalKey(
    Schema.Array(Schema.Literals(['leads', 'users', 'visitors'])).annotate({
      description: 'The audience types this connector targets.',
      jsonSchemaExamples: [['leads', 'users']],
    }),
  ),
  headers: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        name: Schema.String.annotate({
          description: 'The header name.',
          jsonSchemaExamples: ['Content-Type'],
        }),
        value: Schema.String.annotate({
          description: 'The header value. Supports template variables.',
          jsonSchemaExamples: ['application/json'],
        }),
      }),
    ).annotate({
      description:
        "HTTP headers to include in the request. Don't put credentials such as API keys here: header values are recorded unmasked in the connector's execution logs, except `Authorization`, which is always masked. Attach an authentication token with `token_ids` instead; its value is masked in execution logs.\n",
    }),
  ),
  data_inputs: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        name: Schema.String.annotate({
          description: 'The name of the input parameter.',
          jsonSchemaExamples: ['order_id'],
        }),
        type: Schema.Literals(['string', 'integer', 'decimal', 'boolean']).annotate({
          description: 'The data type of the input.',
          jsonSchemaExamples: ['string'],
        }),
        description: Schema.String.annotate({
          description: 'A description of the input parameter. Required for each input.',
          jsonSchemaExamples: ['The order ID to look up'],
        }),
        required: Schema.Boolean.annotate({
          description: 'Whether this input is required.',
          jsonSchemaExamples: [true],
        }),
        default_value: Schema.optionalKey(
          Schema.String.annotate({ description: 'The default value for this input, if any.' }),
        ),
      }),
    ).annotate({
      description:
        'The input parameters accepted by this data connector. Replaces all existing inputs.',
    }),
  ),
  customer_authentication: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether OTP authentication is enabled for this connector.',
      jsonSchemaExamples: [false],
    }),
  ),
  bypass_authentication: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether authentication is bypassed for this connector.',
      jsonSchemaExamples: [false],
    }),
  ),
  enforce_auth: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether authentication is enforced. On workspaces where this is supported, it takes precedence over `customer_authentication` and `bypass_authentication` when sent together, and setting it to false disables OTP.',
    }),
  ),
  validate_missing_attributes: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to validate missing attributes before execution.',
      jsonSchemaExamples: [true],
    }),
  ),
  mock_response: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'A sample JSON response from the external API. Auto-generates `response_fields` and sets `configuration_response_type` to `mock_response_type`.',
      jsonSchemaExamples: [{ order: { id: 12345, status: 'shipped' } }],
    }),
  ),
  token_ids: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'IDs of authentication tokens to attach to this data connector. An empty array removes all tokens.',
      jsonSchemaExamples: [['1234', '5678']],
    }),
  ),
}).annotate({
  description:
    "Update an existing data connector. All fields are optional — only provided fields will be updated. Set `state` to `live` or `draft` to change the connector's state.\n",
})

export type UpdateDataConnectorRequest = Schema.Schema.Type<typeof UpdateDataConnectorRequestSchema>

export const DataConnectorSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('data_connector').annotate({
      description: 'The type of object - `data_connector`.',
      jsonSchemaExamples: ['data_connector'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the data connector.',
      jsonSchemaExamples: ['12345'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the data connector.',
      jsonSchemaExamples: ['Order Status Service'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A description of what this data connector does.',
      jsonSchemaExamples: ['Fetches order status from external fulfillment API'],
    }),
  ),
  internal_description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The internal description of the data connector.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['draft', 'live']).annotate({
      description: 'The current state of the data connector.',
      jsonSchemaExamples: ['live'],
    }),
  ),
  http_method: Schema.optionalKey(
    Schema.Literals(['get', 'post', 'put', 'delete', 'patch']).annotate({
      description: 'The HTTP method used by the data connector.',
      jsonSchemaExamples: ['post'],
    }),
  ),
  enforce_auth: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether authentication is enforced for this connector.',
      jsonSchemaExamples: [true],
    }),
  ),
  direct_fin_usage: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this data connector is assigned to Fin for direct usage.',
      jsonSchemaExamples: [false],
    }),
  ),
  created_by_admin_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the admin who created this data connector.',
      jsonSchemaExamples: ['12345'],
    }),
  ),
  updated_by_admin_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the admin who last updated this data connector.',
      jsonSchemaExamples: ['12345'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time the data connector was created.',
      jsonSchemaExamples: ['2025-11-15T09:30:00Z'],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time the data connector was last updated.',
      jsonSchemaExamples: ['2026-01-20T14:22:15Z'],
    }),
  ),
  execution_results_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL path to fetch execution results for this connector.',
      jsonSchemaExamples: ['/data_connectors/12345/execution_results'],
    }),
  ),
}).annotate({
  description:
    'A data connector allows you to make HTTP requests to external APIs from Intercom workflows and AI agents.\n',
})

export type DataConnector = Schema.Schema.Type<typeof DataConnectorSchema>

export const DataConnectorDetailSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('data_connector').annotate({
      description: 'The type of object - `data_connector`.',
      jsonSchemaExamples: ['data_connector'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the data connector.',
      jsonSchemaExamples: ['12345'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the data connector.',
      jsonSchemaExamples: ['Order Status Service'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A description of what this data connector does.',
      jsonSchemaExamples: ['Fetches order status from external fulfillment API'],
    }),
  ),
  internal_description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The internal description of the data connector.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['draft', 'live']).annotate({
      description: 'The current state of the data connector.',
      jsonSchemaExamples: ['live'],
    }),
  ),
  url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The URL of the external API endpoint. Supports template variables like `{{order_id}}`.',
      jsonSchemaExamples: ['https://api.example.com/orders/{{order_id}}/status'],
    }),
  ),
  body: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The request body template. Supports template variables.',
      jsonSchemaExamples: ['{"text": "{{message}}"}'],
    }),
  ),
  headers: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The header name.',
            jsonSchemaExamples: ['Authorization'],
          }),
        ),
        value: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Always `"****"` in responses.',
            jsonSchemaExamples: ['****'],
          }),
        ),
      }),
    ).annotate({
      description:
        'HTTP headers for the request. Header values are always redacted as `"****"` in responses.',
      jsonSchemaExamples: [[{ name: 'Authorization', value: '****' }]],
    }),
  ),
  http_method: Schema.optionalKey(
    Schema.Literals(['get', 'post', 'put', 'delete', 'patch']).annotate({
      description: 'The HTTP method used by the data connector.',
      jsonSchemaExamples: ['post'],
    }),
  ),
  direct_fin_usage: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this connector is used directly by Fin.',
      jsonSchemaExamples: [false],
    }),
  ),
  audiences: Schema.optionalKey(
    Schema.Array(Schema.Literals(['users', 'leads', 'visitors'])).annotate({
      description: 'The audience types this connector targets.',
      jsonSchemaExamples: [['users', 'leads']],
    }),
  ),
  execution_type: Schema.optionalKey(
    Schema.Literals(['server_side', 'client_side']).annotate({
      description: 'How the connector executes.',
      jsonSchemaExamples: ['server_side'],
    }),
  ),
  configuration_response_type: Schema.optionalKey(
    Schema.Literals(['test_response_type', 'mock_response_type']).annotate({
      description: 'The expected response format from the connector.',
      jsonSchemaExamples: ['test_response_type'],
    }),
  ),
  data_transformation_type: Schema.optionalKey(
    Schema.Literals(['full_access', 'redacted_access', 'code_block_transformation']).annotate({
      description: 'The type of data transformation applied to the response.',
    }),
  ),
  transform_code_block: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The source code of the transform code block. The API response body is available as `inputs['data']`. The code must `return` the transformed value.",
          jsonSchemaExamples: [
            'def transform(response):\n    return {"status": response["order_status"]}\n\nreturn transform(inputs[\'data\'])\n',
          ],
        }),
      ),
      language: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The programming language of the transform code block. Currently always `python`.',
          jsonSchemaExamples: ['python'],
        }),
      ),
    }).annotate({
      description:
        "The code block used to transform the connector's response. Present only when `data_transformation_type` is\n`code_block_transformation` and a code block exists; otherwise omitted.\n",
      jsonSchemaExamples: [
        {
          code: 'def transform(response):\n    return {"status": response["order_status"]}\n\nreturn transform(inputs[\'data\'])\n',
          language: 'python',
        },
      ],
    }),
  ),
  client_function_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The name of the client-side function, if applicable.',
    }),
  ),
  client_function_timeout_ms: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Timeout in milliseconds for the client function, if applicable.',
    }),
  ),
  data_inputs: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The name of the input parameter.',
            jsonSchemaExamples: ['conversation_id'],
          }),
        ),
        type: Schema.optionalKey(
          Schema.Literals(['string', 'integer', 'decimal', 'boolean']).annotate({
            description: 'The data type of the input.',
            jsonSchemaExamples: ['string'],
          }),
        ),
        description: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'A description of the input parameter.',
          }),
        ),
        required: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Whether this input is required.',
            jsonSchemaExamples: [true],
          }),
        ),
        default_value: Schema.optionalKey(
          Schema.String.annotate({ description: 'The default value for this input, if any.' }),
        ),
      }),
    ).annotate({ description: 'The input parameters accepted by this data connector.' }),
  ),
  response_fields: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        path: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The JSON path of the response field.',
            jsonSchemaExamples: ['status'],
          }),
        ),
        type: Schema.optionalKey(
          Schema.Literals([
            'unknown',
            'string',
            'integer',
            'decimal',
            'datetime',
            'boolean',
          ]).annotate({
            description: 'The data type of the response field.',
            jsonSchemaExamples: ['string'],
          }),
        ),
        example_value: Schema.optionalKey(
          Schema.NullOr(Schema.Unknown).annotate({
            description: 'An example value for this field.',
            jsonSchemaExamples: ['ok'],
          }),
        ),
        redacted: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Whether this field is redacted in logs.',
            jsonSchemaExamples: [false],
          }),
        ),
      }),
    ).annotate({ description: 'The fields returned in the connector response.' }),
  ),
  object_mappings: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        response_object_path: Schema.optionalKey(Schema.String),
        intercom_object_type: Schema.optionalKey(Schema.Literals(['conversation', 'user'])),
        attribute_mappings: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              response_attribute_path: Schema.optionalKey(Schema.String),
              intercom_attribute_identifier: Schema.optionalKey(Schema.String),
              mapping_type: Schema.optionalKey(
                Schema.Literals(['primitive_mapping', 'context_mapping']),
              ),
            }),
          ),
        ),
        reference_mappings: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              intercom_object_type: Schema.optionalKey(Schema.Literals(['conversation', 'user'])),
              intercom_attribute_identifier: Schema.optionalKey(Schema.String),
            }),
          ),
        ),
      }),
    ).annotate({ description: 'Mappings from connector response objects to Intercom objects.' }),
  ),
  token_ids: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'IDs of authentication tokens associated with this connector.',
      jsonSchemaExamples: [[]],
    }),
  ),
  customer_authentication: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether OTP authentication is enabled for this connector.',
      jsonSchemaExamples: [false],
    }),
  ),
  bypass_authentication: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether authentication is bypassed for this connector.',
      jsonSchemaExamples: [false],
    }),
  ),
  enforce_auth: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether authentication is enforced for this connector.',
      jsonSchemaExamples: [true],
    }),
  ),
  validate_missing_attributes: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Whether to validate missing attributes before execution.',
    }),
  ),
  created_by_admin_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The ID of the admin who created this connector.',
      jsonSchemaExamples: ['456'],
    }),
  ),
  updated_by_admin_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The ID of the admin who last updated this connector.',
      jsonSchemaExamples: ['456'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time the data connector was created.',
      jsonSchemaExamples: ['2025-11-15T09:30:00Z'],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time the data connector was last updated.',
      jsonSchemaExamples: ['2026-01-20T14:22:15Z'],
    }),
  ),
  execution_results_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL path to fetch execution results for this connector.',
      jsonSchemaExamples: ['/data_connectors/12345/execution_results'],
    }),
  ),
}).annotate({
  description:
    'Full detail view of a data connector, returned by `GET /data_connectors/{id}`, `POST /data_connectors`, and `PATCH /data_connectors/{id}`.\nIncludes configuration, data inputs, response fields, and object mappings.\n',
})

export type DataConnectorDetail = Schema.Schema.Type<typeof DataConnectorDetailSchema>

export const DataConnectorExecutionResultSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('data_connector.execution').annotate({
      description: 'The type of object - `data_connector.execution`.',
      jsonSchemaExamples: ['data_connector.execution'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the execution result.',
      jsonSchemaExamples: ['99001'],
    }),
  ),
  data_connector_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the data connector that produced this result.',
      jsonSchemaExamples: ['12345'],
    }),
  ),
  success: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the execution was successful.',
      jsonSchemaExamples: [true],
    }),
  ),
  http_status: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The HTTP status code returned by the external API.',
      jsonSchemaExamples: [200],
    }),
  ),
  http_method: Schema.optionalKey(
    Schema.Literals(['get', 'post', 'put', 'delete', 'patch']).annotate({
      description: 'The HTTP method used for the request.',
      jsonSchemaExamples: ['post'],
    }),
  ),
  error_type: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals([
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
    ).annotate({
      description: 'The type of error that occurred, if any.',
      jsonSchemaExamples: ['3rd_party_error'],
    }),
  ),
  error_message: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'A human-readable error message. Any http or https URLs in it are redacted the same way as `request_url`; the rest of the message is returned as is.',
      jsonSchemaExamples: ['Connection refused'],
    }),
  ),
  execution_time_ms: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The execution time in milliseconds.',
      jsonSchemaExamples: [245],
    }),
  ),
  source_type: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals([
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
    ).annotate({
      description: 'The type of source that triggered this execution.',
      jsonSchemaExamples: ['workflow'],
    }),
  ),
  source_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The identifier of the source that triggered this execution.',
      jsonSchemaExamples: ['5001'],
    }),
  ),
  conversation_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The conversation associated with this execution, if any.',
      jsonSchemaExamples: ['8001'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time the execution occurred.',
      jsonSchemaExamples: ['2026-02-10T18:15:32Z'],
    }),
  ),
  request_url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The request URL. Query parameters, userinfo, and fragments are redacted. For some hosts that put credentials in the path, the path is removed too. A suffix such as ` [query params redacted]` or ` [credentials redacted]` is appended when anything is redacted, and a URL that cannot be parsed becomes `[invalid URL redacted]`.',
      jsonSchemaExamples: ['https://api.example.com/webhook'],
    }),
  ),
  request_body: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The request body sent to the external API.',
      jsonSchemaExamples: ['{"message": "hello"}'],
    }),
  ),
  response_body: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The response body from the external API.',
      jsonSchemaExamples: ['{"status": "ok"}'],
    }),
  ),
  raw_response_body: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The raw (unmapped) response body.',
      jsonSchemaExamples: ['{"status": "ok"}'],
    }),
  ),
}).annotate({ description: 'An execution result from a data connector HTTP request.' })

export type DataConnectorExecutionResult = Schema.Schema.Type<
  typeof DataConnectorExecutionResultSchema
>

export const DataConnectorExecutionResultListSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('list').annotate({
      description: 'The type of object - `list`.',
      jsonSchemaExamples: ['list'],
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(DataConnectorExecutionResultSchema).annotate({
      description: 'An array of execution result objects.',
    }),
  ),
  pages: Schema.optionalKey(
    Schema.Struct({
      type: Schema.optionalKey(Schema.Literal('pages').annotate({ jsonSchemaExamples: ['pages'] })),
      per_page: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The number of results per page.',
          jsonSchemaExamples: [10],
        }),
      ),
      next: Schema.optionalKey(
        Schema.NullOr(
          Schema.Struct({
            starting_after: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The cursor value to use for the next page.',
                jsonSchemaExamples: ['WzE3NzA3NDU1MTUuMCw5OTAwMCxudWxsXQ=='],
              }),
            ),
          }),
        ).annotate({ description: 'Cursor for the next page of results.' }),
      ),
    }).annotate({ description: 'Pagination information.' }),
  ),
}).annotate({ description: 'A paginated list of data connector execution results.' })

export type DataConnectorExecutionResultList = Schema.Schema.Type<
  typeof DataConnectorExecutionResultListSchema
>

export const DataConnectorListSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('list').annotate({
      description: 'The type of object - `list`.',
      jsonSchemaExamples: ['list'],
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(DataConnectorSchema).annotate({
      description: 'An array of data connector objects.',
    }),
  ),
  pages: Schema.optionalKey(
    Schema.Struct({
      type: Schema.optionalKey(Schema.Literal('pages').annotate({ jsonSchemaExamples: ['pages'] })),
      per_page: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The number of results per page.',
          jsonSchemaExamples: [20],
        }),
      ),
      next: Schema.optionalKey(
        Schema.NullOr(
          Schema.Struct({
            starting_after: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The cursor value to use for the next page.',
                jsonSchemaExamples: ['WzE3Njg5MTg5MzUuMCwxMjM0NSxudWxsXQ=='],
              }),
            ),
          }),
        ).annotate({ description: 'Cursor for the next page of results.' }),
      ),
    }).annotate({ description: 'Pagination information.' }),
  ),
}).annotate({ description: 'A paginated list of data connectors.' })

export type DataConnectorList = Schema.Schema.Type<typeof DataConnectorListSchema>

export const DataConnectorVersionSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('data_connector_version').annotate({
      description: 'The type of object - `data_connector_version`.',
      jsonSchemaExamples: ['data_connector_version'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['live', 'paused', 'draft', 'previously_live']).annotate({
      description: 'The status of this version today.',
      jsonSchemaExamples: ['live'],
    }),
  ),
  note: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A note describing this version, if one has been set.',
      jsonSchemaExamples: ['Switched to the v2 orders endpoint'],
    }),
  ),
  author: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'The unique identifier of the teammate.',
            jsonSchemaExamples: [456],
          }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The name of the teammate.',
            jsonSchemaExamples: ['Alice Admin'],
          }),
        ),
      }),
    ).annotate({ description: 'The teammate who created this version.' }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time this version was created.',
      jsonSchemaExamples: ['2026-09-14T10:02:11Z'],
    }),
  ),
  entity_version_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The identifier of this version. Use it as `version_id` when retrieving or updating a version.',
      jsonSchemaExamples: [9821],
    }),
  ),
  definition: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The name of the data connector.',
            jsonSchemaExamples: ['Order Status Service'],
          }),
        ),
        description: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'A description of what this data connector does.',
          }),
        ),
        internal_description: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'The internal description of the data connector.',
          }),
        ),
        state: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The state of the data connector at this version.',
            jsonSchemaExamples: ['live'],
          }),
        ),
        url: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'The URL of the external API endpoint. Supports template variables like `{{order_id}}`.',
          }),
        ),
        body: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'The request body template. Supports template variables.',
          }),
        ),
        headers: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Authorization'] }),
              ),
              value: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Always `"****"` in responses.',
                  jsonSchemaExamples: ['****'],
                }),
              ),
            }),
          ).annotate({
            description:
              'HTTP headers for the request. Header values are always redacted as `"****"`.',
          }),
        ),
        http_method: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The HTTP method used by the data connector.',
            jsonSchemaExamples: ['get'],
          }),
        ),
        direct_fin_usage: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Whether this connector is used directly by Fin.',
          }),
        ),
        audiences: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description: 'The audience types this connector targets.',
          }),
        ),
        execution_type: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'How the connector executes, for example `server_side` or `client_side`.',
          }),
        ),
        configuration_response_type: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'The expected response format from the connector.',
          }),
        ),
        data_transformation_type: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'The type of data transformation applied to the response.',
          }),
        ),
        client_function_name: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'The name of the client-side function, if applicable.',
          }),
        ),
        client_function_timeout_ms: Schema.optionalKey(
          Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
            description: 'Timeout in milliseconds for the client function, if applicable.',
          }),
        ),
        data_inputs: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              name: Schema.optionalKey(Schema.String),
              type: Schema.optionalKey(Schema.String),
              description: Schema.optionalKey(Schema.NullOr(Schema.String)),
              required: Schema.optionalKey(Schema.Boolean),
              default_value: Schema.optionalKey(Schema.Unknown),
            }),
          ).annotate({ description: 'The input parameters accepted by this data connector.' }),
        ),
        response_fields: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              path: Schema.optionalKey(Schema.String),
              type: Schema.optionalKey(Schema.String),
              example_value: Schema.optionalKey(Schema.Unknown),
              redacted: Schema.optionalKey(Schema.Boolean),
            }),
          ).annotate({ description: 'The fields returned in the connector response.' }),
        ),
        object_mappings: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              response_object_path: Schema.optionalKey(Schema.String),
              intercom_object_type: Schema.optionalKey(Schema.String),
              attribute_mappings: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    response_attribute_path: Schema.optionalKey(Schema.String),
                    intercom_attribute_identifier: Schema.optionalKey(Schema.String),
                    mapping_type: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              reference_mappings: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    intercom_object_type: Schema.optionalKey(Schema.String),
                    intercom_attribute_identifier: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            }),
          ).annotate({
            description: 'Mappings from connector response objects to Intercom objects.',
          }),
        ),
        token_ids: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description: 'IDs of authentication tokens associated with this connector.',
          }),
        ),
        customer_authentication: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Whether OTP authentication is enabled for this connector.',
          }),
        ),
        bypass_authentication: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Whether authentication is bypassed for this connector.',
          }),
        ),
        enforce_auth: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description: 'Whether authentication is enforced for this connector.',
          }),
        ),
        validate_missing_attributes: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description: 'Whether to validate missing attributes before execution.',
          }),
        ),
      }),
    ).annotate({
      description:
        "The data connector's configuration at this version. `null` if the snapshot is no longer available. Mirrors the response of [Retrieve a data connector](/docs/references/rest-api/api.intercom.io/data-connectors/retrievedataconnector), without `id`, `type`, `created_by_admin_id`, `updated_by_admin_id`, `created_at`, `updated_at`, `execution_results_url` and `transform_code_block`.",
    }),
  ),
}).annotate({
  description:
    "A point-in-time snapshot of a data connector's configuration, with the version's status and an optional note.",
})

export type DataConnectorVersion = Schema.Schema.Type<typeof DataConnectorVersionSchema>

export const DataConnectorVersionListSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('list').annotate({
      description: 'The type of object - `list`.',
      jsonSchemaExamples: ['list'],
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(DataConnectorVersionSchema).annotate({
      description: 'An array of data connector version objects.',
    }),
  ),
  pages: Schema.optionalKey(
    Schema.Struct({
      type: Schema.optionalKey(Schema.Literal('pages').annotate({ jsonSchemaExamples: ['pages'] })),
      per_page: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The number of results per page.',
          jsonSchemaExamples: [20],
        }),
      ),
      next: Schema.optionalKey(
        Schema.Struct({
          starting_after: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The cursor value to use for the next page.',
              jsonSchemaExamples: ['WzQ0MDksNDQwOSxudWxsXQ=='],
            }),
          ),
        }).annotate({ description: 'Cursor for the next page of results.' }),
      ),
    }).annotate({ description: 'Pagination information. `next` is omitted on the last page.' }),
  ),
}).annotate({ description: 'A paginated list of data connector versions, newest first.' })

export type DataConnectorVersionList = Schema.Schema.Type<typeof DataConnectorVersionListSchema>

export const UpdateDataConnectorVersionRequestSchema = Schema.Struct({
  note: Schema.NullOr(Schema.String).annotate({
    description:
      'The new note for the version. Sending `null`, an empty string, or a whitespace-only string clears the note.',
    jsonSchemaExamples: ['Switched to the v2 orders endpoint'],
  }),
}).annotate({ description: 'Payload for updating a data connector version.' })

export type UpdateDataConnectorVersionRequest = Schema.Schema.Type<
  typeof UpdateDataConnectorVersionRequestSchema
>

export const DeletedDataConnectorObjectSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the data connector.',
      jsonSchemaExamples: ['125'],
    }),
  ),
  object: Schema.optionalKey(
    Schema.Literal('data_connector').annotate({
      description: 'The type of object which was deleted.',
      jsonSchemaExamples: ['data_connector'],
    }),
  ),
  deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the data connector was deleted successfully.',
      jsonSchemaExamples: [true],
    }),
  ),
}).annotate({ description: 'Response returned when a data connector is deleted.' })

export type DeletedDataConnectorObject = Schema.Schema.Type<typeof DeletedDataConnectorObjectSchema>

export const DataEventSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('event').annotate({
      description: 'The type of the object',
      jsonSchemaExamples: ['event'],
    }),
  ),
  event_name: Schema.String.annotate({
    description:
      "The name of the event that occurred. This is presented to your App's admins when filtering and creating segments - a good event name is typically a past tense 'verb-noun' combination, to improve readability, for example `updated-plan`.",
    jsonSchemaExamples: ['invited-friend'],
  }),
  created_at: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The time the event occurred as a UTC Unix timestamp',
    jsonSchemaExamples: [1671028894],
  }),
  user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Your identifier for the user.',
      jsonSchemaExamples: ['314159'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Your identifier for a lead or a user.',
      jsonSchemaExamples: ['8a88a590-e1c3-41e2-a502-e0649dbf721c'],
    }),
  ),
  intercom_user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Intercom identifier for the user.',
      jsonSchemaExamples: ['63a0979a5eeebeaf28dd56ba'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An email address for your user. An email should only be used where your application uses email to uniquely identify users.',
      jsonSchemaExamples: ['frodo.baggins@example.com'],
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Union([
        Schema.String,
        Schema.Number.check(Schema.isInt()),
        Schema.Number,
        Schema.Boolean,
        Schema.Struct({}),
      ]),
    ).annotate({
      description: 'Optional metadata about the event. Values keep the type they were sent with.',
      jsonSchemaExamples: [{ invite_code: 'ADDAFRIEND' }],
    }),
  ),
}).annotate({ description: 'Data events are used to notify Intercom of changes to your data.' })

export type DataEvent = Schema.Schema.Type<typeof DataEventSchema>

export const DataEventListSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('event.list').annotate({
      description: 'The type of the object',
      jsonSchemaExamples: ['event.list'],
    }),
  ),
  events: Schema.optionalKey(
    Schema.Array(DataEventSchema).annotate({ description: 'A list of data events' }),
  ),
  pages: Schema.optionalKey(
    Schema.Struct({
      next: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'https://api.intercom.io/events?per_page=2&before=1389913941064&intercom_user_id=63a0979a5eeebeaf28dd56ba&type=user"',
          ],
        }),
      ),
      since: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'https://api.intercom.io/events?intercom_user_id=63a0979a5eeebeaf28dd56ba&type=user&since=1389913941065',
          ],
        }),
      ),
    }).annotate({ description: 'Pagination' }),
  ),
}).annotate({ description: 'This will return a list of data events for the App.' })

export type DataEventList = Schema.Schema.Type<typeof DataEventListSchema>

export const DataEventSummaryItemSchema = Schema.NullOr(
  Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the event',
        jsonSchemaExamples: ['placed-order'],
      }),
    ),
    first: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The first time the event was sent',
        jsonSchemaExamples: ['2014-01-16T23:12:21.000+00:00'],
      }),
    ),
    last: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The last time the event was sent',
        jsonSchemaExamples: ['2014-01-16T23:12:21.000+00:00 '],
      }),
    ),
    count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of times the event was sent',
        jsonSchemaExamples: [1],
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The description of the event',
        jsonSchemaExamples: ['A user placed an order'],
      }),
    ),
  }),
).annotate({ description: 'This will return a summary of a data event for the App.' })

export type DataEventSummaryItem = Schema.Schema.Type<typeof DataEventSummaryItemSchema>

export const DataEventSummarySchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('event.summary').annotate({
      description: 'The type of the object',
      jsonSchemaExamples: ['event.summary'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The email address of the user',
      jsonSchemaExamples: ['Sam.Sung@example.com'],
    }),
  ),
  intercom_user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Intercom user ID of the user',
      jsonSchemaExamples: ['63a0979a5eeebeaf28dd56ba'],
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The user ID of the user',
      jsonSchemaExamples: ['62b997f288e14803c5006932'],
    }),
  ),
  events: Schema.optionalKey(
    Schema.Array(DataEventSummaryItemSchema).annotate({ description: 'A summary of data events' }),
  ),
}).annotate({ description: 'This will return a summary of data events for the App.' })

export type DataEventSummary = Schema.Schema.Type<typeof DataEventSummarySchema>

export const DataExportSchema = Schema.Struct({
  job_identifier: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identifier for your job.',
      jsonSchemaExamples: ['orzzsbd7hk67xyu'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
      'pending',
      'in_progress',
      'failed',
      'completed',
      'no_data',
      'canceled',
    ]).annotate({ description: 'The current state of your job.', jsonSchemaExamples: ['pending'] }),
  ),
  download_expires_at: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time after which you will not be able to access the data, as a Unix timestamp. It is one week from the time the job was created. Empty until the job completes.',
      jsonSchemaExamples: ['1674917488'],
    }),
  ),
  download_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The location where you can download your data. Empty until the job completes.',
      jsonSchemaExamples: ['https://api.intercom.io/download/content/data/orzzsbd7hk67xyu'],
    }),
  ),
}).annotate({
  description:
    'The data export API is used to export message delivery and engagement statistics for outbound content (Emails, Posts, Custom Bots, Surveys, Tours, Series, and more) sent in a given timeframe. The exported data includes who received each message, when they received it, and how they engaged with it (opens, clicks, replies, completions, dismissals, unsubscribes, and bounces).',
})

export type DataExport = Schema.Schema.Type<typeof DataExportSchema>

export const DataExportCsvSchema = Schema.Struct({
  user_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The user_id of the user who was sent the message.' }),
  ),
  user_external_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The external_user_id of the user who was sent the message',
    }),
  ),
  company_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The company ID of the user in relation to the message that was sent. Will return -1 if no company is present.',
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({ description: 'The users email who was sent the message.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The full name of the user receiving the message' }),
  ),
  ruleset_id: Schema.optionalKey(Schema.String.annotate({ description: 'The id of the message.' })),
  content_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The specific content that was received. In an A/B test each version has its own Content ID.',
    }),
  ),
  content_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Email, Chat, Post etc.' }),
  ),
  content_title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The title of the content you see in your Intercom workspace.',
    }),
  ),
  ruleset_version_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'As you edit content we record new versions. This ID can help you determine which version of a piece of content that was received.',
    }),
  ),
  receipt_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID for this receipt. Will be included with any related stats in other files to identify this specific delivery of a message.',
    }),
  ),
  received_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp for when the receipt was recorded.',
    }),
  ),
  series_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The id of the series that this content is part of. Will return -1 if not part of a series.',
    }),
  ),
  series_title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The title of the series that this content is part of.',
    }),
  ),
  node_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The id of the series node that this ruleset is associated with. Each block in a series has a corresponding node_id.',
    }),
  ),
  first_reply: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "The first time a user replied to this message if the content was able to receive replies. Only events within the export job's requested date range are counted.",
    }),
  ),
  first_completion: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "The first time a user completed this message if the content was able to be completed e.g. Tours, Surveys. Only events within the export job's requested date range are counted.",
    }),
  ),
  first_series_completion: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "The first time the series this message was a part of was completed by the user. Only events within the export job's requested date range are counted.",
    }),
  ),
  first_series_disengagement: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "The first time the series this message was a part of was disengaged by the user. Only events within the export job's requested date range are counted.",
    }),
  ),
  first_series_exit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "The first time the series this message was a part of was exited by the user. Only events within the export job's requested date range are counted.",
    }),
  ),
  first_goal_success: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "The first time the user met this messages associated goal if one exists. Only events within the export job's requested date range are counted.",
    }),
  ),
  first_open: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "The first time the user opened this message. Only events within the export job's requested date range are counted.",
    }),
  ),
  first_click: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "The first time the series the user clicked on a link within this message. Only events within the export job's requested date range are counted.",
    }),
  ),
  first_dismisall: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "The first time the series the user dismissed this message. Only events within the export job's requested date range are counted.",
    }),
  ),
  first_unsubscribe: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "The first time the user unsubscribed from this message. Only events within the export job's requested date range are counted.",
    }),
  ),
  first_hard_bounce: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "The first time this message hard bounced for this user. Only events within the export job's requested date range are counted.",
    }),
  ),
}).annotate({ description: 'A CSV output file' })

export type DataExportCsv = Schema.Schema.Type<typeof DataExportCsvSchema>

export const DeletedArticleObjectSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the article which you provided in the URL.',
      jsonSchemaExamples: ['6890762'],
    }),
  ),
  object: Schema.optionalKey(
    Schema.Literal('article').annotate({
      description: 'The type of object which was deleted. - article',
      jsonSchemaExamples: ['article'],
    }),
  ),
  deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the article was deleted successfully or not.',
      jsonSchemaExamples: [true],
    }),
  ),
}).annotate({ description: 'Response returned when an object is deleted' })

export type DeletedArticleObject = Schema.Schema.Type<typeof DeletedArticleObjectSchema>

export const DeletedInternalArticleObjectSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the internal article which you provided in the URL.',
      jsonSchemaExamples: ['6890762'],
    }),
  ),
  object: Schema.optionalKey(
    Schema.Literal('internal_article').annotate({
      description: 'The type of object which was deleted. - internal_article',
      jsonSchemaExamples: ['internal_article'],
    }),
  ),
  deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the internal article was deleted successfully or not.',
      jsonSchemaExamples: [true],
    }),
  ),
}).annotate({ description: 'Response returned when an object is deleted' })

export type DeletedInternalArticleObject = Schema.Schema.Type<
  typeof DeletedInternalArticleObjectSchema
>

export const DeletedCollectionObjectSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the collection which you provided in the URL.',
      jsonSchemaExamples: ['6890762'],
    }),
  ),
  object: Schema.optionalKey(
    Schema.Literal('collection').annotate({
      description: 'The type of object which was deleted. - `collection`',
      jsonSchemaExamples: ['collection'],
    }),
  ),
  deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the collection was deleted successfully or not.',
      jsonSchemaExamples: [true],
    }),
  ),
}).annotate({ description: 'Response returned when an object is deleted' })

export type DeletedCollectionObject = Schema.Schema.Type<typeof DeletedCollectionObjectSchema>

export const DeletedCompanyObjectSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the company which is given by Intercom.',
      jsonSchemaExamples: ['5b7e8b2f-7a1a-4e6c-8e1b-4f9d4f4c4d4f'],
    }),
  ),
  object: Schema.optionalKey(
    Schema.Literal('company').annotate({
      description: 'The type of object which was deleted. - `company`',
      jsonSchemaExamples: ['company'],
    }),
  ),
  deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Always `true`. The contacts are detached after the response is sent.',
      jsonSchemaExamples: [true],
    }),
  ),
}).annotate({ description: 'Response returned when an object is deleted' })

export type DeletedCompanyObject = Schema.Schema.Type<typeof DeletedCompanyObjectSchema>

export const DeletedObjectSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the news item which you provided in the URL.',
      jsonSchemaExamples: ['6890762'],
    }),
  ),
  object: Schema.optionalKey(
    Schema.Literal('news-item').annotate({
      description: 'The type of object which was deleted - news-item.',
      jsonSchemaExamples: ['news-item'],
    }),
  ),
  deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the news item was deleted successfully or not.',
      jsonSchemaExamples: [true],
    }),
  ),
}).annotate({ description: 'Response returned when an object is deleted' })

export type DeletedObject = Schema.Schema.Type<typeof DeletedObjectSchema>

export const DeletedNoteObjectSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the note which you provided in the URL.',
      jsonSchemaExamples: ['34'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('note').annotate({
      description: 'The type of object which was deleted. - `note`',
      jsonSchemaExamples: ['note'],
    }),
  ),
  deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the note was deleted successfully or not.',
      jsonSchemaExamples: [true],
    }),
  ),
}).annotate({ description: 'Response returned when an object is deleted' })

export type DeletedNoteObject = Schema.Schema.Type<typeof DeletedNoteObjectSchema>

export const DetachContactFromConversationRequestSchema = Schema.Struct({
  admin_id: Schema.String.annotate({
    description: 'The `id` of the admin who is performing the action.',
    jsonSchemaExamples: ['5017690'],
  }),
})

export type DetachContactFromConversationRequest = Schema.Schema.Type<
  typeof DetachContactFromConversationRequestSchema
>

export const EmailSettingSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of object',
      jsonSchemaExamples: ['email_setting'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique email setting identifier',
      jsonSchemaExamples: ['10'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Full sender email address',
      jsonSchemaExamples: ['support@company.com'],
    }),
  ),
  verified: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the email address has been verified',
      jsonSchemaExamples: [true],
    }),
  ),
  domain: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Domain portion of the email address',
      jsonSchemaExamples: ['company.com'],
    }),
  ),
  brand_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Associated brand identifier',
      jsonSchemaExamples: ['10'],
    }),
  ),
  forwarding_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether email forwarding is active',
      jsonSchemaExamples: [true],
    }),
  ),
  forwarded_email_last_received_at: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Unix timestamp of last forwarded email received (null if never)',
      jsonSchemaExamples: [1710498600],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Unix timestamp of creation',
      jsonSchemaExamples: [1692530400],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Unix timestamp of last modification',
      jsonSchemaExamples: [1710498600],
    }),
  ),
}).annotate({ description: 'Represents a sender email address configuration' })

export type EmailSetting = Schema.Schema.Type<typeof EmailSettingSchema>

export const EmailListSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of object', jsonSchemaExamples: ['list'] }),
  ),
  data: Schema.optionalKey(Schema.Array(EmailSettingSchema)),
}).annotate({ description: 'A list of email settings' })

export type EmailList = Schema.Schema.Type<typeof EmailListSchema>

export const ErrorSchema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'The type is error.list',
    jsonSchemaExamples: ['error.list'],
  }),
  request_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: '',
      jsonSchemaExamples: ['f93ecfa8-d08a-4325-8694-89aeb89c8f85'],
    }),
  ),
  errors: Schema.Array(
    Schema.Struct({
      code: Schema.Union([Schema.String, Schema.Number.check(Schema.isInt())]).annotate({
        description:
          'A string indicating the kind of error, used to further qualify the HTTP response code. A few request validation errors send an HTTP status code as an integer here instead, for example `422`.',
        jsonSchemaExamples: ['unauthorized'],
      }),
      message: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Optional. Human readable description of the error.',
          jsonSchemaExamples: ['Access Token Invalid'],
        }),
      ),
      data: Schema.optionalKey(
        Schema.NullOr(Schema.Unknown).annotate({
          description:
            'Optional. Extra detail about the error, for example `required_permissions` on a 403 `action_forbidden` error.',
          jsonSchemaExamples: [{ required_permissions: ['read_conversations'] }],
        }),
      ),
    }),
  ).annotate({ description: 'An array of one or more error objects' }),
}).annotate({
  description:
    'The API will return an Error List for a failed request, which will contain one or more Error objects.',
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const ExternalPageSchema = Schema.Struct({
  type: Schema.Literal('external_page')
    .pipe(Schema.withDecodingDefault(Effect.succeed('external_page')))
    .annotate({ description: 'Always external_page', jsonSchemaExamples: ['external_page'] }),
  id: Schema.String.annotate({
    description: 'The unique identifier for the external page which is given by Intercom.',
    jsonSchemaExamples: ['1234'],
  }),
  title: Schema.String.annotate({
    description: 'The title of the external page.',
    jsonSchemaExamples: ['Getting started with...'],
  }),
  html: Schema.String.annotate({
    description: 'The body of the external page in HTML.',
    jsonSchemaExamples: ['<p>Hello world!</p>'],
  }),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URL of the external page. This will be used by Fin to link end users to the page it based its answer on.',
      jsonSchemaExamples: ['https://help.example.com/en/articles/1234-getting-started'],
    }),
  ),
  ai_agent_availability: Schema.Boolean.annotate({
    description: 'Whether the external page should be used to answer questions by AI Agent.',
    jsonSchemaExamples: [true],
  }),
  ai_copilot_availability: Schema.Boolean.annotate({
    description: 'Whether the external page should be used to answer questions by AI Copilot.',
    jsonSchemaExamples: [true],
  }),
  ai_sales_agent_availability: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the external page should be used to answer questions by AI Sales Agent.',
      jsonSchemaExamples: [true],
    }),
  ),
  fin_availability: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Deprecated. Use ai_agent_availability and ai_copilot_availability instead.',
      jsonSchemaExamples: [true],
    }),
  ),
  locale: Schema.String.annotate({
    description: 'The language code of the external page, for example `en` or `fr`.',
    jsonSchemaExamples: ['en'],
  }),
  source_id: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The unique identifier for the source of the external page which was given by Intercom. Every external page must be associated with a Content Import Source which represents the place it comes from and from which it inherits a default audience (configured in the UI). For a new source, make a POST request to the Content Import Source endpoint and an ID for the source will be returned in the response.',
    jsonSchemaExamples: [1234],
  }),
  external_id: Schema.String.annotate({
    description:
      'The identifier for the external page which was given by the source. Must be unique for the source.',
    jsonSchemaExamples: ['5678'],
  }),
  audience_ids: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'The list of audience IDs that this external page is targeted to for Fin AI Agent. Empty when the external page has no audience targeting.',
      jsonSchemaExamples: [[1, 2]],
    }),
  ),
  created_at: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The time when the external page was created.',
    jsonSchemaExamples: [1672928359],
  }),
  updated_at: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The time when the external page was last updated.',
    jsonSchemaExamples: [1672928610],
  }),
  last_ingested_at: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The time when the external page was last ingested.',
    jsonSchemaExamples: [1672928610],
  }),
  tags: Schema.optionalKey(
    TagsSchema.annotate({ description: 'The tags applied to the external page.' }),
  ),
}).annotate({ description: 'External pages that you have added to your Fin Content Library.' })

export type ExternalPage = Schema.Schema.Type<typeof ExternalPageSchema>

export const ExternalPagesListSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('list').annotate({
      description: 'The type of the object - `list`.',
      jsonSchemaExamples: ['list'],
    }),
  ),
  pages: Schema.optionalKey(PagesLinkSchema),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'A count of the total number of external pages.',
      jsonSchemaExamples: [1],
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(ExternalPageSchema).annotate({ description: 'An array of External Page objects' }),
  ),
}).annotate({ description: 'This will return a list of external pages for the App.' })

export type ExternalPagesList = Schema.Schema.Type<typeof ExternalPagesListSchema>

export const FinAgentMessageSchema = Schema.Struct({
  author: Schema.Literals(['user', 'agent', 'fin']).annotate({
    description:
      'The author that created the message. In `conversation_metadata.history`, only `user` and `agent` are accepted.',
    jsonSchemaExamples: ['user'],
  }),
  body: Schema.String.annotate({
    description:
      "The body of the message. Accepts both plain text and HTML format.\nFor the message you send to Fin, this is the user's message. For an `agent` item in `conversation_metadata.history`, it is the agent's message.\nFin's response is returned in the format set by `response_format` (HTML by default).\n",
    jsonSchemaExamples: ['How can I see my account details?'],
  }),
  timestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The timestamp when the message was created.\nUsed to deduplicate messages sent within a 5 minute window.\nIdeally should include milliseconds for higher precision.\nSend `timestamp` or `timestamp_ms`; at least one is required. If you send both, `timestamp_ms` is used.\nOn the top-level `message`, sending neither fails with a 422 error (`message: timestamp_ms is required`). In `conversation_metadata.history`, an item with neither causes the whole history to be ignored.\n',
      jsonSchemaExamples: ['2025-01-24T10:01:20.000Z'],
    }),
  ),
  timestamp_ms: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The timestamp when the message was created, with millisecond precision.\nAccepted in place of `timestamp` when you send a message, and also present in webhook event responses (fin_replied). At least one of `timestamp` or `timestamp_ms` is required.\n',
      jsonSchemaExamples: ['2025-01-24T10:01:20.456Z'],
    }),
  ),
}).annotate({ description: 'A message exchanged within a Fin Agent conversation.' })

export type FinAgentMessage = Schema.Schema.Type<typeof FinAgentMessageSchema>

export const FinAgentUserSchema = Schema.Struct({
  id: Schema.String.annotate({
    description:
      'The ID of the user. This value will be used to uniquely identify the user\nduring a conversation with Fin. Maps to the user_id field on the Intercom User object.\n',
    jsonSchemaExamples: ['123456'],
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the user.',
      jsonSchemaExamples: ['John Doe'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({
      description: 'The email of the user.',
      jsonSchemaExamples: ['john.doe@example.com'],
    }),
  ),
  attributes: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'A hash of attributes associated with the user.\nAttributes can be used by Fin to target content and responses.\nLimit to 10 attributes.\n',
      jsonSchemaExamples: [{ plan_type: 'Pro', subscription_status: 'active' }],
    }),
  ),
}).annotate({ description: 'A user object representing the user in a Fin Agent conversation.' })

export type FinAgentUser = Schema.Schema.Type<typeof FinAgentUserSchema>

export const FinAgentAttachmentSchema = Schema.Struct({
  type: Schema.Literals(['url', 'file']).annotate({
    description: 'The type of attachment.',
    jsonSchemaExamples: ['url'],
  }),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        "The URL of the attachment. Required when type is 'url'. Must be publicly accessible.",
      jsonSchemaExamples: ['https://example.com/document.pdf'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the file. Required when type is 'file'.",
      jsonSchemaExamples: ['screenshot.png'],
    }),
  ),
  content_type: Schema.optionalKey(
    Schema.String.annotate({
      description: "The MIME type of the file. Required when type is 'file'.",
      jsonSchemaExamples: ['image/png'],
    }),
  ),
  data: Schema.optionalKey(
    Schema.String.annotate({
      description: "Base64-encoded file data. Required when type is 'file'.",
      jsonSchemaExamples: ['iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk...'],
    }),
  ),
}).annotate({
  description:
    'An attachment object representing a file or URL attachment included with a message.\nAttachments can be used to provide additional context to Fin.\nMaximum of 10 attachments per request.\n',
})

export type FinAgentAttachment = Schema.Schema.Type<typeof FinAgentAttachmentSchema>

export const FinAgentConversationMetadataSchema = Schema.Struct({
  history: Schema.optionalKey(
    Schema.Array(FinAgentMessageSchema)
      .check(Schema.isMaxLength(10))
      .annotate({
        description:
          'An array of previous messages in the conversation before Fin is initialized.\nThis data provides context to Fin and helps generate a better answer.\nLimit to the last 10 messages.\nOnly `user` and `agent` authors are accepted. If any item is invalid, for example it has no `timestamp` or `timestamp_ms`, or has another author, the whole history is ignored.\n',
      }),
  ),
  attributes: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'A hash of attributes associated with the conversation.\nThese attributes can be used by Fin to provide more contextual responses.\nLimit to 20 attributes.\n',
      jsonSchemaExamples: [{ priority_level: 'high', department: 'sales' }],
    }),
  ),
}).annotate({ description: 'Metadata about the conversation, including history and attributes.' })

export type FinAgentConversationMetadata = Schema.Schema.Type<
  typeof FinAgentConversationMetadataSchema
>

export const FinAgentAttributeErrorsSchema = Schema.Struct({
  user: Schema.optionalKey(
    Schema.Struct({
      attributes: Schema.optionalKey(
        Schema.Record(Schema.String, Schema.String).annotate({
          description: 'Map of user attribute names to error messages.',
          jsonSchemaExamples: [{ invalid_attr: "User attribute 'invalid_attr' does not exist" }],
        }),
      ),
    }).annotate({ description: 'User-related attribute errors.' }),
  ),
  conversation: Schema.optionalKey(
    Schema.Struct({
      attributes: Schema.optionalKey(
        Schema.Record(Schema.String, Schema.String).annotate({
          description: 'Map of conversation attribute names to error messages.',
          jsonSchemaExamples: [{ bad_attr: "Conversation attribute 'bad_attr' does not exist" }],
        }),
      ),
    }).annotate({ description: 'Conversation-related attribute errors.' }),
  ),
}).annotate({
  description: 'Contains error details if any user or conversation attribute updates failed.',
})

export type FinAgentAttributeErrors = Schema.Schema.Type<typeof FinAgentAttributeErrorsSchema>

export const FinAgentStatusUpdatedEventSchema = Schema.Struct({
  event_name: Schema.Literal('fin_status_updated').annotate({
    description: 'The name of the event.',
    jsonSchemaExamples: ['fin_status_updated'],
  }),
  conversation_id: Schema.String.annotate({
    description: 'The ID of the conversation.',
    jsonSchemaExamples: ['123456'],
  }),
  user_id: Schema.String.annotate({
    description: 'The ID of the user.',
    jsonSchemaExamples: ['7891'],
  }),
  status: Schema.Literals([
    'thinking',
    'awaiting_user_reply',
    'escalated',
    'resolved',
    'complete',
  ]).annotate({
    description:
      "Fin's current status.\n- thinking: Fin has started running a procedure. Not sent on every turn\n- awaiting_user_reply: Fin has finished replying and is waiting for the user to respond\n- escalated: The conversation has been escalated to a human\n- resolved: The user's query has been resolved\n- complete: Fin has completed its workflow. When CSAT is enabled a csat_requested event may follow\n",
    jsonSchemaExamples: ['escalated'],
  }),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A human-readable explanation of why the conversation was escalated.\nOnly present when status is \'escalated\'.\n\nWhen you escalate deterministically with `/fin/escalate`, the reason is always\n"Escalation requested via API".\n\nThe following reasons apply to Fin-decided escalations when Fin owns the\nconversation (`/fin/start`, `/fin/procedures/{procedure_id}/run`, and\n`/fin/reply` on a conversation that was started that way). `/fin/ask` can\nreport any of them, because escalation rules still apply and the conversation\ncan still be routed to a team or finish without resolution. On an Ask,\n"Escalation requested by user" normally only follows an escalation rule match.\n- "Escalation requested by user"\n- "Escalation rule: {rule_name}"\n- "Escalation rule matched"\n- "Routed to team"\n- "Conversation finished without resolution"\n\n"Escalation requested by user" is sent whenever Fin decides to hand over, not\nonly when the user asks for a human, for example on a procedure handoff or a\ncustom answer handover. It also follows an escalation rule match, as a second\n`escalated` event after the rule\'s reason. While a procedure is running, every\nescalation Fin decides on reports it.\n',
      jsonSchemaExamples: ['Escalation requested via API'],
    }),
  ),
  created_at_ms: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp the event was created at, with millisecond precision.',
    jsonSchemaExamples: ['2025-01-24T10:00:00.123Z'],
  }),
}).annotate({
  description:
    "Event fired when Fin's status changes during a conversation.\nDelivered via webhooks. Fin will report its status to the client via this event.\n",
})

export type FinAgentStatusUpdatedEvent = Schema.Schema.Type<typeof FinAgentStatusUpdatedEventSchema>

export const FinAgentRepliedEventSchema = Schema.Struct({
  event_name: Schema.Literal('fin_replied').annotate({
    description: 'The name of the event.',
    jsonSchemaExamples: ['fin_replied'],
  }),
  conversation_id: Schema.String.annotate({
    description: 'The ID of the conversation.',
    jsonSchemaExamples: ['123456'],
  }),
  user_id: Schema.String.annotate({
    description: 'The ID of the user.',
    jsonSchemaExamples: ['7891'],
  }),
  message: Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A unique identifier for this message.',
        jsonSchemaExamples: ['98765'],
      }),
    ),
    author: Schema.Literal('fin').annotate({
      description: "The author of the message (always 'fin' for this event).",
      jsonSchemaExamples: ['fin'],
    }),
    body: Schema.String.annotate({
      description: "The body of Fin's response, in the format given by `format` (HTML by default).",
      jsonSchemaExamples: [
        '<p>You can see your account details by clicking on the <em>Account</em> tab in the top right corner of the screen.</p>',
      ],
    }),
    format: Schema.optionalKey(
      Schema.Literals(['html', 'markdown']).annotate({
        description:
          'Present only when the request set `response_format` to `markdown`. `markdown` when Fin converted the reply to Markdown, or `html` if it could not convert the reply and sent HTML instead. When absent, `body` is HTML.',
      }),
    ),
    timestamp_ms: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The timestamp the message was created at, with millisecond precision.',
      jsonSchemaExamples: ['2025-01-24T09:01:00.456Z'],
    }),
    sources: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          title: Schema.String.annotate({
            description: 'The title of the source.',
            jsonSchemaExamples: ['Managing your account'],
          }),
          type: Schema.Literals(['article', 'external']).annotate({
            description: 'Whether the source is an Intercom article or external content.',
            jsonSchemaExamples: ['article'],
          }),
          url: Schema.String.annotate({
            description: 'The URL of the source.',
            jsonSchemaExamples: [
              'https://www.example.com/help/en/articles/1-managing-your-account',
            ],
          }),
        }),
      ).annotate({
        description:
          'The content sources Fin used to generate this reply, in the same order as the\n[n] citation markers in the body. Present only when Fin cited content.\n',
        jsonSchemaExamples: [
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
  }).annotate({ description: "Fin's answer to the user's query." }),
  status: Schema.Literals(['replying', 'awaiting_user_reply', 'complete']).annotate({
    description:
      "Fin's current status.\n- replying: Intermediate reply part; more parts may follow\n- awaiting_user_reply: Legacy status; instead use the fin_status_updated event with 'awaiting_user_reply', which fires once Fin's reply is done\n- complete: Fin's reply is final and no user reply is expected. Sent for one-shot Ask replies only\n",
    jsonSchemaExamples: ['replying'],
  }),
  created_at_ms: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp the event was created at, with millisecond precision.',
    jsonSchemaExamples: ['2025-01-24T10:00:00.123Z'],
  }),
}).annotate({
  description:
    "Event fired when Fin replies to a user.\nDelivered via webhooks. The content of the response will be contained in the message object.\nIntermediate replies have status 'replying'; a separate fin_status_updated event with 'awaiting_user_reply' fires once Fin's reply is done.\n",
})

export type FinAgentRepliedEvent = Schema.Schema.Type<typeof FinAgentRepliedEventSchema>

export const FinAgentCsatRequestedEventSchema = Schema.Struct({
  event_name: Schema.Literal('csat_requested').annotate({
    description: 'The name of the event.',
    jsonSchemaExamples: ['csat_requested'],
  }),
  conversation_id: Schema.String.annotate({
    description: 'The ID of the conversation.',
    jsonSchemaExamples: ['123456'],
  }),
  user_id: Schema.String.annotate({
    description: 'The ID of the user.',
    jsonSchemaExamples: ['7891'],
  }),
  csat: Schema.Struct({
    options: Schema.Array(
      Schema.Struct({
        key: Schema.Literals(['terrible', 'bad', 'ok', 'good', 'amazing']).annotate({
          description: "The stable key to send back as 'rating' on POST /fin/csat.",
          jsonSchemaExamples: ['amazing'],
        }),
        emoji: Schema.String.annotate({
          description: 'The emoji representing this rating.',
          jsonSchemaExamples: ['🤩'],
        }),
        label: Schema.String.annotate({
          description:
            "The human-readable label for this rating, localised to the conversation's\ndetected language. Distinct from 'key' — display the label, but send back\nthe key.\n",
          jsonSchemaExamples: ['Amazing'],
        }),
      }),
    ).annotate({
      description: 'The ordered rating options to show the user.',
      jsonSchemaExamples: [
        [
          { key: 'good', emoji: '😃', label: 'Great' },
          { key: 'amazing', emoji: '🤩', label: 'Amazing' },
        ],
      ],
    }),
  }).annotate({
    description: 'The rating survey to present to the user.',
    jsonSchemaExamples: [
      {
        options: [
          { key: 'good', emoji: '😃', label: 'Great' },
          { key: 'amazing', emoji: '🤩', label: 'Amazing' },
        ],
      },
    ],
  }),
  created_at_ms: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp the event was created at, with millisecond precision.',
    jsonSchemaExamples: ['2025-01-24T10:00:00.123Z'],
  }),
}).annotate({
  description:
    "Event fired when Fin asks the user to rate the conversation.\nDelivered via webhooks. Carries the rating options to present to the user; submit\nthe user's choice with POST /fin/csat. Unlike the reply events it has no message — a\nrating survey is a set of options to choose from, not readable text.\n",
})

export type FinAgentCsatRequestedEvent = Schema.Schema.Type<typeof FinAgentCsatRequestedEventSchema>

export const TeammateReferenceSchema = Schema.Struct({
  type: Schema.Literals(['admin', 'team', 'bot']).annotate({
    description: 'The type of teammate',
    jsonSchemaExamples: ['admin'],
  }),
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The unique identifier of the teammate',
    jsonSchemaExamples: [123],
  }),
  name: Schema.String.annotate({
    description: 'The display name of the teammate',
    jsonSchemaExamples: ['Jane Example'],
  }),
  email: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
    ).annotate({
      description: 'The email address of the teammate (optional for teams/bots)',
      jsonSchemaExamples: ['jane@example.com'],
    }),
  ),
}).annotate({ description: 'A reference to a teammate' })

export type TeammateReference = Schema.Schema.Type<typeof TeammateReferenceSchema>

export const HandlingEventSchema = Schema.Struct({
  teammate: TeammateReferenceSchema,
  type: Schema.Literals(['paused', 'resumed']).annotate({
    description: 'The type of handling event',
    jsonSchemaExamples: ['paused'],
  }),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'ISO8601 timestamp when the event occurred',
    jsonSchemaExamples: ['2026-01-09T09:00:00Z'],
  }),
  reason: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Optional reason for the event (e.g., "Paused", "Away")',
      jsonSchemaExamples: ['Paused'],
    }),
  ),
}).annotate({ description: 'A pause or resume event for a conversation' })

export type HandlingEvent = Schema.Schema.Type<typeof HandlingEventSchema>

export const HandlingEventListSchema = Schema.Struct({
  handling_events: Schema.optionalKey(
    Schema.Array(HandlingEventSchema).annotate({ description: 'Array of handling events' }),
  ),
}).annotate({ description: 'A list of handling events for a conversation' })

export type HandlingEventList = Schema.Schema.Type<typeof HandlingEventListSchema>

export const HitlEventSchema = Schema.Struct({
  hitl_cycle_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies the consultation this event belongs to. The same on every event of one consultation, so it is not unique per event.',
      jsonSchemaExamples: ['3f2a91c4-8e77-4d61-9a2b-0c5d7e1f4a80'],
    }),
  ),
  event_type: Schema.optionalKey(
    Schema.Literals([
      'fin_consultation_started',
      'fin_draft_proposed',
      'fin_teammate_input_received',
      'fin_draft_revised',
      'fin_consultation_finished',
    ]).annotate({
      description: 'What happened.',
      jsonSchemaExamples: ['fin_consultation_started'],
    }),
  ),
  conversation_part_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The conversation part this event relates to, where one exists.',
      jsonSchemaExamples: ['4471002'],
    }),
  ),
  rule_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The escalation rule that triggered the consultation, as recorded when it began. Null if no rule triggered it.',
      jsonSchemaExamples: ['88'],
    }),
  ),
  rule_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "The rule's name as recorded when the consultation began, which may differ from its current name.",
      jsonSchemaExamples: ['Refunds over $100'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Unix timestamp for when the event occurred. Approximate on `fin_draft_proposed`.',
      jsonSchemaExamples: [1767225600],
    }),
  ),
  data: Schema.optionalKey(
    Schema.Struct({
      channel: Schema.optionalKey(
        Schema.Literals(['email', 'chat', 'voice', 'unknown']).annotate({
          description: 'The channel the conversation was on when Fin consulted a teammate.',
          jsonSchemaExamples: ['email'],
        }),
      ),
      rule_threshold_percent: Schema.optionalKey(
        Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
          description: 'The confidence threshold the rule required, as a percentage.',
          jsonSchemaExamples: [60],
        }),
      ),
      confidence_percent: Schema.optionalKey(
        Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
          description:
            'How confident Fin was in its answer, as a percentage. Compare against `rule_threshold_percent`.',
          jsonSchemaExamples: [42],
        }),
      ),
      sharp_ask: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'The question Fin put to the teammate.',
          jsonSchemaExamples: ['How long do refunds take?'],
        }),
      ),
      ask_rationale: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Why Fin needed to ask.',
          jsonSchemaExamples: ['No article covers refund timelines.'],
        }),
      ),
      issue_summary: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: "Fin's summary of what the customer needs.",
          jsonSchemaExamples: ['Customer chasing a refund.'],
        }),
      ),
      customer_question: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: "The customer's message that prompted the consultation.",
          jsonSchemaExamples: ['Where is my refund?'],
        }),
      ),
      draft: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'The reply Fin proposed to the teammate.',
          jsonSchemaExamples: ['Refunds are processed within 30 days.'],
        }),
      ),
      round_index: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Which round of teammate feedback this event belongs to, starting at 1.',
          jsonSchemaExamples: [1],
        }),
      ),
      teammate_input: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'The feedback the teammate gave Fin.',
          jsonSchemaExamples: ['Tell them 5 business days.'],
        }),
      ),
      reviewer_admin_id: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'The teammate involved in this event — who gave the feedback, or who approved the draft or took over.',
          jsonSchemaExamples: ['4001'],
        }),
      ),
      regeneration_outcome: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'How Fin responded to the feedback. `answer` means it produced a revised draft, and is the only value accompanied by a `fin_draft_revised` event. `no_answer` means it had nothing to send, `failed` that regeneration failed, `consult_teammate` that it asked the teammate again, and `pending` that the consultation ended before Fin responded.',
          jsonSchemaExamples: ['answer'],
        }),
      ),
      revised_draft: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: "The reply Fin produced after the teammate's feedback.",
          jsonSchemaExamples: ['Refunds take 5 business days.'],
        }),
      ),
      outcome: Schema.optionalKey(
        Schema.Literals([
          'approved',
          'taken_over',
          'timed_out_sent',
          'timed_out_escalated',
          'superseded',
        ]).annotate({
          description: 'How the consultation ended.',
          jsonSchemaExamples: ['approved'],
        }),
      ),
      approved_draft_type: Schema.optionalKey(
        Schema.NullOr(Schema.Literals(['original', 'revised'])).annotate({
          description:
            "Whether the teammate approved Fin's original draft or the one it revised after their feedback.",
          jsonSchemaExamples: ['revised'],
        }),
      ),
      final_draft: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'The reply as it stood when the consultation ended.',
          jsonSchemaExamples: ['Refunds take 5 business days.'],
        }),
      ),
      sent_text: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'What was sent to the customer. Null when nothing was sent.',
          jsonSchemaExamples: ['Refunds take 5 business days.'],
        }),
      ),
      duration_seconds: Schema.optionalKey(
        Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
          description: 'How long the consultation took, in seconds.',
          jsonSchemaExamples: [180],
        }),
      ),
      rounds_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'How many rounds of teammate feedback the consultation had. Only the ten most recent are returned as events, so this can exceed the number of `fin_teammate_input_received` events.',
          jsonSchemaExamples: [1],
        }),
      ),
      payload_truncated: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether any text on this consultation was too long to store in full and was cut.',
          jsonSchemaExamples: [false],
        }),
      ),
    }).annotate({
      description:
        'Fields specific to this event. Which are present depends on `event_type` — see the endpoint description for the full mapping.\n',
    }),
  ),
}).annotate({
  description: 'A single event in a Fin human-in-the-loop consultation on a conversation.',
})

export type HitlEvent = Schema.Schema.Type<typeof HitlEventSchema>

export const HitlEventListSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('list').annotate({
      description: 'The type of the object.',
      jsonSchemaExamples: ['list'],
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(HitlEventSchema).annotate({ description: 'An array of HITL event objects.' }),
  ),
}).annotate({ description: 'A list of human-in-the-loop events for a conversation, oldest first.' })

export type HitlEventList = Schema.Schema.Type<typeof HitlEventListSchema>

export const SideConversationSummarySchema = Schema.Struct({
  side_conversation_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the side conversation.',
      jsonSchemaExamples: ['456'],
    }),
  ),
  conversation_parts: Schema.optionalKey(
    Schema.Array(ConversationPartSchema).annotate({
      description: 'The conversation parts (messages) in this side conversation.',
    }),
  ),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of conversation parts in this side conversation.',
      jsonSchemaExamples: [1],
    }),
  ),
}).annotate({ description: 'A side conversation with its conversation parts.' })

export type SideConversationSummary = Schema.Schema.Type<typeof SideConversationSummarySchema>

export const SideConversationListSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('side_conversation.list').annotate({
      description: 'The type of the response object.',
      jsonSchemaExamples: ['side_conversation.list'],
    }),
  ),
  side_conversations: Schema.optionalKey(
    Schema.Array(SideConversationSummarySchema).annotate({
      description: 'An array of side conversation objects.',
    }),
  ),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of side conversations.',
      jsonSchemaExamples: [1],
    }),
  ),
  pages: Schema.optionalKey(
    Schema.Struct({
      type: Schema.optionalKey(Schema.Literal('pages').annotate({ jsonSchemaExamples: ['pages'] })),
      page: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The current page number.',
          jsonSchemaExamples: [1],
        }),
      ),
      per_page: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The number of results per page.',
          jsonSchemaExamples: [25],
        }),
      ),
      total_pages: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The total number of pages.',
          jsonSchemaExamples: [1],
        }),
      ),
    }).annotate({ description: 'Pagination metadata.' }),
  ),
}).annotate({ description: 'A paginated list of side conversations for a conversation.' })

export type SideConversationList = Schema.Schema.Type<typeof SideConversationListSchema>

export const HelpCenterSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the Help Center which is given by Intercom.',
      jsonSchemaExamples: ['123'],
    }),
  ),
  workspace_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the workspace which the Help Center belongs to.',
      jsonSchemaExamples: ['hfi1bx4l'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The time when the Help Center was created.',
      jsonSchemaExamples: [1672928359],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The time when the Help Center was last updated.',
      jsonSchemaExamples: [1672928610],
    }),
  ),
  identifier: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identifier of the Help Center. This is used in the URL of the Help Center.',
      jsonSchemaExamples: ['intercom'],
    }),
  ),
  website_turned_on: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the Help Center is turned on or not. This is controlled in your Help Center settings.',
      jsonSchemaExamples: [true],
    }),
  ),
  display_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The display name of the Help Center only seen by teammates.',
      jsonSchemaExamples: ['Intercom Help Center'],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URL for the help center, if you have a custom domain then this will show the URL using the custom domain.',
      jsonSchemaExamples: ['https://help.mycompany.com'],
    }),
  ),
  custom_domain: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Custom domain configured for the help center',
      jsonSchemaExamples: ['help.mycompany.com'],
    }),
  ),
  default: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this help center is the default for the workspace.',
      jsonSchemaExamples: [false],
    }),
  ),
  locales: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The locales in which the help center is available.',
      jsonSchemaExamples: [['en', 'fr']],
    }),
  ),
}).annotate({ description: 'Help Centers contain collections' })

export type HelpCenter = Schema.Schema.Type<typeof HelpCenterSchema>

export const HelpCenterListSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('list').annotate({
      description: 'The type of the object - `list`.',
      jsonSchemaExamples: ['list'],
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(HelpCenterSchema).annotate({ description: 'An array of Help Center objects' }),
  ),
}).annotate({ description: 'A list of Help Centers belonging to the App' })

export type HelpCenterList = Schema.Schema.Type<typeof HelpCenterListSchema>

export const JobsSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('job').annotate({ description: 'The type of the object' }),
  ),
  id: Schema.String.annotate({
    description: "The id of the job that's currently being processed or has completed.",
    jsonSchemaExamples: ['20'],
  }),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'API endpoint URL to check the job status.',
      jsonSchemaExamples: ['https://api.intercom.io/jobs/status/20'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['pending', 'success', 'failed']).annotate({
      description: 'The status of the job execution.',
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of resource created during job execution.',
      jsonSchemaExamples: ['ticket'],
    }),
  ),
  resource_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The id of the resource created during job execution (e.g. ticket id). Only set once the job has succeeded.',
      jsonSchemaExamples: ['123'],
    }),
  ),
  resource_url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The url of the resource created during job execution. Use this url to fetch the resource. Only set once the job has succeeded.',
      jsonSchemaExamples: ['https://api.intercom.io/tickets/123'],
    }),
  ),
}).annotate({
  description:
    'Jobs are tasks that are processed asynchronously by the Intercom system after being enqueued via the API. This allows for efficient handling of operations that may take time to complete, such as data imports or exports. You can check the status of your jobs to monitor their progress and ensure they are completed successfully.',
})

export type Jobs = Schema.Schema.Type<typeof JobsSchema>

export const IpAllowlistSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: "String representing the object's type. Always has the value `ip_allowlist`.",
      jsonSchemaExamples: ['ip_allowlist'],
    }),
  ),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the IP allowlist is enabled for the workspace.',
      jsonSchemaExamples: [true],
    }),
  ),
  ip_allowlist: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of allowed IP addresses and/or IP ranges in CIDR notation.\nExamples:\n- Single IP: `192.168.0.1`\n- IP range: `192.168.0.1/24` (allows 192.168.0.0 - 192.168.0.255)\n',
      jsonSchemaExamples: [['192.168.1.0/24', '10.0.0.1']],
    }),
  ),
}).annotate({ description: 'IP allowlist settings for the workspace.' })

export type IpAllowlist = Schema.Schema.Type<typeof IpAllowlistSchema>

export const IntercomVersionSchema = Schema.Literals([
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
]).annotate({
  description:
    'Intercom API version.</br>If you omit the header, the API uses the version set in your app package, and 1.0 if none is set.',
  jsonSchemaExamples: ['2.17'],
})

export type IntercomVersion = Schema.Schema.Type<typeof IntercomVersionSchema>

export const MacroSchema = Schema.NullOr(
  Schema.Struct({
    type: Schema.optionalKey(
      Schema.Literal('macro').annotate({
        description: "String representing the object's type. Always has the value `macro`.",
        jsonSchemaExamples: ['macro'],
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The unique identifier for the macro.',
        jsonSchemaExamples: ['123'],
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the macro.',
        jsonSchemaExamples: ['Order Status Update'],
      }),
    ),
    body: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The body of the macro in HTML format with placeholders transformed to XML-like format.',
        jsonSchemaExamples: [
          '<p>Hi <attribute key="user.name" default="there"/>, your order is ready!</p>',
        ],
      }),
    ),
    body_text: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The plain text version of the macro body with original Intercom placeholder format.',
        jsonSchemaExamples: ['Hi {{user.name|fallback:"there"}}, your order is ready!'],
      }),
    ),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The time the macro was created in ISO 8601 format.',
        jsonSchemaExamples: ['2025-07-17T11:18:08.000Z'],
      }),
    ),
    updated_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The time the macro was last updated in ISO 8601 format.',
        jsonSchemaExamples: ['2025-07-17T15:30:24.000Z'],
      }),
    ),
    visible_to: Schema.optionalKey(
      Schema.Literals(['everyone', 'specific_teams']).annotate({
        description: 'Who can view this macro.',
        jsonSchemaExamples: ['everyone'],
      }),
    ),
    visible_to_team_ids: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The team IDs that can view this macro when visible_to is set to specific_teams.',
        jsonSchemaExamples: [['456', '789']],
      }),
    ),
    available_on: Schema.optionalKey(
      Schema.Array(Schema.Literals(['inbox', 'messenger'])).annotate({
        description: 'Where the macro is available for use.',
        jsonSchemaExamples: [['inbox', 'messenger']],
      }),
    ),
  }),
).annotate({
  description:
    'A macro is a pre-defined response template (saved reply) that can be used to quickly reply to conversations.',
})

export type Macro = Schema.Schema.Type<typeof MacroSchema>

export const MacroListSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('list').annotate({ description: 'Always list', jsonSchemaExamples: ['list'] }),
  ),
  data: Schema.optionalKey(
    Schema.Array(MacroSchema).annotate({ description: 'The list of macro objects' }),
  ),
  pages: Schema.optionalKey(
    Schema.Struct({
      type: Schema.optionalKey(
        Schema.Literal('pages').annotate({
          description: 'The type of pagination',
          jsonSchemaExamples: ['pages'],
        }),
      ),
      per_page: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Number of results per page',
          jsonSchemaExamples: [50],
        }),
      ),
      next: Schema.optionalKey(
        Schema.NullOr(
          Schema.Struct({
            starting_after: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Base64-encoded cursor containing [updated_at, id] for pagination',
                jsonSchemaExamples: ['WzE3MTk0OTM3NTcuMCwgIjEyMyJd'],
              }),
            ),
          }),
        ).annotate({ description: 'Cursor for the next page' }),
      ),
    }).annotate({ description: 'Pagination information' }),
  ),
}).annotate({ description: 'A paginated list of macros (saved replies) in the workspace.' })

export type MacroList = Schema.Schema.Type<typeof MacroListSchema>

export const MergeContactsRequestSchema = Schema.Struct({
  from: Schema.String.annotate({
    description: 'The unique identifier for the contact to merge away from. Must be a lead.',
    jsonSchemaExamples: ['5d70dd30de4efd54f42fd526'],
  }),
  into: Schema.String.annotate({
    description: 'The unique identifier for the contact to merge into. Must be a user.',
    jsonSchemaExamples: ['5ba682d23d7cf92bef87bfd4'],
  }),
  skip_duplicate_validation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Set to `true` to merge two contacts that are not duplicates (they share no matching email or phone).',
      jsonSchemaExamples: [true],
    }),
  ),
}).annotate({ description: 'Merge contact data.' })

export type MergeContactsRequest = Schema.Schema.Type<typeof MergeContactsRequestSchema>

export const MergeHistoryListSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('list').annotate({
      description: 'The type of object.',
      jsonSchemaExamples: ['list'],
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(MergeHistoryItemSchema).annotate({
      description: 'An array of merge history entries.',
    }),
  ),
  next_cursor: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'A cursor to pass as the `cursor` query parameter to fetch the next page of results. `null` when there are no more pages.',
      jsonSchemaExamples: ['WyIxNjM0NTY3ODkwIl0'],
    }),
  ),
  has_more: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether there are more results to fetch.',
      jsonSchemaExamples: [false],
    }),
  ),
}).annotate({ description: 'A paginated list of merge history entries for a contact.' })

export type MergeHistoryList = Schema.Schema.Type<typeof MergeHistoryListSchema>

export const MergePreviewRequestSchema = Schema.Struct({
  from: Schema.String.annotate({
    description: 'The unique identifier for the contact to merge away from (the source contact).',
    jsonSchemaExamples: ['6762f0d51bb69f9f2193bb7f'],
  }),
  into: Schema.String.annotate({
    description:
      'The unique identifier for the contact to merge into (the destination contact). Must have a `role` of `user`.',
    jsonSchemaExamples: ['6762f0d51bb69f9f2193bb80'],
  }),
  skip_duplicate_validation: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'When `true`, previews the merge even if the contacts don\'t share a common identifier. Must be a JSON boolean; the string `"true"` does not bypass the check. Defaults to false.',
  }),
  custom_attribute_names: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Custom attribute names to include in the previewed attribute changes.',
    }),
  ),
}).annotate({ description: 'Preview a contact merge.' })

export type MergePreviewRequest = Schema.Schema.Type<typeof MergePreviewRequestSchema>

export const MergePreviewAttributeChangeSchema = Schema.Struct({
  field: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The contact field that would change.',
      jsonSchemaExamples: ['name'],
    }),
  ),
  outcome: Schema.optionalKey(
    Schema.Literals(['adopted', 'discarded', 'merged']).annotate({
      description:
        "How the value is resolved. adopted = the source's value is taken; discarded = the source's value is dropped and the target's kept; merged = the two values are combined.",
    }),
  ),
  from_value: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description:
        "The source contact's value. Omitted when null. May be a string, array, or object depending on the field.",
    }),
  ),
  into_value: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description:
        "The target contact's value. Omitted when null. May be a string, array, or object depending on the field.",
    }),
  ),
  new_into_value: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description:
        'The resulting value on the surviving contact. Always present; may be null. May be a string, array, or object depending on the field.',
    }),
  ),
}).annotate({ description: 'A single attribute change on the surviving contact.' })

export type MergePreviewAttributeChange = Schema.Schema.Type<
  typeof MergePreviewAttributeChangeSchema
>

export const MergePreviewAttributeChangesSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Array(MergePreviewAttributeChangeSchema).annotate({
      description:
        'The individual attribute changes. At most 50 custom attribute changes are included; changes to standard fields are always included, so this array can hold more than 50 items. total_count reflects the full number of changes.',
    }),
  ),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The total number of attribute changes detected, which may exceed the number of items in attributes.',
      jsonSchemaExamples: [3],
    }),
  ),
}).annotate({ description: 'The attribute changes the merge would make to the surviving contact.' })

export type MergePreviewAttributeChanges = Schema.Schema.Type<
  typeof MergePreviewAttributeChangesSchema
>

export const MergePreviewReassignmentsSchema = Schema.Struct({
  conversations: Schema.optionalKey(
    Schema.Struct({
      from: Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The number of non-ticket conversations on the lead that would be reassigned to the surviving contact.',
        jsonSchemaExamples: [12],
      }),
      into: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of non-ticket conversations the surviving contact already has.',
        jsonSchemaExamples: [5],
      }),
    }).annotate({
      description:
        'Distinct non-ticket conversations, counting both conversations the contact owns and conversations it participates in. Tickets are excluded here and reported separately under `tickets`.',
    }),
  ),
  tickets: Schema.optionalKey(
    Schema.Struct({
      from: Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The number of tickets on the lead that would be reassigned to the surviving contact.',
        jsonSchemaExamples: [2],
      }),
      into: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of tickets the surviving contact already has.',
        jsonSchemaExamples: [1],
      }),
    }).annotate({
      description:
        'Tickets, meaning conversations of any ticket type. Counted separately from `conversations` so a single conversation is never counted twice.',
    }),
  ),
  phone_calls: Schema.optionalKey(
    Schema.Struct({
      from: Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The number of phone calls on the lead that would be reassigned to the surviving contact.',
        jsonSchemaExamples: [1],
      }),
      into: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of phone calls the surviving contact already has.',
        jsonSchemaExamples: [0],
      }),
    }).annotate({ description: 'Phone calls. Present only for phone-lead merges.' }),
  ),
  tags: Schema.optionalKey(
    Schema.Struct({
      from: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of tags on the lead that would be added to the surviving contact.',
        jsonSchemaExamples: [3],
      }),
      into: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of tags the surviving contact already has.',
        jsonSchemaExamples: [4],
      }),
    }).annotate({
      description: 'Tags. `from` counts only tags the surviving contact does not already have.',
    }),
  ),
  notes: Schema.optionalKey(
    Schema.Struct({
      from: Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The number of notes on the lead that would be reassigned to the surviving contact.',
        jsonSchemaExamples: [2],
      }),
      into: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of notes the surviving contact already has.',
        jsonSchemaExamples: [6],
      }),
    }).annotate({ description: 'Notes attached to the contact.' }),
  ),
}).annotate({
  description:
    'Two counts per object type — `from`, how many are on the lead and would move to the surviving contact, and `into`, how many the surviving contact already has. Only types with reassignments are included, and both counts are always present on a type that is included.',
})

export type MergePreviewReassignments = Schema.Schema.Type<typeof MergePreviewReassignmentsSchema>

export const MergePreviewSummarySchema = Schema.Struct({
  attribute_changes: Schema.optionalKey(MergePreviewAttributeChangesSchema),
  reassignments: Schema.optionalKey(MergePreviewReassignmentsSchema),
}).annotate({
  description: 'A summary of the changes the merge would make to the surviving contact.',
})

export type MergePreviewSummary = Schema.Schema.Type<typeof MergePreviewSummarySchema>

export const MergePreviewAllowedSchema = Schema.Struct({
  allowed: Schema.optionalKey(
    Schema.Literal(true).annotate({ description: 'Always true. The merge is allowed.' }),
  ),
  summary: Schema.optionalKey(MergePreviewSummarySchema),
}).annotate({ description: 'Returned when the merge is allowed.' })

export type MergePreviewAllowed = Schema.Schema.Type<typeof MergePreviewAllowedSchema>

export const MergePreviewReasonSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'A stable code identifying the reason. Branch on this value.' }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A human-readable explanation. Display this to people; do not match on it, as the wording may change.',
    }),
  ),
}).annotate({ description: 'A reason a merge is not allowed.' })

export type MergePreviewReason = Schema.Schema.Type<typeof MergePreviewReasonSchema>

export const MergePreviewBlockedSchema = Schema.Struct({
  allowed: Schema.optionalKey(
    Schema.Literal(false).annotate({ description: 'Always false. The merge is not allowed.' }),
  ),
  reasons: Schema.optionalKey(
    Schema.Array(MergePreviewReasonSchema).annotate({
      description: 'One or more reasons the merge is not allowed.',
    }),
  ),
}).annotate({ description: 'Returned when the merge is not allowed.' })

export type MergePreviewBlocked = Schema.Schema.Type<typeof MergePreviewBlockedSchema>

export const MergePreviewResponseSchema = Schema.Union([
  MergePreviewAllowedSchema,
  MergePreviewBlockedSchema,
]).annotate({
  description:
    'The result of a merge preview. Either the merge is allowed (with a summary of the changes) or it is not (with reasons).',
})

export type MergePreviewResponse = Schema.Schema.Type<typeof MergePreviewResponseSchema>

export const MergeConversationsRequestSchema = Schema.Struct({
  merge_into_conversation_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The ID of the primary (target) conversation to merge into.',
    jsonSchemaExamples: [456],
  }),
}).annotate({
  description: 'Payload to merge a secondary conversation into a primary conversation.',
})

export type MergeConversationsRequest = Schema.Schema.Type<typeof MergeConversationsRequestSchema>

export const MessageSchema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'The type of the message',
    jsonSchemaExamples: ['user_message'],
  }),
  id: Schema.String.annotate({
    description: 'The id representing the message.',
    jsonSchemaExamples: ['1488971108'],
  }),
  created_at: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The time the conversation was created.',
    jsonSchemaExamples: [1667560812],
  }),
  subject: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The subject of the message. Only present if message_type: email.',
      jsonSchemaExamples: ['Greetings'],
    }),
  ),
  body: Schema.String.annotate({
    description: 'The message body, which may contain HTML.',
    jsonSchemaExamples: ['Hello'],
  }),
  message_type: Schema.Literals(['email', 'inapp', 'facebook', 'twitter', 'whatsapp']).annotate({
    description:
      'The type of message that was sent. Can be email, inapp, facebook, twitter or whatsapp.',
    jsonSchemaExamples: ['inapp'],
  }),
  conversation_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The associated conversation_id',
      jsonSchemaExamples: ['64619700005570'],
    }),
  ),
  owner: Schema.optionalKey(
    AdminSchema.annotate({
      description: 'The admin who sent the message. Only present when the message has an owner.',
    }),
  ),
  template: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The style of the email, such as `plain` or `personal`. Only present when `message_type` is `email`.',
      jsonSchemaExamples: ['plain'],
    }),
  ),
  external_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The external identifier of the message, if one was set when the message was created. Only returned for messages started by a contact.',
      jsonSchemaExamples: ['api:order-1234'],
    }),
  ),
  whatsapp_message_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The id WhatsApp gave the message. Only present for `whatsapp` messages that WhatsApp accepted.',
      jsonSchemaExamples: ['wamid.EXAMPLE123'],
    }),
  ),
}).annotate({
  description:
    'Message are how you reach out to contacts in Intercom. They are created when an admin sends an outbound message to a contact.',
})

export type Message = Schema.Schema.Type<typeof MessageSchema>

export const WhatsappMessageStatusSchema = Schema.Struct({
  conversation_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of the conversation',
      jsonSchemaExamples: ['123456789'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['sent', 'delivered', 'read', 'failed']).annotate({
      description: 'Current delivery status of the message',
      jsonSchemaExamples: ['delivered'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Event type',
      jsonSchemaExamples: ['broadcast_outbound'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Creation timestamp',
      jsonSchemaExamples: [1734537980],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Last update timestamp',
      jsonSchemaExamples: [1734538000],
    }),
  ),
  template_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the WhatsApp template used',
      jsonSchemaExamples: ['appointment_reminder'],
    }),
  ),
  message_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The WhatsApp message ID',
      jsonSchemaExamples: ['wamid_abc123'],
    }),
  ),
  error: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        message: Schema.optionalKey(Schema.String.annotate({ description: 'Error message' })),
        details: Schema.optionalKey(
          Schema.String.annotate({ description: 'Detailed error information' }),
        ),
      }),
    ).annotate({ description: 'Error details, present only when status is "failed"' }),
  ),
}).annotate({ description: 'The delivery status of a specific WhatsApp message.' })

export type WhatsappMessageStatus = Schema.Schema.Type<typeof WhatsappMessageStatusSchema>

export const WhatsappMessageStatusListSchema = Schema.Struct({
  type: Schema.Literal('list'),
  ruleset_id: Schema.String.annotate({ description: 'The provided ruleset ID' }),
  pages: Schema.Struct({
    type: Schema.Literal('pages'),
    per_page: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of results per page',
    }),
    total_pages: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of pages',
    }),
    next: Schema.optionalKey(
      Schema.NullOr(
        Schema.Struct({
          starting_after: Schema.optionalKey(
            Schema.String.annotate({ description: 'Cursor for the next page' }),
          ),
        }),
      ).annotate({ description: 'Information for fetching next page (null if no more pages)' }),
    ),
  }),
  total_count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of events',
  }),
  events: Schema.Array(
    Schema.Struct({
      id: Schema.String.annotate({ description: 'Event ID' }),
      conversation_id: Schema.String.annotate({ description: 'ID of the conversation' }),
      status: Schema.Literals(['sent', 'delivered', 'read', 'failed']).annotate({
        description: 'Current status of the message',
      }),
      type: Schema.Literal('broadcast_outbound').annotate({ description: 'Event type' }),
      created_at: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Creation timestamp',
      }),
      updated_at: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Last update timestamp',
      }),
      whatsapp_message_id: Schema.String.annotate({ description: "WhatsApp's message identifier" }),
      template_name: Schema.optionalKey(
        Schema.String.annotate({ description: 'Name of the WhatsApp template used' }),
      ),
    }),
  ),
})

export type WhatsappMessageStatusList = Schema.Schema.Type<typeof WhatsappMessageStatusListSchema>

export const NewsfeedAssignmentSchema = Schema.Struct({
  newsfeed_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The unique identifier for the newsfeed which is given by Intercom.',
      jsonSchemaExamples: [198313],
    }),
  ),
  published_at: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Publish date of the news item on the newsfeed, use this field if you want to set a publish date in the past (e.g. when importing existing news items). On write, this field will be ignored if the news item state is "draft", and a date in the future is rejected with a `400`. Null while the news item isn\'t live.',
      jsonSchemaExamples: [1674917488],
    }),
  ),
}).annotate({ description: 'Assigns a news item to a newsfeed.' })

export type NewsfeedAssignment = Schema.Schema.Type<typeof NewsfeedAssignmentSchema>

export const NewsItemSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('news-item').annotate({
      description: 'The type of object.',
      jsonSchemaExamples: ['news-item'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the news item which is given by Intercom.',
      jsonSchemaExamples: ['141'],
    }),
  ),
  workspace_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the workspace which the news item belongs to.',
      jsonSchemaExamples: ['t74hdn32'],
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The title of the news item.',
      jsonSchemaExamples: ['New feature: News Items'],
    }),
  ),
  body: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The news item body, which may contain HTML.',
      jsonSchemaExamples: [
        'We are excited to announce the launch of News Items, a new content type in Intercom enabling you to announce product updates, company news, promotions, events and more with your customers.',
      ],
    }),
  ),
  sender_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the sender of the news item. Must be a teammate on the workspace.',
      jsonSchemaExamples: [123],
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['draft', 'live']).annotate({
      description:
        'News items will not be visible to your users in the assigned newsfeeds until they are set live.',
      jsonSchemaExamples: ['live'],
    }),
  ),
  newsfeed_assignments: Schema.optionalKey(
    Schema.Array(NewsfeedAssignmentSchema).annotate({
      description: 'A list of newsfeed_assignments to assign to the specified newsfeed.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: 'The label name.',
        jsonSchemaExamples: ['Product Update'],
      }),
    ).annotate({
      description:
        'Label names displayed to users to categorize the news item, sorted with uppercase letters before lowercase.',
    }),
  ),
  cover_image_url: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        'URL of the image used as cover. Must have .jpg or .png extension. Intercom copies the image you send on write, so the URL returned here is a signed Intercom URL that expires; fetch the news item again for a fresh one.',
      jsonSchemaExamples: ['https://example.com/cover.jpg'],
    }),
  ),
  reactions: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: 'The emoji reaction to the news item.',
        jsonSchemaExamples: ['👍'],
      }),
    ).annotate({
      description:
        'Ordered list of emoji reactions to the news item. When empty, reactions are disabled. An update that leaves out `reactions` also disables them but leaves this list as it was.',
    }),
  ),
  deliver_silently: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When set to true, the news item will appear in the messenger newsfeed without showing a notification badge.',
      jsonSchemaExamples: [true],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp for when the news item was created.',
      jsonSchemaExamples: [1610589632],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp for when the news item was last updated.',
      jsonSchemaExamples: [1610589632],
    }),
  ),
  published_at: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Timestamp for when the news item last went live. Null if the news item has never been live.',
      jsonSchemaExamples: [1610589632],
    }),
  ),
}).annotate({
  description:
    'A News Item is a content type in Intercom enabling you to announce product updates, company news, promotions, events and more with your customers.',
})

export type NewsItem = Schema.Schema.Type<typeof NewsItemSchema>

export const NewsItemRequestSchema = Schema.Struct({
  title: Schema.String.annotate({
    description: 'The title of the news item.',
    jsonSchemaExamples: ['Halloween is here!'],
  }),
  body: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The news item body, which may contain HTML.',
      jsonSchemaExamples: ['<p>New costumes in store for this spooky season</p>'],
    }),
  ),
  sender_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The id of the sender of the news item. Must be a teammate on the workspace.',
    jsonSchemaExamples: [123],
  }),
  state: Schema.optionalKey(
    Schema.Literals(['draft', 'live']).annotate({
      description:
        'News items will not be visible to your users in the assigned newsfeeds until they are set live.',
      jsonSchemaExamples: ['live'],
    }),
  ),
  deliver_silently: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When set to `true`, the news item will appear in the messenger newsfeed without showing a notification badge.',
      jsonSchemaExamples: [true],
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Label names displayed to users to categorize the news item.',
      jsonSchemaExamples: [['Product', 'Update', 'New']],
    }),
  ),
  cover_image_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'URL of the image to use as the cover. Must contain `.png` or `.jpg` in lower case, so `.jpeg` and `.PNG` are rejected. Intercom copies the image and serves it from its own signed URL.',
      jsonSchemaExamples: ['https://example.com/cover.jpg'],
    }),
  ),
  reactions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Ordered list of emoji reactions to the news item. Send an empty list to disable reactions. Send at most five, each a single Unicode code point, so an emoji with a skin tone, a joiner sequence or a variation selector (such as ❤️) is rejected. More than five returns a 400, but the news item is still saved as a draft, with no reactions or cover image.',
      jsonSchemaExamples: [['😆', '😅']],
    }),
  ),
  newsfeed_assignments: Schema.optionalKey(
    Schema.Array(NewsfeedAssignmentSchema).annotate({
      description: 'A list of newsfeed_assignments to assign to the specified newsfeed.',
    }),
  ),
}).annotate({
  description:
    'A News Item is a content type in Intercom enabling you to announce product updates, company news, promotions, events and more with your customers.',
})

export type NewsItemRequest = Schema.Schema.Type<typeof NewsItemRequestSchema>

export const UpdateNewsItemRequestSchema = Schema.Struct({
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The title of the news item.',
      jsonSchemaExamples: ['Halloween is here!'],
    }),
  ),
  body: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The news item body, which may contain HTML.',
      jsonSchemaExamples: ['<p>New costumes in store for this spooky season</p>'],
    }),
  ),
  sender_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The id of the sender of the news item. Must be a teammate on the workspace.',
    jsonSchemaExamples: [123],
  }),
  state: Schema.optionalKey(
    Schema.Literals(['draft', 'live']).annotate({
      description:
        'News items will not be visible to your users in the assigned newsfeeds until they are set live.',
      jsonSchemaExamples: ['live'],
    }),
  ),
  deliver_silently: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When set to `true`, the news item will appear in the messenger newsfeed without showing a notification badge.',
      jsonSchemaExamples: [true],
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Label names displayed to users to categorize the news item. Send the full list; the labels you leave out are removed.',
      jsonSchemaExamples: [['Product', 'Update', 'New']],
    }),
  ),
  cover_image_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'URL of the image to use as the cover. Must contain `.png` or `.jpg` in lower case, so `.jpeg` and `.PNG` are rejected. Intercom copies the image and serves it from its own signed URL.',
      jsonSchemaExamples: ['https://example.com/cover.jpg'],
    }),
  ),
  reactions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Ordered list of emoji reactions to the news item. Send an empty list to disable reactions. Send at most five, each a single Unicode code point, so an emoji with a skin tone, a joiner sequence or a variation selector (such as ❤️) is rejected.',
      jsonSchemaExamples: [['😆', '😅']],
    }),
  ),
  newsfeed_assignments: Schema.optionalKey(
    Schema.Array(NewsfeedAssignmentSchema).annotate({
      description:
        'A list of newsfeed_assignments to assign to the specified newsfeed. Send the full list; the assignments you leave out are removed.',
    }),
  ),
}).annotate({
  description:
    'The body of a request that updates an existing news item. Leaving `labels` or `newsfeed_assignments` out clears them, and leaving `reactions` out disables reactions; every other optional field keeps its current value when left out.',
})

export type UpdateNewsItemRequest = Schema.Schema.Type<typeof UpdateNewsItemRequestSchema>

export const NewsfeedSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the newsfeed which is given by Intercom.',
      jsonSchemaExamples: ['12312'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('newsfeed').annotate({
      description: 'The type of object.',
      jsonSchemaExamples: ['newsfeed'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the newsfeed. This name will never be visible to your users. Returned HTML-escaped, for example `&` as `&amp;`. The News Center newsfeed always returns the name `News center newsfeed`.',
      jsonSchemaExamples: ['My Newsfeed'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp for when the newsfeed was created.',
      jsonSchemaExamples: [1674917488],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp for when the newsfeed was last updated.',
      jsonSchemaExamples: [1674917488],
    }),
  ),
}).annotate({
  description:
    'A newsfeed is a collection of news items, targeted to a specific audience.\n\nNewsfeeds currently cannot be edited through the API, please refer to [this article](https://www.intercom.com/help/en/articles/6362267-getting-started-with-news) to set up your newsfeeds in Intercom.\n',
})

export type Newsfeed = Schema.Schema.Type<typeof NewsfeedSchema>

export const NoteSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: "String representing the object's type. Always has the value `note`.",
      jsonSchemaExamples: ['note'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the note.',
      jsonSchemaExamples: ['17495962'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The time the note was created.',
      jsonSchemaExamples: [1674589321],
    }),
  ),
  contact: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        type: Schema.optionalKey(
          Schema.String.annotate({
            description: "String representing the object's type. Always has the value `contact`.",
          }),
        ),
        id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The id of the contact.',
            jsonSchemaExamples: ['214656d0c743eafcfde7f248'],
          }),
        ),
      }),
    ).annotate({ description: 'Represents the contact that the note was created about.' }),
  ),
  company: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        type: Schema.optionalKey(
          Schema.String.annotate({
            description: "String representing the object's type. Always has the value `company`.",
          }),
        ),
        id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The id of the company.',
            jsonSchemaExamples: ['5f4d3c1c-7b1b-4d7d-a97e-6095715c6632'],
          }),
        ),
      }),
    ).annotate({ description: 'Represents the company that the note was created about.' }),
  ),
  author: Schema.optionalKey(
    Schema.NullOr(AdminSchema).annotate({
      description:
        'Represents the Admin that created the note. When the note has no recorded admin, this is `null` on a single note and left out of each note in a list.',
    }),
  ),
  body: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The body text of the note.',
      jsonSchemaExamples: ['<p>Text for the note.</p>'],
    }),
  ),
}).annotate({
  description:
    'Notes allow you to annotate and comment on your contacts and companies. A note is attached to either a contact or a company, never both.',
})

export type Note = Schema.Schema.Type<typeof NoteSchema>

export const NoteListSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: "String representing the object's type. Always has the value `list`.",
      jsonSchemaExamples: ['list'],
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(NoteSchema).annotate({ description: 'An array of notes.' }),
  ),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'A count of the total number of notes.',
      jsonSchemaExamples: [1],
    }),
  ),
  pages: Schema.optionalKey(PagesLinkSchema),
}).annotate({
  description:
    'A paginated list of notes associated with a contact or a company. On the last page, `pages.next` is `null`. These lists never send `pages.prev`.',
})

export type NoteList = Schema.Schema.Type<typeof NoteListSchema>

export const OpenConversationRequestSchema = Schema.Struct({
  message_type: Schema.Literal('open').annotate({ jsonSchemaExamples: ['open'] }),
  admin_id: Schema.String.annotate({
    description: 'The id of the admin who is performing the action.',
    jsonSchemaExamples: ['5017690'],
  }),
  assignee_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `id` of the `admin` or `team` to assign the conversation to when it is opened. Set `0` to unassign it, which clears both the teammate and the team assignee.',
      jsonSchemaExamples: ['4324241'],
    }),
  ),
  skip_notifications: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Option to disable notifications when opening a conversation. Available from API version 2.15.',
      jsonSchemaExamples: [true],
    }),
  ),
}).annotate({ description: 'Payload of the request to open a conversation' })

export type OpenConversationRequest = Schema.Schema.Type<typeof OpenConversationRequestSchema>

export const PaginatedResponseSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('list').annotate({
      description: 'The type of object',
      jsonSchemaExamples: ['list'],
    }),
  ),
  pages: Schema.optionalKey(PagesLinkSchema),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'A count of the total number of objects.',
      jsonSchemaExamples: [1],
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(Schema.Union([NewsItemSchema, NewsfeedSchema])).annotate({
      description: 'An array of Objects',
    }),
  ),
}).annotate({ description: 'Paginated Response' })

export type PaginatedResponse = Schema.Schema.Type<typeof PaginatedResponseSchema>

export const PhoneSwitchSchema = Schema.NullOr(
  Schema.Struct({
    type: Schema.Literal('phone_call_redirect')
      .pipe(Schema.withDecodingDefault(Effect.succeed('phone_call_redirect')))
      .annotate({ description: '', jsonSchemaExamples: ['phone_call_redirect'] }),
    url: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The Messenger link for the phone call redirect, which is also the link sent by SMS to the phone number.',
        jsonSchemaExamples: ['http://via.intercom.io/msgr/1add3dd1-a75e-4a96-96fd-984d16aba059'],
      }),
    ),
  }),
).annotate({ description: 'Phone Switch Response' })

export type PhoneSwitch = Schema.Schema.Type<typeof PhoneSwitchSchema>

export const RegisterFinVoiceCallRequestSchema = Schema.NullOr(
  Schema.Struct({
    phone_number: Schema.String.annotate({
      description: 'Phone number in E.164 format for the call',
      jsonSchemaExamples: ['+1234567890'],
    }),
    call_id: Schema.String.annotate({
      description: 'External call identifier from the call provider',
      jsonSchemaExamples: ['call-123-abc'],
    }),
    source: Schema.optionalKey(
      Schema.Literals([
        'five9',
        'zoom_phone',
        'nice_cxone',
        'dialpad',
        'generic',
        'aws_connect',
      ]).annotate({
        description:
          'Source of the call. Can be "five9", "zoom_phone", "nice_cxone", "dialpad", "generic", or "aws_connect". Defaults to "aws_connect", and any other value is treated as "aws_connect".',
        jsonSchemaExamples: ['aws_connect'],
      }),
    ),
    vendor_internal_id: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 191, {
            expected: 'a string of at most 191 characters',
          }),
        ),
      ).annotate({
        description:
          "Optional vendor-supplied identifier for linking the Fin Voice session to records in the vendor's own systems. Stored as-is and returned on every lookup. Cannot exceed 191 characters.",
        jsonSchemaExamples: ['vendor-internal-abc-123'],
      }),
    ),
    data: Schema.optionalKey(
      Schema.Union([
        Schema.NullOr(Schema.Struct({})),
        Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }),
      ]).annotate({
        description:
          'Customer-defined data about the call, as an object or a string. Stored as sent and returned unchanged in the register and collect responses.',
        jsonSchemaExamples: [{ key: 'value' }],
      }),
    ),
  }),
).annotate({ description: 'Register a Fin Voice call with Intercom' })

export type RegisterFinVoiceCallRequest = Schema.Schema.Type<
  typeof RegisterFinVoiceCallRequestSchema
>

export const RedactConversationRequestSchema = Schema.Union([
  Schema.Struct({
    type: Schema.Literal('conversation_part').annotate({
      description: 'The type of resource being redacted.',
      jsonSchemaExamples: ['conversation_part'],
    }),
    conversation_id: Schema.String.annotate({
      description: 'The id of the conversation.',
      jsonSchemaExamples: ['19894788788'],
    }),
    conversation_part_id: Schema.String.annotate({
      description: 'The id of the conversation_part.',
      jsonSchemaExamples: ['19381789428'],
    }),
  }).annotate({ description: 'Payload of the request to redact a conversation part' }),
  Schema.Struct({
    type: Schema.Literal('source').annotate({
      description: 'The type of resource being redacted.',
      jsonSchemaExamples: ['source'],
    }),
    conversation_id: Schema.String.annotate({
      description: 'The id of the conversation.',
      jsonSchemaExamples: ['19894788788'],
    }),
    source_id: Schema.String.annotate({
      description: 'The id of the source.',
      jsonSchemaExamples: ['19894781231'],
    }),
  }).annotate({ description: 'Payload of the request to redact a conversation source' }),
])

export type RedactConversationRequest = Schema.Schema.Type<typeof RedactConversationRequestSchema>

export const ReplyConversationRequestSchema = Schema.Union([
  ContactReplyConversationRequestSchema,
  AdminReplyConversationRequestSchema,
  BotReplyConversationRequestSchema,
])

export type ReplyConversationRequest = Schema.Schema.Type<typeof ReplyConversationRequestSchema>

export const SearchRequestSchema = Schema.Struct({
  query: Schema.Union([SingleFilterSearchRequestSchema, MultipleFilterSearchRequestSchema]),
  pagination: Schema.optionalKey(StartingAfterPagingSchema),
  sort: Schema.Struct({
    field: Schema.String.annotate({
      description:
        "The field to sort by, one of the searchable fields listed for the endpoint. Some fields can't be sorted; the endpoint's Sorting section says which. A missing `field`, or one that isn't searchable, returns a `400` error with the code `invalid_field`.",
      jsonSchemaExamples: ['updated_at'],
    }),
    order: Schema.Literals(['ascending', 'descending'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('descending')))
      .annotate({ description: 'The sort order.', jsonSchemaExamples: ['descending'] }),
  }).annotate({
    description: "How to sort the results. Without it, the endpoint's default order is used.",
  }),
}).annotate({ description: 'Search using Intercoms Search APIs.' })

export type SearchRequest = Schema.Schema.Type<typeof SearchRequestSchema>

export const CompanySearchRequestSchema = Schema.Struct({
  query: Schema.Union([SingleFilterSearchRequestSchema, MultipleFilterSearchRequestSchema]),
  pagination: Schema.optionalKey(StartingAfterPagingSchema),
  sort: Schema.Struct({
    field: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The field to sort the results on.',
        jsonSchemaExamples: ['created_at'],
      }),
    ),
    order: Schema.Literals(['ascending', 'descending'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('descending')))
      .annotate({
        description:
          'The order to sort the results in. Defaults to `descending` when omitted. Values other than `ascending` or `descending` return a `400` error with code `invalid_sort_order`.',
        jsonSchemaExamples: ['descending'],
      }),
  }).annotate({ description: 'An optional object to sort the results by.' }),
}).annotate({ description: "Search for companies using Intercom's Search API." })

export type CompanySearchRequest = Schema.Schema.Type<typeof CompanySearchRequestSchema>

export const SegmentListSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('segment.list').annotate({
      description: 'The type of the object',
      jsonSchemaExamples: ['segment.list'],
    }),
  ),
  segments: Schema.optionalKey(
    Schema.Array(SegmentSchema).annotate({ description: 'A list of Segment objects' }),
  ),
}).annotate({
  description: 'This will return a list of Segment Objects. The list is not paginated.',
})

export type SegmentList = Schema.Schema.Type<typeof SegmentListSchema>

export const SnoozeConversationRequestSchema = Schema.Struct({
  message_type: Schema.Literal('snoozed').annotate({ jsonSchemaExamples: ['snoozed'] }),
  admin_id: Schema.String.annotate({
    description: 'The id of the admin who is performing the action.',
    jsonSchemaExamples: ['5017691'],
  }),
  snoozed_until: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The time you want the conversation to reopen.',
    jsonSchemaExamples: [1673609604],
  }),
}).annotate({ description: 'Payload of the request to snooze a conversation' })

export type SnoozeConversationRequest = Schema.Schema.Type<typeof SnoozeConversationRequestSchema>

export const TranslationSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The localised name of the subscription type.',
      jsonSchemaExamples: ['Announcements'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The localised description of the subscription type.',
      jsonSchemaExamples: ['Offers, product and feature announcements'],
    }),
  ),
  locale: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The two character identifier for the language of the translation object.',
      jsonSchemaExamples: ['en'],
    }),
  ),
}).annotate({
  description: 'A translation object contains the localised details of a subscription type.',
})

export type Translation = Schema.Schema.Type<typeof TranslationSchema>

export const SubscriptionTypeSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the object - subscription',
      jsonSchemaExamples: ['subscription'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier representing the subscription type.',
      jsonSchemaExamples: ['123456'],
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['live', 'draft', 'archived']).annotate({
      description: 'The state of the subscription type.',
      jsonSchemaExamples: ['live'],
    }),
  ),
  default_translation: Schema.optionalKey(TranslationSchema),
  translations: Schema.optionalKey(
    Schema.Array(TranslationSchema).annotate({
      description:
        'An array of translations objects with the localised version of the subscription type in each available locale within your translation settings.',
    }),
  ),
  consent_type: Schema.optionalKey(
    Schema.Literals(['opt_out', 'opt_in']).annotate({
      description: 'Describes the type of consent.',
      jsonSchemaExamples: ['opt_in'],
    }),
  ),
  content_types: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['email', 'sms_message']).annotate({ jsonSchemaExamples: ['email'] }),
    ).annotate({
      description:
        'The message types that this subscription supports - can contain `email` or `sms_message`.',
    }),
  ),
}).annotate({
  description:
    "A subscription type lets customers easily opt out of non-essential communications without missing what's important to them.",
})

export type SubscriptionType = Schema.Schema.Type<typeof SubscriptionTypeSchema>

export const SubscriptionTypeListSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('list').annotate({
      description: 'The type of the object',
      jsonSchemaExamples: ['list'],
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(SubscriptionTypeSchema).annotate({
      description: 'A list of subscription type objects associated with the workspace .',
    }),
  ),
}).annotate({ description: 'A list of subscription type objects.' })

export type SubscriptionTypeList = Schema.Schema.Type<typeof SubscriptionTypeListSchema>

export const TagCreateResponseSchema = (() => {
  const M0 = TagBasicSchema
  const M1 = Schema.Struct({
    users: Schema.optionalKey(
      Schema.NullOr(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The Intercom ID of the user.',
                jsonSchemaExamples: ['6329e838deab40166d1a53f7'],
              }),
            ),
            tagged: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Whether the user was tagged (true) or untagged (false).',
                jsonSchemaExamples: [true],
              }),
            ),
          }),
        ),
      ).annotate({
        description: 'The users that were tagged or untagged.',
        jsonSchemaExamples: [[]],
      }),
    ),
    companies: Schema.optionalKey(
      Schema.NullOr(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The Intercom ID of the company.',
                jsonSchemaExamples: ['6329e838deab40166d1a5400'],
              }),
            ),
            tagged: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Whether the company was tagged (true) or untagged (false).',
                jsonSchemaExamples: [true],
              }),
            ),
          }),
        ),
      ).annotate({
        description: 'The companies that were tagged or untagged.',
        jsonSchemaExamples: [[]],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({
  description:
    'The response for creating or updating a tag, including the entities that were tagged or untagged.',
})

export type TagCreateResponse = Schema.Schema.Type<typeof TagCreateResponseSchema>

export const TagCompanyRequestSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 191, {
      expected: 'a string of at most 191 characters',
    }),
  ).annotate({
    description:
      'The name of the tag, which will be created if not found. Names can be at most 191 characters long.',
    jsonSchemaExamples: ['Independent'],
  }),
  companies: Schema.Array(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The Intercom defined id representing the company.',
          jsonSchemaExamples: ['531ee472cce572a6ec000006'],
        }),
      ),
      company_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The company id you have defined for the company.',
          jsonSchemaExamples: ['6'],
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The name of the company, used to look it up when neither `id` nor `company_id` is given.',
          jsonSchemaExamples: ['Intercom'],
        }),
      ),
    }),
  ).annotate({
    description:
      'The id, company_id or name of the company can be passed as input parameters. Companies that cannot be found are skipped.',
  }),
}).annotate({ description: 'You can tag a single company or a list of companies.' })

export type TagCompanyRequest = Schema.Schema.Type<typeof TagCompanyRequestSchema>

export const TagListSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('list').annotate({
      description: 'The type of the object',
      jsonSchemaExamples: ['list'],
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(TagSchema).annotate({
      description: 'A list of tags objects associated with the workspace .',
    }),
  ),
}).annotate({ description: 'A list of tags objects in the workspace.' })

export type TagList = Schema.Schema.Type<typeof TagListSchema>

export const TagMultipleUsersRequestSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 191, {
      expected: 'a string of at most 191 characters',
    }),
  ).annotate({
    description:
      'The name of the tag, which will be created if not found. Names can be at most 191 characters long.',
    jsonSchemaExamples: ['Independent'],
  }),
  users: Schema.Array(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The Intercom defined id representing the user.',
          jsonSchemaExamples: ['5f7f0d217289f8d2f4262080'],
        }),
      ),
      user_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The user id you have defined for the user, used to look it up when `id` is not given.',
          jsonSchemaExamples: ['25'],
        }),
      ),
      email: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The email address of the user, used to look it up when neither `id` nor `user_id` is given.',
          jsonSchemaExamples: ['jane@example.com'],
        }),
      ),
      untag: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Set to true to remove the tag from this user instead of applying it.',
          jsonSchemaExamples: [true],
        }),
      ),
    }),
  ).annotate({
    description:
      'The id, user_id or email of the user can be passed as input parameters. Users that cannot be found are skipped.',
  }),
}).annotate({ description: 'You can tag or untag a list of users.' })

export type TagMultipleUsersRequest = Schema.Schema.Type<typeof TagMultipleUsersRequestSchema>

export const TeamSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Value is always "team"', jsonSchemaExamples: ['team'] }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the team', jsonSchemaExamples: ['814865'] }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the team',
      jsonSchemaExamples: ['Example Team'],
    }),
  ),
  admin_ids: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The list of admin IDs that are a part of the team.',
      jsonSchemaExamples: [[493881]],
    }),
  ),
  admin_priority_level: Schema.optionalKey(AdminPriorityLevelSchema),
  assignment_limit: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        "The assignment limit for the team. This field is only present when the team's distribution type is load balanced.",
      jsonSchemaExamples: [10],
    }),
  ),
  distribution_method: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Describes how assignments are distributed among the team members',
      jsonSchemaExamples: ['round_robin'],
    }),
  ),
}).annotate({ description: 'Teams are groups of admins in Intercom.' })

export type Team = Schema.Schema.Type<typeof TeamSchema>

export const TeamListSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('team.list').annotate({
      description: 'The type of the object',
      jsonSchemaExamples: ['team.list'],
    }),
  ),
  teams: Schema.optionalKey(
    Schema.Array(TeamSchema).annotate({ description: 'A list of team objects' }),
  ),
}).annotate({ description: 'This will return a list of team objects for the App.' })

export type TeamList = Schema.Schema.Type<typeof TeamListSchema>

export const TicketCustomAttributesSchema = Schema.Record(
  Schema.String,
  Schema.Union([
    Schema.NullOr(Schema.String),
    Schema.Number,
    Schema.Boolean,
    Schema.Array(FileAttributeSchema),
    FileAttributeSchema,
  ]),
).annotate({
  description:
    'An object containing the different attributes associated to the ticket as key-value pairs. For the default title and description attributes, the keys are `_default_title_` and `_default_description_`.',
  jsonSchemaExamples: [
    { _default_title_: 'Found a bug', _default_description_: "The button's not working" },
  ],
})

export type TicketCustomAttributes = Schema.Schema.Type<typeof TicketCustomAttributesSchema>

export const TicketStateSchema = Schema.NullOr(
  Schema.Struct({
    type: Schema.optionalKey(
      Schema.String.annotate({
        description: "String representing the object's type. Always has the value `ticket_state`.",
        jsonSchemaExamples: ['ticket_state'],
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The id of the ticket state',
        jsonSchemaExamples: ['12'],
      }),
    ),
    category: Schema.optionalKey(
      Schema.Literals(['submitted', 'in_progress', 'waiting_on_customer', 'resolved']).annotate({
        description: 'The category of the ticket state',
        jsonSchemaExamples: ['in_progress'],
      }),
    ),
    internal_label: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The state the ticket is currently in, in a human readable form - visible in Intercom',
        jsonSchemaExamples: ['With Dev Team'],
      }),
    ),
    external_label: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The state the ticket is currently in, in a human readable form - visible to customers, in the messenger, email and tickets portal.',
        jsonSchemaExamples: ['In Progress'],
      }),
    ),
  }),
).annotate({ description: 'A ticket state, used to define the state of a ticket.' })

export type TicketState = Schema.Schema.Type<typeof TicketStateSchema>

export const TicketTypeAttributeSchema = Schema.NullOr(
  Schema.Struct({
    type: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "String representing the object's type. Always has the value `ticket_type_attribute`.",
        jsonSchemaExamples: ['ticket_type_attribute'],
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The id representing the ticket type attribute.',
        jsonSchemaExamples: ['1'],
      }),
    ),
    workspace_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The id of the workspace that the ticket type attribute belongs to.',
        jsonSchemaExamples: ['ecahpwf5'],
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the ticket type attribute',
        jsonSchemaExamples: ['Title'],
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The description of the ticket type attribute',
        jsonSchemaExamples: ['Bug title.'],
      }),
    ),
    data_type: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The type of the data attribute (allowed values: "string list integer decimal boolean datetime files")',
        jsonSchemaExamples: ['string'],
      }),
    ),
    input_options: Schema.optionalKey(
      Schema.NullOr(Schema.Struct({})).annotate({
        description:
          "Input options for the attribute. For a string attribute this holds `multiline` when it was set; for a list attribute it holds the list's options. When the attribute has no input options, this is `null`, or left out of the create and update ticket type attribute responses.",
        jsonSchemaExamples: [{ multiline: true }],
      }),
    ),
    order: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The order of the attribute against other attributes',
        jsonSchemaExamples: [1],
      }),
    ),
    required_to_create: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description: 'Whether the attribute is required or not for teammates.',
      jsonSchemaExamples: [false],
    }),
    required_to_create_for_contacts: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description: 'Whether the attribute is required or not for contacts.',
      jsonSchemaExamples: [false],
    }),
    visible_on_create: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(true)),
    ).annotate({
      description: 'Whether the attribute is visible or not to teammates.',
      jsonSchemaExamples: [false],
    }),
    visible_to_contacts: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(true)),
    ).annotate({
      description: 'Whether the attribute is visible or not to contacts.',
      jsonSchemaExamples: [false],
    }),
    default: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the attribute is built in or not.',
        jsonSchemaExamples: [true],
      }),
    ),
    ticket_type_id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The id of the ticket type that the attribute belongs to.',
        jsonSchemaExamples: [42],
      }),
    ),
    archived: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the ticket type attribute is archived or not.',
        jsonSchemaExamples: [false],
      }),
    ),
    created_at: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The date and time the ticket type attribute was created.',
      }),
    ),
    updated_at: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The date and time the ticket type attribute was last updated.',
      }),
    ),
  }),
).annotate({
  description: 'Ticket type attribute, used to define each data field to be captured in a ticket.',
})

export type TicketTypeAttribute = Schema.Schema.Type<typeof TicketTypeAttributeSchema>

export const TicketTypeAttributeListSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: "String representing the object's type. Always has the value `list`.",
      jsonSchemaExamples: ['list'],
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(TicketTypeAttributeSchema).annotate({
      description: 'A list of ticket type attributes associated with a given ticket type.',
    }),
  ),
}).annotate({ description: 'A list of attributes associated with a given ticket type.' })

export type TicketTypeAttributeList = Schema.Schema.Type<typeof TicketTypeAttributeListSchema>

export const TicketTypeSchema = Schema.NullOr(
  Schema.Struct({
    type: Schema.optionalKey(
      Schema.String.annotate({
        description: "String representing the object's type. Always has the value `ticket_type`.",
        jsonSchemaExamples: ['ticket_type'],
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The id representing the ticket type.',
        jsonSchemaExamples: ['1295'],
      }),
    ),
    category: Schema.optionalKey(
      Schema.Literals(['Customer', 'Back-office', 'Tracker']).annotate({
        description: 'Category of the Ticket Type.',
        jsonSchemaExamples: ['Customer'],
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the ticket type',
        jsonSchemaExamples: ['Bug'],
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The description of the ticket type',
        jsonSchemaExamples: ['A bug that has been reported.'],
      }),
    ),
    icon: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The icon of the ticket type',
        jsonSchemaExamples: ['🐞'],
      }),
    ),
    workspace_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The id of the workspace that the ticket type belongs to.',
        jsonSchemaExamples: ['ecahpwf5'],
      }),
    ),
    ticket_type_attributes: Schema.optionalKey(TicketTypeAttributeListSchema),
    ticket_states: Schema.optionalKey(
      Schema.Struct({
        type: Schema.optionalKey(
          Schema.String.annotate({
            description: "String representing the object's type. Always has the value `list`.",
            jsonSchemaExamples: ['list'],
          }),
        ),
        data: Schema.optionalKey(
          Schema.Array(TicketStateSchema).annotate({
            description: 'A list of ticket states associated with a given ticket type.',
          }),
        ),
      }).annotate({ description: 'A list of ticket states associated with a given ticket type.' }),
    ),
    archived: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the ticket type is archived or not.',
        jsonSchemaExamples: [false],
      }),
    ),
    is_internal: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          '`true` if tickets of this type are internal only and can never be shared with customers; `false` if they are, or can be, shared.',
        jsonSchemaExamples: [false],
      }),
    ),
    created_at: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The date and time the ticket type was created.',
      }),
    ),
    updated_at: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The date and time the ticket type was last updated.',
      }),
    ),
  }),
).annotate({
  description: 'A ticket type, used to define the data fields to be captured in a ticket.',
})

export type TicketType = Schema.Schema.Type<typeof TicketTypeSchema>

export const TicketContactsSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('contact.list').annotate({
      description: 'always contact.list',
      jsonSchemaExamples: ['contact.list'],
    }),
  ),
  contacts: Schema.optionalKey(
    Schema.Array(ContactReferenceSchema).annotate({
      description: 'The list of contacts affected by this ticket.',
    }),
  ),
}).annotate({ description: 'The list of contacts affected by a ticket.' })

export type TicketContacts = Schema.Schema.Type<typeof TicketContactsSchema>

export const TicketPartAuthorSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals(['admin', 'bot', 'team', 'user']).annotate({
      description: 'The type of the author',
      jsonSchemaExamples: ['admin'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the author', jsonSchemaExamples: ['274'] }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The name of the author',
      jsonSchemaExamples: ['Operator'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({
      description: 'The email of the author',
      jsonSchemaExamples: ['operator+abcd1234@intercom.io'],
    }),
  ),
}).annotate({
  description: 'The author that wrote or triggered the part. Can be a bot, admin, team or user.',
})

export type TicketPartAuthor = Schema.Schema.Type<typeof TicketPartAuthorSchema>

export const TicketPartSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Always ticket_part',
      jsonSchemaExamples: ['ticket_part'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id representing the ticket part.',
      jsonSchemaExamples: ['3'],
    }),
  ),
  part_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of ticket part.',
      jsonSchemaExamples: ['comment'],
    }),
  ),
  body: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The message body, which may contain HTML.',
      jsonSchemaExamples: ['<p>Okay!</p>'],
    }),
  ),
  previous_ticket_state: Schema.optionalKey(
    Schema.Literals(['submitted', 'in_progress', 'waiting_on_customer', 'resolved']).annotate({
      description: 'The previous state of the ticket.',
      jsonSchemaExamples: ['submitted'],
    }),
  ),
  ticket_state: Schema.optionalKey(
    Schema.Literals(['submitted', 'in_progress', 'waiting_on_customer', 'resolved']).annotate({
      description: 'The state of the ticket.',
      jsonSchemaExamples: ['submitted'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The time the ticket part was created.',
      jsonSchemaExamples: [1663597223],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The last time the ticket part was updated.',
      jsonSchemaExamples: [1663597260],
    }),
  ),
  assigned_to: Schema.optionalKey(
    Schema.NullOr(ReferenceSchema).annotate({
      description:
        'The assignee this ticket_part assigned the ticket to, as a reference whose `type` is `admin`, `team` or `bot`. When the part unassigned the ticket, `type` is `nobody_admin` and `id` is `null`. Null when the part did not change the assignment, or when the assignee has since been deleted.',
    }),
  ),
  admin_assignee_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'The id of the teammate that this ticket_part assigned the ticket to, or 0 if the part removed the teammate. Null or absent when the part did not change the teammate, including an unassignment that did not name which assignee it cleared. A bot is reported here, because assignment treats anything that is not a team as a teammate.',
      jsonSchemaExamples: [991268013],
    }),
  ),
  team_assignee_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'The id of the team that this ticket_part assigned the ticket to, or 0 if the part removed the team. Null or absent when the part did not change the team, including an unassignment that did not name which assignee it cleared. A part can assign a team and a teammate at the same time, for example when the team uses Round Robin distribution and the teammate is resolved inline. In that case assigned_to reports only the teammate, and these two fields report each assignee separately.',
      jsonSchemaExamples: [5017691],
    }),
  ),
  author: Schema.optionalKey(TicketPartAuthorSchema),
  attachments: Schema.optionalKey(
    Schema.Array(PartAttachmentSchema).annotate({
      description: 'A list of attachments for the part.',
    }),
  ),
  external_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The external id of the ticket part',
      jsonSchemaExamples: ['abcd1234'],
    }),
  ),
  redacted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not the ticket part has been redacted.',
      jsonSchemaExamples: [false],
    }),
  ),
  app_package_code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The app package code if this part was created via API. Note this field won't show if the part was not created via API.",
      jsonSchemaExamples: ['text-integration'],
    }),
  ),
  translations: Schema.optionalKey(
    Schema.NullOr(
      Schema.StructWithRest(
        Schema.Struct({
          original: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The locale code identifying the language the reply was originally written in.',
              jsonSchemaExamples: ['en'],
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.entries(input).every(
            ([key, value]) =>
              ['original'].includes(key) || Schema.is(Schema.toEncoded(Schema.String))(value),
          ),
        ),
      ),
    ).annotate({
      description:
        'A map of the reply text keyed by locale code. Backs the `ticket.admin.replied.translated` webhook topic. `original` holds the locale code the reply was written in, when it is known; every other key holds the reply translated into that locale.',
      jsonSchemaExamples: [{ original: 'en', en: '<p>Hello</p>', fr: '<p>Bonjour</p>' }],
    }),
  ),
  updated_attribute_data: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        attribute: Schema.Struct({
          type: Schema.Literal('attribute').annotate({
            description: "The type of the object. Always 'attribute'.",
            jsonSchemaExamples: ['attribute'],
          }),
          id: Schema.String.annotate({
            description: 'The unique identifier of the attribute.',
            jsonSchemaExamples: ['7'],
          }),
          label: Schema.String.annotate({
            description: 'The human-readable name of the attribute.',
            jsonSchemaExamples: ['Progress'],
          }),
        }).annotate({ description: 'Information about the attribute that was updated.' }),
        value: Schema.Struct({
          type: Schema.Literal('value').annotate({
            description: "The type of the object. Always 'value'.",
            jsonSchemaExamples: ['value'],
          }),
          id: Schema.Union([
            Schema.NullOr(Schema.String).annotate({
              description:
                'The value for text/number/decimal/boolean/date attributes, or the ID of the list option for list attributes.',
              jsonSchemaExamples: ['Fast'],
            }),
            Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
              description: 'Array of file IDs for file attributes.',
              jsonSchemaExamples: [[2]],
            }),
          ]),
          label: Schema.Union([
            Schema.String.annotate({
              description:
                'The display value for text/number/decimal/boolean/date/list attributes.',
              jsonSchemaExamples: ['Fast'],
            }),
            Schema.Array(Schema.String).annotate({
              description: 'Array of file names for file attributes.',
              jsonSchemaExamples: [['photo.png']],
            }),
          ]),
        }).annotate({ description: 'The new value of the attribute.' }),
      }),
    ).annotate({
      description:
        'The updated attribute data of the ticket part. Only present for attribute update parts.',
    }),
  ),
}).annotate({ description: 'A Ticket Part represents a message in the ticket.' })

export type TicketPart = Schema.Schema.Type<typeof TicketPartSchema>

export const TicketPartsSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('ticket_part.list').annotate({
      description: '',
      jsonSchemaExamples: ['ticket_part.list'],
    }),
  ),
  ticket_parts: Schema.optionalKey(
    Schema.Array(TicketPartSchema).annotate({
      description: 'A list of Ticket Part objects for each ticket. There is a limit of 500 parts.',
    }),
  ),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '', jsonSchemaExamples: [2] }),
  ),
}).annotate({
  description:
    'A list of Ticket Part objects for each note and event in the ticket. There is a limit of 500 parts.',
})

export type TicketParts = Schema.Schema.Type<typeof TicketPartsSchema>

export const TicketSchema = Schema.NullOr(
  Schema.Struct({
    type: Schema.Literal('ticket')
      .pipe(Schema.withDecodingDefault(Effect.succeed('ticket')))
      .annotate({ description: 'Always ticket', jsonSchemaExamples: ['ticket'] }),
    id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The unique identifier for the ticket which is given by Intercom.',
        jsonSchemaExamples: ['1295'],
      }),
    ),
    ticket_id: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The ID of the Ticket used in the Intercom Inbox and Messenger. Do not use ticket_id for API queries.',
        jsonSchemaExamples: ['1390'],
      }),
    ),
    category: Schema.optionalKey(
      Schema.Literals(['Customer', 'Back-office', 'Tracker']).annotate({
        description: 'Category of the Ticket.',
        jsonSchemaExamples: ['Customer'],
      }),
    ),
    channel: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The channel the ticket was created through. Defaults to messenger when no channel is specified at creation.',
        jsonSchemaExamples: ['messenger'],
      }),
    ),
    ticket_attributes: Schema.optionalKey(TicketCustomAttributesSchema),
    ticket_state: Schema.optionalKey(TicketStateSchema),
    ticket_type: Schema.optionalKey(TicketTypeSchema),
    contacts: Schema.optionalKey(TicketContactsSchema),
    admin_assignee_id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          "The id representing the admin assigned to the ticket. If it's not assigned to an admin it will return 0.",
        jsonSchemaExamples: [1295],
      }),
    ),
    team_assignee_id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          "The id representing the team assigned to the ticket. If it's not assigned to a team it will return 0.",
        jsonSchemaExamples: [1295],
      }),
    ),
    created_at: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The time the ticket was created as a UTC Unix timestamp.',
        jsonSchemaExamples: [1663597223],
      }),
    ),
    updated_at: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The last time the ticket was updated as a UTC Unix timestamp.',
        jsonSchemaExamples: [1663597260],
      }),
    ),
    open: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether or not the ticket is open. If false, the ticket is closed.',
        jsonSchemaExamples: [true],
      }),
    ),
    snoozed_until: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The time the ticket will be snoozed until as a UTC Unix timestamp. If null, the ticket is not currently snoozed.',
        jsonSchemaExamples: [1663597260],
      }),
    ),
    linked_objects: Schema.optionalKey(LinkedObjectListSchema),
    ticket_parts: Schema.optionalKey(TicketPartsSchema),
    is_shared: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether or not the ticket is shared with the customer.',
        jsonSchemaExamples: [true],
      }),
    ),
    company_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The ID of the company the ticket is associated with. Omitted when the ticket has no company.',
        jsonSchemaExamples: ['531ee472cce572a6ec000006'],
      }),
    ),
    previous_ticket_state_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The ID of the previous ticket state from the most recent state change. Returns null if no state change history exists. Useful for tracking state transitions for reporting and compliance.',
        jsonSchemaExamples: ['7493'],
      }),
    ),
  }),
).annotate({ description: 'Tickets are how you track requests from your users.' })

export type Ticket = Schema.Schema.Type<typeof TicketSchema>

export const TicketDeletedSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the ticket.',
      jsonSchemaExamples: ['5ba682d23d7cf92bef87bfd4'],
    }),
  ),
  object: Schema.optionalKey(
    Schema.Literal('ticket').annotate({
      description: 'always ticket',
      jsonSchemaExamples: ['ticket'],
    }),
  ),
  deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the ticket is deleted or not.',
      jsonSchemaExamples: [true],
    }),
  ),
}).annotate({ description: 'deleted ticket object' })

export type TicketDeleted = Schema.Schema.Type<typeof TicketDeletedSchema>

export const TicketListSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('ticket.list').annotate({
      description: 'Always ticket.list',
      jsonSchemaExamples: ['ticket.list'],
    }),
  ),
  tickets: Schema.optionalKey(
    Schema.Array(TicketSchema).annotate({ description: 'The list of ticket objects' }),
  ),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'A count of the total number of objects.',
      jsonSchemaExamples: [12345],
    }),
  ),
  pages: Schema.optionalKey(CursorPagesSchema),
}).annotate({ description: 'Tickets are how you track requests from your users.' })

export type TicketList = Schema.Schema.Type<typeof TicketListSchema>

export const TicketReplySchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('ticket_part').annotate({
      description: 'Always ticket_part',
      jsonSchemaExamples: ['ticket_part'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id representing the part.',
      jsonSchemaExamples: ['3'],
    }),
  ),
  part_type: Schema.optionalKey(
    Schema.Literals(['note', 'comment', 'quick_reply']).annotate({
      description: 'Type of the part',
      jsonSchemaExamples: ['note'],
    }),
  ),
  body: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The message body, which may contain HTML.',
      jsonSchemaExamples: ['<p>Okay!</p>'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The time the note was created.',
      jsonSchemaExamples: [1663597223],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The last time the note was updated.',
      jsonSchemaExamples: [1663597260],
    }),
  ),
  author: Schema.optionalKey(TicketPartAuthorSchema),
  attachments: Schema.optionalKey(
    Schema.Array(PartAttachmentSchema).annotate({
      description: 'A list of attachments for the part.',
    }),
  ),
  redacted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not the ticket part has been redacted.',
      jsonSchemaExamples: [false],
    }),
  ),
  app_package_code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The app package code if this part was created via API. Note this field won't show if the part was not created via API.",
      jsonSchemaExamples: ['text-integration'],
    }),
  ),
  translations: Schema.optionalKey(
    Schema.NullOr(
      Schema.StructWithRest(
        Schema.Struct({
          original: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The locale code identifying the language the reply was originally written in.',
              jsonSchemaExamples: ['en'],
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.entries(input).every(
            ([key, value]) =>
              ['original'].includes(key) || Schema.is(Schema.toEncoded(Schema.String))(value),
          ),
        ),
      ),
    ).annotate({
      description:
        'A map of the reply text keyed by locale code. Backs the `ticket.admin.replied.translated` webhook topic. `original` holds the locale code the reply was written in, when it is known; every other key holds the reply translated into that locale.',
      jsonSchemaExamples: [{ original: 'en', en: '<p>Hello</p>', fr: '<p>Bonjour</p>' }],
    }),
  ),
}).annotate({
  description: 'A Ticket Part representing a note, comment, or quick_reply on a ticket',
})

export type TicketReply = Schema.Schema.Type<typeof TicketReplySchema>

export const TicketStateDetailedSchema = Schema.NullOr(
  Schema.Struct({
    type: Schema.optionalKey(
      Schema.String.annotate({
        description: "String representing the object's type. Always has the value `ticket_state`.",
        jsonSchemaExamples: ['ticket_state'],
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The id of the ticket state',
        jsonSchemaExamples: ['12'],
      }),
    ),
    category: Schema.optionalKey(
      Schema.Literals(['submitted', 'in_progress', 'waiting_on_customer', 'resolved']).annotate({
        description: 'The category of the ticket state',
        jsonSchemaExamples: ['in_progress'],
      }),
    ),
    internal_label: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The state the ticket is currently in, in a human readable form - visible in Intercom',
        jsonSchemaExamples: ['With Dev Team'],
      }),
    ),
    external_label: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The state the ticket is currently in, in a human readable form - visible to customers, in the messenger, email and tickets portal.',
        jsonSchemaExamples: ['In Progress'],
      }),
    ),
    archived: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the ticket state is archived',
        jsonSchemaExamples: [false],
      }),
    ),
    ticket_types: Schema.optionalKey(
      Schema.Struct({
        type: Schema.optionalKey(
          Schema.String.annotate({
            description: "String representing the object's type. Always has the value `list`.",
            jsonSchemaExamples: ['list'],
          }),
        ),
        data: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              type: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "String representing the object's type. Always has the value `ticket_type`.",
                  jsonSchemaExamples: ['ticket_type'],
                }),
              ),
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The id representing the ticket type.',
                  jsonSchemaExamples: ['1295'],
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The name of the ticket type',
                  jsonSchemaExamples: ['Bug'],
                }),
              ),
              description: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The description of the ticket type',
                  jsonSchemaExamples: ['A bug that has been reported.'],
                }),
              ),
              icon: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The icon of the ticket type',
                  jsonSchemaExamples: ['🐞'],
                }),
              ),
              archived: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether the ticket type is archived or not.',
                  jsonSchemaExamples: [false],
                }),
              ),
              is_internal: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    '`true` if tickets of this type are internal only and can never be shared with customers; `false` if they are, or can be, shared.',
                  jsonSchemaExamples: [false],
                }),
              ),
              category: Schema.optionalKey(
                Schema.Literals(['Customer', 'Back-office', 'Tracker']).annotate({
                  description: 'Category of the Ticket Type.',
                  jsonSchemaExamples: ['Customer'],
                }),
              ),
            }),
          ).annotate({
            description:
              "A summary of each ticket type that uses this ticket state. It doesn't include the ticket type's attributes or ticket states; retrieve the ticket type for those.",
          }),
        ),
      }).annotate({ description: 'A list of the ticket types that use this ticket state.' }),
    ),
  }),
).annotate({ description: 'A ticket state, used to define the state of a ticket.' })

export type TicketStateDetailed = Schema.Schema.Type<typeof TicketStateDetailedSchema>

export const TicketStateListSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: "String representing the object's type. Always has the value `list`.",
      jsonSchemaExamples: ['list'],
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(TicketStateDetailedSchema).annotate({
      description: 'A list of ticket states associated with a given ticket type.',
    }),
  ),
}).annotate({ description: 'A list of ticket states associated with a given ticket type.' })

export type TicketStateList = Schema.Schema.Type<typeof TicketStateListSchema>

export const TicketTypeListSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: "String representing the object's type. Always has the value `list`.",
      jsonSchemaExamples: ['list'],
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(TicketTypeSchema).annotate({
      description: 'A list of ticket_types associated with a given workspace.',
    }),
  ),
}).annotate({ description: 'A list of ticket types associated with a given workspace.' })

export type TicketTypeList = Schema.Schema.Type<typeof TicketTypeListSchema>

export const UntagCompanyRequestSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 191, {
      expected: 'a string of at most 191 characters',
    }),
  ).annotate({
    description:
      'The name of the tag which will be untagged from the company. Names can be at most 191 characters long.',
    jsonSchemaExamples: ['Independent'],
  }),
  companies: Schema.Array(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The Intercom defined id representing the company.',
          jsonSchemaExamples: ['531ee472cce572a6ec000006'],
        }),
      ),
      company_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The company id you have defined for the company.',
          jsonSchemaExamples: ['6'],
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The name of the company, used to look it up when neither `id` nor `company_id` is given.',
          jsonSchemaExamples: ['Intercom'],
        }),
      ),
      untag: Schema.Boolean.annotate({
        description: 'Always set to true',
        jsonSchemaExamples: [true],
      }),
    }),
  ).annotate({
    description:
      'The id, company_id or name of the company can be passed as input parameters. Companies that cannot be found are skipped.',
  }),
}).annotate({ description: 'You can tag a single company or a list of companies.' })

export type UntagCompanyRequest = Schema.Schema.Type<typeof UntagCompanyRequestSchema>

export const UpdateAudienceRequestSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the audience.',
      jsonSchemaExamples: ['Enterprise Accounts'],
    }),
  ),
  predicates: Schema.optionalKey(
    Schema.Array(PredicateSchema).annotate({
      description: 'The predicates that define which contacts belong to the audience.',
      jsonSchemaExamples: [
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
  role_predicates: Schema.optionalKey(
    Schema.Array(PredicateSchema).annotate({
      description: 'Role-based predicates that further filter audience membership by contact role.',
      jsonSchemaExamples: [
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
}).annotate({
  description:
    'The request payload for updating an audience. All fields are optional — only provided fields will be updated.',
})

export type UpdateAudienceRequest = Schema.Schema.Type<typeof UpdateAudienceRequestSchema>

export const PublishArticleDraftRequestSchema = Schema.NullOr(
  Schema.Struct({
    locales: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The locales whose staged drafts should be published. Required on\nmultilingual workspaces; each locale must have a pending draft.\n',
        jsonSchemaExamples: [['en', 'fr']],
      }),
    ),
    author_id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The id of the teammate to publish as. This is only used when the access token is not associated with a teammate, and is then required; omitting it returns 400 `parameter_not_found`. Otherwise the authenticating teammate is used. Must be a teammate on the workspace.',
        jsonSchemaExamples: [1295],
      }),
    ),
  }),
).annotate({
  description:
    "Optional body for publishing a staged article draft. On a single-language\nworkspace the body can be omitted. On a multilingual workspace, `locales`\nis required and lists which locales' drafts to publish.\n",
})

export type PublishArticleDraftRequest = Schema.Schema.Type<typeof PublishArticleDraftRequestSchema>

export const UpdateArticleRequestSchema = Schema.NullOr(
  Schema.Struct({
    title: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The title of the article. For multilingual articles, this will be the title of the default language's content.",
        jsonSchemaExamples: ['Thanks for everything'],
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The description of the article. For multilingual articles, this will be the description of the default language's content.",
        jsonSchemaExamples: ['Description of the Article'],
      }),
    ),
    body: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The content of the article in HTML. For multilingual articles, this will be the body of the default language's content. Mutually exclusive with `body_markdown`.",
        jsonSchemaExamples: ['<p>This is the body in html</p>'],
      }),
    ),
    body_markdown: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The content of the article in markdown. For multilingual articles, this will be the body of the default language's content. An alternative to `body` — you can provide content as markdown instead of HTML. Mutually exclusive with `body`.",
        jsonSchemaExamples: ['## Updated heading\n\nNew content.\n'],
      }),
    ),
    author_id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          "The id of the author of the article. For multilingual articles, this will be the id of the author of the default language's content. Must be a teammate on the help center's workspace.",
        jsonSchemaExamples: [1295],
      }),
    ),
    state: Schema.optionalKey(
      Schema.Literals(['published', 'draft']).annotate({
        description:
          "Whether the article will be `published` or will be a `draft`. Omitting this field leaves the publish state unchanged, so a draft stays a draft and an edit to a published article goes live immediately unless that article already has a pending draft or a scheduled publish time is set in the same request. For multilingual articles, this will be the state of the default language's content.",
        jsonSchemaExamples: ['draft'],
      }),
    ),
    parent_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          "The id of the collection or section to move the article into. Omitting this field or sending `null` leaves the article's parent unchanged. Send `home` to remove the article from its collection so that it stands alone.",
        jsonSchemaExamples: ['18'],
      }),
    ),
    parent_ids: Schema.optionalKey(
      Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
        description:
          'The ids of the parent collections to place this article in. Send an empty array to remove the article from all collections. When provided, this takes precedence over `parent_id`.',
        jsonSchemaExamples: [[18, 19]],
      }),
    ),
    translated_content: Schema.optionalKey(ArticleTranslatedContentSchema),
    folder_id: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description:
          'The ID of the folder to place this article in, or null to remove it from its folder.',
        jsonSchemaExamples: [6],
      }),
    ),
    audience_ids: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt()))).annotate({
        description:
          'The list of audience IDs to assign to this article for Fin AI Agent targeting. Sending a top-level `audience_ids` broadcasts the same set to every locale. Sending `audience_ids: []` clears all audience memberships from every locale. For per-locale targeting, use `translated_content.<locale>.audience_ids` instead. Sending both top-level and per-locale in the same request causes top-level to win. Unknown audience IDs return a 404 error. No partial commit occurs.',
        jsonSchemaExamples: [[1, 2]],
      }),
    ),
    ai_chatbot_availability: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether the article should be available for AI Chatbot (Fin). For multilingual articles, this sets the default language's availability.",
        jsonSchemaExamples: [true],
      }),
    ),
    ai_copilot_availability: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether the article should be available for AI Copilot. For multilingual articles, this sets the default language's availability.",
        jsonSchemaExamples: [true],
      }),
    ),
    ai_sales_agent_availability: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether the article should be available for AI Sales Agent. For multilingual articles, this sets the default language's availability.",
        jsonSchemaExamples: [true],
      }),
    ),
    scheduled_publish_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          'ISO 8601 timestamp at which to schedule a future publish of the article. When set together with `state: "published"`, the article is scheduled instead of published immediately. Setting `null` cancels a pending publish schedule. Timestamps in the past or equal to the current time are rejected with 400 `parameter_invalid` — the value must be strictly in the future. Combining with `state: "draft"` returns 400 `parameter_invalid`. Sending in the same request as `scheduled_unpublish_at` returns 400 — only one pending schedule per article. Empty string returns 400 `parameter_invalid`.',
        jsonSchemaExamples: ['2026-12-31T09:00:00Z'],
      }),
    ),
    scheduled_unpublish_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          'ISO 8601 timestamp at which to schedule a future unpublish of the article. The article must already be published; setting `state: "published"` in the same request does not count, and the request returns 400 `parameter_invalid`. Combining with `state: "draft"` also returns 400 `parameter_invalid`. The value must be strictly in the future; timestamps in the past or equal to the current time are rejected with 400 `parameter_invalid`. Setting `null` cancels a pending unpublish schedule. Sending in the same request as `scheduled_publish_at` returns 400 — only one pending schedule per article. Empty string returns 400 `parameter_invalid`.',
        jsonSchemaExamples: ['2026-12-31T17:00:00Z'],
      }),
    ),
  }),
).annotate({ description: 'You can Update an Article' })

export type UpdateArticleRequest = Schema.Schema.Type<typeof UpdateArticleRequestSchema>

export const UpdateInternalArticleRequestSchema = Schema.NullOr(
  Schema.Struct({
    title: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The title of the article.',
        jsonSchemaExamples: ['Thanks for everything'],
      }),
    ),
    body: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The content of the article in HTML. Mutually exclusive with `body_markdown`.',
      }),
    ),
    body_markdown: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The content of the article in markdown. An alternative to `body` — you can provide content as markdown instead of HTML. Mutually exclusive with `body` and `json_blocks`.',
        jsonSchemaExamples: ['## Updated\n\nNew content.\n'],
      }),
    ),
    json_blocks: Schema.optionalKey(
      Schema.Array(Schema.Struct({})).annotate({
        description:
          'The content of the article as a list of content blocks. Used only when `body` is not provided. Cannot be combined with `body_markdown`. If none of `body`, `body_markdown` and `json_blocks` is provided, the existing content is kept.',
      }),
    ),
    locale: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The locale of the article. If omitted, the existing locale is kept.',
        jsonSchemaExamples: ['en'],
      }),
    ),
    author_id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The id of the author of the article.',
        jsonSchemaExamples: [1295],
      }),
    ),
    owner_id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The id of the author of the article.',
        jsonSchemaExamples: [1295],
      }),
    ),
    folder_id: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description:
          'The ID of the folder to place this article in. Pass `null` to remove it from its folder. If omitted, the folder is unchanged.',
        jsonSchemaExamples: [6],
      }),
    ),
    audience_ids: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt()))).annotate({
        description:
          'The list of audience IDs to target this internal article to for Fin AI Agent. Omitting the field leaves existing audience memberships unchanged (PATCH semantics). Pass `[]` to clear all audience memberships. Unknown audience IDs return a `404` error with no partial commit.',
        jsonSchemaExamples: [[1, 2]],
      }),
    ),
    ai_chatbot_availability: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the internal article should be available for AI Chatbot (Fin).',
        jsonSchemaExamples: [true],
      }),
    ),
    ai_copilot_availability: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the internal article should be available for AI Copilot.',
        jsonSchemaExamples: [true],
      }),
    ),
    ai_sales_agent_availability: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the internal article should be available for AI Sales Agent.',
        jsonSchemaExamples: [true],
      }),
    ),
  }),
).annotate({ description: 'You can Update an Internal Article' })

export type UpdateInternalArticleRequest = Schema.Schema.Type<
  typeof UpdateInternalArticleRequestSchema
>

export const UpdateCollectionRequestSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the collection. For multilingual collections, this will be the name of the default language's content.",
      jsonSchemaExamples: ['collection 51'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The description of the collection. For multilingual collections, this will be the description of the default language's content.",
      jsonSchemaExamples: ['English description'],
    }),
  ),
  icon: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The icon of the collection, for example `book-bookmark`. If you leave out `icon`, or send it empty, the collection's icon is reset to `folder`.",
      jsonSchemaExamples: ['book-bookmark'],
    }),
  ),
  translated_content: Schema.optionalKey(Schema.NullOr(GroupTranslatedContentSchema)),
  parent_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The id of the parent collection to move the collection into. Omitting this field or sending `null` leaves the collection where it is. Send `home` to move it to the first level.',
      jsonSchemaExamples: ['6871118'],
    }),
  ),
  help_center_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        "Checked against the collection's Help Center but not applied, so it can't move the collection to another Help Center.",
      jsonSchemaExamples: [123],
    }),
  ),
}).annotate({ description: 'You can update a collection' })

export type UpdateCollectionRequest = Schema.Schema.Type<typeof UpdateCollectionRequestSchema>

export const UpdateContactRequestSchema = Schema.Struct({
  role: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The role of the contact, either `user` or `lead`. Any other value is ignored. A user can't be changed to a lead; sending `lead` for a user returns a `400` error.",
    }),
  ),
  external_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique identifier for the contact which is given to Intercom',
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The contacts email',
      jsonSchemaExamples: ['jdoe@example.com'],
    }),
  ),
  email_verified: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        "Whether the contact has proved they own this email address, for example through a confirmation link or one-time code you sent. Send it together with `email`. `email_verified` without `email` is rejected.\n\nChanging a contact's email resets it to not verified. Intercom reuses leads with a verified email when an inbound email, conversation or ticket matches the address.",
      jsonSchemaExamples: [true],
    }),
  ),
  phone: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The contacts phone',
      jsonSchemaExamples: ['+353871234567'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The contacts name',
      jsonSchemaExamples: ['John Doe'],
    }),
  ),
  avatar: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'An image URL containing the avatar of a contact',
      jsonSchemaExamples: ['https://www.example.com/avatar_image.jpg'],
    }),
  ),
  signed_up_at: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: '(Unix timestamp in seconds) The time specified for when a contact signed up.',
      jsonSchemaExamples: [1571672154],
    }),
  ),
  last_seen_at: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        '(Unix timestamp in seconds) The time when the contact was last seen (either where the Intercom Messenger was installed or when specified manually).',
      jsonSchemaExamples: [1571672154],
    }),
  ),
  owner_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The id of an admin that has been assigned account ownership of the contact',
      jsonSchemaExamples: ['321'],
    }),
  ),
  unsubscribed_from_emails: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Whether the contact is unsubscribed from emails',
      jsonSchemaExamples: [true],
    }),
  ),
  sms_consent: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the contact has consented to receive SMS messages.',
      jsonSchemaExamples: [false],
    }),
  ),
  unsubscribed_from_sms: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the contact is unsubscribed from SMS messages.',
      jsonSchemaExamples: [false],
    }),
  ),
  language_override: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'A preferred language setting for the contact, used by the Intercom Messenger even if their browser settings change.',
      jsonSchemaExamples: ['en'],
    }),
  ),
  custom_attributes: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description: 'The custom attributes which are set for the contact',
    }),
  ),
}).annotate({ description: 'You can update a contact' })

export type UpdateContactRequest = Schema.Schema.Type<typeof UpdateContactRequestSchema>

export const UpdateContentImportSourceRequestSchema = Schema.Struct({
  sync_behavior: Schema.Literals(['api', 'automatic', 'manual']).annotate({
    description:
      'If you intend to create or update External Pages via the API, this should be set to `api`. You can not change the value to or from api.',
    jsonSchemaExamples: ['api'],
  }),
  status: Schema.Literals(['active', 'deactivated'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('active')))
    .annotate({
      description: 'The status of the content import source.',
      jsonSchemaExamples: ['active'],
    }),
  url: Schema.String.annotate({
    description:
      'The URL of the content import source. It must be an http or https URL whose host is a valid public domain name. This may only be different from the existing value if the sync behavior is API.',
    jsonSchemaExamples: ['https://help.example.com'],
  }),
  audience_ids: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.Number.check(Schema.isInt()),
        Schema.Array(Schema.Number.check(Schema.isInt())),
      ]),
    ).annotate({
      description:
        'The unique identifiers for the audiences to associate with this content import source. Can be a single integer or an array of integers. Set to null or an empty array to remove all audiences.',
      jsonSchemaExamples: [[5678]],
    }),
  ),
  apply_audience_to_existing_content: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'When true, the audience will be applied to all existing external pages belonging to this content import source.',
    jsonSchemaExamples: [false],
  }),
}).annotate({ description: 'You can modify a Content Import Source of your Fin Content Library.' })

export type UpdateContentImportSourceRequest = Schema.Schema.Type<
  typeof UpdateContentImportSourceRequestSchema
>

export const UpdateConversationRequestSchema = Schema.Struct({
  read: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Mark a conversation as read within Intercom.',
      jsonSchemaExamples: [true],
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The title given to the conversation',
      jsonSchemaExamples: ['Conversation Title'],
    }),
  ),
  custom_attributes: Schema.optionalKey(CustomAttributesRequestSchema),
  company_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the company that the conversation is associated with. The unique identifier for the company which is given by Intercom. Set to nil to remove company.',
      jsonSchemaExamples: ['5f4d3c1c-7b1b-4d7d-a97e-6095715c6632'],
    }),
  ),
}).annotate({ description: 'Payload of the request to update a conversation' })

export type UpdateConversationRequest = Schema.Schema.Type<typeof UpdateConversationRequestSchema>

export const UpdateDataAttributeRequestSchema = Schema.Union([
  Schema.Struct({
    options: Schema.Array(Schema.Struct({ value: Schema.optionalKey(Schema.String) })).annotate({
      description:
        'Array of objects representing the options of the list, with `value` as the key and the option as the value. At least two options are required.',
      jsonSchemaExamples: [[{ value: '1-10' }, { value: '11-50' }]],
    }),
  }),
  Schema.Unknown,
]).annotate({ description: '' })

export type UpdateDataAttributeRequest = Schema.Schema.Type<typeof UpdateDataAttributeRequestSchema>

export const UpdateExternalPageRequestSchema = Schema.Struct({
  title: Schema.String.annotate({
    description: 'The title of the external page.',
    jsonSchemaExamples: ['Getting started with...'],
  }),
  html: Schema.String.annotate({
    description: 'The body of the external page in HTML.',
    jsonSchemaExamples: ['<p>Hello world!</p>'],
  }),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The URL of the external page. This will be used by Fin to link end users to the page it based its answer on. If omitted, the page's existing URL is removed.",
      jsonSchemaExamples: ['https://help.example.com/en/articles/1234-getting-started'],
    }),
  ),
  ai_agent_availability: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the external page should be used to answer questions by AI Agent.',
      jsonSchemaExamples: [true],
    }),
  ),
  ai_copilot_availability: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the external page should be used to answer questions by AI Copilot.',
      jsonSchemaExamples: [true],
    }),
  ),
  ai_sales_agent_availability: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the external page should be used to answer questions by AI Sales Agent.',
      jsonSchemaExamples: [true],
    }),
  ),
  locale: Schema.String.annotate({
    description:
      'The language code of the external page, for example `en` or `fr`. It must be a language supported by the workspace.',
    jsonSchemaExamples: ['en'],
  }),
  source_id: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The unique identifier for the source of the external page which was given by Intercom. Every external page must be associated with a Content Import Source which represents the place it comes from and from which it inherits a default audience (configured in the UI). For a new source, make a POST request to the Content Import Source endpoint and an ID for the source will be returned in the response.',
    jsonSchemaExamples: [1234],
  }),
  external_id: Schema.String.annotate({
    description:
      'The identifier for the external page which was given by the source. Must be unique for the source.',
    jsonSchemaExamples: ['5678'],
  }),
  audience_ids: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt()))).annotate({
      description:
        'The list of audience IDs to target this external page to for Fin AI Agent. Replaces all existing audience memberships. Omitting the field leaves existing audience memberships unchanged. Pass `[]` to clear all audience memberships. Unknown audience IDs return a `404` error.',
      jsonSchemaExamples: [[1, 2]],
    }),
  ),
}).annotate({ description: 'You can update an External Page in your Fin Content Library.' })

export type UpdateExternalPageRequest = Schema.Schema.Type<typeof UpdateExternalPageRequestSchema>

export const UpdateTicketRequestSchema = Schema.Struct({
  ticket_attributes: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'The attributes set on the ticket.',
      jsonSchemaExamples: [
        { _default_title_: 'example', _default_description_: 'having a problem' },
      ],
    }),
  ),
  ticket_state_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the ticket state associated with the ticket type.',
      jsonSchemaExamples: ['123'],
    }),
  ),
  company_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the company that the ticket is associated with. The unique identifier for the company which is given by Intercom. Set to nil to remove company.',
      jsonSchemaExamples: ['5f4d3c1c-7b1b-4d7d-a97e-6095715c6632'],
    }),
  ),
  open: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Specify if a ticket is open. Set to false to close a ticket. Closing a ticket will also unsnooze it.',
      jsonSchemaExamples: [true],
    }),
  ),
  is_shared: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Set to `true` to share a ticket with the customer. Only a ticket that isn't shared yet can be shared: a Back-office ticket, of a ticket type that isn't internal, that is linked to a conversation with no other shared linked ticket. Sending `false`, or `true` for a ticket that is already shared (Customer tickets are shared by default) or can't be shared (Tracker tickets), returns a `400`.",
      jsonSchemaExamples: [true],
    }),
  ),
  snoozed_until: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The time you want the ticket to reopen.',
      jsonSchemaExamples: [1673609604],
    }),
  ),
  admin_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The ID of the admin performing ticket update. Needed for workflows execution and attributing actions to specific admins.',
      jsonSchemaExamples: [123],
    }),
  ),
  assignee_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the admin or team to which the ticket is assigned. Set this 0 to unassign it.',
      jsonSchemaExamples: ['123'],
    }),
  ),
}).annotate({ description: 'You can update a Ticket' })

export type UpdateTicketRequest = Schema.Schema.Type<typeof UpdateTicketRequestSchema>

export const UpdateTicketTypeAttributeRequestSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the ticket type attribute',
      jsonSchemaExamples: ['Bug Priority'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description of the attribute presented to the teammate or contact',
      jsonSchemaExamples: ['Priority level of the bug'],
    }),
  ),
  required_to_create: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Whether the attribute is required to be filled in when teammates are creating the ticket in Inbox.',
    jsonSchemaExamples: [false],
  }),
  required_to_create_for_contacts: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Whether the attribute is required to be filled in when contacts are creating the ticket in Messenger.',
    jsonSchemaExamples: [false],
  }),
  visible_on_create: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
    {
      description: 'Whether the attribute is visible to teammates when creating a ticket in Inbox.',
      jsonSchemaExamples: [true],
    },
  ),
  visible_to_contacts: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({
    description:
      'Whether the attribute is visible to contacts when creating a ticket in Messenger.',
    jsonSchemaExamples: [true],
  }),
  multiline: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the attribute allows multiple lines of text (only applicable to string attributes)',
      jsonSchemaExamples: [false],
    }),
  ),
  list_items: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A comma delimited list of items for the attribute value (only applicable to list attributes)',
      jsonSchemaExamples: ['Low Priority,Medium Priority,High Priority'],
    }),
  ),
  allow_multiple_values: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the attribute allows multiple files to be attached to it (only applicable to file attributes)',
      jsonSchemaExamples: [false],
    }),
  ),
  archived: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the attribute should be archived and not shown during creation of the ticket (it will still be present on previously created tickets)',
      jsonSchemaExamples: [false],
    }),
  ),
}).annotate({ description: 'You can update a Ticket Type Attribute' })

export type UpdateTicketTypeAttributeRequest = Schema.Schema.Type<
  typeof UpdateTicketTypeAttributeRequestSchema
>

export const UpdateTicketTypeRequestSchema = Schema.NullOr(
  Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the ticket type.',
        jsonSchemaExamples: ['Bug'],
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The description of the ticket type.',
        jsonSchemaExamples: ['A bug has been occured'],
      }),
    ),
    category: Schema.optionalKey(
      Schema.Literals(['Customer', 'Back-office', 'Tracker']).annotate({
        description: 'Category of the Ticket Type.',
        jsonSchemaExamples: ['Customer'],
      }),
    ),
    icon: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('🎟️'))).annotate({
      description: 'The icon of the ticket type.',
      jsonSchemaExamples: ['🐞'],
    }),
    archived: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'The archived status of the ticket type.',
        jsonSchemaExamples: [false],
      }),
    ),
    is_internal: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'Whether the tickets associated with this ticket type are intended for internal use only or will be shared with customers. This is currently a limited attribute.',
      jsonSchemaExamples: [false],
    }),
  }),
).annotate({
  description:
    'The request payload for updating a ticket type.\nYou can copy the `icon` property for your ticket type from [Twemoji Cheatsheet](https://twemoji-cheatsheet.vercel.app/)\n',
})

export type UpdateTicketTypeRequest = Schema.Schema.Type<typeof UpdateTicketTypeRequestSchema>

export const UpdateVisitorRequestSchema = Schema.Union([Schema.Unknown, Schema.Unknown]).annotate({
  description: 'Update an existing visitor.',
})

export type UpdateVisitorRequest = Schema.Schema.Type<typeof UpdateVisitorRequestSchema>

export const VisitorSchema = Schema.NullOr(
  Schema.Struct({
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('visitor'))).annotate({
      description: "Value is 'visitor'",
      jsonSchemaExamples: ['visitor'],
    }),
    id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The Intercom defined id representing the Visitor.',
        jsonSchemaExamples: ['530370b477ad7120001d'],
      }),
    ),
    user_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Automatically generated identifier for the Visitor.',
        jsonSchemaExamples: ['8a88a590-e1c3-41e2-a502-e0649dbf721c'],
      }),
    ),
    anonymous: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Identifies if this visitor is anonymous.',
        jsonSchemaExamples: [false],
      }),
    ),
    email: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ).annotate({
        description: 'The email of the visitor.',
        jsonSchemaExamples: ['jane.doe@example.com'],
      }),
    ),
    phone: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The phone number of the visitor.',
        jsonSchemaExamples: ['555-555-5555'],
      }),
    ),
    name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The name of the visitor.',
        jsonSchemaExamples: ['Jane Doe'],
      }),
    ),
    pseudonym: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The pseudonym of the visitor.',
        jsonSchemaExamples: ['Red Duck from Dublin'],
      }),
    ),
    avatar: Schema.Struct({
      type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('avatar'))).annotate({
        description: '',
        jsonSchemaExamples: ['avatar'],
      }),
      image_url: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
        ).annotate({
          description: 'This object represents the avatar associated with the visitor.',
          jsonSchemaExamples: ['https://example.com/avatar.png'],
        }),
      ),
    }),
    app_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The id of the app the visitor is associated with.',
        jsonSchemaExamples: ['hfi1bx4l'],
      }),
    ),
    companies: Schema.optionalKey(
      Schema.Struct({
        type: Schema.optionalKey(
          Schema.Literal('company.list').annotate({
            description: 'The type of the object',
            jsonSchemaExamples: ['company.list'],
          }),
        ),
        companies: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              type: Schema.optionalKey(
                Schema.Literal('company').annotate({
                  description: 'The type of the object',
                  jsonSchemaExamples: ['company'],
                }),
              ),
              company_id: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'The company id you have defined for the company.',
                  jsonSchemaExamples: ['625'],
                }),
              ),
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The Intercom defined id representing the company.',
                  jsonSchemaExamples: ['531ee472cce572a6ec000006'],
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The name of the company.',
                  jsonSchemaExamples: ['Blue Sun'],
                }),
              ),
            }),
          ).annotate({
            description:
              'Companies are returned in a reduced form here, with only these four keys.',
          }),
        ),
      }),
    ),
    location_data: Schema.Struct({
      type: Schema.String.pipe(
        Schema.withDecodingDefault(Effect.succeed('location_data')),
      ).annotate({ description: '', jsonSchemaExamples: ['location_data'] }),
      city_name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The city name of the visitor.',
          jsonSchemaExamples: ['Dublin'],
        }),
      ),
      continent_code: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The continent code of the visitor.',
          jsonSchemaExamples: ['EU'],
        }),
      ),
      country_code: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The country code of the visitor.',
          jsonSchemaExamples: ['IRL'],
        }),
      ),
      country_name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The country name of the visitor.',
          jsonSchemaExamples: ['Ireland'],
        }),
      ),
      postal_code: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The postal code of the visitor.',
          jsonSchemaExamples: ['D02 N960'],
        }),
      ),
      region_name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The region name of the visitor.',
          jsonSchemaExamples: ['Leinster'],
        }),
      ),
      timezone: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The timezone of the visitor.',
          jsonSchemaExamples: ['Europe/Dublin'],
        }),
      ),
    }),
    last_request_at: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The time the Lead last recorded making a request.',
        jsonSchemaExamples: [1663597260],
      }),
    ),
    created_at: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The time the Visitor was added to Intercom.',
        jsonSchemaExamples: [1663597223],
      }),
    ),
    remote_created_at: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The time the Visitor was added to Intercom.',
        jsonSchemaExamples: [1663597223],
      }),
    ),
    signed_up_at: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The time the Visitor signed up for your product.',
        jsonSchemaExamples: [1663597223],
      }),
    ),
    updated_at: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The last time the Visitor was updated.',
        jsonSchemaExamples: [1663597260],
      }),
    ),
    session_count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of sessions the Visitor has had.',
        jsonSchemaExamples: [1],
      }),
    ),
    social_profiles: Schema.optionalKey(
      Schema.Struct({
        type: Schema.optionalKey(
          Schema.Literal('social_profile.list').annotate({
            description: 'The type of the object',
            jsonSchemaExamples: ['social_profile.list'],
          }),
        ),
        social_profiles: Schema.optionalKey(Schema.Array(Schema.String)),
      }),
    ),
    owner_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The id of the admin that owns the Visitor.',
        jsonSchemaExamples: ['5169261'],
      }),
    ),
    unsubscribed_from_emails: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the Visitor is unsubscribed from emails.',
        jsonSchemaExamples: [false],
      }),
    ),
    marked_email_as_spam: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Identifies if this visitor has marked an email as spam.',
        jsonSchemaExamples: [false],
      }),
    ),
    has_hard_bounced: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Identifies if this visitor has had a hard bounce.',
        jsonSchemaExamples: [false],
      }),
    ),
    tags: Schema.optionalKey(
      Schema.Struct({
        type: Schema.optionalKey(
          Schema.Literal('tag.list').annotate({
            description: 'The type of the object',
            jsonSchemaExamples: ['tag.list'],
          }),
        ),
        tags: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              type: Schema.optionalKey(
                Schema.Literal('tag').annotate({
                  description: 'The type of the object',
                  jsonSchemaExamples: ['tag'],
                }),
              ),
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The id of the tag.',
                  jsonSchemaExamples: ['8482'],
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The name of the tag.',
                  jsonSchemaExamples: ['tag_name'],
                }),
              ),
            }),
          ),
        ),
      }),
    ),
    segments: Schema.optionalKey(
      Schema.Struct({
        type: Schema.optionalKey(
          Schema.Literal('segment.list').annotate({
            description: 'The type of the object',
            jsonSchemaExamples: ['segment.list'],
          }),
        ),
        segments: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              type: Schema.optionalKey(
                Schema.Literal('segment').annotate({
                  description: 'The type of the object',
                  jsonSchemaExamples: ['segment'],
                }),
              ),
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The Intercom defined id representing the segment.',
                  jsonSchemaExamples: ['56203d455f71e8285f000020'],
                }),
              ),
            }),
          ),
        ),
      }),
    ),
    custom_attributes: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Union([
          Schema.NullOr(Schema.String),
          Schema.Number.check(Schema.isInt()),
          Schema.Number,
          Schema.Boolean,
        ]),
      ).annotate({ description: 'The custom attributes you have set on the Visitor.' }),
    ),
    referrer: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The referer of the visitor.',
        jsonSchemaExamples: ['https://www.google.com/'],
      }),
    ),
    utm_campaign: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The utm_campaign of the visitor.',
        jsonSchemaExamples: ['intercom-link'],
      }),
    ),
    utm_content: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The utm_content of the visitor.',
        jsonSchemaExamples: ['banner'],
      }),
    ),
    utm_medium: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The utm_medium of the visitor.',
        jsonSchemaExamples: ['email'],
      }),
    ),
    utm_source: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The utm_source of the visitor.',
        jsonSchemaExamples: ['Intercom'],
      }),
    ),
    utm_term: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The utm_term of the visitor.',
        jsonSchemaExamples: ['messenger'],
      }),
    ),
    do_not_track: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Identifies if this visitor has do not track enabled.',
        jsonSchemaExamples: [false],
      }),
    ),
  }),
).annotate({
  description:
    'Visitors are useful for representing anonymous people that have not yet been identified. They usually represent website visitors. Visitors are not visible in Intercom platform. The Visitors resource provides methods to fetch, update, convert and delete.',
})

export type Visitor = Schema.Schema.Type<typeof VisitorSchema>

export const VisitorDeletedObjectSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the visitor which is given by Intercom.',
      jsonSchemaExamples: ['530370b477ad7120001d'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('visitor').annotate({
      description: 'The type of object which was deleted',
      jsonSchemaExamples: ['visitor'],
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Automatically generated identifier for the Visitor.',
      jsonSchemaExamples: ['8a88a590-e1c3-41e2-a502-e0649dbf721c'],
    }),
  ),
}).annotate({ description: 'Response returned when an object is deleted' })

export type VisitorDeletedObject = Schema.Schema.Type<typeof VisitorDeletedObjectSchema>

export const WorkflowExportSchema = Schema.Struct({
  export_version: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The version of the export format.',
      jsonSchemaExamples: ['1.0'],
    }),
  ),
  exported_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The timestamp when the export was generated.',
      jsonSchemaExamples: ['2026-01-26T12:00:00Z'],
    }),
  ),
  app_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The workspace identifier.',
      jsonSchemaExamples: [12345],
    }),
  ),
  workflow: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The unique identifier for the workflow. This is not the ruleset ID that the export endpoint's `id` path parameter expects.",
          jsonSchemaExamples: ['67890'],
        }),
      ),
      title: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The title of the workflow.',
          jsonSchemaExamples: ['My Workflow'],
        }),
      ),
      description: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'The description of the workflow.',
          jsonSchemaExamples: ['A workflow that handles customer inquiries'],
        }),
      ),
      trigger_type: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The type of trigger that starts this workflow.',
          jsonSchemaExamples: ['inbound_conversation'],
        }),
      ),
      state: Schema.optionalKey(
        Schema.Literals(['live', 'draft', 'paused']).annotate({
          description: 'The current state of the workflow.',
          jsonSchemaExamples: ['live'],
        }),
      ),
      target_channels: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'The channels this workflow targets.',
          jsonSchemaExamples: [['chat']],
        }),
      ),
      preferred_devices: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'The preferred devices for this workflow.',
          jsonSchemaExamples: [['desktop', 'mobile']],
        }),
      ),
      created_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description: 'When the workflow was created.',
          jsonSchemaExamples: ['2025-06-15T10:30:00Z'],
        }),
      ),
      updated_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description: 'When the workflow was last updated.',
          jsonSchemaExamples: ['2026-01-20T14:45:00Z'],
        }),
      ),
      targeting: Schema.optionalKey(
        Schema.NullOr(Schema.Struct({})).annotate({
          description: 'The targeting rules for this workflow.',
        }),
      ),
      snapshot: Schema.optionalKey(
        Schema.NullOr(Schema.Struct({})).annotate({
          description: 'The current snapshot of workflow steps and configuration.',
        }),
      ),
      attributes: Schema.optionalKey(
        Schema.Array(Schema.Struct({})).annotate({
          description: 'Custom attributes defined for this workflow.',
        }),
      ),
      embedded_rules: Schema.optionalKey(
        Schema.Array(Schema.Struct({})).annotate({
          description: 'Rules embedded within the workflow steps.',
        }),
      ),
    }).annotate({ description: 'The workflow configuration.' }),
  ),
}).annotate({ description: 'A workflow export containing the complete workflow configuration.' })

export type WorkflowExport = Schema.Schema.Type<typeof WorkflowExportSchema>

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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(AdminWithAppSchema),
})

export const getMacrosIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(MacroSchema),
})

export const getMacrosHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(150))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      starting_after: Schema.optionalKey(Schema.String),
      updated_since: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(MacroListSchema),
})

export const putAdminsAdminIdAwayHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      admin_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      away_mode_enabled: Schema.Boolean.annotate({
        description:
          'Set to `true` to change the status of the admin to away, or `false` to set them back to active.',
        jsonSchemaExamples: [true],
      }),
      away_mode_reassign: Schema.Boolean.annotate({
        description: 'Set to "true" to assign any new conversation replies to your default inbox.',
        jsonSchemaExamples: [false],
      }),
      away_status_reason_id: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            "The unique identifier of the away status reason. Only allowed when `away_mode_enabled` is `true`, and the reason can't be archived, unless it is already the admin's current reason. Required if your workspace makes away status reasons mandatory.",
          jsonSchemaExamples: [12345],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AdminSchema),
})

export const getAdminsActivityLogsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      created_at_after: Schema.optionalKey(Schema.String),
      created_at_before: Schema.optionalKey(Schema.String),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(250))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(ActivityLogListSchema),
})

export const postAdminsActivityLogsSearchHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      created_at_after: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The start date that you request data for. It must be formatted as a UNIX timestamp. If you leave it out, it defaults to 30 days before the request.',
          jsonSchemaExamples: [1677253093],
        }),
      ),
      created_at_before: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The end date that you request data for. It must be formatted as a UNIX timestamp. If you leave it out, it defaults to the time of the request.',
          jsonSchemaExamples: [1677861493],
        }),
      ),
      event_types: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'An optional list of event types to filter activity logs by. Use the list all activity log event types endpoint to retrieve available values.',
          jsonSchemaExamples: [['app_name_change', 'message_state_change']],
        }),
      ),
      page: Schema.Number.check(Schema.isInt())
        .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
        .annotate({
          description: 'The page number of results to return.',
          jsonSchemaExamples: [1],
        }),
      per_page: Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(250),
      )
        .pipe(Schema.withDecodingDefault(Effect.succeed(20)))
        .annotate({
          description: 'The number of results per page. Must be between 1 and 250.',
          jsonSchemaExamples: [20],
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ActivityLogListSchema),
})

export const getAdminsActivityLogEventTypesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(ActivityLogEventTypeListSchema),
})

export const getAdminsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      display_avatar: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(AdminListSchema),
})

export const getAdminsAdminIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      admin_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(AdminSchema),
})

export const deleteAdminsRemoveHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      admin_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      reassign_messages_admin_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      reassign_owner_admin_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      reassign_articles_author_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      reassign_conversations_admin_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      reassign_replies_teams: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Struct({
                team_id: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt())
                    .annotate({ jsonSchemaExamples: [789] }),
                ),
                assignee_id: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt())
                    .annotate({ jsonSchemaExamples: [456] }),
                ),
              }),
            ),
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The unique identifier of the removed admin.',
          jsonSchemaExamples: ['123'],
        }),
      ),
      object: Schema.optionalKey(
        Schema.Literal('admin').annotate({ jsonSchemaExamples: ['admin'] }),
      ),
      removed: Schema.optionalKey(
        Schema.Literal('true').annotate({
          description: 'Whether the admin was removed. Returned as the string `"true"`.',
          jsonSchemaExamples: ['true'],
        }),
      ),
    }),
  ),
})

export const getOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ office_hours_schedule_id: Schema.String, id: Schema.String }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
    ),
    response: Schema.toStandardSchemaV1(OfficeHoursExceptionSchema),
  })

export const putOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ office_hours_schedule_id: Schema.String, id: Schema.String }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
    ),
    json: Schema.toStandardSchemaV1(UpdateOfficeHoursExceptionRequestSchema),
    response: Schema.toStandardSchemaV1(OfficeHoursExceptionSchema),
  })

export const deleteOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ office_hours_schedule_id: Schema.String, id: Schema.String }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['456'] })),
        object: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['office_hours_exception'] }),
        ),
        deleted: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
      }),
    ),
  })

export const getOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ office_hours_schedule_id: Schema.String })),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
    ),
    response: Schema.toStandardSchemaV1(OfficeHoursExceptionListSchema),
  })

export const postOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ office_hours_schedule_id: Schema.String })),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
    ),
    json: Schema.toStandardSchemaV1(CreateOfficeHoursExceptionRequestSchema),
    response: Schema.toStandardSchemaV1(OfficeHoursExceptionSchema),
  })

export const getOfficeHoursSchedulesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(OfficeHoursScheduleSchema),
})

export const putOfficeHoursSchedulesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateOfficeHoursScheduleRequestSchema),
  response: Schema.toStandardSchemaV1(OfficeHoursScheduleSchema),
})

export const deleteOfficeHoursSchedulesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['123'] })),
      object: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['office_hours_schedule'] }),
      ),
      deleted: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
    }),
  ),
})

export const getOfficeHoursSchedulesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(OfficeHoursScheduleListSchema),
})

export const postOfficeHoursSchedulesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(CreateOfficeHoursScheduleRequestSchema),
  response: Schema.toStandardSchemaV1(OfficeHoursScheduleSchema),
})

export const getAiContentImportSourcesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(150))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(ContentImportSourcesListSchema),
})

export const postAiContentImportSourcesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(CreateContentImportSourceRequestSchema),
  response: Schema.toStandardSchemaV1(ContentImportSourceSchema),
})

export const getAiContentImportSourcesSourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ source_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(ContentImportSourceSchema),
})

export const putAiContentImportSourcesSourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ source_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateContentImportSourceRequestSchema),
  response: Schema.toStandardSchemaV1(ContentImportSourceSchema),
})

export const deleteAiContentImportSourcesSourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ source_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
})

export const getAiExternalPagesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(150))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(ExternalPagesListSchema),
})

export const postAiExternalPagesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(CreateExternalPageRequestSchema),
  response: Schema.toStandardSchemaV1(ExternalPageSchema),
})

export const getAiExternalPagesPageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ page_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(ExternalPageSchema),
})

export const putAiExternalPagesPageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ page_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateExternalPageRequestSchema),
  response: Schema.toStandardSchemaV1(ExternalPageSchema),
})

export const deleteAiExternalPagesPageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ page_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(ExternalPageSchema),
})

export const postAiExternalPagesExternalPageIdTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ external_page_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({
        description: 'The unique identifier of the tag to apply, as given by Intercom.',
        jsonSchemaExamples: ['7522907'],
      }),
      admin_id: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'Optional id of the teammate to attribute the tagging to. Defaults to the authenticating teammate.',
          jsonSchemaExamples: ['1234'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TagSchema),
})

export const deleteAiExternalPagesExternalPageIdTagsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ external_page_id: Schema.String, id: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(TagSchema),
})

export const getArticlesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(250)),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(ArticleListSchema),
})

export const postArticlesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(CreateArticleRequestSchema),
  response: Schema.toStandardSchemaV1(ArticleSchema),
})

export const getArticlesArticleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      article_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(ArticleSchema),
})

export const putArticlesArticleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      article_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateArticleRequestSchema),
  response: Schema.toStandardSchemaV1(ArticleSchema),
})

export const deleteArticlesArticleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      article_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(DeletedArticleObjectSchema),
})

export const getArticlesIdDraftHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(ArticleSchema),
})

export const putArticlesIdDraftHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateArticleRequestSchema),
  response: Schema.toStandardSchemaV1(ArticleSchema),
})

export const postArticlesIdDraftPublishHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(PublishArticleDraftRequestSchema),
  response: Schema.toStandardSchemaV1(ArticleSchema),
})

export const postArticlesArticleIdTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      article_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({
        description: 'The unique identifier of the tag to apply, as given by Intercom.',
        jsonSchemaExamples: ['7522907'],
      }),
      admin_id: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'Optional id of the teammate to attribute the tagging to. Defaults to the authenticating teammate. Does not affect authorization.',
          jsonSchemaExamples: ['1234'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TagSchema),
})

export const deleteArticlesArticleIdTagsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      article_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      id: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(TagSchema),
})

export const getArticlesArticleIdVersionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      article_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      locale: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(ArticleVersionListSchema),
})

export const getArticlesArticleIdVersionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      article_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      id: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ locale: Schema.optionalKey(Schema.String) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(ArticleVersionSchema),
})

export const getArticlesSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      phrase: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 500, {
            expected: 'a string of at most 500 characters',
          }),
        ),
      ),
      state: Schema.Literals(['published', 'draft', 'all']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('published')),
      ),
      help_center_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      highlight: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(ArticleSearchResponseSchema),
})

export const getAwayStatusReasonsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(AwayStatusReasonListSchema),
})

export const getAudiencesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(AudienceListSchema),
})

export const postAudiencesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(CreateAudienceRequestSchema),
  response: Schema.toStandardSchemaV1(AudienceSchema),
})

export const getAudiencesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(AudienceSchema),
})

export const putAudiencesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateAudienceRequestSchema),
  response: Schema.toStandardSchemaV1(AudienceSchema),
})

export const deleteAudiencesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
})

export const postExportReportingDataEnqueueHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      dataset_id: Schema.String.annotate({ jsonSchemaExamples: ['conversation'] }),
      attribute_ids: Schema.Array(Schema.String).annotate({
        description:
          'List of attribute identifiers to include in the export. Requires qualified_id format (e.g., "people.Brand", "standard.conversation_id"). Use the qualified_id returned from the get_datasets response.',
        jsonSchemaExamples: [['standard.conversation_id', 'timestamp.conversation_started_at']],
      }),
      start_time: Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            "Start of the export period, as a Unix timestamp in seconds. Must be within your workspace's reporting data retention period, which is 2 years by default (3 years for workspaces with extended retention).",
          jsonSchemaExamples: [1788220800],
        }),
      end_time: Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'End of the export period, as a Unix timestamp in seconds. Must not be earlier than start_time and must also be within the retention period.',
          jsonSchemaExamples: [1788307200],
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      job_identifier: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['job1'] })),
      status: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The status of the job. A newly enqueued job is `pending`.',
          jsonSchemaExamples: ['pending'],
        }),
      ),
      download_url: Schema.optionalKey(
        Schema.String.annotate({ description: 'Empty until the job is complete.' }),
      ),
      download_expires_at: Schema.optionalKey(
        Schema.String.annotate({ description: 'Empty until the job is complete.' }),
      ),
    }),
  ),
})

export const getExportReportingDataJobIdentifierHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ job_identifier: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      job_identifier: Schema.optionalKey(
        Schema.String.annotate({ description: 'Unique identifier of the job.' }),
      ),
      status: Schema.optionalKey(
        Schema.Literals(['pending', 'complete', 'failed']).annotate({
          description: 'The status of the job.',
        }),
      ),
      download_url: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The URL to download the export from. Empty until the job is complete.',
        }),
      ),
      download_expires_at: Schema.optionalKey(
        Schema.Union([
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 0, {
              expected: 'a string of at most 0 characters',
            }),
          ),
        ]).annotate({
          description:
            'The time after which the export can no longer be downloaded, as a Unix timestamp in seconds. Empty string until the job is complete.',
        }),
      ),
    }),
  ),
})

export const getExportReportingDataGetDatasetsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['list'] })),
      data: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['conversation'] }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Conversation'] }),
            ),
            description: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: ['Conversation-level details: status, channel, assignee.'],
              }),
            ),
            default_time_attribute_id: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: ['conversation.conversation_created_at'],
              }),
            ),
            attributes: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The simple attribute identifier. Note that this may be ambiguous if the same name exists across different attribute types. Use qualified_id when calling the enqueue endpoint.',
                      jsonSchemaExamples: ['conversation_id'],
                    }),
                  ),
                  qualified_id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'A namespaced identifier that uniquely identifies the attribute across all types. Format is "prefix.name" (e.g., "people.Brand", "conversation.Brand"). Required when calling the enqueue endpoint.',
                      jsonSchemaExamples: ['standard.conversation_id'],
                    }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Conversation ID'] }),
                  ),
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(CreateDataExportsRequestSchema),
  response: Schema.toStandardSchemaV1(DataExportSchema),
})

export const getExportContentDataJobIdentifierHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ job_identifier: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(DataExportSchema),
})

export const postExportCancelJobIdentifierHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ job_identifier: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(DataExportSchema),
})

export const getExportWorkflowsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['12345'] }) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(WorkflowExportSchema),
})

export const getDownloadReportingDataJobIdentifierHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ job_identifier: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'intercom-version': Schema.optionalKey(IntercomVersionSchema),
      accept: Schema.Literal('application/octet-stream').annotate({
        jsonSchemaExamples: ['application/octet-stream'],
      }),
    }),
  ),
})

export const getDownloadContentDataJobIdentifierHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ job_identifier: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
})

export const postFinStartHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      conversation_id: Schema.String.annotate({
        description: 'The ID of the conversation that is calling Fin via this API.',
        jsonSchemaExamples: ['ext-123'],
      }),
      message: FinAgentMessageSchema,
      user: FinAgentUserSchema,
      attachments: Schema.optionalKey(
        Schema.Array(FinAgentAttachmentSchema)
          .check(Schema.isMaxLength(10))
          .annotate({
            description:
              'An array of attachments to include with the message. Maximum of 10 attachments.',
          }),
      ),
      conversation_metadata: Schema.optionalKey(FinAgentConversationMetadataSchema),
      environment: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The identifier of the environment to start the conversation in. Only Fin for Platforms workspaces use it; other workspaces ignore it. Use the same value as `messenger_environment` in your Messenger installation. Defaults to the workspace's default environment. On a Fin for Platforms workspace, an identifier that matches no environment returns a 422 error.",
          jsonSchemaExamples: ['a1b2c3d4e5'],
        }),
      ),
      response_format: Schema.Literals(['html', 'markdown'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('html')))
        .annotate({
          description:
            "The format of the `body` in Fin's replies. Defaults to `html`. Requesting `markdown` on a workspace where it is not enabled returns a 403 error.",
          jsonSchemaExamples: ['html'],
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      conversation_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The ID of the conversation.',
          jsonSchemaExamples: ['ext-123'],
        }),
      ),
      intercom_conversation_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The internal Intercom conversation ID, useful for matching this Agent API session to the conversation in Intercom.',
          jsonSchemaExamples: ['192837465'],
        }),
      ),
      user_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The ID of the user.',
          jsonSchemaExamples: ['user-456'],
        }),
      ),
      status: Schema.optionalKey(
        Schema.Literals([
          'thinking',
          'replying',
          'awaiting_user_reply',
          'escalated',
          'resolved',
          'complete',
        ]).annotate({
          description:
            "Fin's status when the request was accepted. Always `thinking`; later statuses arrive as events.\n",
          jsonSchemaExamples: ['thinking'],
        }),
      ),
      created_at_ms: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description: 'The timestamp the response was created at, with millisecond precision.',
          jsonSchemaExamples: ['2025-01-24T10:00:00.123Z'],
        }),
      ),
      errors: Schema.optionalKey(FinAgentAttributeErrorsSchema),
    }),
  ),
})

export const postFinReplyHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      conversation_id: Schema.String.annotate({
        description: 'The ID of the conversation.',
        jsonSchemaExamples: ['123456'],
      }),
      message: FinAgentMessageSchema,
      user: FinAgentUserSchema,
      attachments: Schema.optionalKey(
        Schema.Array(FinAgentAttachmentSchema)
          .check(Schema.isMaxLength(10))
          .annotate({
            description:
              'An array of attachments to include with the message. Maximum of 10 attachments.',
          }),
      ),
      response_format: Schema.Literals(['html', 'markdown'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('html')))
        .annotate({
          description:
            "The format of the `body` in Fin's replies. Defaults to `html`. Requesting `markdown` on a workspace where it is not enabled returns a 403 error.",
          jsonSchemaExamples: ['html'],
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      conversation_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The ID of the conversation.',
          jsonSchemaExamples: ['ext-123'],
        }),
      ),
      intercom_conversation_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The internal Intercom conversation ID, useful for matching this Agent API session to the conversation in Intercom.',
          jsonSchemaExamples: ['192837465'],
        }),
      ),
      user_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The ID of the user.',
          jsonSchemaExamples: ['user-456'],
        }),
      ),
      status: Schema.optionalKey(
        Schema.Literals([
          'thinking',
          'replying',
          'awaiting_user_reply',
          'escalated',
          'resolved',
          'complete',
        ]).annotate({
          description:
            "Fin's status when the request was accepted. Always `thinking`; later statuses arrive as events.\n",
          jsonSchemaExamples: ['thinking'],
        }),
      ),
      created_at_ms: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description: 'The timestamp the response was created at, with millisecond precision.',
          jsonSchemaExamples: ['2025-01-24T10:00:00.123Z'],
        }),
      ),
      errors: Schema.optionalKey(FinAgentAttributeErrorsSchema),
    }),
  ),
})

export const postFinCsatHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      conversation_id: Schema.String.annotate({
        description:
          'Your external conversation ID — the same ID you started the conversation with, and the one echoed on the `csat_requested` event.',
        jsonSchemaExamples: ['ext-123'],
      }),
      rating: Schema.Literals(['terrible', 'bad', 'ok', 'good', 'amazing']).annotate({
        description:
          "The rating the user selected — one of the `key` values from the `csat_requested` event's options.",
        jsonSchemaExamples: ['amazing'],
      }),
      remark: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Optional free-text comment the user left alongside the rating. Can be added to an already-rated survey, but only once — the rating locks after a remark is recorded.',
          jsonSchemaExamples: ['Fin solved my problem in seconds.'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      conversation_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The external ID of the rated conversation.',
          jsonSchemaExamples: ['ext-123'],
        }),
      ),
      rating: Schema.optionalKey(
        Schema.Literals(['terrible', 'bad', 'ok', 'good', 'amazing']).annotate({
          description: 'The rating now recorded on the conversation.',
          jsonSchemaExamples: ['amazing'],
        }),
      ),
      status: Schema.optionalKey(
        Schema.Literal('rated').annotate({
          description: 'The result of the submission.',
          jsonSchemaExamples: ['rated'],
        }),
      ),
    }),
  ),
})

export const postFinCapabilitiesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      user: (() => {
        const M0 = FinAgentUserSchema
        const M1 = Schema.Unknown.annotate({
          description:
            'The user to list capabilities for. If no user exists for the id, one is created from the supplied details; if the user already exists, the supplied email and attributes update it.',
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      version: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The API version the capabilities document was generated for.',
          jsonSchemaExamples: ['2.17'],
        }),
      ),
      capabilities: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            name: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The capability name. Procedures are named `run_procedure_<title_slug>_<id>`, with the slug cut to 80 characters, or `run_procedure_<id>` when the title gives no usable slug (for example a blank or non-Latin title); the static actions are named `reply`, `ask`, and `escalate`.',
                jsonSchemaExamples: ['run_procedure_reset_password_12345'],
              }),
            ),
            description: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'A description of the capability. For a procedure, the text is wrapped in `<untrusted-content>` tags, and is null when the procedure has no description.',
                jsonSchemaExamples: [
                  "Send a user reply into an existing Fin conversation and get Fin's next turn. Use this to continue any ongoing conversation — including one opened by a procedure run — whenever its status is `awaiting_user_reply`.",
                ],
              }),
            ),
            inputSchema: Schema.optionalKey(
              Schema.Unknown.annotate({
                description:
                  "A JSON Schema describing the request body to send to the capability's endpoint.",
              }),
            ),
            endpoint: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The endpoint path to call to use this capability.',
                jsonSchemaExamples: ['/fin/procedures/12345/run'],
              }),
            ),
            method: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The HTTP method to use.',
                jsonSchemaExamples: ['POST'],
              }),
            ),
          }),
        ).annotate({
          description: 'The list of capabilities available to this user, as tool definitions.',
        }),
      ),
      errors: Schema.optionalKey(FinAgentAttributeErrorsSchema),
    }),
  ),
})

export const postFinAskHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      conversation_id: Schema.String.annotate({
        description:
          'Your external conversation ID. Fin creates a conversation for this ID. If a conversation already exists for it, use `/fin/reply` instead.',
        jsonSchemaExamples: ['ext-123'],
      }),
      message: FinAgentMessageSchema,
      user: FinAgentUserSchema,
      conversation_metadata: Schema.optionalKey(FinAgentConversationMetadataSchema),
      attachments: Schema.optionalKey(
        Schema.Array(FinAgentAttachmentSchema)
          .check(Schema.isMaxLength(10))
          .annotate({
            description:
              'An array of attachments to include with the message. Maximum of 10 attachments.',
          }),
      ),
      environment: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The identifier of the environment to start the conversation in. Only Fin for Platforms workspaces use it; other workspaces ignore it. Use the same value as `messenger_environment` in your Messenger installation. Defaults to the workspace's default environment. On a Fin for Platforms workspace, an identifier that matches no environment returns a 422 error.",
          jsonSchemaExamples: ['a1b2c3d4e5'],
        }),
      ),
      response_format: Schema.Literals(['html', 'markdown'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('html')))
        .annotate({
          description:
            "The format of the `body` in Fin's replies. Defaults to `html`. Requesting `markdown` on a workspace where it is not enabled returns a 403 error.",
          jsonSchemaExamples: ['html'],
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      conversation_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The external ID of the conversation.',
          jsonSchemaExamples: ['ext-123'],
        }),
      ),
      intercom_conversation_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The internal Intercom conversation ID, useful for matching this Agent API session to the conversation in Intercom.',
          jsonSchemaExamples: ['192837465'],
        }),
      ),
      user_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The ID of the user.',
          jsonSchemaExamples: ['user-456'],
        }),
      ),
      status: Schema.optionalKey(
        Schema.Literals(['thinking', 'replying', 'resolved', 'complete']).annotate({
          description:
            "Fin's status when the request was accepted. Always `thinking`; later statuses arrive as events.\n",
          jsonSchemaExamples: ['thinking'],
        }),
      ),
      created_at_ms: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description: 'The timestamp the response was created at, with millisecond precision.',
          jsonSchemaExamples: ['2025-01-24T10:00:00.123Z'],
        }),
      ),
      errors: Schema.optionalKey(FinAgentAttributeErrorsSchema),
    }),
  ),
})

export const postFinProceduresProcedureIdRunHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ procedure_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      conversation_id: Schema.String.annotate({
        description:
          'Your external conversation ID. Fin creates a conversation for this ID. If a conversation already exists for it, use `/fin/reply` instead.',
        jsonSchemaExamples: ['ext-123'],
      }),
      user: FinAgentUserSchema,
      message: Schema.optionalKey(
        Schema.Struct({
          body: Schema.String.annotate({
            description: 'The body of the message.',
            jsonSchemaExamples: ['Starting your refund request.'],
          }),
          author: Schema.optionalKey(
            Schema.Literals(['user', 'agent', 'fin']).annotate({
              description:
                'Accepted but has no effect. The trigger message is always posted as an operator message.',
              jsonSchemaExamples: ['agent'],
            }),
          ),
        }).annotate({
          description:
            'Optional message posted to the conversation before the procedure runs. Only `body` is required.',
        }),
      ),
      conversation_metadata: Schema.optionalKey(
        Schema.Struct({
          attributes: Schema.optionalKey(
            Schema.Unknown.annotate({
              description: 'A hash of conversation attributes. Limit to 20 attributes.\n',
              jsonSchemaExamples: [{ order_id: '98765' }],
            }),
          ),
        }).annotate({
          description:
            'Metadata about the conversation. Only attributes are accepted (no history).',
        }),
      ),
      environment: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The identifier of the environment to start the conversation in. Only Fin for Platforms workspaces use it; other workspaces ignore it. Use the same value as `messenger_environment` in your Messenger installation. Defaults to the workspace's default environment. On a Fin for Platforms workspace, an identifier that matches no environment returns a 422 error.",
          jsonSchemaExamples: ['a1b2c3d4e5'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      conversation_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The ID of the conversation.',
          jsonSchemaExamples: ['ext-123'],
        }),
      ),
      intercom_conversation_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The internal Intercom conversation ID, useful for matching this Agent API session to the conversation in Intercom.',
          jsonSchemaExamples: ['192837465'],
        }),
      ),
      user_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The ID of the user.',
          jsonSchemaExamples: ['user-456'],
        }),
      ),
      procedure_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The ID of the procedure that was run.',
          jsonSchemaExamples: ['12345'],
        }),
      ),
      status: Schema.optionalKey(
        Schema.Literals([
          'thinking',
          'replying',
          'awaiting_user_reply',
          'escalated',
          'resolved',
          'complete',
        ]).annotate({
          description:
            "Fin's status when the request was accepted. Always `thinking`; later statuses arrive as events.\n",
          jsonSchemaExamples: ['thinking'],
        }),
      ),
      created_at_ms: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description: 'The timestamp the response was created at, with millisecond precision.',
          jsonSchemaExamples: ['2025-01-24T10:00:00.123Z'],
        }),
      ),
      errors: Schema.optionalKey(FinAgentAttributeErrorsSchema),
    }),
  ),
})

export const postFinEscalateHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Union([Schema.Unknown, Schema.Unknown])),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      conversation_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The external ID of the conversation. When you escalate an existing conversation by `conversation_id`, this echoes the ID you sent. When you escalate a `user`, Fin creates an agent conversation for the escalation and generates this ID for it.',
          jsonSchemaExamples: ['ext-123'],
        }),
      ),
      intercom_conversation_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The internal Intercom ID of the agent conversation created for the escalation. Returned only when escalating on behalf of a `user`. Fin closes this conversation once the handoff completes; the teammate works in a separate Helpdesk conversation.',
          jsonSchemaExamples: ['987654321'],
        }),
      ),
      status: Schema.optionalKey(
        Schema.Literal('escalated').annotate({
          description: 'The resulting status of the conversation.',
          jsonSchemaExamples: ['escalated'],
        }),
      ),
    }),
  ),
})

export const getHelpCenterHelpCentersHelpCenterIdRedirectsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ help_center_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(HelpCenterRedirectListSchema),
})

export const postHelpCenterHelpCentersHelpCenterIdRedirectsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ help_center_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(CreateHelpCenterRedirectRequestSchema),
  response: Schema.toStandardSchemaV1(HelpCenterRedirectSchema),
})

export const getHelpCenterHelpCentersHelpCenterIdRedirectsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ help_center_id: Schema.String, id: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(HelpCenterRedirectSchema),
})

export const deleteHelpCenterHelpCentersHelpCenterIdRedirectsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ help_center_id: Schema.String, id: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(DeletedHelpCenterRedirectObjectSchema),
})

export const getHelpCenterCollectionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(250)),
      ),
      help_center_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(CollectionListSchema),
})

export const postHelpCenterCollectionsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(CreateCollectionRequestSchema),
  response: Schema.toStandardSchemaV1(CollectionSchema),
})

export const getHelpCenterCollectionsCollectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(CollectionSchema),
})

export const putHelpCenterCollectionsCollectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateCollectionRequestSchema),
  response: Schema.toStandardSchemaV1(CollectionSchema),
})

export const deleteHelpCenterCollectionsCollectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(DeletedCollectionObjectSchema),
})

export const getHelpCenterHelpCentersHelpCenterIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      help_center_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(HelpCenterSchema),
})

export const getHelpCenterHelpCentersHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(HelpCenterListSchema),
})

export const getInternalArticlesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ jsonSchemaExamples: [50] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(InternalArticleListSchema),
})

export const postInternalArticlesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(CreateInternalArticleRequestSchema),
  response: Schema.toStandardSchemaV1(InternalArticleSchema),
})

export const getInternalArticlesInternalArticleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      internal_article_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(InternalArticleSchema),
})

export const putInternalArticlesInternalArticleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      internal_article_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateInternalArticleRequestSchema),
  response: Schema.toStandardSchemaV1(InternalArticleSchema),
})

export const deleteInternalArticlesInternalArticleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      internal_article_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(DeletedInternalArticleObjectSchema),
})

export const postInternalArticlesInternalArticleIdTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      internal_article_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({
        description: 'The unique identifier of the tag to apply, as given by Intercom.',
        jsonSchemaExamples: ['7522907'],
      }),
      admin_id: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'Optional id of the teammate to attribute the tagging to. Defaults to the authenticating teammate. Does not affect authorization.',
          jsonSchemaExamples: ['1234'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TagSchema),
})

export const deleteInternalArticlesInternalArticleIdTagsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      internal_article_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      id: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ admin_id: Schema.optionalKey(Schema.String) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(TagSchema),
})

export const getInternalArticlesSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      folder_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ jsonSchemaExamples: [10] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(InternalArticleSearchResponseSchema),
})

export const getFoldersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ jsonSchemaExamples: [50] }),
      ),
      parent_folder_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.optionalKey(Schema.Literal('list').annotate({ jsonSchemaExamples: ['list'] })),
      data: Schema.optionalKey(
        Schema.Array(FolderSchema).annotate({
          description:
            'The folders on this page. Unlike when you retrieve a single folder, the keys `description`, `emoji` and `parent_folder_id` are omitted when they are `null`.',
        }),
      ),
      total_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Total number of folders',
          jsonSchemaExamples: [2],
        }),
      ),
      pages: Schema.optionalKey(PagesLinkSchema),
    }),
  ),
})

export const postFoldersHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      folder: Schema.Struct({
        name: Schema.String.annotate({
          description: 'The name of the folder',
          jsonSchemaExamples: ['Product Documentation'],
        }),
        description: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The description of the folder',
            jsonSchemaExamples: ['Internal product documentation'],
          }),
        ),
        emoji: Schema.optionalKey(
          Schema.String.annotate({
            description: 'An emoji for the folder',
            jsonSchemaExamples: ['📚'],
          }),
        ),
        parent_folder_id: Schema.optionalKey(
          Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
            description: 'The ID of the parent folder',
            jsonSchemaExamples: [null],
          }),
        ),
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(FolderSchema),
})

export const getFoldersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(FolderSchema),
})

export const putFoldersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      folder: Schema.Struct({
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The name of the folder',
            jsonSchemaExamples: ['Updated Product Documentation'],
          }),
        ),
        description: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The description of the folder',
            jsonSchemaExamples: ['Updated internal product documentation'],
          }),
        ),
        emoji: Schema.optionalKey(
          Schema.String.annotate({
            description: 'An emoji for the folder',
            jsonSchemaExamples: ['📖'],
          }),
        ),
        parent_folder_id: Schema.optionalKey(
          Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
            description:
              'The ID of the parent folder. Send `null` to move the folder to the top level. If omitted, the parent folder is unchanged.',
            jsonSchemaExamples: [null],
          }),
        ),
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(FolderSchema),
})

export const deleteFoldersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(DeletedFolderObjectSchema),
})

export const getIpAllowlistHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(IpAllowlistSchema),
})

export const putIpAllowlistHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(IpAllowlistSchema),
  response: Schema.toStandardSchemaV1(IpAllowlistSchema),
})

export const getCompaniesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      company_id: Schema.optionalKey(Schema.String),
      tag_id: Schema.optionalKey(Schema.String),
      segment_id: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.Literals(['user', 'users'])),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(60)),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([CompanySchema, CompanyListSchema, CompanyUserListSchema]),
  ),
})

export const postCompaniesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(CreateOrUpdateCompanyRequestSchema),
  response: Schema.toStandardSchemaV1(CompanySchema),
})

export const getCompaniesCompanyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ company_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.optionalKey(Schema.Literals(['user', 'users'])),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(60)),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Union([CompanySchema, CompanyUserListSchema])),
})

export const putCompaniesCompanyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ company_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateCompanyRequestSchema),
  response: Schema.toStandardSchemaV1(CompanySchema),
})

export const deleteCompaniesCompanyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ company_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(DeletedCompanyObjectSchema),
})

export const getCompaniesCompanyIdContactsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ company_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      starting_after: Schema.optionalKey(Schema.String),
      include_merge_history: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(CompanyAttachedContactsSchema),
})

export const getCompaniesCompanyIdSegmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ company_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(CompanyAttachedSegmentsSchema),
})

export const getCompaniesCompanyIdNotesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ company_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      order: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(NoteListSchema),
})

export const postCompaniesCompanyIdNotesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ company_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      body: Schema.String.annotate({
        description: 'The text of the note.',
        jsonSchemaExamples: ['New note'],
      }),
      admin_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The unique identifier of the admin creating the note. If not provided, defaults to the admin associated with the access token.',
          jsonSchemaExamples: ['991267583'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(NoteSchema),
})

export const postCompaniesSearchHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(CompanySearchRequestSchema),
  response: Schema.toStandardSchemaV1(CompanySearchResponseSchema),
})

export const postCompaniesListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(60)),
      ),
      order: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(CompanyListSchema),
})

export const getCompaniesScrollHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ scroll_param: Schema.optionalKey(Schema.String) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(CompanyScrollSchema),
})

export const getContactsContactIdCompaniesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ contact_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ jsonSchemaExamples: [1] }),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(60))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50)))
        .annotate({ jsonSchemaExamples: [50] }),
      order: Schema.Literals(['asc', 'desc'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('desc')))
        .annotate({ jsonSchemaExamples: ['desc'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(ContactAttachedCompaniesSchema),
})

export const postContactsContactIdCompaniesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ contact_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({
        description: 'The unique identifier for the company which is given by Intercom',
        jsonSchemaExamples: ['58a430d35458202d41b1e65b'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(CompanySchema),
})

export const deleteContactsContactIdCompaniesCompanyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ contact_id: Schema.String, company_id: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(CompanySchema),
})

export const getContactsContactIdNotesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ contact_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      order: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(NoteListSchema),
})

export const postContactsContactIdNotesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ contact_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      body: Schema.String.annotate({
        description: 'The text of the note.',
        jsonSchemaExamples: ['New note'],
      }),
      admin_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The unique identifier of a given admin.',
          jsonSchemaExamples: ['123'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(NoteSchema),
})

export const getContactsContactIdSegmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ contact_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(ContactSegmentsSchema),
})

export const getContactsContactIdSubscriptionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ contact_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(SubscriptionTypeListSchema),
})

export const postContactsContactIdSubscriptionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ contact_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({
        description: 'The unique identifier for the subscription which is given by Intercom',
        jsonSchemaExamples: ['37846'],
      }),
      consent_type: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Ignored. Whether the contact is opted in or out is decided by the subscription type's own `consent_type`, not by this value.",
          jsonSchemaExamples: ['opt_in'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SubscriptionTypeSchema),
})

export const deleteContactsContactIdSubscriptionsSubscriptionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ contact_id: Schema.String, subscription_id: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(SubscriptionTypeSchema),
})

export const getContactsContactIdTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ contact_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(TagListSchema),
})

export const postContactsContactIdTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ contact_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({
        description: 'The unique identifier for the tag which is given by Intercom',
        jsonSchemaExamples: ['7522907'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(TagSchema),
})

export const deleteContactsContactIdTagsTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ contact_id: Schema.String, tag_id: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(TagSchema),
})

export const getContactsDeletedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(150))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      escape_identity: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(DeletedContactListSchema),
})

export const getContactsContactIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ contact_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include_merge_history: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      escape_identity: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(ContactSchema),
})

export const putContactsContactIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ contact_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include_merge_history: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Union([UpdateContactRequestSchema])),
  response: Schema.toStandardSchemaV1(ContactSchema),
})

export const deleteContactsContactIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ contact_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(ContactDeletedSchema),
})

export const postContactsMergeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include_merge_history: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(MergeContactsRequestSchema),
  response: Schema.toStandardSchemaV1(ContactSchema),
})

export const postContactsMergePreviewHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(MergePreviewRequestSchema),
  response: Schema.toStandardSchemaV1(MergePreviewResponseSchema),
})

export const postContactsSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include_merge_history: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      escape_identity: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(ContactSearchRequestSchema),
  response: Schema.toStandardSchemaV1(ContactListSchema),
})

export const getContactsActivitiesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(150))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      starting_after: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(ContactActivityListSchema),
})

export const getContactsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include_merge_history: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      escape_identity: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(150))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      starting_after: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(ContactListSchema),
})

export const postContactsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(CreateContactRequestSchema),
  response: Schema.toStandardSchemaV1(ContactSchema),
})

export const getContactsFindByExternalIdExternalIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ external_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include_merge_history: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      escape_identity: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(ContactSchema),
})

export const postContactsContactIdArchiveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ contact_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(ContactArchivedSchema),
})

export const postContactsContactIdUnarchiveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ contact_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(ContactUnarchivedSchema),
})

export const getContactsIdBannersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(BannerListSchema),
})

export const postContactsIdBannersViewIdDismissHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, view_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(BannerDismissSchema),
})

export const postContactsContactIdBlockHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ contact_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(ContactBlockedSchema),
})

export const getContactsIdMergeHistoriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(Schema.String),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(150))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      order: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(MergeHistoryListSchema),
})

export const putContactsBulkHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(BulkUpdateContactsRequestSchema),
  response: Schema.toStandardSchemaV1(ContactsBulkJobSchema),
})

export const postContactsBulkHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(BulkCreateContactsRequestSchema),
  response: Schema.toStandardSchemaV1(ContactsBulkJobSchema),
})

export const postContactsBulkDeleteHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(BulkDeleteContactsRequestSchema),
  response: Schema.toStandardSchemaV1(ContactsBulkJobSchema),
})

export const getContactsBulkIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(ContactsBulkJobSchema),
})

export const postContentBulkActionsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(ContentBulkActionRequestSchema),
  response: Schema.toStandardSchemaV1(ContentBulkActionResponseSchema),
})

export const getContentSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 500, {
            expected: 'a string of at most 500 characters',
          }),
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      states: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['published', 'draft']))),
        ),
      ),
      locales: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      tag_ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt()),
            ),
          ),
        ),
      ),
      tag_operator: Schema.optionalKey(Schema.Literals(['IN', 'NIN'])),
      any_tag_ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt()),
            ),
          ),
        ),
      ),
      folder_ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt()),
            ),
          ),
        ),
      ),
      folder_entity_type: Schema.optionalKey(Schema.Literal('folder')),
      content_types: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'snippet',
                'external_content',
                'file_source_content',
                'internal_article',
                'article',
              ]),
            ),
          ),
        ),
      ),
      copilot_state: Schema.optionalKey(Schema.Literals(['on', 'off'])),
      fin_service_state: Schema.optionalKey(Schema.Literals(['on', 'off'])),
      fin_sales_state: Schema.optionalKey(Schema.Literals(['on', 'off'])),
      created_by_ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt()),
            ),
          ),
        ),
      ),
      last_updated_by_ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt()),
            ),
          ),
        ),
      ),
      created_at_after: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      created_at_before: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      updated_at_after: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      updated_at_before: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(ContentSearchResponseSchema),
})

export const getContentSnippetsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ jsonSchemaExamples: [20] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(ContentSnippetListSchema),
})

export const postContentSnippetsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(ContentSnippetCreateRequestSchema),
  response: Schema.toStandardSchemaV1(ContentSnippetSchema),
})

export const getContentSnippetsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['123'] }) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(ContentSnippetSchema),
})

export const putContentSnippetsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['123'] }) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(ContentSnippetUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(ContentSnippetSchema),
})

export const deleteContentSnippetsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['123'] }) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
})

export const postContentSnippetsContentSnippetIdTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ content_snippet_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({
        description: 'The unique identifier of the tag to apply, as given by Intercom.',
        jsonSchemaExamples: ['7522907'],
      }),
      admin_id: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'Optional id of the teammate to attribute the tagging to. Defaults to the authenticating teammate. Does not affect authorization.',
          jsonSchemaExamples: ['1234'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TagSchema),
})

export const deleteContentSnippetsContentSnippetIdTagsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ content_snippet_id: Schema.String, id: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ admin_id: Schema.optionalKey(Schema.String) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(TagSchema),
})

export const getDynamicContentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50))
          .annotate({ jsonSchemaExamples: [20] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(DynamicContentListSchema),
})

export const postDynamicContentsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(DynamicContentCreateRequestSchema),
  response: Schema.toStandardSchemaV1(DynamicContentSchema),
})

export const getDynamicContentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['123'] }) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(DynamicContentSchema),
})

export const putDynamicContentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['123'] }) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(DynamicContentUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(DynamicContentSchema),
})

export const deleteDynamicContentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['123'] }) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
})

export const postConversationsConversationIdTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({
        description: 'The unique identifier for the tag which is given by Intercom',
        jsonSchemaExamples: ['7522907'],
      }),
      admin_id: Schema.String.annotate({
        description: 'The unique identifier for the admin which is given by Intercom.',
        jsonSchemaExamples: ['780'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(TagSchema),
})

export const deleteConversationsConversationIdTagsTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ conversation_id: Schema.String, tag_id: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      admin_id: Schema.String.annotate({
        description: 'The unique identifier for the admin which is given by Intercom.',
        jsonSchemaExamples: ['123'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(TagSchema),
})

export const getConversationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(150))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      starting_after: Schema.optionalKey(Schema.String),
      include_monitors: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      include_scorecards: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(ConversationListSchema),
})

export const postConversationsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(CreateConversationRequestSchema),
  response: Schema.toStandardSchemaV1(MessageSchema),
})

export const getConversationsConversationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      conversation_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      display_as: Schema.optionalKey(Schema.String),
      include_translations: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      include_email_history: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      parts_created_after: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      parts_created_before: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      include_monitors: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      include_scorecards: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(ConversationSchema),
})

export const putConversationsConversationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      conversation_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ display_as: Schema.optionalKey(Schema.String) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateConversationRequestSchema),
  response: Schema.toStandardSchemaV1(ConversationSchema),
})

export const deleteConversationsConversationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      conversation_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      retain_metrics: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(ConversationDeletedSchema),
})

export const postConversationsSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include_monitors: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      include_scorecards: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(SearchRequestSchema),
  response: Schema.toStandardSchemaV1(ConversationListSchema),
})

export const postConversationsConversationIdReplyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(ReplyConversationRequestSchema),
  response: Schema.toStandardSchemaV1(ConversationSchema),
})

export const postConversationsConversationIdPartsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      CloseConversationRequestSchema,
      SnoozeConversationRequestSchema,
      OpenConversationRequestSchema,
      AssignConversationRequestSchema,
    ]),
  ),
  response: Schema.toStandardSchemaV1(ConversationSchema),
})

export const postConversationsConversationIdCustomersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(AttachContactToConversationRequestSchema),
  response: Schema.toStandardSchemaV1(ConversationParticipantsResponseSchema),
})

export const deleteConversationsConversationIdCustomersContactIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ conversation_id: Schema.String, contact_id: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(DetachContactFromConversationRequestSchema),
  response: Schema.toStandardSchemaV1(ConversationParticipantsResponseSchema),
})

export const getConversationsIdHandlingEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(HandlingEventListSchema),
})

export const getConversationsIdHitlEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(HitlEventListSchema),
})

export const getConversationsIdSideConversationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(SideConversationListSchema),
})

export const postConversationsConversationIdRatingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(RateConversationRequestSchema),
  response: Schema.toStandardSchemaV1(RatedConversationSchema),
})

export const postConversationsRedactHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(RedactConversationRequestSchema),
  response: Schema.toStandardSchemaV1(ConversationSchema),
})

export const postConversationsIdMergeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(MergeConversationsRequestSchema),
  response: Schema.toStandardSchemaV1(ConversationSchema),
})

export const postConversationsConversationIdConvertHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      conversation_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(ConvertConversationToTicketRequestSchema),
  response: Schema.toStandardSchemaV1(TicketSchema),
})

export const getConversationsDeletedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(60))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      order: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(DeletedConversationListSchema),
})

export const postConversationsStreamTokenHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(CreateConversationStreamTokenRequestSchema),
  response: Schema.toStandardSchemaV1(ConversationStreamTokenSchema),
})

export const deleteConversationsStreamTokenHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ external_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
})

export const getConversationsAttributesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include_archived: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(ConversationAttributeListSchema),
})

export const postConversationsAttributesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(CreateConversationAttributeRequestSchema),
  response: Schema.toStandardSchemaV1(ConversationAttributeSchema),
})

export const getConversationsAttributesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(ConversationAttributeSchema),
})

export const putConversationsAttributesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateConversationAttributeRequestSchema),
  response: Schema.toStandardSchemaV1(ConversationAttributeSchema),
})

export const deleteConversationsAttributesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(ConversationAttributeSchema),
})

export const postConversationsAttributesIdOptionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(CreateConversationAttributeOptionRequestSchema),
  response: Schema.toStandardSchemaV1(ConversationAttributeSchema),
})

export const putConversationsAttributesIdOptionsOptionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      option_id: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateConversationAttributeOptionRequestSchema),
  response: Schema.toStandardSchemaV1(ConversationAttributeSchema),
})

export const deleteConversationsAttributesIdOptionsOptionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      option_id: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(ConversationAttributeSchema),
})

export const getCustomObjectInstancesCustomObjectTypeIdentifierHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ custom_object_type_identifier: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      references_contact_id: Schema.optionalKey(Schema.String),
      references_conversation_id: Schema.optionalKey(Schema.String),
      external_id: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(150)),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      CustomObjectInstancesPaginatedListSchema,
      CustomObjectInstanceSchema,
      CustomObjectInstanceNotFoundSchema,
    ]),
  ),
})

export const postCustomObjectInstancesCustomObjectTypeIdentifierHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ custom_object_type_identifier: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(CreateOrUpdateCustomObjectInstanceRequestSchema),
  response: Schema.toStandardSchemaV1(CustomObjectInstanceSchema),
})

export const deleteCustomObjectInstancesCustomObjectTypeIdentifierHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ custom_object_type_identifier: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      external_id: Schema.Struct({ external_id: Schema.String }).annotate({
        description:
          'The unique identifier for the instance in the external system it originated from.',
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(CustomObjectInstanceDeletedSchema),
})

export const getCustomObjectInstancesCustomObjectTypeIdentifierCustomObjectInstanceIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        custom_object_type_identifier: Schema.String,
        custom_object_instance_id: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Union([CustomObjectInstanceSchema, CustomObjectInstanceNotFoundSchema]),
    ),
  })

export const deleteCustomObjectInstancesCustomObjectTypeIdentifierCustomObjectInstanceIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        custom_object_type_identifier: Schema.String,
        custom_object_instance_id: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
    ),
    response: Schema.toStandardSchemaV1(CustomObjectInstanceDeletedSchema),
  })

export const getDataAttributesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      model: Schema.optionalKey(Schema.Literals(['contact', 'company'])),
      include_archived: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(DataAttributeListSchema),
})

export const postDataAttributesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(CreateDataAttributeRequestSchema),
  response: Schema.toStandardSchemaV1(DataAttributeSchema),
})

export const putDataAttributesDataAttributeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      data_attribute_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateDataAttributeRequestSchema),
  response: Schema.toStandardSchemaV1(DataAttributeSchema),
})

export const getDataConnectorsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      starting_after: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(DataConnectorListSchema),
})

export const postDataConnectorsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(CreateDataConnectorRequestSchema),
  response: Schema.toStandardSchemaV1(DataConnectorDetailSchema),
})

export const getDataConnectorsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      state_version: Schema.Literals(['draft', 'live']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('live')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(DataConnectorDetailSchema),
})

export const deleteDataConnectorsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(DeletedDataConnectorObjectSchema),
})

export const patchDataConnectorsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateDataConnectorRequestSchema),
  response: Schema.toStandardSchemaV1(DataConnectorDetailSchema),
})

export const getDataConnectorsDataConnectorIdExecutionResultsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ data_connector_id: Schema.String.annotate({ jsonSchemaExamples: ['12345'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(30))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      starting_after: Schema.optionalKey(Schema.String),
      success: Schema.optionalKey(Schema.Literals(['true', 'false'])),
      error_type: Schema.optionalKey(
        Schema.Literals([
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
      start_ts: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      end_ts: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      include_bodies: Schema.optionalKey(Schema.Literals(['true', 'false'])),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(DataConnectorExecutionResultListSchema),
})

export const getDataConnectorsDataConnectorIdExecutionResultsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      data_connector_id: Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
      id: Schema.String.annotate({ jsonSchemaExamples: ['99001'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(DataConnectorExecutionResultSchema),
})

export const getDataConnectorsIdVersionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['12345'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      starting_after: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(DataConnectorVersionListSchema),
})

export const getDataConnectorsIdVersionsVersionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
      version_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .annotate({ jsonSchemaExamples: [9821] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(DataConnectorVersionSchema),
})

export const patchDataConnectorsIdVersionsVersionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
      version_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .annotate({ jsonSchemaExamples: [9821] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateDataConnectorVersionRequestSchema),
  response: Schema.toStandardSchemaV1(DataConnectorVersionSchema),
})

export const getEventsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.Union([
        Schema.StructWithRest(Schema.Struct({ user_id: Schema.String }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['user_id'].includes(key)),
          ),
        ),
        Schema.StructWithRest(Schema.Struct({ intercom_user_id: Schema.String }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['intercom_user_id'].includes(key)),
          ),
        ),
        Schema.StructWithRest(Schema.Struct({ email: Schema.String }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['email'].includes(key))),
        ),
        Schema.StructWithRest(Schema.Struct({ anonymous_id: Schema.String }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['anonymous_id'].includes(key)),
          ),
        ),
      ]),
      type: Schema.Literals(['user', 'lead']),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      since: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      before: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      summary: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Union([DataEventListSchema, DataEventSummarySchema])),
})

export const postEventsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(CreateDataEventRequestSchema),
})

export const postEventsSummariesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(CreateDataEventSummariesRequestSchema),
})

export const getJobsStatusJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ job_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(JobsSchema),
})

export const postMessagesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(CreateMessageRequestSchema),
  response: Schema.toStandardSchemaV1(MessageSchema),
})

export const getMessagesWhatsappStatusHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(WhatsappMessageStatusSchema),
})

export const getMessagesStatusHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ruleset_id: Schema.String,
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      starting_after: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(WhatsappMessageStatusListSchema),
})

export const getNewsNewsItemsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ jsonSchemaExamples: [1] }),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(20))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
        .annotate({ jsonSchemaExamples: [10] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedResponseSchema),
})

export const postNewsNewsItemsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(NewsItemRequestSchema),
  response: Schema.toStandardSchemaV1(NewsItemSchema),
})

export const getNewsNewsItemsNewsItemIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      news_item_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(NewsItemSchema),
})

export const putNewsNewsItemsNewsItemIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      news_item_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateNewsItemRequestSchema),
  response: Schema.toStandardSchemaV1(NewsItemSchema),
})

export const deleteNewsNewsItemsNewsItemIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      news_item_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(DeletedObjectSchema),
})

export const getNewsNewsfeedsNewsfeedIdItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ newsfeed_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ jsonSchemaExamples: [1] }),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(20))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
        .annotate({ jsonSchemaExamples: [20] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedResponseSchema),
})

export const getNewsNewsfeedsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ jsonSchemaExamples: [1] }),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(20))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
        .annotate({ jsonSchemaExamples: [10] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedResponseSchema),
})

export const getNewsNewsfeedsNewsfeedIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ newsfeed_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(NewsfeedSchema),
})

export const getNotesNoteIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ note_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(NoteSchema),
})

export const deleteNotesNoteIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ note_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(DeletedNoteObjectSchema),
})

export const getSegmentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include_count: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      type: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(SegmentListSchema),
})

export const getSegmentsSegmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ segment_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include_count: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(SegmentSchema),
})

export const getSubscriptionTypesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(SubscriptionTypeListSchema),
})

export const getSubscriptionTypesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(SubscriptionTypeSchema),
})

export const postPhoneCallRedirectsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(CreatePhoneSwitchRequestSchema),
  response: Schema.toStandardSchemaV1(PhoneSwitchSchema),
})

export const getCallsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(25)),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(CallListSchema),
})

export const getCallsCallIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ call_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(CallSchema),
})

export const getCallsCallIdRecordingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ call_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
})

export const getCallsIdTranscriptHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CallTranscriptTurnSchema)),
})

export const postCallsSearchHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      conversation_ids: Schema.Array(Schema.String)
        .check(Schema.isMinLength(1), Schema.isMaxLength(20))
        .annotate({ description: 'A list of conversation ids to fetch calls for. Maximum 20.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['list'] })),
      data: Schema.optionalKey(
        Schema.Array(
          (() => {
            const M0 = CallSchema
            const M1 = Schema.Struct({
              transcript: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description: 'The call transcript if available, otherwise an empty array.',
                }),
              ),
              transcript_status: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'The status of the transcript if available.',
                }),
              ),
            })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ),
      ),
    }),
  ),
})

export const getTagsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      taggable_type: Schema.optionalKey(Schema.Literals(['user', 'company'])),
      taggable_id: Schema.optionalKey(Schema.String),
      user_id: Schema.optionalKey(Schema.String),
      email: Schema.optionalKey(Schema.String),
      company_id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Union([TagListSchema, TagBasicSchema])),
})

export const postTagsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      CreateOrUpdateTagRequestSchema,
      TagCompanyRequestSchema,
      UntagCompanyRequestSchema,
      TagMultipleUsersRequestSchema,
    ]),
  ),
  response: Schema.toStandardSchemaV1(TagCreateResponseSchema),
})

export const getTagsTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tag_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(TagBasicSchema),
})

export const deleteTagsTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tag_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
})

export const getTeamsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(TeamListSchema),
})

export const getTeamsTeamIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ team_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(TeamSchema),
})

export const getTeamsTeamIdMetricsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ team_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      idle_threshold: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1800)))
        .annotate({ jsonSchemaExamples: [1800] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(TeamMetricListSchema),
})

export const getTicketStatesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(TicketStateListSchema),
})

export const postTicketTypesTicketTypeIdAttributesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ticket_type_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(CreateTicketTypeAttributeRequestSchema),
  response: Schema.toStandardSchemaV1(TicketTypeAttributeSchema),
})

export const putTicketTypesTicketTypeIdAttributesAttributeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ticket_type_id: Schema.String, attribute_id: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateTicketTypeAttributeRequestSchema),
  response: Schema.toStandardSchemaV1(TicketTypeAttributeSchema),
})

export const getTicketTypesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(TicketTypeListSchema),
})

export const postTicketTypesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(CreateTicketTypeRequestSchema),
  response: Schema.toStandardSchemaV1(TicketTypeSchema),
})

export const getTicketTypesTicketTypeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ticket_type_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(TicketTypeSchema),
})

export const putTicketTypesTicketTypeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ticket_type_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateTicketTypeRequestSchema),
  response: Schema.toStandardSchemaV1(TicketTypeSchema),
})

export const postTicketsTicketIdReplyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ticket_id: Schema.String.annotate({
        description:
          'The id of the ticket to target.\n{% admonition type="info" name="Not the Inbox ticket ID" %}\nThis is the internal `id` field from the API response, not the `ticket_id` displayed in the Intercom Inbox (e.g., #12345). Use the `id` value from the ticket object returned by the API.\n{% /admonition %}\n',
        jsonSchemaExamples: ['123'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Union([ContactReplyTicketRequestSchema, AdminReplyTicketRequestSchema]),
  ),
  response: Schema.toStandardSchemaV1(TicketReplySchema),
})

export const postTicketsTicketIdTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ticket_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({
        description: 'The unique identifier for the tag which is given by Intercom',
        jsonSchemaExamples: ['7522907'],
      }),
      admin_id: Schema.String.annotate({
        description: 'The unique identifier for the admin which is given by Intercom.',
        jsonSchemaExamples: ['780'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(TagSchema),
})

export const deleteTicketsTicketIdTagsTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ticket_id: Schema.String, tag_id: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      admin_id: Schema.String.annotate({
        description: 'The unique identifier for the admin which is given by Intercom.',
        jsonSchemaExamples: ['123'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(TagSchema),
})

export const postTicketsTicketIdLinkedConversationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ticket_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      conversation_id: Schema.String.annotate({
        description:
          'The unique identifier (given by Intercom) for the conversation or customer ticket to link to the tracker ticket.',
        jsonSchemaExamples: ['204'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConversationSchema),
})

export const deleteTicketsTicketIdLinkedConversationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ticket_id: Schema.String, id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(ConversationSchema),
})

export const postTicketsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(CreateTicketRequestSchema),
  response: Schema.toStandardSchemaV1(TicketSchema),
})

export const postTicketsEnqueueHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(CreateTicketRequestSchema),
  response: Schema.toStandardSchemaV1(JobsSchema),
})

export const getTicketsTicketIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ticket_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(TicketSchema),
})

export const putTicketsTicketIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ticket_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateTicketRequestSchema),
  response: Schema.toStandardSchemaV1(TicketSchema),
})

export const deleteTicketsTicketIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ticket_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(TicketDeletedSchema),
})

export const postTicketsTicketIdChangeTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ticket_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(ChangeTicketTypeRequestSchema),
  response: Schema.toStandardSchemaV1(TicketSchema),
})

export const postTicketsSearchHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(SearchRequestSchema),
  response: Schema.toStandardSchemaV1(TicketListSchema),
})

export const getVisitorsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(VisitorSchema),
})

export const putVisitorsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateVisitorRequestSchema),
  response: Schema.toStandardSchemaV1(VisitorSchema),
})

export const postVisitorsConvertHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(ConvertVisitorRequestSchema),
  response: Schema.toStandardSchemaV1(ContactSchema),
})

export const getBrandsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(BrandListSchema),
})

export const getBrandsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(BrandSchema),
})

export const getEmailsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(EmailListSchema),
})

export const getEmailsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(EmailSettingSchema),
})

export const postFinVoiceRegisterHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  json: Schema.toStandardSchemaV1(RegisterFinVoiceCallRequestSchema),
  response: Schema.toStandardSchemaV1(AiCallResponseSchema),
})

export const getFinVoiceCollectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(AiCallResponseSchema),
})

export const getFinVoiceExternalIdExternalIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ external_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(AiCallResponseSchema),
})

export const getFinVoicePhoneNumberPhoneNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ phone_number: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(AiCallResponseSchema),
})

export const getFinVoiceConversationConversationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AiCallResponseSchema)),
})
