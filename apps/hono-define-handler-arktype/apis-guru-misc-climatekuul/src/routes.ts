import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const Leg1Schema = type({
  destination_airport_code: 'string',
  origin_airport_code: 'string',
  travel_class: 'string',
})

export type Leg1 = typeof Leg1Schema.infer

export const AirtravelMultilegRequestSchema = type({
  apiKey_l1: 'string',
  apiKey_l2: 'string',
  contactEmail: 'string',
  contactFirstName: 'string',
  contactLastName: 'string',
  leg1: Leg1Schema,
  leg2: Leg1Schema,
  leg3: Leg1Schema,
  legs_count: 'string',
  number_of_passengers: 'string',
  travel_mode: 'string',
})

export type AirtravelMultilegRequest = typeof AirtravelMultilegRequestSchema.infer

export const postAirtravelCoordinatesHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string' })['~standard'] },
  form: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const patchAirtravelCoordinatesConfirmCarbonOffsetHandler = defineHandler({
  form: {
    '~standard': type({
      carbonOffset: type('string').describe('Confirm Carbon Offset (Value = y/n)'),
      'contactEmail?': type('string').describe('Contact email'),
      'contactFirstName?': type('string').describe('Contact first name'),
      'contactLastName?': type('string').describe('Contact last name'),
      transaction_id: type('string').describe('transaction_id'),
    })['~standard'],
  },
})

export const patchAirtravelCoordinatesConfirmPaymentHandler = defineHandler({
  form: {
    '~standard': type({
      apiKey_l1: type('string').describe('apikey_l1 (Like: d95fead6-e8a6-4247-9fb9-7835101a4560)'),
      apiKey_l2: type('string').describe('apikey_l2 (Like: c60f8db5-7904-4227-960d-27400c38b166)'),
      confirmPayment: type('string').describe('Confirm Payment (Value = y/n)'),
      paymentID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Payment Id'),
      transaction_id: type('string').describe('transaction_id'),
    })['~standard'],
  },
})

export const patchAirtravelCoordinatesConfirmPlantingHandler = defineHandler({
  form: {
    '~standard': type({
      apiKey_l1: type('string').describe('apikey_l1 (Like: d95fead6-e8a6-4247-9fb9-7835101a4560)'),
      apiKey_l2: type('string').describe('apikey_l2 (Like: c60f8db5-7904-4227-960d-27400c38b166)'),
      confirmPlanting: type('string').describe('Confirm Planting (Value = y/n)'),
      transaction_id: type('string').describe('transaction_id'),
    })['~standard'],
  },
})

export const patchAirtravelCoordinatesConfirmTransactionHandler = defineHandler({
  form: {
    '~standard': type({
      confirmTransaction: type('string').describe('Confirm Payment Of Transaction (Value = y/n)'),
      transaction_id: type('string').describe('transaction_id'),
    })['~standard'],
  },
})

export const postAirtravelMultilegHandler = defineHandler({
  json: { '~standard': AirtravelMultilegRequestSchema['~standard'] },
})

export const patchAirtravelMultilegConfirmCarbonOffsetHandler = defineHandler({
  form: {
    '~standard': type({
      carbonOffset: type('string').describe('Confirm Carbon Offset (Value = y/n)'),
      'contactEmail?': type('string').describe('Contact email'),
      'contactFirstName?': type('string').describe('Contact first name'),
      'contactLastName?': type('string').describe('Contact last name'),
      transaction_id: type('string').describe('transaction_id'),
    })['~standard'],
  },
})

export const patchAirtravelMultilegConfirmPaymentHandler = defineHandler({
  form: {
    '~standard': type({
      apiKey_l1: type('string').describe('apikey_l1 (Like: d95fead6-e8a6-4247-9fb9-7835101a4560)'),
      apiKey_l2: type('string').describe('apikey_l2 (Like: c60f8db5-7904-4227-960d-27400c38b166)'),
      confirmPayment: type('string').describe('Confirm Payment (Value = y/n)'),
      paymentID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Payment Id'),
      transaction_id: type('string').describe('transaction_id'),
    })['~standard'],
  },
})

export const patchAirtravelMultilegConfirmPlantingHandler = defineHandler({
  form: {
    '~standard': type({
      apiKey_l1: type('string').describe('apikey_l1 (Like: d95fead6-e8a6-4247-9fb9-7835101a4560)'),
      apiKey_l2: type('string').describe('apikey_l2 (Like: c60f8db5-7904-4227-960d-27400c38b166)'),
      confirmPlanting: type('string').describe('Confirm Planting (Value = y/n)'),
      transaction_id: type('string').describe('transaction_id'),
    })['~standard'],
  },
})

export const patchAirtravelMultilegConfirmTransactionHandler = defineHandler({
  form: {
    '~standard': type({
      confirmTransaction: type('string').describe('Confirm Payment Of Transaction (Value = y/n)'),
      transaction_id: type('string').describe('transaction_id'),
    })['~standard'],
  },
})

export const postEcommerceDeliveryHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string' })['~standard'] },
  form: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const patchEcommerceDeliveryConfirmCarbonOffsetHandler = defineHandler({
  form: {
    '~standard': type({
      carbonOffset: type('string').describe('Confirm Carbon Offset (Value = y/n)'),
      'contactEmail?': type('string').describe('Contact email'),
      'contactFirstName?': type('string').describe('Contact first name'),
      'contactLastName?': type('string').describe('Contact last name'),
      transaction_id: type('string').describe('transaction_id'),
    })['~standard'],
  },
})

