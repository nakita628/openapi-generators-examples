import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const chargersHandler = new Hono()
  .get(
    '/chargers',
    tbValidator(
      'query',
      Type.Object({
        'field[]': Type.Optional(
          Type.Array(Type.Union([Type.Literal('chargeState'), Type.Literal('location')])),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chargers/:chargerId',
    tbValidator('param', Type.Object({ chargerId: Type.String({ minLength: 1 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chargers/:chargerId/charging',
    tbValidator('param', Type.Object({ chargerId: Type.String({ minLength: 1 }) })),
    tbValidator(
      'json',
      Type.Object({
        action: Type.Union([Type.Literal('START'), Type.Literal('STOP')], {
          description: 'Charging action to perform',
          examples: ['START'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
