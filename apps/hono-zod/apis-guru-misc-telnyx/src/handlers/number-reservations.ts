import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateNumberReservationRequestSchema } from '../components'

export const numberReservationsHandler = new Hono()
  .get(
    '/number_reservations',
    sValidator(
      'query',
      z.object({
        'filter[status]': z.string().exactOptional(),
        'filter[created_at][gt]': z.string().exactOptional(),
        'filter[created_at][lt]': z.string().exactOptional(),
        'filter[phone_numbers.phone_number]': z.string().exactOptional(),
        'filter[customer_reference]': z.string().exactOptional(),
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/number_reservations', sValidator('json', CreateNumberReservationRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/number_reservations/:number_reservation_id',
    sValidator('param', z.object({ number_reservation_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/number_reservations/:number_reservation_id/actions/extend',
    sValidator('param', z.object({ number_reservation_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
