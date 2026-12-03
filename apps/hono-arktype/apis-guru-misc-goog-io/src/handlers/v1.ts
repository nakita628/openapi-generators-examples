import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SerpDataSchema } from '../components'

export const v1Handler = new Hono()
  .get('/v1/crawl/:query', sValidator('param', type({ query: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/v1/images/:query', sValidator('param', type({ query: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/v1/news/:query', sValidator('param', type({ query: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/v1/search/:query', sValidator('param', type({ query: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/v1/serp/', sValidator('json', SerpDataSchema), (c) => { throw new Error('Not implemented') })
