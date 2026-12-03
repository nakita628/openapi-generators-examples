import { Type, type Static } from 'typebox'

export const AuthenticationErrorSchema = Type.Object(
  { error: Type.String(), status: Type.Optional(Type.Literal('error')) },
  { ref: 'authentication_error' },
)

export type AuthenticationError = Static<typeof AuthenticationErrorSchema>

export const CombinedSubmissionActionSchema = Type.Object(
  {
    action_category: Type.Union([Type.Literal('notification'), Type.Literal('file_upload')]),
    action_type: Type.Union([
      Type.Literal('webhook'),
      Type.Literal('slack_webhook'),
      Type.Literal('email'),
      Type.Literal('aws_s3_upload'),
    ]),
    id: Type.String(),
    integration_id: Type.Union([Type.String(), Type.Null()]),
    result_data: Type.Object({}),
    state: Type.Union([
      Type.Literal('pending'),
      Type.Literal('processed'),
      Type.Literal('failed'),
      Type.Literal('error'),
    ]),
  },
  { ref: 'combined_submission_action' },
)

export type CombinedSubmissionAction = Static<typeof CombinedSubmissionActionSchema>

export const ErrorSchema = Type.Object(
  { error: Type.String(), status: Type.Literal('error') },
  { ref: 'error' },
)

export type Error = Static<typeof ErrorSchema>

export const InvalidRequestSchema = Type.Object(
  { errors: Type.Array(Type.String()), status: Type.Literal('error') },
  { ref: 'invalid_request' },
)

export type InvalidRequest = Static<typeof InvalidRequestSchema>

export const SubmissionActionSchema = Type.Object(
  {
    action_category: Type.Union([Type.Literal('notification'), Type.Literal('file_upload')]),
    action_type: Type.Union([
      Type.Literal('webhook'),
      Type.Literal('slack_webhook'),
      Type.Literal('email'),
      Type.Literal('aws_s3_upload'),
    ]),
    id: Type.String(),
    integration_id: Type.Union([Type.String(), Type.Null()]),
    result_data: Type.Object({}),
    state: Type.Union([
      Type.Literal('pending'),
      Type.Literal('processed'),
      Type.Literal('failed'),
      Type.Literal('error'),
    ]),
  },
  { ref: 'submission_action' },
)

export type SubmissionAction = Static<typeof SubmissionActionSchema>

export const SubmissionDataRequestSchema = Type.Object(
  {
    auth_phone_number_hash: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    auth_provider: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    auth_second_factor_type: Type.Optional(
      Type.Union([
        Type.Literal('none'),
        Type.Literal('phone_number'),
        Type.Literal('totp'),
        Type.Literal('mobile_push'),
        Type.Literal('security_key'),
        Type.Literal('fingerprint'),
      ]),
    ),
    auth_session_id_hash: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    auth_session_started_at: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    auth_type: Type.Optional(
      Type.Union([
        Type.Literal('none'),
        Type.Literal('password'),
        Type.Literal('oauth'),
        Type.Literal('email_link'),
        Type.Literal('phone_number'),
        Type.Literal('ldap'),
        Type.Literal('saml'),
      ]),
    ),
    auth_user_id_hash: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    auth_username_hash: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    completed_at: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    email: Type.Union([Type.String(), Type.Null()]),
    fields: Type.Union([Type.Array(Type.String()), Type.Null()]),
    id: Type.String(),
    ip_address: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    metadata: Type.Object({}),
    name: Type.Union([Type.String(), Type.Null()]),
    order: Type.Integer(),
    sort_order: Type.Integer(),
    state: Type.Union([Type.Literal('pending'), Type.Literal('completed')]),
    submission_id: Type.Optional(Type.String()),
    user_agent: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    viewed_at: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'submission_data_request' },
)

export type SubmissionDataRequest = Static<typeof SubmissionDataRequestSchema>

export const SubmissionSchema = Type.Object(
  {
    actions: Type.Optional(Type.Array(SubmissionActionSchema)),
    batch_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    data: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
    data_requests: Type.Optional(Type.Array(SubmissionDataRequestSchema)),
    download_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    editable: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    expired: Type.Boolean(),
    expires_at: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.String(),
    metadata: Type.Optional(Type.Object({})),
    pdf_hash: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    permanent_download_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    processed_at: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    referrer: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    source: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    state: Type.Union([
      Type.Literal('pending'),
      Type.Literal('processed'),
      Type.Literal('invalid_data'),
      Type.Literal('error'),
      Type.Literal('image_download_failed'),
      Type.Literal('image_processing_failed'),
      Type.Literal('waiting_for_data_requests'),
      Type.Literal('syntax_error'),
      Type.Literal('account_suspended'),
      Type.Literal('license_revoked'),
      Type.Literal('accidental'),
    ]),
    template_id: Type.Optional(Type.String()),
    test: Type.Boolean(),
    truncated_text: Type.Optional(Type.Object({})),
  },
  { ref: 'submission' },
)

export type Submission = Static<typeof SubmissionSchema>

export const ApiTokenBasicSecurityScheme = {
  description: 'Username: API Token ID, Password: API Token Secret',
  scheme: 'basic',
  type: 'http',
}
