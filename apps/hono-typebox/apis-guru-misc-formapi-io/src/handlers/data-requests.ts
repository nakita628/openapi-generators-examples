import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const dataRequestsHandler = new Hono()
  .get(
    '/data_requests/:data_request_id',
    tbValidator('param', Type.Object({ data_request_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data_requests/:data_request_id',
    tbValidator('param', Type.Object({ data_request_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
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
          email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          fields: Type.Optional(Type.Array(Type.String())),
          metadata: Type.Optional(Type.Object({})),
          name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          order: Type.Optional(Type.Integer()),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data_requests/:data_request_id/tokens',
    tbValidator('param', Type.Object({ data_request_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
