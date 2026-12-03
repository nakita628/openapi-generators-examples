import { Hono } from 'hono'
import {
  getActionCreateCapacityReservationHandler,
  postActionCreateCapacityReservationHandler,
} from '../routes'

export const actionCreateCapacityReservationHandler = new Hono()
  .get(
    '/#Action=CreateCapacityReservation',
    getActionCreateCapacityReservationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateCapacityReservation',
    postActionCreateCapacityReservationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
