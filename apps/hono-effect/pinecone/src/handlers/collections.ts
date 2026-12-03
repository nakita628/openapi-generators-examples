import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CreateCollectionRequestSchema } from '../components'

export const collectionsHandler = new Hono()
  .get('/collections', (c) => { throw new Error('Not implemented') })
  .post(
    '/collections',
    sValidator('json', Schema.toStandardSchemaV1(CreateCollectionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ collection_name: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/:collection_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ collection_name: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
