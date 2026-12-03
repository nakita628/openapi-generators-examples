import * as v from 'valibot'

export const AuthenticationErrorSchema = v.pipe(
  v.object({ error: v.string(), status: v.optional(v.literal('error')) }),
  v.metadata({ ref: 'authentication_error' }),
)

export type AuthenticationError = v.InferOutput<typeof AuthenticationErrorSchema>

export const CombinedSubmissionActionSchema = v.pipe(
  v.object({
    action_category: v.picklist(['notification', 'file_upload']),
    action_type: v.picklist(['webhook', 'slack_webhook', 'email', 'aws_s3_upload']),
    id: v.string(),
    integration_id: v.nullable(v.string()),
    result_data: v.object({}),
    state: v.picklist(['pending', 'processed', 'failed', 'error']),
  }),
  v.metadata({ ref: 'combined_submission_action' }),
)

export type CombinedSubmissionAction = v.InferOutput<typeof CombinedSubmissionActionSchema>

export const ErrorSchema = v.pipe(
  v.object({ error: v.string(), status: v.literal('error') }),
  v.metadata({ ref: 'error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const InvalidRequestSchema = v.pipe(
  v.object({ errors: v.array(v.string()), status: v.literal('error') }),
  v.metadata({ ref: 'invalid_request' }),
)

export type InvalidRequest = v.InferOutput<typeof InvalidRequestSchema>

export const SubmissionActionSchema = v.pipe(
  v.object({
    action_category: v.picklist(['notification', 'file_upload']),
    action_type: v.picklist(['webhook', 'slack_webhook', 'email', 'aws_s3_upload']),
    id: v.string(),
    integration_id: v.nullable(v.string()),
    result_data: v.object({}),
    state: v.picklist(['pending', 'processed', 'failed', 'error']),
  }),
  v.metadata({ ref: 'submission_action' }),
)

export type SubmissionAction = v.InferOutput<typeof SubmissionActionSchema>

export const SubmissionDataRequestSchema = v.pipe(
  v.object({
    auth_phone_number_hash: v.optional(v.nullable(v.string())),
    auth_provider: v.optional(v.nullable(v.string())),
    auth_second_factor_type: v.optional(
      v.picklist(['none', 'phone_number', 'totp', 'mobile_push', 'security_key', 'fingerprint']),
    ),
    auth_session_id_hash: v.optional(v.nullable(v.string())),
    auth_session_started_at: v.optional(v.nullable(v.string())),
    auth_type: v.optional(
      v.picklist(['none', 'password', 'oauth', 'email_link', 'phone_number', 'ldap', 'saml']),
    ),
    auth_user_id_hash: v.optional(v.nullable(v.string())),
    auth_username_hash: v.optional(v.nullable(v.string())),
    completed_at: v.optional(v.nullable(v.string())),
    email: v.nullable(v.string()),
    fields: v.nullable(v.array(v.string())),
    id: v.string(),
    ip_address: v.optional(v.nullable(v.string())),
    metadata: v.object({}),
    name: v.nullable(v.string()),
    order: v.pipe(v.number(), v.integer()),
    sort_order: v.pipe(v.number(), v.integer()),
    state: v.picklist(['pending', 'completed']),
    submission_id: v.optional(v.string()),
    user_agent: v.optional(v.nullable(v.string())),
    viewed_at: v.optional(v.nullable(v.string())),
  }),
  v.metadata({ ref: 'submission_data_request' }),
)

export type SubmissionDataRequest = v.InferOutput<typeof SubmissionDataRequestSchema>

export const SubmissionSchema = v.pipe(
  v.object({
    actions: v.optional(v.array(SubmissionActionSchema)),
    batch_id: v.optional(v.nullable(v.string())),
    data: v.optional(v.nullable(v.object({}))),
    data_requests: v.optional(v.array(SubmissionDataRequestSchema)),
    download_url: v.optional(v.nullable(v.string())),
    editable: v.optional(v.nullable(v.boolean())),
    expired: v.boolean(),
    expires_at: v.optional(v.nullable(v.string())),
    id: v.string(),
    metadata: v.optional(v.object({})),
    pdf_hash: v.optional(v.nullable(v.string())),
    permanent_download_url: v.optional(v.nullable(v.string())),
    processed_at: v.optional(v.nullable(v.string())),
    referrer: v.optional(v.nullable(v.string())),
    source: v.optional(v.nullable(v.string())),
    state: v.picklist([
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
    ]),
    template_id: v.optional(v.string()),
    test: v.boolean(),
    truncated_text: v.optional(v.object({})),
  }),
  v.metadata({ ref: 'submission' }),
)

export type Submission = v.InferOutput<typeof SubmissionSchema>

export const ApiTokenBasicSecurityScheme = {
  description: 'Username: API Token ID, Password: API Token Secret',
  scheme: 'basic',
  type: 'http',
}
