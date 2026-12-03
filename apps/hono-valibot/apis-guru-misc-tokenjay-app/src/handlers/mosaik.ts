import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const mosaikHandler = new Hono()
  .get('/mosaik/babelfee/', (c) => { throw new Error('Not implemented') })
  .get('/mosaik/babelfee/newoffer', (c) => { throw new Error('Not implemented') })
  .post(
    '/mosaik/babelfee/newoffer/doit',
    sValidator('json', v.record(v.string(), v.object({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mosaik/babelfee/newoffer/new-input',
    sValidator('json', v.record(v.string(), v.object({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/mosaik/babelfee/notificationcheck', (c) => { throw new Error('Not implemented') })
  .get('/mosaik/boxconsolidation/', (c) => { throw new Error('Not implemented') })
  .get(
    '/mosaik/boxconsolidation/consolidate/:p2pkaddress',
    sValidator('param', v.object({ p2pkaddress: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/mosaik/tokenburn', (c) => { throw new Error('Not implemented') })
  .get(
    '/mosaik/tokenburn/get/:uuid',
    sValidator('param', v.object({ uuid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mosaik/tokenburn/prepare',
    sValidator('json', v.record(v.string(), v.object({}))),
    (c) => { throw new Error('Not implemented') },
  )
