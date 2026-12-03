import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const Leg1Schema = v.pipe(
  v.object({
    destination_airport_code: v.string(),
    origin_airport_code: v.string(),
    travel_class: v.string(),
  }),
  v.metadata({
    examples: [
      { destination_airport_code: 'DXB', origin_airport_code: 'KHI', travel_class: 'Economy' },
    ],
  }),
)

export type Leg1 = v.InferOutput<typeof Leg1Schema>

export const AirtravelMultilegRequestSchema = v.pipe(
  v.object({
    apiKey_l1: v.string(),
    apiKey_l2: v.string(),
    contactEmail: v.string(),
    contactFirstName: v.string(),
    contactLastName: v.string(),
    leg1: Leg1Schema,
    leg2: Leg1Schema,
    leg3: Leg1Schema,
    legs_count: v.string(),
    number_of_passengers: v.string(),
    travel_mode: v.string(),
  }),
  v.metadata({
    examples: [
      {
        apiKey_l1: 'qNahlSrEaduQ',
        apiKey_l2: 'eCqMeAfaDBWG',
        contactEmail: 'example@example.com',
        contactFirstName: 'abc',
        contactLastName: 'xyz',
        leg1: {
          destination_airport_code: 'DXB',
          origin_airport_code: 'KHI',
          travel_class: 'Economy',
        },
        leg2: {
          destination_airport_code: 'LHR',
          origin_airport_code: 'DXB',
          travel_class: 'Business',
        },
        leg3: {
          destination_airport_code: 'KHI',
          origin_airport_code: 'FRA',
          travel_class: 'Premium Economy',
        },
        legs_count: '2',
        number_of_passengers: '2',
        travel_mode: 'multileg',
      },
    ],
  }),
)

export type AirtravelMultilegRequest = v.InferOutput<typeof AirtravelMultilegRequestSchema>

export const postAirtravelCoordinatesHandler = defineHandler({
  header: v.object({
    'content-type': v.pipe(
      v.string(),
      v.metadata({ examples: ['application/x-www-form-urlencoded'] }),
    ),
  }),
  form: v.object({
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
    destination_airport_latitude: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.description('Destination latitude (like:  50.870752, value = -90<=x<=90)'),
      v.metadata({ examples: [24.9056] }),
    ),
    destination_airport_longitude: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.description('Destination longitude (like:  4.669490, value = -180<=x<=180)'),
      v.metadata({ examples: [67.1569] }),
    ),
    number_of_passengers: v.pipe(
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
      v.description('Number of passengers (like: 1, 2 ,3 )'),
      v.metadata({ examples: [2] }),
    ),
    origin_airport_latitude: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.description('Origin latitude (like: 23.372628 value = -90<=x<=90 )'),
      v.metadata({ examples: [31.5208] }),
    ),
    origin_airport_longitude: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.description('Origin longitude (like: 113.159339, value = -180<=x<=180 )'),
      v.metadata({ examples: [74.4028] }),
    ),
    travel_class: v.pipe(
      v.string(),
      v.description(
        "Travel class can be 'First Class', 'Economy', 'Business' or 'Premium Economy'",
      ),
      v.metadata({ examples: ['Economy'] }),
    ),
    travel_mode: v.pipe(
      v.string(),
      v.description("Travel mode can be 'one way' or 'round trip'"),
      v.metadata({ examples: ['round trip'] }),
    ),
  }),
})

export const patchAirtravelCoordinatesConfirmCarbonOffsetHandler = defineHandler({
  form: v.object({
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
      v.pipe(v.string(), v.description('Contact first name'), v.metadata({ examples: ['abc'] })),
    ),
    contactLastName: v.optional(
      v.pipe(v.string(), v.description('Contact last name'), v.metadata({ examples: ['xyz'] })),
    ),
    transaction_id: v.pipe(
      v.string(),
      v.description('transaction_id'),
      v.metadata({ examples: ['60a78ed201d88997746c91b5'] }),
    ),
  }),
})

export const patchAirtravelCoordinatesConfirmPaymentHandler = defineHandler({
  form: v.object({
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
      v.metadata({ examples: ['60a78ed201d88997746c91b5'] }),
    ),
  }),
})

export const patchAirtravelCoordinatesConfirmPlantingHandler = defineHandler({
  form: v.object({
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
      v.metadata({ examples: ['60a78ed201d88997746c91b5'] }),
    ),
  }),
})

