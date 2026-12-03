import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const metroAreasHandler = new Hono()
  .get(
    '/metro-areas',
    tbValidator(
      'query',
      Type.Object({ id: Type.Optional(Type.Array(Type.String(), { examples: ['id1,id2,id3'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metro-areas/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
