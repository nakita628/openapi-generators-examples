import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const holdingsHandler = new Hono()
  .get(
    '/holdings',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.optionalKey(Schema.String),
          'assetClassification.classificationType': Schema.optionalKey(Schema.String),
          classificationValue: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.String),
          providerAccountId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/holdings/assetClassificationList', (c) => { throw new Error('Not implemented') })
  .get('/holdings/holdingTypeList', (c) => { throw new Error('Not implemented') })
  .get(
    '/holdings/securities',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ holdingId: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
