import { Hono } from 'hono'
import {
  getActionGetCapacityReservationUsageHandler,
  postActionGetCapacityReservationUsageHandler,
} from '../routes'

export const actionGetCapacityReservationUsageHandler = new Hono()
  .get(
    '/#Action=GetCapacityReservationUsage',
    getActionGetCapacityReservationUsageHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetCapacityReservationUsage',
    postActionGetCapacityReservationUsageHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
