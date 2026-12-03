import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CollectionAliasSchemaSchema } from '../components'

export const aliasesHandler = new Hono()
  .get('/aliases', (c) => { throw new Error('Not implemented') })
  .get(
    '/aliases/:aliasName',
    tbValidator('param', Type.Object({ aliasName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/aliases/:aliasName',
    tbValidator('param', Type.Object({ aliasName: Type.String() })),
    tbValidator('json', CollectionAliasSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/aliases/:aliasName',
    tbValidator('param', Type.Object({ aliasName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
