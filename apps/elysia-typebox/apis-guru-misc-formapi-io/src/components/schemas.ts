import { t } from 'elysia'

export const AuthenticationErrorSchema = t.Object(
  { error: t.String(), status: t.Optional(t.Literal('error')) },
  { title: 'authentication_error_response' },
)

export const CombinedSubmissionActionSchema = t.Object(
  {
    action_category: t.UnionEnum(['notification', 'file_upload'], { default: undefined }),
    action_type: t.UnionEnum(['webhook', 'slack_webhook', 'email', 'aws_s3_upload'], {
      default: undefined,
    }),
    id: t.String(),
    integration_id: t.Union([t.String(), t.Null()]),
    result_data: t.Object({}),
    state: t.UnionEnum(['pending', 'processed', 'failed', 'error'], { default: undefined }),
  },
  { title: 'combined_submission_action' },
)

export const ErrorSchema = t.Object(
  { error: t.String(), status: t.Literal('error') },
  { title: 'error_response' },
)

export const InvalidRequestSchema = t.Object(
  { errors: t.Array(t.String()), status: t.Literal('error') },
  { title: 'invalid_request_response' },
)

export const SubmissionActionSchema = t.Object(
  {
    action_category: t.UnionEnum(['notification', 'file_upload'], { default: undefined }),
    action_type: t.UnionEnum(['webhook', 'slack_webhook', 'email', 'aws_s3_upload'], {
      default: undefined,
    }),
    id: t.String(),
    integration_id: t.Union([t.String(), t.Null()]),
    result_data: t.Object({}),
    state: t.UnionEnum(['pending', 'processed', 'failed', 'error'], { default: undefined }),
  },
  { title: 'submission_action' },
)

export const SubmissionDataRequestSchema = t.Object(
  {
    auth_phone_number_hash: t.Optional(t.Union([t.String(), t.Null()])),
    auth_provider: t.Optional(t.Union([t.String(), t.Null()])),
    auth_second_factor_type: t.Optional(
      t.UnionEnum(['none', 'phone_number', 'totp', 'mobile_push', 'security_key', 'fingerprint'], {
        default: undefined,
      }),
    ),
    auth_session_id_hash: t.Optional(t.Union([t.String(), t.Null()])),
    auth_session_started_at: t.Optional(t.Union([t.String(), t.Null()])),
    auth_type: t.Optional(
      t.UnionEnum(['none', 'password', 'oauth', 'email_link', 'phone_number', 'ldap', 'saml'], {
        default: undefined,
      }),
    ),
    auth_user_id_hash: t.Optional(t.Union([t.String(), t.Null()])),
    auth_username_hash: t.Optional(t.Union([t.String(), t.Null()])),
    completed_at: t.Optional(t.Union([t.String(), t.Null()])),
    email: t.Union([t.String(), t.Null()]),
    fields: t.Union([t.Array(t.String()), t.Null()]),
    id: t.String(),
    ip_address: t.Optional(t.Union([t.String(), t.Null()])),
    metadata: t.Object({}),
    name: t.Union([t.String(), t.Null()]),
    order: t.Integer({ maximum: 9007199254740991 }),
    sort_order: t.Integer({ maximum: 9007199254740991 }),
    state: t.UnionEnum(['pending', 'completed'], { default: undefined }),
    submission_id: t.Optional(t.String()),
    user_agent: t.Optional(t.Union([t.String(), t.Null()])),
    viewed_at: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { title: 'submission_data_request' },
)

export const SubmissionSchema = t.Object(
  {
    actions: t.Optional(t.Array(SubmissionActionSchema)),
    batch_id: t.Optional(t.Union([t.String(), t.Null()])),
    data: t.Optional(t.Union([t.Object({}), t.Null()])),
    data_requests: t.Optional(t.Array(SubmissionDataRequestSchema)),
    download_url: t.Optional(t.Union([t.String(), t.Null()])),
    editable: t.Optional(t.Union([t.Boolean(), t.Null()])),
    expired: t.Boolean(),
    expires_at: t.Optional(t.Union([t.String(), t.Null()])),
    id: t.String(),
    metadata: t.Optional(t.Object({})),
    pdf_hash: t.Optional(t.Union([t.String(), t.Null()])),
    permanent_download_url: t.Optional(t.Union([t.String(), t.Null()])),
    processed_at: t.Optional(t.Union([t.String(), t.Null()])),
    referrer: t.Optional(t.Union([t.String(), t.Null()])),
    source: t.Optional(t.Union([t.String(), t.Null()])),
    state: t.UnionEnum(
      [
        'pending',
        'processed',
        'invalid_data',
        'error',
        'image_download_failed',
        'image_processing_failed',
        'waiting_for_data_requests',
        'syntax_error',
        'account_suspended',
        'license_revoked',
        'accidental',
      ],
      { default: undefined },
    ),
    template_id: t.Optional(t.String()),
    test: t.Boolean(),
    truncated_text: t.Optional(t.Object({})),
  },
  { title: 'submission' },
)
