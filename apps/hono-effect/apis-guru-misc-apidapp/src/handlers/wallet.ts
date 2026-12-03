import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const walletHandler = new Hono()
  .get('/wallet', (c) => { throw new Error('Not implemented') })
  .post('/wallet', (c) => { throw new Error('Not implemented') })
  .options('/wallet', (c) => { throw new Error('Not implemented') })
  .get('/wallet/account', (c) => { throw new Error('Not implemented') })
  .post('/wallet/account', (c) => { throw new Error('Not implemented') })
  .options('/wallet/account', (c) => { throw new Error('Not implemented') })
  .get(
    '/wallet/account/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/wallet/account/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wallet/account/:id/contract',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wallet/account/:id/erc20',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wallet/account/:id/pay',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/wallet/account/:id/pay',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
