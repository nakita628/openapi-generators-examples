import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { CreateNumberReservationRequestSchema } from '../components'

export const numberReservationsHandler = new Hono()
  .get(
    '/number_reservations',
    tbValidator(
      'query',
      Type.Object({
        'filter[status]': Type.Optional(Type.String()),
        'filter[created_at][gt]': Type.Optional(Type.String()),
        'filter[created_at][lt]': Type.Optional(Type.String()),
        'filter[phone_numbers.phone_number]': Type.Optional(Type.String()),
        'filter[customer_reference]': Type.Optional(Type.String()),
        'page[number]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'page[size]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/number_reservations',
    tbValidator('json', CreateNumberReservationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/number_reservations/:number_reservation_id',
    tbValidator('param', Type.Object({ number_reservation_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/number_reservations/:number_reservation_id/actions/extend',
    tbValidator('param', Type.Object({ number_reservation_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
