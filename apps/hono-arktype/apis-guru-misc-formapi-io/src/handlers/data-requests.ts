import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const dataRequestsHandler = new Hono()
  .get(
    '/data_requests/:data_request_id',
    sValidator('param', type({ data_request_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data_requests/:data_request_id',
    sValidator('param', type({ data_request_id: 'string' })),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data_requests/:data_request_id/tokens',
    sValidator('param', type({ data_request_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
