import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const v1Handler = new Hono()
  .get('/v1/brands/:pid', sValidator('param', z.object({ pid: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/v1/brands/:pid/franchises/', sValidator('param', z.object({ pid: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/v1/episodes/:pid', sValidator('param', z.object({ pid: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/episodes/:pid/ancestors/',
    sValidator('param', z.object({ pid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/episodes/:pid/formats/', sValidator('param', z.object({ pid: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/episodes/:pid/genre_groups/',
    sValidator('param', z.object({ pid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/images/:pid', sValidator('param', z.object({ pid: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/v1/master_brands/:mbid', sValidator('param', z.object({ mbid: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/v1/promotions/:pid', sValidator('param', z.object({ pid: z.string() })), (c) => { throw new Error('Not implemented') })
