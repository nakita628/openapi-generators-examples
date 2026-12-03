import { Hono } from 'hono'
import {
  getHardwareReservationsIdHandler,
  postHardwareReservationsIdActivateHandler,
  postHardwareReservationsIdMoveHandler,
} from '../routes'

export const hardwareReservationsHandler = new Hono()
  .get(
    '/hardware-reservations/:id',
    getHardwareReservationsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/hardware-reservations/:id/activate',
    postHardwareReservationsIdActivateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/hardware-reservations/:id/move',
    postHardwareReservationsIdMoveHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
