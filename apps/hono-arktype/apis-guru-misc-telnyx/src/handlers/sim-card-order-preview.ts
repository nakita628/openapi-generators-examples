import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const simCardOrderPreviewHandler = new Hono().post(
  '/sim_card_order_preview',
  sValidator(
    'json',
    type({
      address_id: type('string').describe('Uniquely identifies the address for the order.'),
      quantity: type('number.integer >= 1').describe(
        'The amount of SIM cards that the user would like to purchase in the SIM card order.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
