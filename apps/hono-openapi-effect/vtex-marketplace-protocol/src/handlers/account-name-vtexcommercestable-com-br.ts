import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  ApproveorderSchema,
  DeliverybyfranchisesellerSchema,
  DeliverybysellerSchema,
  EnqueueNewOrderRequestSchema,
  UpdateOrderStatusRequestSchema,
} from '../components'

export const accountNameVtexcommercestableComBrHandler = new Hono()
  .post(
    '/:accountName.vtexcommercestable.com.br/api/order-integration/orders',
    describeRoute({
      deprecated: false,
      description:
        "API to integrate an external channel's order into the VTEX plataform.\n\nThis process is asynchronous and a notification with the order's integration results will be sent to the endpoint specified in the **connectorEndpoint** field in [App Template](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-app-template), if the connector uses our App template. The field **connectorName** is also optional for connectors that use our App Template and authenticate using the app's auth cookie. If the account is not informed in the URL host, it should also be defined as a query string parameter in the route: `an={account}`. \n\nFor a detailed explanation of the steps required to develop a custom connector to become an external marketplace for VTEX sellers, check out our complete [External Marketplace Integration Guide](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-guide).",
      operationId: 'EnqueueNewOrder',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                accountName: 'grocery1',
                code: 'SOI003',
                errors: null,
                fields: null,
                flow: 'PlaceOrder',
                marketplaceOrderId: null,
                message: 'Order successfully enqueued',
                operationId: null,
                success: true,
              },
              schema: resolver(Schema.toStandardSchemaV1(DeliverybysellerSchema)),
            },
          },
          description: 'OK',
          headers: {},
        },
        default: {
          content: {
            'application/json': {
              example: {
                accountName: 'grocery1',
                code: 'SOI003',
                errors: null,
                fields: null,
                flow: 'PlaceOrder',
                marketplaceOrderId: null,
                message: 'Order successfully enqueued',
                operationId: null,
                success: true,
              },
              schema: resolver(Schema.toStandardSchemaV1(DeliverybyfranchisesellerSchema)),
            },
          },
          description: '',
          headers: {},
        },
      },
      summary: 'New Order Integration',
      tags: ['External Marketplace'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          an: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['apiexamples'] })),
          affiliateId: Schema.String.annotate({ jsonSchemaExamples: ['MKP'] }),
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
    validator('json', Schema.toStandardSchemaV1(EnqueueNewOrderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:accountName.vtexcommercestable.com.br/api/order-integration/orders/status',
    describeRoute({
      deprecated: false,
      description:
        "API request used to update an order status in VTEX.\n\nThis process is asynchronous and a notification with the order's integration results will be sent to the endpoint specified in the **connectiorEndpoint** field or the **connectiorEndpoint** [App Template](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-app-template), if the connector uses our App template. The field **connectorName** is also optional for connectors that use our App Template and authenticate using the app's auth cookie. \n\nFor a detailed explanation of the steps required to develop a custom connector to become an external marketplace for VTEX sellers, check out our complete [External Marketplace Integration Guide](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-guide).",
      operationId: 'UpdateOrderStatus',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                accountName: null,
                code: 'SOI003',
                errors: null,
                fields: null,
                flow: 'ApproveOrder',
                marketplaceOrderId: '7e62fcd3-827b-400d-be8a-f050a79c4976',
                message: 'Order successfully enqueued',
                operationId: null,
                success: true,
              },
              schema: resolver(Schema.toStandardSchemaV1(ApproveorderSchema)),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Update Order Status',
      tags: ['External Marketplace'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          an: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['apiexamples'] })),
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
    validator('json', Schema.toStandardSchemaV1(UpdateOrderStatusRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
