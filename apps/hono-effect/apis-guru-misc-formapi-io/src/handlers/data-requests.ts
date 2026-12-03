import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const dataRequestsHandler = new Hono()
  .get(
    '/data_requests/:data_request_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ data_request_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data_requests/:data_request_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ data_request_id: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          auth_phone_number_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
          auth_provider: Schema.optionalKey(Schema.NullOr(Schema.String)),
          auth_second_factor_type: Schema.optionalKey(
            Schema.Literals([
              'none',
              'phone_number',
              'totp',
              'mobile_push',
              'security_key',
              'fingerprint',
            ]),
          ),
          auth_session_id_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
          auth_session_started_at: Schema.optionalKey(Schema.NullOr(Schema.String)),
          auth_type: Schema.optionalKey(
            Schema.Literals([
              'none',
              'password',
              'oauth',
              'email_link',
              'phone_number',
              'ldap',
              'saml',
            ]),
          ),
          auth_user_id_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
          auth_username_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
          email: Schema.optionalKey(Schema.NullOr(Schema.String)),
          fields: Schema.optionalKey(Schema.Array(Schema.String)),
          metadata: Schema.optionalKey(Schema.Struct({})),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          order: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ data_request_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
