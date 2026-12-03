import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AuthenticationErrorSchema = type({ error: 'string', 'status?': "'error'" }).configure({
  ref: 'authentication_error',
})

export type AuthenticationError = typeof AuthenticationErrorSchema.infer

export const CombinedSubmissionActionSchema = type({
  action_category: "'notification' | 'file_upload'",
  action_type: "'webhook' | 'slack_webhook' | 'email' | 'aws_s3_upload'",
  id: 'string',
  integration_id: 'string | null',
  result_data: type({}),
  state: "'pending' | 'processed' | 'failed' | 'error'",
}).configure({ ref: 'combined_submission_action' })

export type CombinedSubmissionAction = typeof CombinedSubmissionActionSchema.infer

export const ErrorSchema = type({ error: 'string', status: "'error'" }).configure({ ref: 'error' })

export type Error = typeof ErrorSchema.infer

export const InvalidRequestSchema = type({ errors: 'string[]', status: "'error'" }).configure({
  ref: 'invalid_request',
})

export type InvalidRequest = typeof InvalidRequestSchema.infer

export const SubmissionActionSchema = type({
  action_category: "'notification' | 'file_upload'",
  action_type: "'webhook' | 'slack_webhook' | 'email' | 'aws_s3_upload'",
  id: 'string',
  integration_id: 'string | null',
  result_data: type({}),
  state: "'pending' | 'processed' | 'failed' | 'error'",
}).configure({ ref: 'submission_action' })

export type SubmissionAction = typeof SubmissionActionSchema.infer

export const SubmissionDataRequestSchema = type({
  'auth_phone_number_hash?': 'string | null',
  'auth_provider?': 'string | null',
  'auth_second_factor_type?':
    "'none' | 'phone_number' | 'totp' | 'mobile_push' | 'security_key' | 'fingerprint'",
  'auth_session_id_hash?': 'string | null',
  'auth_session_started_at?': 'string | null',
  'auth_type?': "'none' | 'password' | 'oauth' | 'email_link' | 'phone_number' | 'ldap' | 'saml'",
  'auth_user_id_hash?': 'string | null',
  'auth_username_hash?': 'string | null',
  'completed_at?': 'string | null',
  email: 'string | null',
  fields: 'string[] | null',
  id: 'string',
  'ip_address?': 'string | null',
  metadata: type({}),
  name: 'string | null',
  order: 'number.integer',
  sort_order: 'number.integer',
  state: "'pending' | 'completed'",
  'submission_id?': 'string',
  'user_agent?': 'string | null',
  'viewed_at?': 'string | null',
}).configure({ ref: 'submission_data_request' })

export type SubmissionDataRequest = typeof SubmissionDataRequestSchema.infer

export const SubmissionSchema = type({
  'actions?': type(SubmissionActionSchema).array(),
  'batch_id?': 'string | null',
  'data?': type(type({})).or('null'),
  'data_requests?': type(SubmissionDataRequestSchema).array(),
  'download_url?': 'string | null',
  'editable?': 'boolean | null',
  expired: 'boolean',
  'expires_at?': 'string | null',
  id: 'string',
  'metadata?': type({}),
  'pdf_hash?': 'string | null',
  'permanent_download_url?': 'string | null',
  'processed_at?': 'string | null',
  'referrer?': 'string | null',
  'source?': 'string | null',
  state:
    "'pending' | 'processed' | 'invalid_data' | 'error' | 'image_download_failed' | 'image_processing_failed' | 'waiting_for_data_requests' | 'syntax_error' | 'account_suspended' | 'license_revoked' | 'accidental'",
  'template_id?': 'string',
  test: 'boolean',
  'truncated_text?': type({}),
}).configure({ ref: 'submission' })

export type Submission = typeof SubmissionSchema.infer

export const ApiTokenBasicSecurityScheme = {
  description: 'Username: API Token ID, Password: API Token Secret',
  scheme: 'basic',
  type: 'http',
}
