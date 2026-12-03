import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const marketdataHandler = new Hono()
  .get('/marketdata/exchange_components', (c) => { throw new Error('Not implemented') })
  .get(
    '/marketdata/snapshot',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            conid: Schema.optionalKey(
              Schema.Number.annotate({
                description:
                  'The internal IB identifier for the trading product specified as an integer.',
              }),
            ),
            currency: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The currency in which the given pair trades.',
              }),
            ),
            exchange: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The exchange on which the trading product is listed (required for type=STK).',
              }),
            ),
            symbol: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The symbol that identifies the trading product.',
              }),
            ),
            type: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The instrument type of the contract (CASH).',
              }),
            ),
          }),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
