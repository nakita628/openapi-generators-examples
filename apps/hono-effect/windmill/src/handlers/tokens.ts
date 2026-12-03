import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const tokensHandler = new Hono()
  .get('/tokens/list/scopes', (c) => { throw new Error('Not implemented') })
  .get(
    '/tokens/introspect',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.optionalKey(Schema.String),
          path: Schema.optionalKey(Schema.String),
          method: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tokens/admin_reliance',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_ids: Schema.optionalKey(Schema.Array(Schema.String)),
          scopes: Schema.optionalKey(Schema.Array(Schema.String)),
          read_only: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
