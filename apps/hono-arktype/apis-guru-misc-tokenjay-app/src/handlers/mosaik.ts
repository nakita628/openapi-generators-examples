import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const mosaikHandler = new Hono()
  .get('/mosaik/babelfee/', (c) => { throw new Error('Not implemented') })
  .get('/mosaik/babelfee/newoffer', (c) => { throw new Error('Not implemented') })
  .post(
    '/mosaik/babelfee/newoffer/doit',
    sValidator('json', type({ '[string]': type({}) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mosaik/babelfee/newoffer/new-input',
    sValidator('json', type({ '[string]': type({}) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/mosaik/babelfee/notificationcheck', (c) => { throw new Error('Not implemented') })
  .get('/mosaik/boxconsolidation/', (c) => { throw new Error('Not implemented') })
  .get(
    '/mosaik/boxconsolidation/consolidate/:p2pkaddress',
    sValidator('param', type({ p2pkaddress: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/mosaik/tokenburn', (c) => { throw new Error('Not implemented') })
  .get('/mosaik/tokenburn/get/:uuid', sValidator('param', type({ uuid: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/mosaik/tokenburn/prepare', sValidator('json', type({ '[string]': type({}) })), (c) => { throw new Error('Not implemented') })
