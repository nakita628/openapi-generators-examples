import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SubmissionDataRequestSchema } from '../components'

const t = initTRPC.create()

export const dataRequestsRouter = t.router({
  getDataRequestsDataRequestId: t.procedure
    .input(type({ data_request_id: 'string' }))
    .output(SubmissionDataRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataRequestsDataRequestId: t.procedure
    .input(
      type({
        data_request_id: 'string',
        'auth_phone_number_hash?': 'string | null',
        'auth_provider?': 'string | null',
        'auth_second_factor_type?':
          "'none' | 'phone_number' | 'totp' | 'mobile_push' | 'security_key' | 'fingerprint'",
        'auth_session_id_hash?': 'string | null',
        'auth_session_started_at?': 'string | null',
        'auth_type?':
          "'none' | 'password' | 'oauth' | 'email_link' | 'phone_number' | 'ldap' | 'saml'",
        'auth_user_id_hash?': 'string | null',
        'auth_username_hash?': 'string | null',
        'email?': 'string | null',
        'fields?': 'string[]',
        'metadata?': type({}),
        'name?': 'string | null',
        'order?': 'number.integer',
      }),
    )
    .output(
      type({
        data_request: SubmissionDataRequestSchema,
        'errors?': 'string[]',
        status: "'success' | 'error'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataRequestsDataRequestIdTokens: t.procedure
    .input(type({ data_request_id: 'string' }))
    .output(
      type({
        'errors?': 'string[]',
        status: "'success' | 'error'",
        token: type({
          data_request_url: 'string',
          expires_at: 'string',
          id: 'string',
          secret: 'string',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
