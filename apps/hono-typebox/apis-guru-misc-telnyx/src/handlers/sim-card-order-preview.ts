import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const simCardOrderPreviewHandler = new Hono().post(
  '/sim_card_order_preview',
  tbValidator(
    'json',
    Type.Object({
      address_id: Type.String({
        description: 'Uniquely identifies the address for the order.',
        examples: ['1293384261075731499'],
      }),
      quantity: Type.Integer({
        minimum: 1,
        description:
          'The amount of SIM cards that the user would like to purchase in the SIM card order.',
        examples: [21],
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
