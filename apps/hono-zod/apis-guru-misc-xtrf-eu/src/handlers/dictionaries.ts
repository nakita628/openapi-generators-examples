import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CurrencyHistoryDTOSchema } from '../components'

export const dictionariesHandler = new Hono()
  .get('/dictionaries/active', (c) => { throw new Error('Not implemented') })
  .get('/dictionaries/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/dictionaries/currency/:isoCode/exchangeRate',
    sValidator('param', z.object({ isoCode: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dictionaries/currency/:isoCode/exchangeRate',
    sValidator('param', z.object({ isoCode: z.string() })),
    sValidator('json', CurrencyHistoryDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dictionaries/:type/active',
    sValidator('param', z.object({ type: z.string() })),
    sValidator('query', z.object({ nameEquals: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dictionaries/:type/all',
    sValidator('param', z.object({ type: z.string() })),
    sValidator('query', z.object({ nameEquals: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dictionaries/:type/:id',
    sValidator('param', z.object({ type: z.string(), id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
