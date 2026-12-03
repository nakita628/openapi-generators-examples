import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const marketplaceServicesEndpointHandler = new Hono()
  .post(
    '/:marketplaceServicesEndpoint/pvt/orders/:marketplaceOrderId/cancel',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketplaceServicesEndpoint: Schema.String.annotate({
            jsonSchemaExamples: ['marketplaceservicesendpoint.myvtex.com'],
          }),
          marketplaceOrderId: Schema.String.annotate({ jsonSchemaExamples: ['1138342255777-01'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reason: Schema.String.annotate({
            description: "Insert here the reason for the order's cancellation.",
            jsonSchemaExamples: ['Product is unavailable'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:marketplaceServicesEndpoint/pvt/orders/:marketplaceOrderId/invoice',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketplaceServicesEndpoint: Schema.String.annotate({
            jsonSchemaExamples: ['marketplaceservicesendpoint.myvtex.com'],
          }),
          marketplaceOrderId: Schema.String.annotate({ jsonSchemaExamples: ['1138342255777-01'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          courier: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Courier, if available on invoice.',
              jsonSchemaExamples: ['courier-example'],
            }),
          ),
          invoiceNumber: Schema.String.annotate({
            description: 'Invoice number',
            jsonSchemaExamples: ['NFe-00002'],
          }),
          invoiceValue: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Invoice value.',
              jsonSchemaExamples: [6000],
            }),
          ),
          issuanceDate: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Issuance date.',
              jsonSchemaExamples: ['2021-05-21T10:00:00'],
            }),
          ),
          items: Schema.Array(
            Schema.Struct({
              id: Schema.String.annotate({ description: 'SKU ID.', jsonSchemaExamples: ['6'] }),
              price: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Price of the item.',
                jsonSchemaExamples: [5500],
              }),
              quantity: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Quantity of items of the SKU in the cart.',
                jsonSchemaExamples: [1],
              }),
            }).annotate({ description: '' }),
          ).annotate({ description: 'Array containing the order items.' }),
          trackingNumber: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Tracking number.',
              jsonSchemaExamples: ['12345678abc'],
            }),
          ),
          trackingUrl: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Tracking URL.',
              jsonSchemaExamples: ['https://courier-example.com/tracking'],
            }),
          ),
          type: Schema.String.annotate({
            description:
              'Indicates the type of the invoice. Use `"Output"` for regular orders and `"Input"` for returns.',
            jsonSchemaExamples: ['Output'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:marketplaceServicesEndpoint/pvt/orders/:marketplaceOrderId/invoice/:invoiceNumber',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketplaceServicesEndpoint: Schema.String.annotate({
            jsonSchemaExamples: ['marketplaceservicesendpoint.myvtex.com'],
          }),
          marketplaceOrderId: Schema.String.annotate({ jsonSchemaExamples: ['1138342255777-01'] }),
          invoiceNumber: Schema.String.annotate({ jsonSchemaExamples: ['NFe-00002'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          courier: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Courier.',
              jsonSchemaExamples: ['courier-example'],
            }),
          ),
          dispatchedDate: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Date of order dispatch.',
              jsonSchemaExamples: ['2021-06-09'],
            }),
          ),
          trackingNumber: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Tracking number.',
              jsonSchemaExamples: ['12345678abc'],
            }),
          ),
          trackingUrl: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Tracking URL.',
              jsonSchemaExamples: ['https://courier-example.com/tracking'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:marketplaceServicesEndpoint/pvt/orders/:marketplaceOrderId/invoice/:invoiceNumber/tracking',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketplaceServicesEndpoint: Schema.String.annotate({
            jsonSchemaExamples: ['marketplaceservicesendpoint.myvtex.com'],
          }),
          marketplaceOrderId: Schema.String.annotate({ jsonSchemaExamples: ['1138342255777-01'] }),
          invoiceNumber: Schema.String.annotate({ jsonSchemaExamples: ['NFe-00002'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          events: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                city: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'City where the event ocurred.',
                    jsonSchemaExamples: ['Rio de Janeiro'],
                  }),
                ),
                date: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Date when event ocurred.',
                    jsonSchemaExamples: ['2021-03-16'],
                  }),
                ),
                description: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Description of the event.',
                    jsonSchemaExamples: ['Order delivered.'],
                  }),
                ),
                state: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'State where the event ocurred.',
                    jsonSchemaExamples: ['Rio de Janeiro'],
                  }),
                ),
              }),
            ).annotate({
              description: 'Array containing information on each tracking event received.',
            }),
          ),
          isDelivered: Schema.Boolean.annotate({
            description: 'Indicates if order has been delivered. `false` if it is in transit.',
            jsonSchemaExamples: [true],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
