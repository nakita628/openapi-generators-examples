import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const indexerHandler = new Hono()
  .delete(
    '/indexer/delete/:idx_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ idx_name: Schema.Literals(['JobIndex', 'ServiceLogIndex']) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/indexer/storage', (c) => { throw new Error('Not implemented') })
  .get('/indexer/status', (c) => { throw new Error('Not implemented') })
