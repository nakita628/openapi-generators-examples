import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CreateNumberReservationRequestSchema,
  GenericErrorResponseResponse,
  ListNumberReservationsResponseResponse,
  NumberReservationResponseResponse,
} from '../components'

export const numberReservationsHandler = new Hono()
  .get(
    '/number_reservations',
    describeRoute({
      description: 'Gets a paginated list of phone number reservations.',
      operationId: 'listNumberReservations',
      responses: {
        '200': ListNumberReservationsResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'List number reservations',
      tags: ['Number Reservations'],
    }),
    validator(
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
  .post(
    '/number_reservations',
    describeRoute({
      description: 'Creates a Phone Number Reservation for multiple numbers.',
      operationId: 'createNumberReservation',
      responses: {
        '200': NumberReservationResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Create a number reservation',
      tags: ['Number Reservations'],
    }),
    validator('json', CreateNumberReservationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/number_reservations/:number_reservation_id',
    describeRoute({
      description: 'Gets a single phone number reservation.',
      operationId: 'retrieveNumberReservation',
      responses: {
        '200': NumberReservationResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Retrieve a number reservation',
      tags: ['Number Reservations'],
    }),
    validator('param', z.object({ number_reservation_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/number_reservations/:number_reservation_id/actions/extend',
    describeRoute({
      description: 'Extends reservation expiry time on all phone numbers.',
      operationId: 'extendNumberReservationExpiryTime',
      responses: {
        '200': NumberReservationResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Extend a number reservation',
      tags: ['Number Reservations'],
    }),
    validator('param', z.object({ number_reservation_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
