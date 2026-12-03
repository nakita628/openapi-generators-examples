import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const userHandler = new Hono()
  .get('/user', (c) => { throw new Error('Not implemented') })
  .put(
    '/user',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ),
          ),
          phone: Schema.optionalKey(Schema.String),
          password: Schema.optionalKey(Schema.String),
          nonce: Schema.optionalKey(Schema.String),
          data: Schema.optionalKey(Schema.Struct({})),
          app_metadata: Schema.optionalKey(Schema.Struct({})),
          channel: Schema.optionalKey(Schema.Literals(['sms', 'whatsapp'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/identities/authorize',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]+$/)),
          scopes: Schema.String.check(Schema.isPattern(/[^ ]+( +[^ ]+)*/)),
          redirect_to: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          code_challenge_method: Schema.optionalKey(Schema.Literals(['plain', 's256'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/identities/:identityId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ identityId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/user/oauth/grants', (c) => { throw new Error('Not implemented') })
  .delete(
    '/user/oauth/grants',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ client_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
