import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const tokensHandler = new Hono()
  .get(
    '/tokens/check/:tokenId/:tokenName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tokenId: Schema.String, tokenName: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/tokens/listBlocked', (c) => { throw new Error('Not implemented') })
  .get('/tokens/listGenuine', (c) => { throw new Error('Not implemented') })
  .get('/tokens/prices/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/tokens/prices/:tokenId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tokenId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
