import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const dataRequestsHandler = new Hono()
  .get(
    '/data_requests/:data_request_id',
    sValidator('param', v.object({ data_request_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data_requests/:data_request_id',
    sValidator('param', v.object({ data_request_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            auth_phone_number_hash: v.nullable(v.string()),
            auth_provider: v.nullable(v.string()),
            auth_second_factor_type: v.picklist([
              'none',
              'phone_number',
              'totp',
              'mobile_push',
              'security_key',
              'fingerprint',
            ]),
            auth_session_id_hash: v.nullable(v.string()),
            auth_session_started_at: v.nullable(v.string()),
            auth_type: v.picklist([
              'none',
              'password',
              'oauth',
              'email_link',
              'phone_number',
              'ldap',
              'saml',
            ]),
            auth_user_id_hash: v.nullable(v.string()),
            auth_username_hash: v.nullable(v.string()),
            email: v.nullable(v.string()),
            fields: v.array(v.string()),
            metadata: v.object({}),
            name: v.nullable(v.string()),
            order: v.pipe(v.number(), v.integer()),
          }),
        ),
        v.metadata({
          examples: [
            {
              auth_provider: 'google',
              auth_session_id_hash:
                '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92',
              auth_session_started_at: '2018-10-23 09:00:00 -0400',
              auth_type: 'oauth',
              metadata: { user_id: 123 },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data_requests/:data_request_id/tokens',
    sValidator('param', v.object({ data_request_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
