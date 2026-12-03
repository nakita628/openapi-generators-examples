import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { HookSchema } from '../components'

export const hooksHandler = new Hono()
  .get(
    '/hooks',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String,
          form_id: Schema.optionalKey(Schema.String),
          event: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hooks',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(HookSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hooks/:hook_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ hook_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/hooks/:hook_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ hook_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(HookSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/hooks/:hook_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ hook_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hooks/:hook_id/enable',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ hook_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hooks/types',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