export const patchEcommerceDeliveryConfirmPaymentHandler = defineHandler({
  form: {
    '~standard': type({
      apiKey_l1: type('string').describe('apikey_l1 (Like: d95fead6-e8a6-4247-9fb9-7835101a4560)'),
      apiKey_l2: type('string').describe('apikey_l2 (Like: c60f8db5-7904-4227-960d-27400c38b166)'),
      confirmPayment: type('string').describe('Confirm Payment (Value = y/n)'),
      paymentID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Payment Id'),
      transaction_id: type('string').describe('transaction_id'),
    })['~standard'],
  },
})

export const patchEcommerceDeliveryConfirmPlantingHandler = defineHandler({
  form: {
    '~standard': type({
      apiKey_l1: type('string').describe('apikey_l1 (Like: d95fead6-e8a6-4247-9fb9-7835101a4560)'),
      apiKey_l2: type('string').describe('apikey_l2 (Like: c60f8db5-7904-4227-960d-27400c38b166)'),
      confirmPlanting: type('string').describe('Confirm Planting (Value = y/n)'),
      transaction_id: type('string').describe('transaction_id'),
    })['~standard'],
  },
})

export const patchEcommerceDeliveryConfirmTransactionHandler = defineHandler({
  form: {
    '~standard': type({
      confirmTransaction: type('string').describe('Confirm Payment Of Transaction (Value = y/n)'),
      transaction_id: type('string').describe('transaction_id'),
    })['~standard'],
  },
})

export const postRequestApiKeyHandler = defineHandler({
  form: {
    '~standard': type({
      apiKey_l1: type('string').describe('Api Key for client'),
      apiKey_l2: type('string').describe('Integration Partner Api Key'),
      email: type('string').describe('User email'),
      password: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('User password'),
      userFirstName: type('string').describe('User first name'),
      userLastName: type('string').describe('User last name'),
    })['~standard'],
  },
})

export const postRoadDistanceHandler = defineHandler({
  form: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const patchRoadDistanceConfirmCarbonOffsetHandler = defineHandler({
  form: {
    '~standard': type({
      carbonOffset: type('string').describe('Confirm Carbon Offset (Value = y/n)'),
      'contactEmail?': type('string').describe('Contact email'),
      'contactFirstName?': type('string').describe('Contact first name'),
      'contactLastName?': type('string').describe('Contact last name'),
      transaction_id: type('string').describe('transaction_id'),
    })['~standard'],
  },
})

export const patchRoadDistanceConfirmPaymentHandler = defineHandler({
  form: {
    '~standard': type({
      apiKey_l1: type('string').describe('apikey_l1 (Like: d95fead6-e8a6-4247-9fb9-7835101a4560)'),
      apiKey_l2: type('string').describe('apikey_l2 (Like: c60f8db5-7904-4227-960d-27400c38b166)'),
      confirmPayment: type('string').describe('Confirm Payment (Value = y/n)'),
      paymentID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Payment Id'),
      transaction_id: type('string').describe('transaction_id'),
    })['~standard'],
  },
})

export const patchRoadDistanceConfirmPlantingHandler = defineHandler({
  form: {
    '~standard': type({
      apiKey_l1: type('string').describe('apikey_l1 (Like: d95fead6-e8a6-4247-9fb9-7835101a4560)'),
      apiKey_l2: type('string').describe('apikey_l2 (Like: c60f8db5-7904-4227-960d-27400c38b166)'),
      confirmPlanting: type('string').describe('Confirm Planting (Value = y/n)'),
      transaction_id: type('string').describe('transaction_id'),
    })['~standard'],
  },
})

export const patchRoadDistanceConfirmTransactionHandler = defineHandler({
  form: {
    '~standard': type({
      confirmTransaction: type('string').describe('Confirm Payment Of Transaction (Value = y/n)'),
      transaction_id: type('string').describe('transaction_id'),
    })['~standard'],
  },
})

export const postUrbanDeliveryHandler = defineHandler({
  form: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const patchUrbanDeliveryConfirmCarbonOffsetHandler = defineHandler({
  form: {
    '~standard': type({
      carbonOffset: type('string').describe('Confirm Carbon Offset (Value = y/n)'),
      'contactEmail?': type('string').describe('Contact email'),
      'contactFirstName?': type('string').describe('Contact first name'),
      'contactLastName?': type('string').describe('Contact last name'),
      transaction_id: type('string').describe('transaction_id'),
    })['~standard'],
  },
})

export const patchUrbanDeliveryConfirmPaymentHandler = defineHandler({
  form: {
    '~standard': type({
      apiKey_l1: type('string').describe('apikey_l1 (Like: d95fead6-e8a6-4247-9fb9-7835101a4560)'),
      apiKey_l2: type('string').describe('apikey_l2 (Like: c60f8db5-7904-4227-960d-27400c38b166)'),
      confirmPayment: type('string').describe('Confirm Payment (Value = y/n)'),
      paymentID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Payment Id'),
      transaction_id: type('string').describe('transaction_id'),
    })['~standard'],
  },
})

export const patchUrbanDeliveryConfirmPlantingHandler = defineHandler({
  form: {
    '~standard': type({
      apiKey_l1: type('string').describe('apikey_l1 (Like: d95fead6-e8a6-4247-9fb9-7835101a4560)'),
      apiKey_l2: type('string').describe('apikey_l2 (Like: c60f8db5-7904-4227-960d-27400c38b166)'),
      confirmPlanting: type('string').describe('Confirm Planting (Value = y/n)'),
      transaction_id: type('string').describe('transaction_id'),
    })['~standard'],
  },
})

export const patchUrbanDeliveryConfirmTransactionHandler = defineHandler({
  form: {
    '~standard': type({
      confirmTransaction: type('string').describe('Confirm Payment Of Transaction (Value = y/n)'),
      transaction_id: type('string').describe('transaction_id'),
    })['~standard'],
  },
})
