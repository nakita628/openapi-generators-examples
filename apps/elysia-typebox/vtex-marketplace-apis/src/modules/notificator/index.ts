import { Elysia, t } from 'elysia'
import { NotificatorModel } from './model'

export const notificator = new Elysia()
  .post(
    '/notificator/:sellerId/changenotification/:skuId/inventory',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: NotificatorModel.InventoryNotificationParams,
      query: NotificatorModel.InventoryNotificationQuery,
      headers: NotificatorModel.InventoryNotificationHeaders,
      response: { 202: t.Void() },
      detail: {
        tags: ['Notification'],
        summary: 'Notify marketplace of inventory update',
        description:
          'This endpoint is used by *sellers* to notify marketplaces that the inventory level has changed for one of their SKUs. \n\nThere is no request body in this call, indicating the new inventory level, for instance. It only notifies a specific marketplace (`accountName`) that a seller (`sellerId`) has changed the inventory level of an SKU (`skuId`). \n\n*Marketplaces* will then call the [fulfillment endpoint](https://developers.vtex.com/vtex-rest-api/reference/fulfillment-simulation) provided in the seller registration form to get the updated inventory  information.',
        operationId: 'InventoryNotification',
      },
    },
  )
  .post(
    '/notificator/:sellerId/changenotification/:skuId/price',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: NotificatorModel.PriceNotificationParams,
      query: NotificatorModel.PriceNotificationQuery,
      headers: NotificatorModel.PriceNotificationHeaders,
      response: { 202: t.Void() },
      detail: {
        tags: ['Notification'],
        summary: 'Notify marketplace of price update',
        description:
          'This endpoint is used by *sellers* to notify marketplaces that the price has changed for one of their SKUs. \n\nThere is no request body in this call, indicating the new price value, for instance. It only notifies a specific marketplace (`accountName`) that a seller (`sellerId`) has changed the price of an SKU (`skuId`). \n\n*Marketplaces* will then call the [fulfillment endpoint](https://developers.vtex.com/vtex-rest-api/reference/fulfillment-simulation) provided in the seller registration form to get the updated price information.',
        operationId: 'PriceNotification',
      },
    },
  )
