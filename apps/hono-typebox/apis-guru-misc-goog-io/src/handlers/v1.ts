import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { SerpDataSchema } from '../components'

export const v1Handler = new Hono()
  .get('/v1/crawl/:query', tbValidator('param', Type.Object({ query: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get('/v1/images/:query', tbValidator('param', Type.Object({ query: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get('/v1/news/:query', tbValidator('param', Type.Object({ query: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get('/v1/search/:query', tbValidator('param', Type.Object({ query: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post('/v1/serp/', tbValidator('json', SerpDataSchema), (c) => { throw new Error('Not implemented') })
