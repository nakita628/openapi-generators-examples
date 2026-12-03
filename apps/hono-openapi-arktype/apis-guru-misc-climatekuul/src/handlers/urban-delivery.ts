import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const urbanDeliveryHandler = new Hono()
  .post(
    '/urbanDelivery',
    describeRoute({
      deprecated: false,
      operationId: 'urbanDelivery',
      responses: { '200': { description: '', headers: {} } },
      servers: [{ url: 'http://api.climatekuul.com:8000/footprint', variables: {} }],
      summary: 'urbanDelivery',
      tags: ['UrbanDelivery'],
    }),
    validator(
      'form',
      type({
        apiKey_l1: type('string').describe('Client Api Key'),
        apiKey_l2: type('string').describe('Integration Partner Api Key'),
        destination_latitude: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Destination latitude (like: 50.870752, value = -90<=x<=90)'),
        destination_longitude: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Destination longitude (like: 4.669490, value = -180<=x<=180)'),
        item_count: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe("item_count' (like:2, value = 0<x<=100)"),
        origin_latitude: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Origin latitude (like: 23.372628, value = -90<=x<=90)'),
        origin_longitude: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Origin longitude (like: 113.159339, value = -180<=x<=180)'),
        vehicle_type: type('string').describe(
          'Vehicle type (like: private car, motorcycle,cargo van,zero-emission)',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/urbanDelivery/confirmCarbonOffset',
    describeRoute({
      deprecated: false,
      operationId: 'confirmCarbonOffset',
      responses: { '200': { description: '', headers: {} } },
      servers: [{ url: 'http://api.climatekuul.com:8000/footprint', variables: {} }],
      summary: 'confirmCarbonOffset',
      tags: ['UrbanDelivery'],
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
    '/urbanDelivery/confirmPayment',
    describeRoute({
      deprecated: false,
      operationId: 'confirmPayment',
      responses: { '200': { description: '', headers: {} } },
      servers: [{ url: 'http://api.climatekuul.com:8000/footprint', variables: {} }],
      summary: 'confirmPayment',
      tags: ['UrbanDelivery'],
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
    '/urbanDelivery/confirmPlanting',
    describeRoute({
      deprecated: false,
      operationId: 'confirmsPlanting',
      responses: { '200': { description: '', headers: {} } },
      servers: [{ url: 'http://api.climatekuul.com:8000/footprint', variables: {} }],
      summary: 'confirmPlanting',
      tags: ['UrbanDelivery'],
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
    '/urbanDelivery/confirmTransaction',
    describeRoute({
      deprecated: false,
      operationId: 'confirmPaymentOfTransaction',
      responses: { '200': { description: '', headers: {} } },
      servers: [{ url: 'http://api.climatekuul.com:8000/footprint', variables: {} }],
      summary: 'confirmTransaction',
      tags: ['UrbanDelivery'],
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
