import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const marketplaceServicesEndpointHandler = new Hono()
  .post(
    '/:marketplaceServicesEndpoint/pvt/orders/:marketplaceOrderId/cancel',
    describeRoute({
      deprecated: false,
      description:
        'This request is sent by the external seller to the VTEX marketplace to cancel an order.',
      operationId: 'cancel-order-in-marketplace',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    date: '2021-06-09T15:22:56.7612218-02:00',
                    orderId: '1138342255777-01',
                    receipt: '527b1ae251264ef1b7a9b597cd8f16b9',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Cancel order in marketplace',
      tags: ['External Seller'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          marketplaceServicesEndpoint: Type.String({
            examples: ['marketplaceservicesendpoint.myvtex.com'],
          }),
          marketplaceOrderId: Type.String({ examples: ['1138342255777-01'] }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.String({ examples: ['application/json'] }),
          'content-type': Type.String({ examples: ['application/json'] }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          reason: Type.String({
            description: "Insert here the reason for the order's cancellation.",
            examples: ['Product is unavailable'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:marketplaceServicesEndpoint/pvt/orders/:marketplaceOrderId/invoice',
    describeRoute({
      deprecated: false,
      description:
        'This request is sent by the external seller to the VTEX marketplace to send invoice information.\n\nThis can be necessary in a regular order or in the case of a return. The `type` field is used to indicate which of these is the case.',
      operationId: 'send-invoice',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    date: '2021-06-09T15:22:56.7612218-02:00',
                    orderId: '1138342255777-01',
                    receipt: '527b1ae251264ef1b7a9b597cd8f16b9',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Send invoice',
      tags: ['External Seller'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          marketplaceServicesEndpoint: Type.String({
            examples: ['marketplaceservicesendpoint.myvtex.com'],
          }),
          marketplaceOrderId: Type.String({ examples: ['1138342255777-01'] }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.String({ examples: ['application/json'] }),
          'content-type': Type.String({ examples: ['application/json'] }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          courier: Type.Optional(
            Type.String({
              description: 'Courier, if available on invoice.',
              examples: ['courier-example'],
            }),
          ),
          invoiceNumber: Type.String({ description: 'Invoice number', examples: ['NFe-00002'] }),
          invoiceValue: Type.Optional(
            Type.Integer({ description: 'Invoice value.', examples: [6000] }),
          ),
          issuanceDate: Type.Optional(
            Type.String({ description: 'Issuance date.', examples: ['2021-05-21T10:00:00'] }),
          ),
          items: Type.Array(
            Type.Object(
              {
                id: Type.String({ description: 'SKU ID.', examples: ['6'] }),
                price: Type.Integer({ description: 'Price of the item.', examples: [5500] }),
                quantity: Type.Integer({
                  description: 'Quantity of items of the SKU in the cart.',
                  examples: [1],
                }),
              },
              { description: '' },
            ),
            { description: 'Array containing the order items.' },
          ),
          trackingNumber: Type.Optional(
            Type.String({ description: 'Tracking number.', examples: ['12345678abc'] }),
          ),
          trackingUrl: Type.Optional(
            Type.String({
              description: 'Tracking URL.',
              examples: ['https://courier-example.com/tracking'],
            }),
          ),
          type: Type.String({
            description:
              'Indicates the type of the invoice. Use `"Output"` for regular orders and `"Input"` for returns.',
            examples: ['Output'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:marketplaceServicesEndpoint/pvt/orders/:marketplaceOrderId/invoice/:invoiceNumber',
    describeRoute({
      deprecated: false,
      description:
        "This request is sent by the external seller to the VTEX marketplace to add tracking information to a given order's invoice, in case it is necessary to do so after the invoice has been sent.",
      operationId: 'send-tracking-information',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    date: '2021-06-09T15:22:56.7612218-02:00',
                    orderId: '1138342255777-01',
                    receipt: '527b1ae251264ef1b7a9b597cd8f16b9',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Send tracking information',
      tags: ['External Seller'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          marketplaceServicesEndpoint: Type.String({
            examples: ['marketplaceservicesendpoint.myvtex.com'],
          }),
          marketplaceOrderId: Type.String({ examples: ['1138342255777-01'] }),
          invoiceNumber: Type.String({ examples: ['NFe-00002'] }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.String({ examples: ['application/json'] }),
          'content-type': Type.String({ examples: ['application/json'] }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          courier: Type.Optional(
            Type.String({ description: 'Courier.', examples: ['courier-example'] }),
          ),
          dispatchedDate: Type.Optional(
            Type.String({ description: 'Date of order dispatch.', examples: ['2021-06-09'] }),
          ),
          trackingNumber: Type.Optional(
            Type.String({ description: 'Tracking number.', examples: ['12345678abc'] }),
          ),
          trackingUrl: Type.Optional(
            Type.String({
              description: 'Tracking URL.',
              examples: ['https://courier-example.com/tracking'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:marketplaceServicesEndpoint/pvt/orders/:marketplaceOrderId/invoice/:invoiceNumber/tracking',
    describeRoute({
      deprecated: false,
      description:
        "This request is sent by the external seller to the VTEX marketplace to update a given order's tracking status.",
      operationId: 'update-tracking-status',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    date: '2021-06-09T15:22:56.7612218-02:00',
                    orderId: '1138342255777-01',
                    receipt: '527b1ae251264ef1b7a9b597cd8f16b9',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Update tracking status',
      tags: ['External Seller'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          marketplaceServicesEndpoint: Type.String({
            examples: ['marketplaceservicesendpoint.myvtex.com'],
          }),
          marketplaceOrderId: Type.String({ examples: ['1138342255777-01'] }),
          invoiceNumber: Type.String({ examples: ['NFe-00002'] }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.String({ examples: ['application/json'] }),
          'content-type': Type.String({ examples: ['application/json'] }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          events: Type.Optional(
            Type.Array(
              Type.Object({
                city: Type.Optional(
                  Type.String({
                    description: 'City where the event ocurred.',
                    examples: ['Rio de Janeiro'],
                  }),
                ),
                date: Type.Optional(
                  Type.String({
                    description: 'Date when event ocurred.',
                    examples: ['2021-03-16'],
                  }),
                ),
                description: Type.Optional(
                  Type.String({
                    description: 'Description of the event.',
                    examples: ['Order delivered.'],
                  }),
                ),
                state: Type.Optional(
                  Type.String({
                    description: 'State where the event ocurred.',
                    examples: ['Rio de Janeiro'],
                  }),
                ),
              }),
              { description: 'Array containing information on each tracking event received.' },
            ),
          ),
          isDelivered: Type.Boolean({
            description: 'Indicates if order has been delivered. `false` if it is in transit.',
            examples: [true],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
