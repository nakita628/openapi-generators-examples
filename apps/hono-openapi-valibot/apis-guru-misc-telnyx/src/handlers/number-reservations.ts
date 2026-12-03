import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        'filter[status]': v.optional(v.string()),
        'filter[created_at][gt]': v.optional(v.string()),
        'filter[created_at][lt]': v.optional(v.string()),
        'filter[phone_numbers.phone_number]': v.optional(v.string()),
        'filter[customer_reference]': v.optional(v.string()),
        'page[number]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        'page[size]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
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
    validator('param', v.object({ number_reservation_id: v.string() })),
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
    validator('param', v.object({ number_reservation_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
