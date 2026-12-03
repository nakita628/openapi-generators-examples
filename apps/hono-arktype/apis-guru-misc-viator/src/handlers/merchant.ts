import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const merchantHandler = new Hono().post(
  '/merchant/cancellation',
  sValidator('header', type({ 'accept-language': 'string' })),
  sValidator(
    'json',
    type({
      'cancelItems?': type(
        type({
          'cancelCode?': type('string').describe(
            '**cancellation code** that describes the reason for the cancellation\n- see: [Suggested cancellation codes](#suggested-cancellation-codes)\n',
          ),
          'cancelDescription?': type('string').describe(
            '**natural-language description** of the reason for cancellation (a reason must be provided if `cancelCode` is `62` or `66`)',
          ),
          'distributorItemRef?': type('string').describe(
            '**alphanumeric reference code** of the distributor item',
          ),
          'itemId?': type('number.integer').describe(
            '**numeric identifier** of item to cancel in itinerary',
          ),
        }),
      )
        .array()
        .describe('**array** of objects detailing itinerary items to cancel'),
      'distributorRef?': type('string').describe(
        '**itinerary reference identifier** (partner defined) for the booking to cancel',
      ),
      'itineraryId?': type('number.integer').describe('**numeric identifier** for the itinerary'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
