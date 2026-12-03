import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { IndexConfigurationSchema, IndexDefinitionSchema, IndexNameSchema } from '../components'

export const indexesHandler = new Hono()
  .get('/indexes', (c) => { throw new Error('Not implemented') })
  .post('/indexes', tbValidator('json', IndexDefinitionSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/indexes/:indexName',
    tbValidator('param', Type.Object({ indexName: IndexNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexName',
    tbValidator('param', Type.Object({ indexName: IndexNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/indexes/:indexName',
    tbValidator('param', Type.Object({ indexName: IndexNameSchema })),
    tbValidator('json', IndexConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
