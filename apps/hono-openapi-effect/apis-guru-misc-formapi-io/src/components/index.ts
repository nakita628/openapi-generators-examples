import { Schema } from 'effect'

export const AuthenticationErrorSchema = Schema.Struct({
  error: Schema.String,
  status: Schema.optionalKey(Schema.Literal('error')),
}).annotate({ identifier: 'authentication_error' })

export type AuthenticationError = Schema.Schema.Type<typeof AuthenticationErrorSchema>

export const CombinedSubmissionActionSchema = Schema.Struct({
  action_category: Schema.Literals(['notification', 'file_upload']),
  action_type: Schema.Literals(['webhook', 'slack_webhook', 'email', 'aws_s3_upload']),
  id: Schema.String,
  integration_id: Schema.NullOr(Schema.String),
  result_data: Schema.Struct({}),
  state: Schema.Literals(['pending', 'processed', 'failed', 'error']),
}).annotate({ identifier: 'combined_submission_action' })

export type CombinedSubmissionAction = Schema.Schema.Type<typeof CombinedSubmissionActionSchema>

export const ErrorSchema = Schema.Struct({
  error: Schema.String,
  status: Schema.Literal('error'),
}).annotate({ identifier: 'error' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const InvalidRequestSchema = Schema.Struct({
  errors: Schema.Array(Schema.String),
  status: Schema.Literal('error'),
}).annotate({ identifier: 'invalid_request' })

export type InvalidRequest = Schema.Schema.Type<typeof InvalidRequestSchema>

export const SubmissionActionSchema = Schema.Struct({
  action_category: Schema.Literals(['notification', 'file_upload']),
  action_type: Schema.Literals(['webhook', 'slack_webhook', 'email', 'aws_s3_upload']),
  id: Schema.String,
  integration_id: Schema.NullOr(Schema.String),
  result_data: Schema.Struct({}),
  state: Schema.Literals(['pending', 'processed', 'failed', 'error']),
}).annotate({ identifier: 'submission_action' })

export type SubmissionAction = Schema.Schema.Type<typeof SubmissionActionSchema>

export const SubmissionDataRequestSchema = Schema.Struct({
  auth_phone_number_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
  auth_provider: Schema.optionalKey(Schema.NullOr(Schema.String)),
  auth_second_factor_type: Schema.optionalKey(
    Schema.Literals(['none', 'phone_number', 'totp', 'mobile_push', 'security_key', 'fingerprint']),
  ),
  auth_session_id_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
  auth_session_started_at: Schema.optionalKey(Schema.NullOr(Schema.String)),
  auth_type: Schema.optionalKey(
    Schema.Literals(['none', 'password', 'oauth', 'email_link', 'phone_number', 'ldap', 'saml']),
  ),
  auth_user_id_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
  auth_username_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
  completed_at: Schema.optionalKey(Schema.NullOr(Schema.String)),
  email: Schema.NullOr(Schema.String),
  fields: Schema.NullOr(Schema.Array(Schema.String)),
  id: Schema.String,
  ip_address: Schema.optionalKey(Schema.NullOr(Schema.String)),
  metadata: Schema.Struct({}),
  name: Schema.NullOr(Schema.String),
  order: Schema.Number.check(Schema.isInt()),
  sort_order: Schema.Number.check(Schema.isInt()),
  state: Schema.Literals(['pending', 'completed']),
  submission_id: Schema.optionalKey(Schema.String),
  user_agent: Schema.optionalKey(Schema.NullOr(Schema.String)),
  viewed_at: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'submission_data_request' })

export type SubmissionDataRequest = Schema.Schema.Type<typeof SubmissionDataRequestSchema>

export const SubmissionSchema = Schema.Struct({
  actions: Schema.optionalKey(Schema.Array(SubmissionActionSchema)),
  batch_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
  data: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
  data_requests: Schema.optionalKey(Schema.Array(SubmissionDataRequestSchema)),
  download_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  editable: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  expired: Schema.Boolean,
  expires_at: Schema.optionalKey(Schema.NullOr(Schema.String)),
  id: Schema.String,
  metadata: Schema.optionalKey(Schema.Struct({})),
  pdf_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
  permanent_download_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  processed_at: Schema.optionalKey(Schema.NullOr(Schema.String)),
  referrer: Schema.optionalKey(Schema.NullOr(Schema.String)),
  source: Schema.optionalKey(Schema.NullOr(Schema.String)),
  state: Schema.Literals([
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
  template_id: Schema.optionalKey(Schema.String),
  test: Schema.Boolean,
  truncated_text: Schema.optionalKey(Schema.Struct({})),
}).annotate({ identifier: 'submission' })

export type Submission = Schema.Schema.Type<typeof SubmissionSchema>

export const ApiTokenBasicSecurityScheme = {
  description: 'Username: API Token ID, Password: API Token Secret',
  scheme: 'basic',
  type: 'http',
}
