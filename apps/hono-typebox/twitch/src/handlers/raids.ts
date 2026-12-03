import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const raidsHandler = new Hono()
  .post(
    '/raids',
    tbValidator(
      'query',
      Type.Object({
        from_broadcaster_id: Type.Optional(Type.String()),
        to_broadcaster_id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/raids', tbValidator('query', Type.Object({ broadcaster_id: Type.String() })), (c) => { throw new Error('Not implemented') })
