import { Hono } from 'hono'
import {
  getActionDescribeCapacityReservationsHandler,
  postActionDescribeCapacityReservationsHandler,
} from '../routes'

export const actionDescribeCapacityReservationsHandler = new Hono()
  .get(
    '/#Action=DescribeCapacityReservations',
    getActionDescribeCapacityReservationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeCapacityReservations',
    postActionDescribeCapacityReservationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
