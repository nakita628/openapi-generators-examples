import { Hono } from 'hono'
import {
  getActionDescribeHostReservationOfferingsHandler,
  postActionDescribeHostReservationOfferingsHandler,
} from '../routes'

export const actionDescribeHostReservationOfferingsHandler = new Hono()
  .get(
    '/#Action=DescribeHostReservationOfferings',
    getActionDescribeHostReservationOfferingsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeHostReservationOfferings',
    postActionDescribeHostReservationOfferingsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
