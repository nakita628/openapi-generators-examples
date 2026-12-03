import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreateCollectionRequestSchema } from '../components'

export const collectionsHandler = new Hono()
  .get('/collections', (c) => { throw new Error('Not implemented') })
  .post('/collections', sValidator('json', CreateCollectionRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/collections/:collection_name',
    sValidator('param', v.object({ collection_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/:collection_name',
    sValidator('param', v.object({ collection_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
