import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const concurrencyGroupsHandler = new Hono()
  .get('/concurrency_groups/list', (c) => { throw new Error('Not implemented') })
  .delete(
    '/concurrency_groups/prune/:concurrency_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ concurrency_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/concurrency_groups/:id/key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/concurrency_groups/:id/key_status',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
