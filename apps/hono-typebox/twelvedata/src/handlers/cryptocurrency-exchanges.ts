import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { FormatEnumSchema } from '../components'

export const cryptocurrencyExchangesHandler = new Hono().get(
  '/cryptocurrency_exchanges',
  tbValidator(
    'query',
    Type.Object({
      format: Type.Optional(FormatEnumSchema),
      delimiter: Type.Optional(Type.String({ default: ';' })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
