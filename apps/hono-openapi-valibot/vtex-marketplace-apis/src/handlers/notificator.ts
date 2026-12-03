import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const notificatorHandler = new Hono()
  .post(
    '/notificator/:sellerId/changenotification/:skuId/inventory',
    describeRoute({
      deprecated: false,
      description:
        'This endpoint is used by *sellers* to notify marketplaces that the inventory level has changed for one of their SKUs. \n\nThere is no request body in this call, indicating the new inventory level, for instance. It only notifies a specific marketplace (`accountName`) that a seller (`sellerId`) has changed the inventory level of an SKU (`skuId`). \n\n*Marketplaces* will then call the [fulfillment endpoint](https://developers.vtex.com/vtex-rest-api/reference/fulfillment-simulation) provided in the seller registration form to get the updated inventory  information.',
      operationId: 'InventoryNotification',
      responses: { '202': { description: 'Accepted', headers: {} } },
      summary: 'Notify marketplace of inventory update',
      tags: ['Notification'],
    }),
    validator(
      'param',
      v.object({
        sellerId: v.optional(v.string(), 'seller123'),
        skuId: v.optional(v.string(), '1234'),
      }),
    ),
    validator(
      'query',
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        environment: v.optional(v.string(), 'vtexcommercestable'),
      }),
    ),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notificator/:sellerId/changenotification/:skuId/price',
    describeRoute({
      deprecated: false,
      description:
        'This endpoint is used by *sellers* to notify marketplaces that the price has changed for one of their SKUs. \n\nThere is no request body in this call, indicating the new price value, for instance. It only notifies a specific marketplace (`accountName`) that a seller (`sellerId`) has changed the price of an SKU (`skuId`). \n\n*Marketplaces* will then call the [fulfillment endpoint](https://developers.vtex.com/vtex-rest-api/reference/fulfillment-simulation) provided in the seller registration form to get the updated price information.',
      operationId: 'PriceNotification',
      responses: { '202': { description: 'Accepted', headers: {} } },
      summary: 'Notify marketplace of price update',
      tags: ['Notification'],
    }),
    validator(
      'param',
      v.object({
        sellerId: v.optional(v.string(), 'seller123'),
        skuId: v.optional(v.string(), '1234'),
      }),
    ),
    validator(
      'query',
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        environment: v.optional(v.string(), 'vtexcommercestable'),
      }),
    ),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
