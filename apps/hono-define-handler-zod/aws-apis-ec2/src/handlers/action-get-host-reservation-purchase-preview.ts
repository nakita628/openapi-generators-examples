import { Hono } from 'hono'
import {
  getActionGetHostReservationPurchasePreviewHandler,
  postActionGetHostReservationPurchasePreviewHandler,
} from '../routes'

export const actionGetHostReservationPurchasePreviewHandler = new Hono()
  .get(
    '/#Action=GetHostReservationPurchasePreview',
    getActionGetHostReservationPurchasePreviewHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetHostReservationPurchasePreview',
    postActionGetHostReservationPurchasePreviewHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
