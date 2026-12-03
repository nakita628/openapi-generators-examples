import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AddAddressRequestSchema, AddKeyRequestSchema, UpdateKeyRequestSchema } from '../components'

export const addressesHandler = new Hono()
  .get('/addresses', (c) => { throw new Error('Not implemented') })
  .post(
    '/addresses',
    sValidator('json', Schema.toStandardSchemaV1(AddAddressRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/addresses/:address',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/addresses/:address/keys',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/addresses/:address/keys',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AddKeyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/addresses/:address/keys/:key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String, key: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/addresses/:address/keys/:key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String, key: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateKeyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/addresses/:address/keys/:key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String, key: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
