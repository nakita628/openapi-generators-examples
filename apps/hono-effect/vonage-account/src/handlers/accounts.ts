import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CreateSecretRequestSchema } from '../components'

export const accountsHandler = new Hono()
  .get(
    '/accounts/:api_key/secrets',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ api_key: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:api_key/secrets',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ api_key: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CreateSecretRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:api_key/secrets/:secret_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ api_key: Schema.String, secret_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:api_key/secrets/:secret_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ api_key: Schema.String, secret_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
