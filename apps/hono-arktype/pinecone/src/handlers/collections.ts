import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateCollectionRequestSchema } from '../components'

export const collectionsHandler = new Hono()
  .get('/collections', (c) => { throw new Error('Not implemented') })
  .post('/collections', sValidator('json', CreateCollectionRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/collections/:collection_name',
    sValidator('param', type({ collection_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/:collection_name',
    sValidator('param', type({ collection_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
