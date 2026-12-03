import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const searchHandler = new Hono()
  .get('/Search', sValidator('query', v.object({ query: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/Search/BusSchedules', sValidator('query', v.object({ query: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/Search/Meta/Categories', (c) => { throw new Error('Not implemented') })
  .get('/Search/Meta/SearchProviders', (c) => { throw new Error('Not implemented') })
  .get('/Search/Meta/Sorts', (c) => { throw new Error('Not implemented') })
