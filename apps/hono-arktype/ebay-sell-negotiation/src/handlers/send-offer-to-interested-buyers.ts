import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateOffersRequestSchema } from '../components'

export const sendOfferToInterestedBuyersHandler = new Hono().post(
  '/send_offer_to_interested_buyers',
  sValidator('header', type({ 'x-ebay-c-marketplace-id': 'string' })),
  sValidator('json', CreateOffersRequestSchema.describe('Send offer to eligible items request.')),
  (c) => { throw new Error('Not implemented') },
)
