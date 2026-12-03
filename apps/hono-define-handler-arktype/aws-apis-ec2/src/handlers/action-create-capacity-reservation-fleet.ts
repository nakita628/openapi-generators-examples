import { Hono } from 'hono'
import {
  getActionCreateCapacityReservationFleetHandler,
  postActionCreateCapacityReservationFleetHandler,
} from '../routes'

export const actionCreateCapacityReservationFleetHandler = new Hono()
  .get(
    '/#Action=CreateCapacityReservationFleet',
    getActionCreateCapacityReservationFleetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateCapacityReservationFleet',
    postActionCreateCapacityReservationFleetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
