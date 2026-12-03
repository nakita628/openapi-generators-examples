import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const roadDistanceHandler = new Hono()
  .post(
    '/roadDistance',
    describeRoute({
      deprecated: false,
      operationId: 'roadDistance',
      responses: { '200': { description: '', headers: {} } },
      servers: [{ url: 'http://api.climatekuul.com:8000/footprint', variables: {} }],
      summary: 'RoadDistance',
      tags: ['RoadDistance'],
    }),
    validator(
      'form',
      type({
        apiKey_l1: type('string').describe('Client Api Key'),
        apiKey_l2: type('string').describe('Integration Partner Api Key'),
        travel_distance: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        trip_end: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('timestamp in epoch time (like: 1606780799)'),
        trip_start: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('timestamp in epoch time (like: 1604188800)'),
        'vehicle_make?': type('string').describe(
          "vehicle make (like: Honda, Toyota, Smart), Required only when vehicle_type is 'personal car' ",
        ),
        vehicle_type: type('string').describe(
          "Vehicle type can be 'personal car', 'light truck' or 'heavy-duty truck'",
        ),
        'vehicle_year?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            "vehicle year (like: 2010, 2015, 2019), Required only when vehicle_type is 'personal car' ",
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/roadDistance/confirmCarbonOffset',
    describeRoute({
      deprecated: false,
      operationId: 'confirmCarbonOffset5',
      responses: { '200': { description: '', headers: {} } },
      servers: [{ url: 'http://api.climatekuul.com:8000/footprint', variables: {} }],
      summary: 'confirmCarbonOffset',
      tags: ['RoadDistance'],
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
    '/roadDistance/confirmPayment',
    describeRoute({
      deprecated: false,
      operationId: 'confirmPayment5',
      responses: { '200': { description: '', headers: {} } },
      servers: [{ url: 'http://api.climatekuul.com:8000/footprint', variables: {} }],
      summary: 'confirmPayment',
      tags: ['RoadDistance'],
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
    '/roadDistance/confirmPlanting',
    describeRoute({
      deprecated: false,
      operationId: 'confirmsPlanting5',
      responses: { '200': { description: '', headers: {} } },
      servers: [{ url: 'http://api.climatekuul.com:8000/footprint', variables: {} }],
      summary: 'confirmPlanting',
      tags: ['RoadDistance'],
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
    '/roadDistance/confirmTransaction',
    describeRoute({
      deprecated: false,
      operationId: 'confirmPaymentOfTransaction5',
      responses: { '200': { description: '', headers: {} } },
      servers: [{ url: 'http://api.climatekuul.com:8000/footprint', variables: {} }],
      summary: 'confirmTransaction',
      tags: ['RoadDistance'],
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
