import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CreateOffersRequestSchema } from '../components'

export const sendOfferToInterestedBuyersHandler = new Hono().post(
  '/send_offer_to_interested_buyers',
  tbValidator('header', Type.Object({ 'x-ebay-c-marketplace-id': Type.String() })),
  tbValidator('json', CreateOffersRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
