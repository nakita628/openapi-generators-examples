import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const searchHandler = new Hono()
  .get('/Search', sValidator('query', z.object({ query: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/Search/BusSchedules', sValidator('query', z.object({ query: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/Search/Meta/Categories', (c) => { throw new Error('Not implemented') })
  .get('/Search/Meta/SearchProviders', (c) => { throw new Error('Not implemented') })
  .get('/Search/Meta/Sorts', (c) => { throw new Error('Not implemented') })
