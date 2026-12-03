import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import { SIMCardOrdersPreviewResponseResponse, UnprocessableEntityResponse } from '../components'

export const simCardOrderPreviewHandler = new Hono().post(
  '/sim_card_order_preview',
  describeRoute({
    description: 'Preview SIM card order purchases.',
    operationId: 'SimCardOrdersPreview',
    responses: { '202': SIMCardOrdersPreviewResponseResponse, '422': UnprocessableEntityResponse },
    summary: 'Preview SIM card orders',
    tags: ['SIM Card Orders'],
  }),
  validator(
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
