import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      address_id: type('string').describe('Uniquely identifies the address for the order.'),
      quantity: type('number.integer >= 1').describe(
        'The amount of SIM cards that the user would like to purchase in the SIM card order.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
