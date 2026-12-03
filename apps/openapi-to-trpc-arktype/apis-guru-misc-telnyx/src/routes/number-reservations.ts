import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateNumberReservationRequestSchema,
  NumberReservationSchema,
  PaginationMetaSchema,
} from '../components'

const t = initTRPC.create()

export const numberReservationsRouter = t.router({
  getNumberReservations: t.procedure
    .input(
      type({
        'filter[status]?': 'string',
        'filter[created_at][gt]?': 'string',
        'filter[created_at][lt]?': 'string',
        'filter[phone_numbers.phone_number]?': 'string',
        'filter[customer_reference]?': 'string',
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(type({ 'data?': type(NumberReservationSchema).array(), 'meta?': PaginationMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNumberReservations: t.procedure
    .input(CreateNumberReservationRequestSchema)
    .output(type({ 'data?': NumberReservationSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumberReservationsNumberReservationId: t.procedure
    .input(type({ number_reservation_id: 'string' }))
    .output(type({ 'data?': NumberReservationSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNumberReservationsNumberReservationIdActionsExtend: t.procedure
    .input(type({ number_reservation_id: 'string' }))
    .output(type({ 'data?': NumberReservationSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
