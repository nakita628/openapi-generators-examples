import { Hono } from 'hono'
import {
  getActionCancelCapacityReservationFleetsHandler,
  postActionCancelCapacityReservationFleetsHandler,
} from '../routes'

export const actionCancelCapacityReservationFleetsHandler = new Hono()
  .get(
    '/#Action=CancelCapacityReservationFleets',
    getActionCancelCapacityReservationFleetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CancelCapacityReservationFleets',
    postActionCancelCapacityReservationFleetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
