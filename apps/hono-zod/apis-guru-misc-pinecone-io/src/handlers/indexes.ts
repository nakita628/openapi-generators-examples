import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { IndexConfigurationSchema, IndexDefinitionSchema, IndexNameSchema } from '../components'

export const indexesHandler = new Hono()
  .get('/indexes', (c) => { throw new Error('Not implemented') })
  .post('/indexes', sValidator('json', IndexDefinitionSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/indexes/:indexName',
    sValidator('param', z.object({ indexName: IndexNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexName',
    sValidator('param', z.object({ indexName: IndexNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/indexes/:indexName',
    sValidator('param', z.object({ indexName: IndexNameSchema })),
    sValidator('json', IndexConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
