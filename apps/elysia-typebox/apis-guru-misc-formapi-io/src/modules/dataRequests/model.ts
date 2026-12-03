import { t, type UnwrapSchema } from 'elysia'
import { SubmissionDataRequestSchema } from '../../components/schemas'

export const DataRequestsModel = {
  getDataRequestParams: t.Object({ data_request_id: t.String() }),
  updateDataRequestParams: t.Object({ data_request_id: t.String() }),
  updateDataRequestBody: t.Object(
    {
      auth_phone_number_hash: t.Optional(t.Union([t.String(), t.Null()])),
      auth_provider: t.Optional(t.Union([t.String(), t.Null()])),
      auth_second_factor_type: t.Optional(
        t.UnionEnum(
          ['none', 'phone_number', 'totp', 'mobile_push', 'security_key', 'fingerprint'],
          { default: undefined },
        ),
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
      email: t.Optional(t.Union([t.String(), t.Null()])),
      fields: t.Optional(t.Array(t.String())),
      metadata: t.Optional(t.Object({})),
      name: t.Optional(t.Union([t.String(), t.Null()])),
      order: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    },
    {
      example: {
        auth_provider: 'google',
        auth_session_id_hash: '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92',
        auth_session_started_at: '2018-10-23 09:00:00 -0400',
        auth_type: 'oauth',
        metadata: { user_id: 123 },
      },
      title: 'update_submission_data_request_data',
    },
  ),
  updateDataRequestResponse200: t.Object(
    {
      data_request: SubmissionDataRequestSchema,
      errors: t.Optional(t.Array(t.String())),
      status: t.UnionEnum(['success', 'error'], { default: undefined }),
    },
    { title: 'update_data_request_response' },
  ),
  createDataRequestTokenParams: t.Object({ data_request_id: t.String() }),
  createDataRequestTokenResponse201: t.Object(
    {
      errors: t.Optional(t.Array(t.String())),
      status: t.UnionEnum(['success', 'error'], { default: undefined }),
      token: t.Object({
        data_request_url: t.String(),
        expires_at: t.String(),
        id: t.String(),
        secret: t.String(),
      }),
    },
    { title: 'create_submission_data_request_token_response' },
  ),
} as const

export type DataRequestsModel = {
  [k in keyof typeof DataRequestsModel]: UnwrapSchema<(typeof DataRequestsModel)[k]>
}
