import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const airtravelCoordinatesHandler = new Hono()
  .post(
    '/airtravelCoordinates',
    sValidator('header', type({ 'content-type': 'string' })),
    sValidator(
      'form',
      type({
        apiKey_l1: type('string').describe('Client Api Key'),
        apiKey_l2: type('string').describe('Integration Partner Api Key'),
        destination_airport_latitude: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Destination latitude (like:  50.870752, value = -90<=x<=90)'),
        destination_airport_longitude: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Destination longitude (like:  4.669490, value = -180<=x<=180)'),
        number_of_passengers: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Number of passengers (like: 1, 2 ,3 )'),
        origin_airport_latitude: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Origin latitude (like: 23.372628 value = -90<=x<=90 )'),
        origin_airport_longitude: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Origin longitude (like: 113.159339, value = -180<=x<=180 )'),
        travel_class: type('string').describe(
          "Travel class can be 'First Class', 'Economy', 'Business' or 'Premium Economy'",
        ),
        travel_mode: type('string').describe("Travel mode can be 'one way' or 'round trip'"),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/airtravelCoordinates/confirmCarbonOffset',
    sValidator(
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
    '/airtravelCoordinates/confirmPayment',
    sValidator(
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
    '/airtravelCoordinates/confirmPlanting',
    sValidator(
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
    '/airtravelCoordinates/confirmTransaction',
    sValidator(
      'form',
      type({
        confirmTransaction: type('string').describe('Confirm Payment Of Transaction (Value = y/n)'),
        transaction_id: type('string').describe('transaction_id'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
