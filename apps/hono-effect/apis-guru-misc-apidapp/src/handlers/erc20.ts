import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const erc20Handler = new Hono()
  .get('/erc20', (c) => { throw new Error('Not implemented') })
  .post('/erc20', (c) => { throw new Error('Not implemented') })
  .options('/erc20', (c) => { throw new Error('Not implemented') })
  .get(
    '/erc20/:address',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/erc20/:address',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/erc20/:address',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
