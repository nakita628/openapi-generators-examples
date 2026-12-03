import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const marketplaceServicesEndpointHandler = new Hono()
  .post(
    '/:marketplaceServicesEndpoint/pvt/orders/:marketplaceOrderId/cancel',
    tbValidator(
      'param',
      Type.Object({
        marketplaceServicesEndpoint: Type.String({
          examples: ['marketplaceservicesendpoint.myvtex.com'],
        }),
        marketplaceOrderId: Type.String({ examples: ['1138342255777-01'] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.String({ examples: ['application/json'] }),
        'content-type': Type.String({ examples: ['application/json'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        reason: Type.String({
          description: "Insert here the reason for the order's cancellation.",
          examples: ['Product is unavailable'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:marketplaceServicesEndpoint/pvt/orders/:marketplaceOrderId/invoice',
    tbValidator(
      'param',
      Type.Object({
        marketplaceServicesEndpoint: Type.String({
          examples: ['marketplaceservicesendpoint.myvtex.com'],
        }),
        marketplaceOrderId: Type.String({ examples: ['1138342255777-01'] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.String({ examples: ['application/json'] }),
        'content-type': Type.String({ examples: ['application/json'] }),
      }),
    ),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:marketplaceServicesEndpoint/pvt/orders/:marketplaceOrderId/invoice/:invoiceNumber',
    tbValidator(
      'param',
      Type.Object({
        marketplaceServicesEndpoint: Type.String({
          examples: ['marketplaceservicesendpoint.myvtex.com'],
        }),
        marketplaceOrderId: Type.String({ examples: ['1138342255777-01'] }),
        invoiceNumber: Type.String({ examples: ['NFe-00002'] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.String({ examples: ['application/json'] }),
        'content-type': Type.String({ examples: ['application/json'] }),
      }),
    ),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:marketplaceServicesEndpoint/pvt/orders/:marketplaceOrderId/invoice/:invoiceNumber/tracking',
    tbValidator(
      'param',
      Type.Object({
        marketplaceServicesEndpoint: Type.String({
          examples: ['marketplaceservicesendpoint.myvtex.com'],
        }),
        marketplaceOrderId: Type.String({ examples: ['1138342255777-01'] }),
        invoiceNumber: Type.String({ examples: ['NFe-00002'] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.String({ examples: ['application/json'] }),
        'content-type': Type.String({ examples: ['application/json'] }),
      }),
    ),
    tbValidator(
      'json',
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
                Type.String({ description: 'Date when event ocurred.', examples: ['2021-03-16'] }),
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
    (c) => { throw new Error('Not implemented') },
  )
