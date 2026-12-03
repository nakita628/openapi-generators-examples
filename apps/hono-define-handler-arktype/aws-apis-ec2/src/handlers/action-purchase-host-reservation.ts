import { Hono } from 'hono'
import {
  getActionPurchaseHostReservationHandler,
  postActionPurchaseHostReservationHandler,
} from '../routes'

export const actionPurchaseHostReservationHandler = new Hono()
  .get(
    '/#Action=PurchaseHostReservation',
    getActionPurchaseHostReservationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=PurchaseHostReservation',
    postActionPurchaseHostReservationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
