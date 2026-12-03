import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CreateCollectionRequestSchema } from '../components'

export const collectionsHandler = new Hono()
  .get('/collections', (c) => { throw new Error('Not implemented') })
  .post('/collections', tbValidator('json', CreateCollectionRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/collections/:collection_name',
    tbValidator('param', Type.Object({ collection_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/:collection_name',
    tbValidator('param', Type.Object({ collection_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
