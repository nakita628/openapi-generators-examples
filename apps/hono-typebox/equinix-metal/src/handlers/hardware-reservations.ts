import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  ActivateHardwareReservationRequestSchema,
  MoveHardwareReservationRequestSchema,
} from '../components'

export const hardwareReservationsHandler = new Hono()
  .get(
    '/hardware-reservations/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.Array(Type.String())),
        exclude: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hardware-reservations/:id/activate',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.Array(Type.String())),
        exclude: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    tbValidator('json', ActivateHardwareReservationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hardware-reservations/:id/move',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.Array(Type.String())),
        exclude: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    tbValidator('json', MoveHardwareReservationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
