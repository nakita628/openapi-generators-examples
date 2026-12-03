import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const authnGcpHandler = new Hono()
  .post(
    '/authn-gcp/:account/authenticate',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
          ),
          'accept-encoding': Schema.optionalKey(Schema.Literal('base64')),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({ jwt: Schema.optionalKey(Schema.String) }).annotate({
          description: 'Google Cloud instance identity token',
          jsonSchemaExamples: [{ jwt: 'eyJhbGciOiJSUzI1NiIs......uTonCA' }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authn-gcp/:account/status',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.String }))),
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
    (c) => { throw new Error('Not implemented') },
  )
