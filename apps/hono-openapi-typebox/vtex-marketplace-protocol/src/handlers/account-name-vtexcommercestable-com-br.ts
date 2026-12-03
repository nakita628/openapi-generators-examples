import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ApproveorderSchema,
  DeliverybyfranchisesellerSchema,
  DeliverybysellerSchema,
  EnqueueNewOrderRequestSchema,
  UpdateOrderStatusRequestSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              schema: resolver(toStandardSchemaV1(DeliverybysellerSchema)),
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
              schema: resolver(toStandardSchemaV1(DeliverybyfranchisesellerSchema)),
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
      toStandardSchemaV1(
        Type.Object({ accountName: Type.Optional(Type.String({ default: 'apiexamples' })) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          an: Type.Optional(Type.String({ examples: ['apiexamples'] })),
          affiliateId: Type.String({ examples: ['MKP'] }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(EnqueueNewOrderRequestSchema)),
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
              schema: resolver(toStandardSchemaV1(ApproveorderSchema)),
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
      toStandardSchemaV1(
        Type.Object({ accountName: Type.Optional(Type.String({ default: 'apiexamples' })) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ an: Type.Optional(Type.String({ examples: ['apiexamples'] })) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateOrderStatusRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
