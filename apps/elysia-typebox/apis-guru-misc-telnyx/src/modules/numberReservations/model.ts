import { t, type UnwrapSchema } from 'elysia'
import { NumberReservationSchema, PaginationMetaSchema } from '../../components/schemas'

export const NumberReservationsModel = {
  listNumberReservationsQuery: t.Object({
    'filter[status]': t.Optional(t.String()),
    'filter[created_at][gt]': t.Optional(t.String()),
    'filter[created_at][lt]': t.Optional(t.String()),
    'filter[phone_numbers.phone_number]': t.Optional(t.String()),
    'filter[customer_reference]': t.Optional(t.String()),
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
  }),
  listNumberReservationsResponse200: t.Object(
    { data: t.Optional(t.Array(NumberReservationSchema)), meta: t.Optional(PaginationMetaSchema) },
    { title: 'List Number Reservations Response' },
  ),
  createNumberReservationResponse200: t.Object(
    { data: t.Optional(NumberReservationSchema) },
    { title: 'Number Reservation Response' },
  ),
  retrieveNumberReservationParams: t.Object({ number_reservation_id: t.String() }),
  retrieveNumberReservationResponse200: t.Object(
    { data: t.Optional(NumberReservationSchema) },
    { title: 'Number Reservation Response' },
  ),
  extendNumberReservationExpiryTimeParams: t.Object({ number_reservation_id: t.String() }),
  extendNumberReservationExpiryTimeResponse200: t.Object(
    { data: t.Optional(NumberReservationSchema) },
    { title: 'Number Reservation Response' },
  ),
} as const

export type NumberReservationsModel = {
  [k in keyof typeof NumberReservationsModel]: UnwrapSchema<(typeof NumberReservationsModel)[k]>
}
