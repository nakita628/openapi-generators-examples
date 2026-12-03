import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const mosaikHandler = new Hono()
  .get('/mosaik/babelfee/', (c) => { throw new Error('Not implemented') })
  .get('/mosaik/babelfee/newoffer', (c) => { throw new Error('Not implemented') })
  .post(
    '/mosaik/babelfee/newoffer/doit',
    sValidator('json', z.record(z.string(), z.object({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mosaik/babelfee/newoffer/new-input',
    sValidator('json', z.record(z.string(), z.object({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/mosaik/babelfee/notificationcheck', (c) => { throw new Error('Not implemented') })
  .get('/mosaik/boxconsolidation/', (c) => { throw new Error('Not implemented') })
  .get(
    '/mosaik/boxconsolidation/consolidate/:p2pkaddress',
    sValidator('param', z.object({ p2pkaddress: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/mosaik/tokenburn', (c) => { throw new Error('Not implemented') })
  .get(
    '/mosaik/tokenburn/get/:uuid',
    sValidator('param', z.object({ uuid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mosaik/tokenburn/prepare',
    sValidator('json', z.record(z.string(), z.object({}))),
    (c) => { throw new Error('Not implemented') },
  )
