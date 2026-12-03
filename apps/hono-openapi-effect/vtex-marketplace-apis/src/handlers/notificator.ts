import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sellerId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('seller123'))),
          skuId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1234'))),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
          ),
          environment: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('vtexcommercestable')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sellerId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('seller123'))),
          skuId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1234'))),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
          ),
          environment: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('vtexcommercestable')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
