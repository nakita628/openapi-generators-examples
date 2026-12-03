import { Hono } from 'hono'
import {
  getActionDescribeHostReservationsHandler,
  postActionDescribeHostReservationsHandler,
} from '../routes'

export const actionDescribeHostReservationsHandler = new Hono()
  .get(
    '/#Action=DescribeHostReservations',
    getActionDescribeHostReservationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeHostReservations',
    postActionDescribeHostReservationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
