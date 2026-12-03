import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ActivityLogEventTypeListSchema,
  ActivityLogListSchema,
  AdminSchema,
  AdminListSchema,
  ErrorSchema,
  IntercomVersionSchema,
} from '../components'

export const adminsHandler = new Hono()
  .put(
    '/admins/:admin_id/away',
    describeRoute({
      summary: 'Set an admin to away',
      tags: ['Admins'],
      operationId: 'setAwayAdmin',
      description:
        'You can set an Admin as away for the Inbox.\n\nWhen `away_mode_reassign` is `true`, the request can return a `403` if the teammate does not have Inbox access.\n\nRequires the `update_admins` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              examples: {
                'Successful response': {
                  value: {
                    type: 'admin',
                    id: '991267460',
                    name: 'Ciaran2 Lee',
                    email: 'admin2@email.com',
                    away_mode_enabled: true,
                    away_mode_reassign: true,
                    has_inbox_seat: true,
                    away_status_reason_id: 12345,
                    team_ids: [991267903],
                    team_priority_level: {},
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(AdminSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                parameter_invalid: {
                  summary: 'Example of an archived away_status_reason_id',
                  value: {
                    type: 'error.list',
                    request_id: '640daa00-327f-4d79-ae61-3c47b1f78736',
                    errors: [
                      { code: 'parameter_invalid', message: 'Away status reason is archived' },
                    ],
                  },
                },
                away_status_reason_not_found: {
                  summary: 'Example of an away_status_reason_id that does not exist',
                  value: {
                    type: 'error.list',
                    request_id: '39d6f280-b1bf-45e6-a8e7-92343943e361',
                    errors: [
                      { code: 'parameter_invalid', message: 'Away status reason not found' },
                    ],
                  },
                },
                away_status_reason_mandatory: {
                  summary:
                    'Example of a missing away_status_reason_id when away reasons are mandatory',
                  value: {
                    type: 'error.list',
                    request_id: 'bd8d3fca-202d-429c-a13d-4abd9833cb6d',
                    errors: [
                      {
                        code: 'away_status_reason_mandatory',
                        message: 'Away status reason is mandatory',
                      },
                    ],
                  },
                },
                away_status_reason_not_allowed: {
                  summary:
                    'Example of an away_status_reason_id sent with away_mode_enabled set to false',
                  value: {
                    type: 'error.list',
                    request_id: '552e4a27-c479-4d15-abfd-81e662896952',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'Away status reason must not be provided when away mode disabled',
                      },
                    ],
                  },
                },
                away_mode_reassign_required: {
                  summary: 'Example of a missing away_mode_reassign when away_mode_enabled is true',
                  value: {
                    type: 'error.list',
                    request_id: 'c8d12440-d0c3-4a7f-a2ea-6cc30e2f1d6a',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message:
                          'Reassign conversations must be provided when away mode is changing',
                      },
                    ],
                  },
                },
                away_mode_reassign_not_allowed: {
                  summary:
                    'Example of away_mode_reassign set to true when away_mode_enabled is false',
                  value: {
                    type: 'error.list',
                    request_id: '744ef872-e215-4ce9-ac4e-0ea7fbcd5d75',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message:
                          'Reassign conversations cannot be enabled when away mode is disabled',
                      },
                    ],
                  },
                },
                away_mode_enabled_missing: {
                  summary: 'Example of a missing away_mode_enabled',
                  value: {
                    type: 'error.list',
                    request_id: '609e0487-f2ca-4bb8-a1b9-4e186763cc53',
                    errors: [
                      {
                        code: 'parameter_missing',
                        message:
                          'param is missing or the value is empty or invalid: away_mode_enabled',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: 'e76b2df0-2413-4215-8a5a-b5f6ebd4e642',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'a3e5b8e2-1234-5678-9abc-def012345678',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '403': {
          description:
            'Forbidden. Can be returned when `away_mode_reassign` is `true` and the admin does not have Inbox access for the workspace.',
          content: {
            'application/json': {
              examples: {
                'Admin without Inbox access': {
                  value: {
                    type: 'error.list',
                    request_id: 'f62b30e2-5b2e-561d-b1e8-01a84a380ee2',
                    errors: [
                      {
                        code: 'action_forbidden',
                        message: 'This admin does not have Inbox access permissions',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Admin not found',
          content: {
            'application/json': {
              examples: {
                'Admin not found': {
                  value: {
                    type: 'error.list',
                    request_id: 'efcd0531-798b-4c22-bccd-68877ed7faa4',
                    errors: [{ code: 'admin_not_found', message: 'Admin for admin_id not found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '405': {
          description: 'Method Not Allowed',
          content: {
            'application/json': {
              examples: {
                'Admin is a bot': {
                  summary: 'Example of an id that belongs to a bot rather than a teammate',
                  value: {
                    type: 'error.list',
                    request_id: '2f448921-6b3a-48f6-a4dc-eef1ca0ca095',
                    errors: [
                      {
                        code: 'action_forbidden',
                        message: 'This method is not allowed for this type of Admin for admin_id',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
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
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          away_mode_enabled: Schema.Boolean.annotate({
            description:
              'Set to `true` to change the status of the admin to away, or `false` to set them back to active.',
            jsonSchemaExamples: [true],
          }),
          away_mode_reassign: Schema.Boolean.annotate({
            description:
              'Set to "true" to assign any new conversation replies to your default inbox.',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admins/activity_logs',
    describeRoute({
      summary: 'List all activity logs',
      tags: ['Admins'],
      operationId: 'listActivityLogs',
      description:
        'You can get a log of activities by all admins in an app.\n\nRequires the `read_admins` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              examples: {
                'Successful response': {
                  value: {
                    type: 'activity_log.list',
                    pages: { type: 'pages', next: null, page: 1, per_page: 20, total_pages: 1 },
                    activity_logs: [
                      {
                        type: 'admin_activity_log_event',
                        id: 'fca05814-4b72-4dce-ad4f-77a786a2c136',
                        performed_by: {
                          type: 'admin',
                          id: '991267464',
                          email: 'admin5@email.com',
                          ip: '127.0.0.1',
                        },
                        metadata: { before: 'before', after: 'after' },
                        created_at: 1734537253,
                        activity_type: 'app_name_change',
                        activity_description:
                          'Ciaran5 Lee changed your app name from before to after.',
                      },
                      {
                        type: 'admin_activity_log_event',
                        id: 'f48c653b-0185-48ac-a276-23d11006bafb',
                        performed_by: {
                          type: 'admin',
                          id: '991267464',
                          email: 'admin5@email.com',
                          ip: '127.0.0.1',
                        },
                        metadata: {
                          message: { id: 123, title: 'Initial message title' },
                          before: 'Initial message title',
                          after: 'Eventual message title',
                        },
                        created_at: 1734537253,
                        activity_type: 'message_state_change',
                        activity_description:
                          'Ciaran5 Lee changed your Initial message title message from Initial message title to Eventual message title.',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ActivityLogListSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'event_types not supported': {
                  value: {
                    type: 'error.list',
                    request_id: 'd1fd16d4-97de-41ae-a996-38055f993a1d',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message:
                          'event_types filtering is not supported on this endpoint. Use the search activity logs endpoint (POST /admins/activity_logs/search) to filter by event_types.',
                      },
                    ],
                  },
                },
                'per_page above 250': {
                  summary: 'Example of a per_page greater than 250',
                  value: {
                    type: 'error.list',
                    request_id: '816186b3-3187-4b47-adf8-e201bea32208',
                    errors: [
                      {
                        code: 'parameter_not_found',
                        message: 'Please provide the following parameters: max_per_page',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: '57cc6148-2c0a-471b-bd9e-859538110958',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'a3e5b8e2-1234-5678-9abc-def012345678',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '403': {
          description:
            'Forbidden. Returned when the access token acts as a teammate who lacks the permission to access all teammates and team details.',
          content: {
            'application/json': {
              examples: {
                'Teammate lacks permission': {
                  value: {
                    type: 'error.list',
                    request_id: '52609d5a-89ae-4a95-aaae-c25f81ac8806',
                    errors: [
                      {
                        code: 'action_forbidden',
                        message:
                          'Teammate lacks permission to access all teammates and team details',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admins/activity_logs/search',
    describeRoute({
      summary: 'Search activity logs',
      tags: ['Admins'],
      operationId: 'searchActivityLogs',
      description:
        'Search and filter admin activity logs using a POST request with event type filter in the request body. You can find more details about the available event types in the List all activity log event types endpoint.\n\nResults are paginated by page number. Use `page` and `per_page` in the request body to choose a page. The `next` link in the response is a URL that keeps the query string of the request URL and sets `page` and `per_page` for the next page. It does not include the filters from your request body. To fetch the next page, send a POST request with the same request body to that URL. Query parameters in the `next` URL take precedence over `page` and `per_page` in the body.\n\nRequires the `read_admins` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              examples: {
                'Successful response': {
                  value: {
                    type: 'activity_log.list',
                    pages: { type: 'pages', next: null, page: 1, per_page: 20, total_pages: 1 },
                    activity_logs: [
                      {
                        type: 'admin_activity_log_event',
                        id: 'fca05814-4b72-4dce-ad4f-77a786a2c136',
                        performed_by: {
                          type: 'admin',
                          id: '991267464',
                          email: 'admin5@email.com',
                          ip: '127.0.0.1',
                        },
                        metadata: { before: 'before', after: 'after' },
                        created_at: 1734537253,
                        activity_type: 'app_name_change',
                        activity_description:
                          'Ciaran5 Lee changed your app name from before to after.',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ActivityLogListSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'per_page above 250': {
                  summary: 'Example of a per_page greater than 250',
                  value: {
                    type: 'error.list',
                    request_id: '816186b3-3187-4b47-adf8-e201bea32208',
                    errors: [
                      {
                        code: 'parameter_not_found',
                        message: 'Please provide the following parameters: max_per_page',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: '57cc6148-2c0a-471b-bd9e-859538110958',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'a3e5b8e2-1234-5678-9abc-def012345678',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '403': {
          description:
            'Forbidden. Returned when the access token acts as a teammate who lacks the permission to access all teammates and team details.',
          content: {
            'application/json': {
              examples: {
                'Teammate lacks permission': {
                  value: {
                    type: 'error.list',
                    request_id: '52609d5a-89ae-4a95-aaae-c25f81ac8806',
                    errors: [
                      {
                        code: 'action_forbidden',
                        message:
                          'Teammate lacks permission to access all teammates and team details',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admins/activity_log_event_types',
    describeRoute({
      summary: 'List all activity log event types',
      tags: ['Admins'],
      operationId: 'listActivityLogEventTypes',
      description:
        'You can get a list of all activity log event types. This is useful for discovering valid values to use with the `event_types` filter on the Search activity logs endpoint.\n\nRequires the `read_admins` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              examples: {
                'Successful response': {
                  value: {
                    type: 'activity_log_event_type.list',
                    event_types: [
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
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ActivityLogEventTypeListSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: '85a1e5b6-e743-4e89-a6e2-1d7c0c3f4a5b',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'a3e5b8e2-1234-5678-9abc-def012345678',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admins',
    describeRoute({
      summary: 'List all admins',
      tags: ['Admins'],
      operationId: 'listAdmins',
      description:
        'You can fetch a list of admins for a given workspace.\n\nRequires the `read_admins` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              examples: {
                'Successful response': {
                  value: {
                    type: 'admin.list',
                    admins: [
                      {
                        type: 'admin',
                        email: 'admin7@email.com',
                        id: '991267466',
                        name: 'Ciaran7 Lee',
                        away_mode_enabled: false,
                        away_mode_reassign: false,
                        has_inbox_seat: true,
                        team_ids: [],
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(AdminListSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: '5ef5682e-f66e-40a4-b828-8592175f83b8',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'a3e5b8e2-1234-5678-9abc-def012345678',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admins/:admin_id',
    describeRoute({
      summary: 'Retrieve an admin',
      tags: ['Admins'],
      operationId: 'retrieveAdmin',
      description:
        'You can retrieve the details of a single admin.\n\nRequires the `read_single_admin` or `read_admins` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Admin found',
          content: {
            'application/json': {
              examples: {
                'Admin found': {
                  value: {
                    type: 'admin',
                    id: '991267468',
                    name: 'Ciaran9 Lee',
                    email: 'admin9@email.com',
                    away_mode_enabled: false,
                    away_mode_reassign: false,
                    has_inbox_seat: true,
                    away_status_reason_id: null,
                    team_ids: [814865, 991267903],
                    team_priority_level: { primary_team_ids: [814865] },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(AdminSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: 'ff783bc1-754f-4a9f-887b-22f94fec18f0',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'a3e5b8e2-1234-5678-9abc-def012345678',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Admin not found',
          content: {
            'application/json': {
              examples: {
                'Admin not found': {
                  value: {
                    type: 'error.list',
                    request_id: 'c59f7ca5-1639-4284-a66d-50e34ed98ab3',
                    errors: [{ code: 'admin_not_found', message: 'Admin not found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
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
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admins/remove',
    describeRoute({
      summary: 'Remove an admin',
      tags: ['Admins'],
      operationId: 'removeAdmin',
      description:
        "You can remove a single admin (teammate) from your workspace.\nRequires the `remove_admins` OAuth scope.\n\nThis removes the admin's access to the workspace. In most cases their\nwork is reassigned to the IDs given in the `reassign_*` parameters. In\nworkspaces with more than one seat type, no reassignment happens if the\nadmin has no seat, a Collaborator seat or a Lite seat.",
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              examples: {
                'Successful response': { value: { id: '123', object: 'admin', removed: 'true' } },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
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
                        description:
                          'Whether the admin was removed. Returned as the string `"true"`.',
                        jsonSchemaExamples: ['true'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: '00000000-0000-4000-8000-000000000002',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '403': {
          description:
            'Forbidden. Returned when `reassign_conversations_admin_id` refers to an admin without Inbox access for the workspace. This includes teammates with a Lite seat.',
          content: {
            'application/json': {
              examples: {
                Forbidden: {
                  value: {
                    type: 'error.list',
                    errors: [
                      {
                        code: 'action_forbidden',
                        message:
                          'The admin for reassign_conversations_admin_id does not have Inbox access permissions',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description:
            'Admin not found. A `reassign_conversations_admin_id` that is missing, or doesn\'t match an admin or team, returns `404` with the code `not_found` and the message "Resource Not Found".',
          content: {
            'application/json': {
              examples: {
                'Admin not found': {
                  value: {
                    type: 'error.list',
                    request_id: '00000000-0000-4000-8000-000000000001',
                    errors: [{ code: 'admin_not_found', message: 'Admin for admin_id not found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '405': {
          description:
            'Method Not Allowed. Returned when `admin_id`, `reassign_messages_admin_id`, `reassign_owner_admin_id` or `reassign_articles_author_id` refers to a bot. A team ID in any of these four parameters returns `404`.',
          content: {
            'application/json': {
              examples: {
                'Method Not Allowed': {
                  value: {
                    type: 'error.list',
                    errors: [
                      {
                        code: 'action_forbidden',
                        message: 'This method is not allowed for this type of Admin for admin_id',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
          reassign_conversations_admin_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
          )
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
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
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
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
