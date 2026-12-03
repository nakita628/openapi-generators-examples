import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const metroAreaNetworksHandler = new Hono()
  .get(
    '/metro-area-networks',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.Array(Type.String(), { examples: ['id1,id2,id3'] })),
        name: Type.Optional(Type.String()),
        metro_area: Type.Optional(Type.String()),
        service_provider: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metro-area-networks/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
