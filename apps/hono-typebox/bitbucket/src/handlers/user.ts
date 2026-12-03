import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const userHandler = new Hono()
  .get('/user', (c) => { throw new Error('Not implemented') })
  .get('/user/emails', (c) => { throw new Error('Not implemented') })
  .get(
    '/user/emails/:email',
    tbValidator('param', Type.Object({ email: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/workspaces',
    tbValidator(
      'query',
      Type.Object({
        sort: Type.Optional(Type.String()),
        administrator: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/workspaces/:workspace/permission',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/workspaces/:workspace/permissions/repositories',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ q: Type.Optional(Type.String()), sort: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
