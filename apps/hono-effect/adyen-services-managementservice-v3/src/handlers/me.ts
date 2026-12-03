import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CreateAllowedOriginRequestSchema } from '../components'

export const meHandler = new Hono()
  .get('/me', (c) => { throw new Error('Not implemented') })
  .get('/me/allowedOrigins', (c) => { throw new Error('Not implemented') })
  .post(
    '/me/allowedOrigins',
    sValidator('json', Schema.toStandardSchemaV1(CreateAllowedOriginRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/me/allowedOrigins/:originId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ originId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/me/allowedOrigins/:originId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ originId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/me/generateClientKey', (c) => { throw new Error('Not implemented') })
