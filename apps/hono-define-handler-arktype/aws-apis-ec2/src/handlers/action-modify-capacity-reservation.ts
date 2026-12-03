import { Hono } from 'hono'
import {
  getActionModifyCapacityReservationHandler,
  postActionModifyCapacityReservationHandler,
} from '../routes'

export const actionModifyCapacityReservationHandler = new Hono()
  .get(
    '/#Action=ModifyCapacityReservation',
    getActionModifyCapacityReservationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyCapacityReservation',
    postActionModifyCapacityReservationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
