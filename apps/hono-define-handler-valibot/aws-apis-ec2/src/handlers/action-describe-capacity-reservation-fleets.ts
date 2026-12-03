import { Hono } from 'hono'
import {
  getActionDescribeCapacityReservationFleetsHandler,
  postActionDescribeCapacityReservationFleetsHandler,
} from '../routes'

export const actionDescribeCapacityReservationFleetsHandler = new Hono()
  .get(
    '/#Action=DescribeCapacityReservationFleets',
    getActionDescribeCapacityReservationFleetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeCapacityReservationFleets',
    postActionDescribeCapacityReservationFleetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
