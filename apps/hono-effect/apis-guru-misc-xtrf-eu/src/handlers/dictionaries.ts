import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CurrencyHistoryDTOSchema } from '../components'

export const dictionariesHandler = new Hono()
  .get('/dictionaries/active', (c) => { throw new Error('Not implemented') })
  .get('/dictionaries/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/dictionaries/currency/:isoCode/exchangeRate',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ isoCode: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dictionaries/currency/:isoCode/exchangeRate',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ isoCode: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CurrencyHistoryDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dictionaries/:type/active',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ nameEquals: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dictionaries/:type/all',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ nameEquals: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dictionaries/:type/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.String,
          id: Schema.BigIntFromString.check(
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
