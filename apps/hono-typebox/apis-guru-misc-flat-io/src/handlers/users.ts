import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const usersHandler = new Hono()
  .get('/users/:user', tbValidator('param', Type.Object({ user: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/users/:user/likes',
    tbValidator('param', Type.Object({ user: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        ids: Type.Optional(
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
    '/users/:user/scores',
    tbValidator('param', Type.Object({ user: Type.String() })),
    tbValidator('query', Type.Object({ parent: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
