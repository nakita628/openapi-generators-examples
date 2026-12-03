import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CollectionAliasSchemaSchema } from '../components'

export const aliasesHandler = new Hono()
  .get('/aliases', (c) => { throw new Error('Not implemented') })
  .get(
    '/aliases/:aliasName',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ aliasName: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/aliases/:aliasName',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ aliasName: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CollectionAliasSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/aliases/:aliasName',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ aliasName: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
