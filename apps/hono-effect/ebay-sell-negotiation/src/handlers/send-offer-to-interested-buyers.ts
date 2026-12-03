import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CreateOffersRequestSchema } from '../components'

export const sendOfferToInterestedBuyersHandler = new Hono().post(
  '/send_offer_to_interested_buyers',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ 'x-ebay-c-marketplace-id': Schema.String })),
  ),
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      CreateOffersRequestSchema.annotate({ description: 'Send offer to eligible items request.' }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
