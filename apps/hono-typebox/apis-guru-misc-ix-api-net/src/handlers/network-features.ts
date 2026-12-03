import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const networkFeaturesHandler = new Hono()
  .get(
    '/network-features',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.Array(Type.String(), { examples: ['id1,id2,id3'] })),
        type: Type.Optional(Type.Literal('route_server')),
        required: Type.Optional(Type.String()),
        network_service: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/network-features/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
