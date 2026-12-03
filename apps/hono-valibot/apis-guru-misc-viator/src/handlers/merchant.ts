import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const merchantHandler = new Hono().post(
  '/merchant/cancellation',
  sValidator(
    'header',
    v.object({ 'accept-language': v.pipe(v.string(), v.metadata({ examples: ['en-US'] })) }),
  ),
  sValidator(
    'json',
    v.partial(
      v.object({
        cancelItems: v.pipe(
          v.array(
            v.partial(
              v.object({
                cancelCode: v.pipe(
                  v.string(),
                  v.description(
                    '**cancellation code** that describes the reason for the cancellation\n- see: [Suggested cancellation codes](#suggested-cancellation-codes)\n',
                  ),
                  v.metadata({ examples: ['82'] }),
                ),
                cancelDescription: v.pipe(
                  v.string(),
                  v.description(
                    '**natural-language description** of the reason for cancellation (a reason must be provided if `cancelCode` is `62` or `66`)',
                  ),
                  v.metadata({ examples: [''] }),
                ),
                distributorItemRef: v.pipe(
                  v.string(),
                  v.description('**alphanumeric reference code** of the distributor item'),
                  v.metadata({ examples: ['JdpItin001'] }),
                ),
                itemId: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('**numeric identifier** of item to cancel in itinerary'),
                  v.metadata({ examples: [330056] }),
                ),
              }),
            ),
          ),
          v.description('**array** of objects detailing itinerary items to cancel'),
        ),
        distributorRef: v.pipe(
          v.string(),
          v.description(
            '**itinerary reference identifier** (partner defined) for the booking to cancel',
          ),
          v.metadata({ examples: ['Jdp122'] }),
        ),
        itineraryId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('**numeric identifier** for the itinerary'),
          v.metadata({ examples: [1234655] }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
