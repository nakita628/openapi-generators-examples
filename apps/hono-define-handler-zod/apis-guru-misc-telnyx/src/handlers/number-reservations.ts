import { Hono } from 'hono'
import {
  getNumberReservationsHandler,
  postNumberReservationsHandler,
  getNumberReservationsNumberReservationIdHandler,
  postNumberReservationsNumberReservationIdActionsExtendHandler,
} from '../routes'

export const numberReservationsHandler = new Hono()
  .get(
    '/number_reservations',
    getNumberReservationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/number_reservations',
    postNumberReservationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/number_reservations/:number_reservation_id',
    getNumberReservationsNumberReservationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/number_reservations/:number_reservation_id/actions/extend',
    postNumberReservationsNumberReservationIdActionsExtendHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
