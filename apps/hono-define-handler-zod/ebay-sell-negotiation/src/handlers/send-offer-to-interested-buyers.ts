import { Hono } from 'hono'
import { postSendOfferToInterestedBuyersHandler } from '../routes'

export const sendOfferToInterestedBuyersHandler = new Hono().post(
  '/send_offer_to_interested_buyers',
  postSendOfferToInterestedBuyersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
