import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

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
    validator('header', type({ 'content-type': 'string' })),
    validator(
      'form',
      type({
        apiKey_l1: type('string').describe('Client Api Key'),
        apiKey_l2: type('string').describe('Integration Partner Api Key'),
        'destination_airport_code?': type('string').describe('valid airport code of destination'),
        destination_latitude: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('valid latitude of destination'),
        destination_longitude: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('valid longitude of destination'),
        'origin_airport_code?': type('string').describe('valid airport code of origin'),
        origin_latitude: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('valid latitude of origin'),
        origin_longitude: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('valid longitude of origin'),
        volumetric_weight: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe("Volumetric weight' (like:2.70)"),
        waybill_type: type('string').describe(
          "this can be 'air only', 'road only' or 'air and road'",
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
      type({
        carbonOffset: type('string').describe('Confirm Carbon Offset (Value = y/n)'),
        'contactEmail?': type('string').describe('Contact email'),
        'contactFirstName?': type('string').describe('Contact first name'),
        'contactLastName?': type('string').describe('Contact last name'),
        transaction_id: type('string').describe('transaction_id'),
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
      type({
        apiKey_l1: type('string').describe(
          'apikey_l1 (Like: d95fead6-e8a6-4247-9fb9-7835101a4560)',
        ),
        apiKey_l2: type('string').describe(
          'apikey_l2 (Like: c60f8db5-7904-4227-960d-27400c38b166)',
        ),
        confirmPayment: type('string').describe('Confirm Payment (Value = y/n)'),
        paymentID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Payment Id'),
        transaction_id: type('string').describe('transaction_id'),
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
      type({
        apiKey_l1: type('string').describe(
          'apikey_l1 (Like: d95fead6-e8a6-4247-9fb9-7835101a4560)',
        ),
        apiKey_l2: type('string').describe(
          'apikey_l2 (Like: c60f8db5-7904-4227-960d-27400c38b166)',
        ),
        confirmPlanting: type('string').describe('Confirm Planting (Value = y/n)'),
        transaction_id: type('string').describe('transaction_id'),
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
      type({
        confirmTransaction: type('string').describe('Confirm Payment Of Transaction (Value = y/n)'),
        transaction_id: type('string').describe('transaction_id'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
