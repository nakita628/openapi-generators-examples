import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { UpdateUserExtensionsBodySchema } from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.Array(Type.String())),
        login: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users',
    tbValidator('query', Type.Object({ description: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/blocks',
    tbValidator(
      'query',
      Type.Object({
        broadcaster_id: Type.String(),
        first: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        after: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/blocks',
    tbValidator(
      'query',
      Type.Object({
        target_user_id: Type.String(),
        source_context: Type.Optional(Type.Union([Type.Literal('chat'), Type.Literal('whisper')])),
        reason: Type.Optional(
          Type.Union([Type.Literal('harassment'), Type.Literal('spam'), Type.Literal('other')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/blocks',
    tbValidator('query', Type.Object({ target_user_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/extensions/list', (c) => { throw new Error('Not implemented') })
  .get(
    '/users/extensions',
    tbValidator('query', Type.Object({ user_id: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/users/extensions', tbValidator('json', UpdateUserExtensionsBodySchema), (c) => { throw new Error('Not implemented') })