export const patchAirtravelCoordinatesConfirmTransactionHandler = defineHandler({
  form: v.object({
    confirmTransaction: v.pipe(
      v.string(),
      v.description('Confirm Payment Of Transaction (Value = y/n)'),
      v.metadata({ examples: ['y'] }),
    ),
    transaction_id: v.pipe(
      v.string(),
      v.description('transaction_id'),
      v.metadata({ examples: ['60a78ed201d88997746c91b5'] }),
    ),
  }),
})

export const postAirtravelMultilegHandler = defineHandler({ json: AirtravelMultilegRequestSchema })

export const patchAirtravelMultilegConfirmCarbonOffsetHandler = defineHandler({
  form: v.object({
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
      v.pipe(v.string(), v.description('Contact first name'), v.metadata({ examples: ['abc'] })),
    ),
    contactLastName: v.optional(
      v.pipe(v.string(), v.description('Contact last name'), v.metadata({ examples: ['xyz'] })),
    ),
    transaction_id: v.pipe(
      v.string(),
      v.description('transaction_id'),
      v.metadata({ examples: ['60a75c0e94c8cb95a6d0e02e'] }),
    ),
  }),
})

export const patchAirtravelMultilegConfirmPaymentHandler = defineHandler({
  form: v.object({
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
      v.metadata({ examples: ['60a75c0e94c8cb95a6d0e02e'] }),
    ),
  }),
})

export const patchAirtravelMultilegConfirmPlantingHandler = defineHandler({
  form: v.object({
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
      v.metadata({ examples: ['60a75c0e94c8cb95a6d0e02e'] }),
    ),
  }),
})

export const patchAirtravelMultilegConfirmTransactionHandler = defineHandler({
  form: v.object({
    confirmTransaction: v.pipe(
      v.string(),
      v.description('Confirm Payment Of Transaction (Value = y/n)'),
      v.metadata({ examples: ['y'] }),
    ),
    transaction_id: v.pipe(
      v.string(),
      v.description('transaction_id'),
      v.metadata({ examples: ['60a75c0e94c8cb95a6d0e02e'] }),
    ),
  }),
})

