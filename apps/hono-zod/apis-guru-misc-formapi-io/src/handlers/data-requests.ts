import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const dataRequestsHandler = new Hono()
  .get(
    '/data_requests/:data_request_id',
    sValidator('param', z.object({ data_request_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data_requests/:data_request_id',
    sValidator('param', z.object({ data_request_id: z.string() })),
    sValidator(
      'json',
      z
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
          email: z.string().nullable().exactOptional(),
          fields: z.array(z.string()).exactOptional(),
          metadata: z.object({}).exactOptional(),
          name: z.string().nullable().exactOptional(),
          order: z.int().exactOptional(),
        })
        .meta({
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data_requests/:data_request_id/tokens',
    sValidator('param', z.object({ data_request_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
