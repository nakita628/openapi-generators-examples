import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      address_id: v.pipe(
        v.string(),
        v.description('Uniquely identifies the address for the order.'),
        v.metadata({ examples: ['1293384261075731499'] }),
      ),
      quantity: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description(
          'The amount of SIM cards that the user would like to purchase in the SIM card order.',
        ),
        v.metadata({ examples: [21] }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
