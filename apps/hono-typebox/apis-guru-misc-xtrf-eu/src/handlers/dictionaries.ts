import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { CurrencyHistoryDTOSchema } from '../components'

export const dictionariesHandler = new Hono()
  .get('/dictionaries/active', (c) => { throw new Error('Not implemented') })
  .get('/dictionaries/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/dictionaries/currency/:isoCode/exchangeRate',
    tbValidator('param', Type.Object({ isoCode: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dictionaries/currency/:isoCode/exchangeRate',
    tbValidator('param', Type.Object({ isoCode: Type.String() })),
    tbValidator('json', CurrencyHistoryDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dictionaries/:type/active',
    tbValidator('param', Type.Object({ type: Type.String() })),
    tbValidator('query', Type.Object({ nameEquals: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dictionaries/:type/all',
    tbValidator('param', Type.Object({ type: Type.String() })),
    tbValidator('query', Type.Object({ nameEquals: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dictionaries/:type/:id',
    tbValidator(
      'param',
      Type.Object({
        type: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
