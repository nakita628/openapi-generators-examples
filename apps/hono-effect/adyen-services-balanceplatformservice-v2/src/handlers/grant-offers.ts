import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const grantOffersHandler = new Hono()
  .get(
    '/grantOffers',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ accountHolderId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/grantOffers/:grantOfferId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ grantOfferId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
