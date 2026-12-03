import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const simCardOrderPreviewHandler = new Hono().post(
  '/sim_card_order_preview',
  sValidator(
    'json',
    z.object({
      address_id: z
        .string()
        .meta({
          description: 'Uniquely identifies the address for the order.',
          examples: ['1293384261075731499'],
        }),
      quantity: z
        .int()
        .min(1)
        .meta({
          description:
            'The amount of SIM cards that the user would like to purchase in the SIM card order.',
          examples: [21],
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
