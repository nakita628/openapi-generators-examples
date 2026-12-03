import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const connectionsHandler = new Hono()
  .get(
    '/connections',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.Array(Type.String(), { examples: ['id1,id2,id3'] })),
        state: Type.Optional(Type.String()),
        state__is_not: Type.Optional(Type.String()),
        mode: Type.Optional(Type.String()),
        mode__is_not: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        metro_area_network: Type.Optional(Type.String()),
        pop: Type.Optional(Type.String()),
        facility: Type.Optional(Type.String()),
        external_ref: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connections/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
