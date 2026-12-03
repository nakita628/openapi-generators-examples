import * as z from 'zod'

export const AuthenticationErrorSchema = z
  .object({ error: z.string(), status: z.literal('error').exactOptional() })
  .meta({ ref: 'authentication_error' })

export type AuthenticationError = z.infer<typeof AuthenticationErrorSchema>

export const CombinedSubmissionActionSchema = z
  .object({
    action_category: z.enum(['notification', 'file_upload']),
    action_type: z.enum(['webhook', 'slack_webhook', 'email', 'aws_s3_upload']),
    id: z.string(),
    integration_id: z.string().nullable(),
    result_data: z.object({}),
    state: z.enum(['pending', 'processed', 'failed', 'error']),
  })
  .meta({ ref: 'combined_submission_action' })

export type CombinedSubmissionAction = z.infer<typeof CombinedSubmissionActionSchema>

export const ErrorSchema = z
  .object({ error: z.string(), status: z.literal('error') })
  .meta({ ref: 'error' })

export type Error = z.infer<typeof ErrorSchema>

export const InvalidRequestSchema = z
  .object({ errors: z.array(z.string()), status: z.literal('error') })
  .meta({ ref: 'invalid_request' })

export type InvalidRequest = z.infer<typeof InvalidRequestSchema>

export const SubmissionActionSchema = z
  .object({
    action_category: z.enum(['notification', 'file_upload']),
    action_type: z.enum(['webhook', 'slack_webhook', 'email', 'aws_s3_upload']),
    id: z.string(),
    integration_id: z.string().nullable(),
    result_data: z.object({}),
    state: z.enum(['pending', 'processed', 'failed', 'error']),
  })
  .meta({ ref: 'submission_action' })

export type SubmissionAction = z.infer<typeof SubmissionActionSchema>

export const SubmissionDataRequestSchema = z
  .object({
    auth_phone_number_hash: z.string().nullable().exactOptional(),
    auth_provider: z.string().nullable().exactOptional(),
    auth_second_factor_type: z
      .enum(['none', 'phone_number', 'totp', 'mobile_push', 'security_key', 'fingerprint'])
      .exactOptional(),
    auth_session_id_hash: z.string().nullable().exactOptional(),
    auth_session_started_at: z.string().nullable().exactOptional(),
    auth_type: z
      .enum(['none', 'password', 'oauth', 'email_link', 'phone_number', 'ldap', 'saml'])
      .exactOptional(),
    auth_user_id_hash: z.string().nullable().exactOptional(),
    auth_username_hash: z.string().nullable().exactOptional(),
    completed_at: z.string().nullable().exactOptional(),
    email: z.string().nullable(),
    fields: z.array(z.string()).nullable(),
    id: z.string(),
    ip_address: z.string().nullable().exactOptional(),
    metadata: z.object({}),
    name: z.string().nullable(),
    order: z.int(),
    sort_order: z.int(),
    state: z.enum(['pending', 'completed']),
    submission_id: z.string().exactOptional(),
    user_agent: z.string().nullable().exactOptional(),
    viewed_at: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'submission_data_request' })

export type SubmissionDataRequest = z.infer<typeof SubmissionDataRequestSchema>

export const SubmissionSchema = z
  .object({
    actions: z.array(SubmissionActionSchema).exactOptional(),
    batch_id: z.string().nullable().exactOptional(),
    data: z.object({}).nullable().exactOptional(),
    data_requests: z.array(SubmissionDataRequestSchema).exactOptional(),
    download_url: z.string().nullable().exactOptional(),
    editable: z.boolean().nullable().exactOptional(),
    expired: z.boolean(),
    expires_at: z.string().nullable().exactOptional(),
    id: z.string(),
    metadata: z.object({}).exactOptional(),
    pdf_hash: z.string().nullable().exactOptional(),
    permanent_download_url: z.string().nullable().exactOptional(),
    processed_at: z.string().nullable().exactOptional(),
    referrer: z.string().nullable().exactOptional(),
    source: z.string().nullable().exactOptional(),
    state: z.enum([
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
    template_id: z.string().exactOptional(),
    test: z.boolean(),
    truncated_text: z.object({}).exactOptional(),
  })
  .meta({ ref: 'submission' })

export type Submission = z.infer<typeof SubmissionSchema>

export const ApiTokenBasicSecurityScheme = {
  description: 'Username: API Token ID, Password: API Token Secret',
  scheme: 'basic',
  type: 'http',
}
