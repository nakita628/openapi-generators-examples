import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const quickConnectHandler = new Hono()
  .post(
    '/QuickConnect/Authorize',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String,
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/QuickConnect/Connect',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ secret: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/QuickConnect/Enabled', (c) => { throw new Error('Not implemented') })
  .post('/QuickConnect/Initiate', (c) => { throw new Error('Not implemented') })
