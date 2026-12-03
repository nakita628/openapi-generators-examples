import { Hono } from 'hono'
import {
  getActionModifyCapacityReservationFleetHandler,
  postActionModifyCapacityReservationFleetHandler,
} from '../routes'

export const actionModifyCapacityReservationFleetHandler = new Hono()
  .get(
    '/#Action=ModifyCapacityReservationFleet',
    getActionModifyCapacityReservationFleetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyCapacityReservationFleet',
    postActionModifyCapacityReservationFleetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
