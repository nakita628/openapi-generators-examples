import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const stemmingHandler = new Hono()
  .get('/stemming/dictionaries', (c) => { throw new Error('Not implemented') })
  .get(
    '/stemming/dictionaries/:dictionaryId',
    sValidator('param', type({ dictionaryId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stemming/dictionaries/import',
    sValidator('query', type({ id: 'string' })),
    sValidator('json', type('string')),
    (c) => { throw new Error('Not implemented') },
  )
