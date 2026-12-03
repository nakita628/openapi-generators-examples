import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const secdefHandler = new Hono().get(
  '/secdef',
  tbValidator(
    'json',
    Type.Object({
      conid: Type.Optional(
        Type.Number({
          description:
            'The internal IB identifier for the trading product specified as an integer.',
        }),
      ),
      currency: Type.Optional(
        Type.String({ description: 'The currency in which the given pair trades.' }),
      ),
      exchange: Type.Optional(
        Type.String({
          description:
            'The exchange on which the trading product is listed (required for type=STK).',
        }),
      ),
      symbol: Type.Optional(
        Type.String({ description: 'The symbol that identifies the trading product.' }),
      ),
      type: Type.Optional(
        Type.String({ description: 'The instrument type of the contract (CASH).' }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
