import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const portsHandler = new Hono()
  .get(
    '/ports',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.Array(Type.String(), { examples: ['id1,id2,id3'] })),
        state: Type.Optional(Type.String()),
        state__is_not: Type.Optional(Type.String()),
        media_type: Type.Optional(Type.String()),
        pop: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        external_ref: Type.Optional(Type.String()),
        device: Type.Optional(Type.String()),
        speed: Type.Optional(Type.String()),
        connection: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ports/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
