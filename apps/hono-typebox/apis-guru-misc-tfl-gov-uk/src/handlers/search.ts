import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const searchHandler = new Hono()
  .get('/Search', tbValidator('query', Type.Object({ query: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/Search/BusSchedules',
    tbValidator('query', Type.Object({ query: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Search/Meta/Categories', (c) => { throw new Error('Not implemented') })
  .get('/Search/Meta/SearchProviders', (c) => { throw new Error('Not implemented') })
  .get('/Search/Meta/Sorts', (c) => { throw new Error('Not implemented') })
