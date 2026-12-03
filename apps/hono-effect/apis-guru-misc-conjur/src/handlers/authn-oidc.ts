import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AccountNameSchema } from '../components'

export const authnOidcHandler = new Hono().post(
  '/authn-oidc/:service_id/:account/authenticate',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({ service_id: Schema.String, account: AccountNameSchema }),
    ),
  ),
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-request-id': Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
        ),
      }),
    ),
  ),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({ id_token: Schema.optionalKey(Schema.String) }).annotate({
        description: 'OpenID Connect ID token',
        jsonSchemaExamples: [{ id_token: 'eyJhbGciOiJSUzI1NiIs......uTonCA' }],
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
