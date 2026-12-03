import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const sellerStandardsProfileHandler = new Hono()
  .get('/seller_standards_profile', (c) => { throw new Error('Not implemented') })
  .get(
    '/seller_standards_profile/:program/:cycle',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ cycle: Schema.String, program: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
