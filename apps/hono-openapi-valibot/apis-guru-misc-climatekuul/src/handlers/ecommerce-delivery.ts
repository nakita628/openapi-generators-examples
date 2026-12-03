import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const ecommerceDeliveryHandler = new Hono()
  .post(
    '/ecommerceDelivery',
    describeRoute({
      deprecated: false,
      operationId: 'ecommerceDelivery',
      responses: { '200': { description: '', headers: {} } },
      servers: [{ url: 'http://api.climatekuul.com:8000/footprint', variables: {} }],
      summary: 'ecommerceDelivery',
      tags: ['EcommerceDelivery'],
    }),
    validator(
      'header',
      v.object({
        'content-type': v.pipe(
          v.string(),
          v.metadata({ examples: ['application/x-www-form-urlencoded'] }),
        ),
      }),
    ),
    validator(
      'form',
      v.object({
        apiKey_l1: v.pipe(
          v.string(),
          v.description('Client Api Key'),
          v.metadata({ examples: ['d95fead6-e8a6-4547-9fb9-7835101a3960'] }),
        ),
        apiKey_l2: v.pipe(
          v.string(),
          v.description('Integration Partner Api Key'),
          v.metadata({ examples: ['c60f8db5-7204-4427-960d-27400c38b166'] }),
        ),
        destination_airport_code: v.optional(
          v.pipe(
            v.string(),
            v.description('valid airport code of destination'),
            v.metadata({ examples: ['BRU'] }),
          ),
        ),
        destination_latitude: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.description('valid latitude of destination'),
          v.metadata({ examples: [50.870752] }),
        ),
        destination_longitude: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.description('valid longitude of destination'),
          v.metadata({ examples: [4.66949] }),
        ),
        origin_airport_code: v.optional(
          v.pipe(
            v.string(),
            v.description('valid airport code of origin'),
            v.metadata({ examples: ['KHI'] }),
          ),
        ),
        origin_latitude: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.description('valid latitude of origin'),
          v.metadata({ examples: [23.372628] }),
        ),
        origin_longitude: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.description('valid longitude of origin'),
          v.metadata({ examples: [113.159339] }),
        ),
        volumetric_weight: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.description("Volumetric weight' (like:2.70)"),
          v.metadata({ examples: [2.7] }),
        ),
        waybill_type: v.pipe(
          v.string(),
          v.description("this can be 'air only', 'road only' or 'air and road'"),
          v.metadata({ examples: ['road only'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ecommerceDelivery/confirmCarbonOffset',
    describeRoute({
      deprecated: false,
      operationId: 'confirmCarbonOffset1',
      responses: { '200': { description: '', headers: {} } },
      servers: [{ url: 'http://api.climatekuul.com:8000/footprint', variables: {} }],
      summary: 'confirmCarbonOffset',
      tags: ['EcommerceDelivery'],
    }),
    validator(
      'form',
      v.object({
        carbonOffset: v.pipe(
          v.string(),
          v.description('Confirm Carbon Offset (Value = y/n)'),
          v.metadata({ examples: ['y'] }),
        ),
        contactEmail: v.optional(
          v.pipe(
            v.string(),
            v.description('Contact email'),
            v.metadata({ examples: ['example@example.com'] }),
          ),
        ),
        contactFirstName: v.optional(
          v.pipe(
            v.string(),
            v.description('Contact first name'),
            v.metadata({ examples: ['abc'] }),
          ),
        ),
        contactLastName: v.optional(
          v.pipe(v.string(), v.description('Contact last name'), v.metadata({ examples: ['xyz'] })),
        ),
        transaction_id: v.pipe(
          v.string(),
          v.description('transaction_id'),
          v.metadata({ examples: ['60a766d401d88997746c91a0'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ecommerceDelivery/confirmPayment',
    describeRoute({
      deprecated: false,
      operationId: 'confirmPayment1',
      responses: { '200': { description: '', headers: {} } },
      servers: [{ url: 'http://api.climatekuul.com:8000/footprint', variables: {} }],
      summary: 'confirmPayment',
      tags: ['EcommerceDelivery'],
    }),
    validator(
      'form',
      v.object({
        apiKey_l1: v.pipe(
          v.string(),
          v.description('apikey_l1 (Like: d95fead6-e8a6-4247-9fb9-7835101a4560)'),
          v.metadata({ examples: ['d95fead6-e8a6-4247-9fb9-7835101a4560'] }),
        ),
        apiKey_l2: v.pipe(
          v.string(),
          v.description('apikey_l2 (Like: c60f8db5-7904-4227-960d-27400c38b166)'),
          v.metadata({ examples: ['c60f8db5-7904-4227-960d-27400c38b166'] }),
        ),
        confirmPayment: v.pipe(
          v.string(),
          v.description('Confirm Payment (Value = y/n)'),
          v.metadata({ examples: ['y'] }),
        ),
        paymentID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.description('Payment Id'),
          v.metadata({ examples: [34567878] }),
        ),
        transaction_id: v.pipe(
          v.string(),
          v.description('transaction_id'),
          v.metadata({ examples: ['60a766d401d88997746c91a0'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ecommerceDelivery/confirmPlanting',
    describeRoute({
      deprecated: false,
      operationId: 'confirmsPlanting2',
      responses: { '200': { description: '', headers: {} } },
      servers: [{ url: 'http://api.climatekuul.com:8000/footprint', variables: {} }],
      summary: 'confirmPlanting',
      tags: ['EcommerceDelivery'],
    }),
    validator(
      'form',
      v.object({
        apiKey_l1: v.pipe(
          v.string(),
          v.description('apikey_l1 (Like: d95fead6-e8a6-4247-9fb9-7835101a4560)'),
          v.metadata({ examples: ['d95fead6-e8a6-4247-9fb9-7835101a4560'] }),
        ),
        apiKey_l2: v.pipe(
          v.string(),
          v.description('apikey_l2 (Like: c60f8db5-7904-4227-960d-27400c38b166)'),
          v.metadata({ examples: ['c60f8db5-7904-4227-960d-27400c38b166'] }),
        ),
        confirmPlanting: v.pipe(
          v.string(),
          v.description('Confirm Planting (Value = y/n)'),
          v.metadata({ examples: ['y'] }),
        ),
        transaction_id: v.pipe(
          v.string(),
          v.description('transaction_id'),
          v.metadata({ examples: ['60a766d401d88997746c91a0'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ecommerceDelivery/confirmTransaction',
    describeRoute({
      deprecated: false,
      operationId: 'confirmPaymentOfTransaction1',
      responses: { '200': { description: '', headers: {} } },
      servers: [{ url: 'http://api.climatekuul.com:8000/footprint', variables: {} }],
      summary: 'confirmTransaction',
      tags: ['EcommerceDelivery'],
    }),
    validator(
      'form',
      v.object({
        confirmTransaction: v.pipe(
          v.string(),
          v.description('Confirm Payment Of Transaction (Value = y/n)'),
          v.metadata({ examples: ['y'] }),
        ),
        transaction_id: v.pipe(
          v.string(),
          v.description('transaction_id'),
          v.metadata({ examples: ['60a766d401d88997746c91a0'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
