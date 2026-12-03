import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const v1Handler = new Hono()
  .get('/v1/brands/:pid', sValidator('param', type({ pid: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/v1/brands/:pid/franchises/', sValidator('param', type({ pid: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/v1/episodes/:pid', sValidator('param', type({ pid: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/v1/episodes/:pid/ancestors/', sValidator('param', type({ pid: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/v1/episodes/:pid/formats/', sValidator('param', type({ pid: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/v1/episodes/:pid/genre_groups/', sValidator('param', type({ pid: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/v1/images/:pid', sValidator('param', type({ pid: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/v1/master_brands/:mbid', sValidator('param', type({ mbid: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/v1/promotions/:pid', sValidator('param', type({ pid: 'string' })), (c) => { throw new Error('Not implemented') })
