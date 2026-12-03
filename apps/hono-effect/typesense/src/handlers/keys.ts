import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ApiKeySchemaSchema } from '../components'

export const keysHandler = new Hono()
  .get('/keys', (c) => { throw new Error('Not implemented') })
  .post('/keys', sValidator('json', Schema.toStandardSchemaV1(ApiKeySchemaSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/keys/:keyId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          keyId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/keys/:keyId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          keyId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
