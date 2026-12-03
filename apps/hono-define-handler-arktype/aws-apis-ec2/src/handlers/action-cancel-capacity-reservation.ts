import { Hono } from 'hono'
import {
  getActionCancelCapacityReservationHandler,
  postActionCancelCapacityReservationHandler,
} from '../routes'

export const actionCancelCapacityReservationHandler = new Hono()
  .get(
    '/#Action=CancelCapacityReservation',
    getActionCancelCapacityReservationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CancelCapacityReservation',
    postActionCancelCapacityReservationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
