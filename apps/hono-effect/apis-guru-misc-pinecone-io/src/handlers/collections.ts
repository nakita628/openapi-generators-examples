import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CollectionDefinitionSchema, CollectionNameSchema } from '../components'

export const collectionsHandler = new Hono()
  .get('/collections', (c) => { throw new Error('Not implemented') })
  .post(
    '/collections',
    sValidator('json', Schema.toStandardSchemaV1(CollectionDefinitionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ collectionName: CollectionNameSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/:collectionName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ collectionName: CollectionNameSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
