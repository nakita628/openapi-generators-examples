import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              schema: resolver(DeliverybysellerSchema),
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
              schema: resolver(DeliverybyfranchisesellerSchema),
            },
          },
          description: '',
          headers: {},
        },
      },
      summary: 'New Order Integration',
      tags: ['External Marketplace'],
    }),
    validator('param', v.object({ accountName: v.optional(v.string(), 'apiexamples') })),
    validator(
      'query',
      v.object({
        an: v.optional(v.pipe(v.string(), v.metadata({ examples: ['apiexamples'] }))),
        affiliateId: v.pipe(v.string(), v.metadata({ examples: ['MKP'] })),
      }),
    ),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    validator('json', EnqueueNewOrderRequestSchema),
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
              schema: resolver(ApproveorderSchema),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Update Order Status',
      tags: ['External Marketplace'],
    }),
    validator('param', v.object({ accountName: v.optional(v.string(), 'apiexamples') })),
    validator(
      'query',
      v.partial(v.object({ an: v.pipe(v.string(), v.metadata({ examples: ['apiexamples'] })) })),
    ),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    validator('json', UpdateOrderStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
