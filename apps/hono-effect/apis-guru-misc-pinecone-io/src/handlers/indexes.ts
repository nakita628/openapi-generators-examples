import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { IndexConfigurationSchema, IndexDefinitionSchema, IndexNameSchema } from '../components'

export const indexesHandler = new Hono()
  .get('/indexes', (c) => { throw new Error('Not implemented') })
  .post('/indexes', sValidator('json', Schema.toStandardSchemaV1(IndexDefinitionSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/indexes/:indexName',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexName: IndexNameSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexName',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexName: IndexNameSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/indexes/:indexName',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexName: IndexNameSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(IndexConfigurationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
