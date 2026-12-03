import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreateOffersRequestSchema } from '../components'

export const sendOfferToInterestedBuyersHandler = new Hono().post(
  '/send_offer_to_interested_buyers',
  sValidator('header', v.object({ 'x-ebay-c-marketplace-id': v.string() })),
  sValidator(
    'json',
    v.pipe(CreateOffersRequestSchema, v.description('Send offer to eligible items request.')),
  ),
  (c) => { throw new Error('Not implemented') },
)
