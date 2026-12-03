import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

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
      z.object({
        marketplaceServicesEndpoint: z
          .string()
          .meta({ examples: ['marketplaceservicesendpoint.myvtex.com'] }),
        marketplaceOrderId: z.string().meta({ examples: ['1138342255777-01'] }),
      }),
    ),
    validator(
      'header',
      z.object({
        accept: z.string().meta({ examples: ['application/json'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        reason: z
          .string()
          .meta({
            description: "Insert here the reason for the order's cancellation.",
            examples: ['Product is unavailable'],
          }),
      }),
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
      z.object({
        marketplaceServicesEndpoint: z
          .string()
          .meta({ examples: ['marketplaceservicesendpoint.myvtex.com'] }),
        marketplaceOrderId: z.string().meta({ examples: ['1138342255777-01'] }),
      }),
    ),
    validator(
      'header',
      z.object({
        accept: z.string().meta({ examples: ['application/json'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        courier: z
          .string()
          .meta({ description: 'Courier, if available on invoice.', examples: ['courier-example'] })
          .exactOptional(),
        invoiceNumber: z.string().meta({ description: 'Invoice number', examples: ['NFe-00002'] }),
        invoiceValue: z
          .int()
          .meta({ description: 'Invoice value.', examples: [6000] })
          .exactOptional(),
        issuanceDate: z
          .string()
          .meta({ description: 'Issuance date.', examples: ['2021-05-21T10:00:00'] })
          .exactOptional(),
        items: z
          .array(
            z
              .object({
                id: z.string().meta({ description: 'SKU ID.', examples: ['6'] }),
                price: z.int().meta({ description: 'Price of the item.', examples: [5500] }),
                quantity: z
                  .int()
                  .meta({
                    description: 'Quantity of items of the SKU in the cart.',
                    examples: [1],
                  }),
              })
              .meta({ description: '' }),
          )
          .meta({ description: 'Array containing the order items.' }),
        trackingNumber: z
          .string()
          .meta({ description: 'Tracking number.', examples: ['12345678abc'] })
          .exactOptional(),
        trackingUrl: z
          .string()
          .meta({
            description: 'Tracking URL.',
            examples: ['https://courier-example.com/tracking'],
          })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description:
              'Indicates the type of the invoice. Use `"Output"` for regular orders and `"Input"` for returns.',
            examples: ['Output'],
          }),
      }),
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
      z.object({
        marketplaceServicesEndpoint: z
          .string()
          .meta({ examples: ['marketplaceservicesendpoint.myvtex.com'] }),
        marketplaceOrderId: z.string().meta({ examples: ['1138342255777-01'] }),
        invoiceNumber: z.string().meta({ examples: ['NFe-00002'] }),
      }),
    ),
    validator(
      'header',
      z.object({
        accept: z.string().meta({ examples: ['application/json'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        courier: z
          .string()
          .meta({ description: 'Courier.', examples: ['courier-example'] })
          .exactOptional(),
        dispatchedDate: z
          .string()
          .meta({ description: 'Date of order dispatch.', examples: ['2021-06-09'] })
          .exactOptional(),
        trackingNumber: z
          .string()
          .meta({ description: 'Tracking number.', examples: ['12345678abc'] })
          .exactOptional(),
        trackingUrl: z
          .string()
          .meta({
            description: 'Tracking URL.',
            examples: ['https://courier-example.com/tracking'],
          })
          .exactOptional(),
      }),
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
      z.object({
        marketplaceServicesEndpoint: z
          .string()
          .meta({ examples: ['marketplaceservicesendpoint.myvtex.com'] }),
        marketplaceOrderId: z.string().meta({ examples: ['1138342255777-01'] }),
        invoiceNumber: z.string().meta({ examples: ['NFe-00002'] }),
      }),
    ),
    validator(
      'header',
      z.object({
        accept: z.string().meta({ examples: ['application/json'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        events: z
          .array(
            z.object({
              city: z
                .string()
                .meta({
                  description: 'City where the event ocurred.',
                  examples: ['Rio de Janeiro'],
                })
                .exactOptional(),
              date: z
                .string()
                .meta({ description: 'Date when event ocurred.', examples: ['2021-03-16'] })
                .exactOptional(),
              description: z
                .string()
                .meta({ description: 'Description of the event.', examples: ['Order delivered.'] })
                .exactOptional(),
              state: z
                .string()
                .meta({
                  description: 'State where the event ocurred.',
                  examples: ['Rio de Janeiro'],
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Array containing information on each tracking event received.' })
          .exactOptional(),
        isDelivered: z
          .boolean()
          .meta({
            description: 'Indicates if order has been delivered. `false` if it is in transit.',
            examples: [true],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
