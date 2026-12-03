import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CollectionAliasSchemaSchema } from '../components'

export const aliasesHandler = new Hono()
  .get('/aliases', (c) => { throw new Error('Not implemented') })
  .get('/aliases/:aliasName', sValidator('param', type({ aliasName: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/aliases/:aliasName',
    sValidator('param', type({ aliasName: 'string' })),
    sValidator('json', CollectionAliasSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/aliases/:aliasName', sValidator('param', type({ aliasName: 'string' })), (c) => { throw new Error('Not implemented') })
