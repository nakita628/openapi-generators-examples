import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
import { TokensWebhooksSchema } from '../components'

export const tokensHandler = new Hono()
  .get(
    '/tokens/:token',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          webhooks: Schema.optionalKey(Schema.String),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tokens/:token',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tokens/:token/member',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tokens/:token/member/:field',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String, field: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tokens/:token/webhooks',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tokens/:token/webhooks',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TokensWebhooksSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tokens/:token/webhooks',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TokensWebhooksSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tokens/:token/webhooks/:idWebhook',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String, idWebhook: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tokens/:token/webhooks/:idWebhook',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String, idWebhook: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tokens/:token/:field',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String, field: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
