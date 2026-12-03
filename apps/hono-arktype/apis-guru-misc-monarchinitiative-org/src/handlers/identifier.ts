import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const identifierHandler = new Hono()
  .get(
    '/identifier/mapper/:source/:target/',
    sValidator('param', type({ source: 'string', target: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/identifier/prefixes/', (c) => { throw new Error('Not implemented') })
  .get(
    '/identifier/prefixes/contract/:uri',
    sValidator('param', type({ uri: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/identifier/prefixes/expand/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
