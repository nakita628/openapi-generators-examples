import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SerpDataSchema } from '../components'

export const v1Handler = new Hono()
  .get('/v1/crawl/:query', sValidator('param', z.object({ query: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/v1/images/:query', sValidator('param', z.object({ query: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/v1/news/:query', sValidator('param', z.object({ query: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/v1/search/:query', sValidator('param', z.object({ query: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/v1/serp/', sValidator('json', SerpDataSchema), (c) => { throw new Error('Not implemented') })
