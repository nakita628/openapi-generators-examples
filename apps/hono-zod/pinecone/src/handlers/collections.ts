import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateCollectionRequestSchema } from '../components'

export const collectionsHandler = new Hono()
  .get('/collections', (c) => { throw new Error('Not implemented') })
  .post('/collections', sValidator('json', CreateCollectionRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/collections/:collection_name',
    sValidator('param', z.object({ collection_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/:collection_name',
    sValidator('param', z.object({ collection_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
