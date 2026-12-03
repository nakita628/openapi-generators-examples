import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const watchprovidersHandler = new Hono()
  .get('/watchproviders/regions', (c) => { throw new Error('Not implemented') })
  .get('/watchproviders/movies', sValidator('query', type({ watchRegion: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/watchproviders/tv', sValidator('query', type({ watchRegion: 'string' })), (c) => { throw new Error('Not implemented') })
