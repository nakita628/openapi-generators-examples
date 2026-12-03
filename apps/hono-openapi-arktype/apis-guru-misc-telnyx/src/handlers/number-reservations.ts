import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'filter[status]?': 'string',
        'filter[created_at][gt]?': 'string',
        'filter[created_at][lt]?': 'string',
        'filter[phone_numbers.phone_number]?': 'string',
        'filter[customer_reference]?': 'string',
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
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
    validator('param', type({ number_reservation_id: 'string' })),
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
    validator('param', type({ number_reservation_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
