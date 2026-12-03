import { Elysia } from 'elysia'
import {
  CreateNumberReservationRequestSchema,
  ErrorSchema,
  ErrorsSchema,
  NumberReservationSchema,
  PaginationMetaSchema,
  ReservedPhoneNumberSchema,
} from '../../components/schemas'
import { NumberReservationsModel } from './model'

export const numberReservations = new Elysia()
  .model({
    CreateNumberReservationRequest: CreateNumberReservationRequestSchema,
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    NumberReservation: NumberReservationSchema,
    PaginationMeta: PaginationMetaSchema,
    ReservedPhoneNumber: ReservedPhoneNumberSchema,
  })
  .get('/number_reservations', ({ query }) => { throw new Error('Not implemented') }, {
    query: NumberReservationsModel.listNumberReservationsQuery,
    response: { 200: NumberReservationsModel.listNumberReservationsResponse200, default: 'Errors' },
    detail: {
      tags: ['Number Reservations'],
      summary: 'List number reservations',
      description: 'Gets a paginated list of phone number reservations.',
      operationId: 'listNumberReservations',
    },
  })
  .post('/number_reservations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateNumberReservationRequest',
    response: {
      200: NumberReservationsModel.createNumberReservationResponse200,
      default: 'Errors',
    },
    detail: {
      tags: ['Number Reservations'],
      summary: 'Create a number reservation',
      description: 'Creates a Phone Number Reservation for multiple numbers.',
      operationId: 'createNumberReservation',
    },
  })
  .get('/number_reservations/:number_reservation_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: NumberReservationsModel.retrieveNumberReservationParams,
    response: {
      200: NumberReservationsModel.retrieveNumberReservationResponse200,
      default: 'Errors',
    },
    detail: {
      tags: ['Number Reservations'],
      summary: 'Retrieve a number reservation',
      description: 'Gets a single phone number reservation.',
      operationId: 'retrieveNumberReservation',
    },
  })
  .post('/number_reservations/:number_reservation_id/actions/extend', ({ params }) => { throw new Error('Not implemented') }, {
    params: NumberReservationsModel.extendNumberReservationExpiryTimeParams,
    response: {
      200: NumberReservationsModel.extendNumberReservationExpiryTimeResponse200,
      default: 'Errors',
    },
    detail: {
      tags: ['Number Reservations'],
      summary: 'Extend a number reservation',
      description: 'Extends reservation expiry time on all phone numbers.',
      operationId: 'extendNumberReservationExpiryTime',
    },
  })
