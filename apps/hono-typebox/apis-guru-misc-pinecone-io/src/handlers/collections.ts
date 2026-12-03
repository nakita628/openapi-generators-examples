import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CollectionDefinitionSchema, CollectionNameSchema } from '../components'

export const collectionsHandler = new Hono()
  .get('/collections', (c) => { throw new Error('Not implemented') })
  .post('/collections', tbValidator('json', CollectionDefinitionSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/collections/:collectionName',
    tbValidator('param', Type.Object({ collectionName: CollectionNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/:collectionName',
    tbValidator('param', Type.Object({ collectionName: CollectionNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
