import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const conversationsHandler = new Hono()
  .post(
    '/conversations/:conversation_id/offer',
    describeRoute({
      description: 'Make an offer to the other participant in the conversation',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_offers'] }],
      summary: 'Make an offer to the other participant in the conversation',
      tags: ['conversations'],
    }),
    validator('param', v.object({ conversation_id: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          country_code: v.string(),
          layaway_terms_slug: v.string(),
          message: v.pipe(v.string(), v.description('Message to include with counter offer')),
          offer_items: v.array(
            v.object({ listing_id: v.string(), price: v.string(), shipping_price: v.string() }),
          ),
          price: v.object({
            amount: v.pipe(
              v.string(),
              v.description(
                'The amount of money being expressed, as a POSIX-compliant decimal number',
              ),
            ),
            currency: v.pipe(
              v.picklist(['USD', 'CAD', 'EUR', 'GBP', 'AUD', 'JPY', 'NZD', 'MXN']),
              v.description('The currency the money will be expressed in'),
            ),
          }),
          quantity: v.string(),
          recipient_id: v.pipe(
            v.string(),
            v.description(
              'ID of the recipient of the offer. Required if you are the seller pushing an offer to a buyer.',
            ),
          ),
          region_code: v.string(),
          shipping_price: v.pipe(
            v.object({
              amount: v.pipe(
                v.string(),
                v.description(
                  'The amount of money being expressed, as a POSIX-compliant decimal number',
                ),
              ),
              currency: v.pipe(
                v.picklist(['USD', 'CAD', 'EUR', 'GBP', 'AUD', 'JPY', 'NZD', 'MXN']),
                v.description('The currency the money will be expressed in'),
              ),
            }),
            v.description('Shipping price (sellers only)'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:id/offer',
    describeRoute({
      description: 'Make an offer to the other participant in the conversation',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_offers'] }],
      summary: 'Make an offer to the other participant in the conversation',
      tags: ['conversations'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'json',
      v.object({
        message: v.optional(
          v.pipe(v.string(), v.description('Message to include with counter offer')),
        ),
        price: v.pipe(v.string(), v.description('Offer price')),
        shipping_price: v.optional(
          v.pipe(v.string(), v.description('Shipping price (sellers only)')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
