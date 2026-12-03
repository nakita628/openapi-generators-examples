import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const tokensHandler = new Hono()
  .get('/tokens/list/scopes', (c) => { throw new Error('Not implemented') })
  .get(
    '/tokens/introspect',
    tbValidator(
      'query',
      Type.Object({
        workspace: Type.Optional(Type.String()),
        path: Type.Optional(Type.String()),
        method: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tokens/admin_reliance',
    tbValidator(
      'json',
      Type.Object({
        workspace_ids: Type.Optional(Type.Array(Type.String())),
        scopes: Type.Optional(Type.Array(Type.String())),
        read_only: Type.Optional(Type.Boolean()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
