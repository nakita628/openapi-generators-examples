import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const v1Handler = new Hono()
  .get('/v1/brands/:pid', sValidator('param', v.object({ pid: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/v1/brands/:pid/franchises/', sValidator('param', v.object({ pid: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/v1/episodes/:pid', sValidator('param', v.object({ pid: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/episodes/:pid/ancestors/',
    sValidator('param', v.object({ pid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/episodes/:pid/formats/', sValidator('param', v.object({ pid: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/episodes/:pid/genre_groups/',
    sValidator('param', v.object({ pid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/images/:pid', sValidator('param', v.object({ pid: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/v1/master_brands/:mbid', sValidator('param', v.object({ mbid: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/v1/promotions/:pid', sValidator('param', v.object({ pid: v.string() })), (c) => { throw new Error('Not implemented') })
