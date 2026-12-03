import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  ActivateHardwareReservationRequestSchema,
  MoveHardwareReservationRequestSchema,
} from '../components'

export const hardwareReservationsHandler = new Hono()
  .get(
    '/hardware-reservations/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'exclude?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hardware-reservations/:id/activate',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'exclude?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('json', ActivateHardwareReservationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hardware-reservations/:id/move',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'exclude?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('json', MoveHardwareReservationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
