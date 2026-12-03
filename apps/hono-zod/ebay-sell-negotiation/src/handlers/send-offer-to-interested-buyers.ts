import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateOffersRequestSchema } from '../components'

export const sendOfferToInterestedBuyersHandler = new Hono().post(
  '/send_offer_to_interested_buyers',
  sValidator('header', z.object({ 'x-ebay-c-marketplace-id': z.string() })),
  sValidator(
    'json',
    CreateOffersRequestSchema.meta({ description: 'Send offer to eligible items request.' }),
  ),
  (c) => { throw new Error('Not implemented') },
)