export const postEcommerceDeliveryHandler = defineHandler({
  header: v.object({
    'content-type': v.pipe(
      v.string(),
      v.metadata({ examples: ['application/x-www-form-urlencoded'] }),
    ),
  }),
  form: v.object({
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
})

export const patchEcommerceDeliveryConfirmCarbonOffsetHandler = defineHandler({
  form: v.object({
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
      v.pipe(v.string(), v.description('Contact first name'), v.metadata({ examples: ['abc'] })),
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
})

export const patchEcommerceDeliveryConfirmPaymentHandler = defineHandler({
  form: v.object({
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
})

export const patchEcommerceDeliveryConfirmPlantingHandler = defineHandler({
  form: v.object({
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
})

export const patchEcommerceDeliveryConfirmTransactionHandler = defineHandler({
  form: v.object({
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
})

export const postRequestApiKeyHandler = defineHandler({
  form: v.object({
    apiKey_l1: v.pipe(
      v.string(),
      v.description('Api Key for client'),
      v.metadata({ examples: ['qNahlSrEaduQ'] }),
    ),
    apiKey_l2: v.pipe(
      v.string(),
      v.description('Integration Partner Api Key'),
      v.metadata({ examples: ['eCqMeAfaDBWG'] }),
    ),
    email: v.pipe(
      v.string(),
      v.description('User email'),
      v.metadata({ examples: ['abcd@gmail.com'] }),
    ),
    password: v.pipe(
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
      v.description('User password'),
      v.metadata({ examples: [234] }),
    ),
    userFirstName: v.pipe(
      v.string(),
      v.description('User first name'),
      v.metadata({ examples: ['usman'] }),
    ),
    userLastName: v.pipe(
      v.string(),
      v.description('User last name'),
      v.metadata({ examples: ['ch'] }),
    ),
  }),
})

export const postRoadDistanceHandler = defineHandler({
  form: v.object({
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
    travel_distance: v.pipe(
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
      v.metadata({ examples: [2450] }),
    ),
    trip_end: v.pipe(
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
      v.description('timestamp in epoch time (like: 1606780799)'),
      v.metadata({ examples: [18] }),
    ),
    trip_start: v.pipe(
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
      v.description('timestamp in epoch time (like: 1604188800)'),
      v.metadata({ examples: [16] }),
    ),
    vehicle_make: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "vehicle make (like: Honda, Toyota, Smart), Required only when vehicle_type is 'personal car' ",
        ),
        v.metadata({ examples: ['Honda'] }),
      ),
    ),
    vehicle_type: v.pipe(
      v.string(),
      v.description("Vehicle type can be 'personal car', 'light truck' or 'heavy-duty truck'"),
      v.metadata({ examples: ['personal car'] }),
    ),
    vehicle_year: v.optional(
      v.pipe(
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
        v.description(
          "vehicle year (like: 2010, 2015, 2019), Required only when vehicle_type is 'personal car' ",
        ),
        v.metadata({ examples: [2010] }),
      ),
    ),
  }),
})

export const patchRoadDistanceConfirmCarbonOffsetHandler = defineHandler({
  form: v.object({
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
      v.pipe(v.string(), v.description('Contact first name'), v.metadata({ examples: ['abc'] })),
    ),
    contactLastName: v.optional(
      v.pipe(v.string(), v.description('Contact last name'), v.metadata({ examples: ['xyz'] })),
    ),
    transaction_id: v.pipe(
      v.string(),
      v.description('transaction_id'),
      v.metadata({ examples: ['60a7823401d88997746c91a7'] }),
    ),
  }),
})

export const patchRoadDistanceConfirmPaymentHandler = defineHandler({
  form: v.object({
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
      v.metadata({ examples: ['60a7823401d88997746c91a7'] }),
    ),
  }),
})

export const patchRoadDistanceConfirmPlantingHandler = defineHandler({
  form: v.object({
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
      v.metadata({ examples: ['60a7823401d88997746c91a7'] }),
    ),
  }),
})

export const patchRoadDistanceConfirmTransactionHandler = defineHandler({
  form: v.object({
    confirmTransaction: v.pipe(
      v.string(),
      v.description('Confirm Payment Of Transaction (Value = y/n)'),
      v.metadata({ examples: ['y'] }),
    ),
    transaction_id: v.pipe(
      v.string(),
      v.description('transaction_id'),
      v.metadata({ examples: ['60a7823401d88997746c91a7'] }),
    ),
  }),
})

export const postUrbanDeliveryHandler = defineHandler({
  form: v.object({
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
    destination_latitude: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.description('Destination latitude (like: 50.870752, value = -90<=x<=90)'),
      v.metadata({ examples: [-89.870752] }),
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
      v.description('Destination longitude (like: 4.669490, value = -180<=x<=180)'),
      v.metadata({ examples: [179.66949] }),
    ),
    item_count: v.pipe(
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
      v.description("item_count' (like:2, value = 0<x<=100)"),
      v.metadata({ examples: [3] }),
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
      v.description('Origin latitude (like: 23.372628, value = -90<=x<=90)'),
      v.metadata({ examples: [-89.372628] }),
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
      v.description('Origin longitude (like: 113.159339, value = -180<=x<=180)'),
      v.metadata({ examples: [-179.159339] }),
    ),
    vehicle_type: v.pipe(
      v.string(),
      v.description('Vehicle type (like: private car, motorcycle,cargo van,zero-emission)'),
      v.metadata({ examples: ['PRIVATE CAR'] }),
    ),
  }),
})

export const patchUrbanDeliveryConfirmCarbonOffsetHandler = defineHandler({
  form: v.object({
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
      v.pipe(v.string(), v.description('Contact first name'), v.metadata({ examples: ['abc'] })),
    ),
    contactLastName: v.optional(
      v.pipe(v.string(), v.description('Contact last name'), v.metadata({ examples: ['xyz'] })),
    ),
    transaction_id: v.pipe(
      v.string(),
      v.description('transaction_id'),
      v.metadata({ examples: ['60a7875a01d88997746c91ae'] }),
    ),
  }),
})

export const patchUrbanDeliveryConfirmPaymentHandler = defineHandler({
  form: v.object({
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
      v.metadata({ examples: ['60a7875a01d88997746c91ae'] }),
    ),
  }),
})

export const patchUrbanDeliveryConfirmPlantingHandler = defineHandler({
  form: v.object({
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
      v.metadata({ examples: ['60a7875a01d88997746c91ae'] }),
    ),
  }),
})

export const patchUrbanDeliveryConfirmTransactionHandler = defineHandler({
  form: v.object({
    confirmTransaction: v.pipe(
      v.string(),
      v.description('Confirm Payment Of Transaction (Value = y/n)'),
      v.metadata({ examples: ['y'] }),
    ),
    transaction_id: v.pipe(
      v.string(),
      v.description('transaction_id'),
      v.metadata({ examples: ['60a7875a01d88997746c91ae'] }),
    ),
  }),
})
