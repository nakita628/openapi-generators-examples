import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const marketplaceServicesEndpointHandler = new Hono()
  .post(
    '/:marketplaceServicesEndpoint/pvt/orders/:marketplaceOrderId/cancel',
    sValidator(
      'param',
      z.object({
        marketplaceServicesEndpoint: z
          .string()
          .meta({ examples: ['marketplaceservicesendpoint.myvtex.com'] }),
        marketplaceOrderId: z.string().meta({ examples: ['1138342255777-01'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().meta({ examples: ['application/json'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        marketplaceServicesEndpoint: z
          .string()
          .meta({ examples: ['marketplaceservicesendpoint.myvtex.com'] }),
        marketplaceOrderId: z.string().meta({ examples: ['1138342255777-01'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().meta({ examples: ['application/json'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        marketplaceServicesEndpoint: z
          .string()
          .meta({ examples: ['marketplaceservicesendpoint.myvtex.com'] }),
        marketplaceOrderId: z.string().meta({ examples: ['1138342255777-01'] }),
        invoiceNumber: z.string().meta({ examples: ['NFe-00002'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().meta({ examples: ['application/json'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        marketplaceServicesEndpoint: z
          .string()
          .meta({ examples: ['marketplaceservicesendpoint.myvtex.com'] }),
        marketplaceOrderId: z.string().meta({ examples: ['1138342255777-01'] }),
        invoiceNumber: z.string().meta({ examples: ['NFe-00002'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().meta({ examples: ['application/json'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator(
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
