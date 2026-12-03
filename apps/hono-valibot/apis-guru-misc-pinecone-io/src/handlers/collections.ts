import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CollectionDefinitionSchema, CollectionNameSchema } from '../components'

export const collectionsHandler = new Hono()
  .get('/collections', (c) => { throw new Error('Not implemented') })
  .post('/collections', sValidator('json', CollectionDefinitionSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/collections/:collectionName',
    sValidator('param', v.object({ collectionName: CollectionNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/:collectionName',
    sValidator('param', v.object({ collectionName: CollectionNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
