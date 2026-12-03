import { Elysia } from 'elysia'
import { ApiModel } from './model'

export const api = new Elysia().post(
  '/api/checkout/pub/orderForms/simulation',
  ({ query, headers, body }) => { throw new Error('Not implemented') },
  {
    query: ApiModel.fulfillmentSimulationExternalMarketplaceQuery,
    headers: ApiModel.fulfillmentSimulationExternalMarketplaceHeaders,
    body: ApiModel.fulfillmentSimulationExternalMarketplaceBody,
    response: { 200: ApiModel.fulfillmentSimulationExternalMarketplaceResponse200 },
    detail: {
      tags: ['External Marketplace'],
      summary: 'Fulfillment simulation - External Marketplace',
      description:
        'This endpoint can be triggered by marketplaces to simulate the fulfillment of an item in the cart.\r\n\r\nThe fulfillment information is useful whenever you need to know the availability of fulfilling an order for a specific cart setting, since the API response will let you know the updated price, inventory and shipping data.',
      operationId: 'fulfillment-simulation-external-marketplace',
    },
  },
)
