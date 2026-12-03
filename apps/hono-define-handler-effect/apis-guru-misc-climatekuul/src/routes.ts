import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const Leg1Schema = Schema.Struct({
  destination_airport_code: Schema.String,
  origin_airport_code: Schema.String,
  travel_class: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    { destination_airport_code: 'DXB', origin_airport_code: 'KHI', travel_class: 'Economy' },
  ],
})

export type Leg1 = Schema.Schema.Type<typeof Leg1Schema>

export const AirtravelMultilegRequestSchema = Schema.Struct({
  apiKey_l1: Schema.String,
  apiKey_l2: Schema.String,
  contactEmail: Schema.String,
  contactFirstName: Schema.String,
  contactLastName: Schema.String,
  leg1: Leg1Schema,
  leg2: Leg1Schema,
  leg3: Leg1Schema,
  legs_count: Schema.String,
  number_of_passengers: Schema.String,
  travel_mode: Schema.String,
}).annotate({
  jsonSchemaExamples: [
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
})

export type AirtravelMultilegRequest = Schema.Schema.Type<typeof AirtravelMultilegRequestSchema>

export const postAirtravelCoordinatesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.annotate({
        jsonSchemaExamples: ['application/x-www-form-urlencoded'],
      }),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiKey_l1: Schema.String.annotate({
        description: 'Client Api Key',
        jsonSchemaExamples: ['d95fead6-e8a6-4547-9fb9-7835101a3960'],
      }),
      apiKey_l2: Schema.String.annotate({
        description: 'Integration Partner Api Key',
        jsonSchemaExamples: ['c60f8db5-7204-4427-960d-27400c38b166'],
      }),
      destination_airport_latitude: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({
          description: 'Destination latitude (like:  50.870752, value = -90<=x<=90)',
          jsonSchemaExamples: [24.9056],
        }),
      destination_airport_longitude: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({
          description: 'Destination longitude (like:  4.669490, value = -180<=x<=180)',
          jsonSchemaExamples: [67.1569],
        }),
      number_of_passengers: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({
          description: 'Number of passengers (like: 1, 2 ,3 )',
          jsonSchemaExamples: [2],
        }),
      origin_airport_latitude: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({
          description: 'Origin latitude (like: 23.372628 value = -90<=x<=90 )',
          jsonSchemaExamples: [31.5208],
        }),
      origin_airport_longitude: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({
          description: 'Origin longitude (like: 113.159339, value = -180<=x<=180 )',
          jsonSchemaExamples: [74.4028],
        }),
      travel_class: Schema.String.annotate({
        description:
          "Travel class can be 'First Class', 'Economy', 'Business' or 'Premium Economy'",
        jsonSchemaExamples: ['Economy'],
      }),
      travel_mode: Schema.String.annotate({
        description: "Travel mode can be 'one way' or 'round trip'",
        jsonSchemaExamples: ['round trip'],
      }),
    }),
  ),
})

export const patchAirtravelCoordinatesConfirmCarbonOffsetHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      carbonOffset: Schema.String.annotate({
        description: 'Confirm Carbon Offset (Value = y/n)',
        jsonSchemaExamples: ['y'],
      }),
      contactEmail: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Contact email',
          jsonSchemaExamples: ['example@example.com'],
        }),
      ),
      contactFirstName: Schema.optionalKey(
        Schema.String.annotate({ description: 'Contact first name', jsonSchemaExamples: ['abc'] }),
      ),
      contactLastName: Schema.optionalKey(
        Schema.String.annotate({ description: 'Contact last name', jsonSchemaExamples: ['xyz'] }),
      ),
      transaction_id: Schema.String.annotate({
        description: 'transaction_id',
        jsonSchemaExamples: ['60a78ed201d88997746c91b5'],
      }),
    }),
  ),
})

export const patchAirtravelCoordinatesConfirmPaymentHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiKey_l1: Schema.String.annotate({
        description: 'apikey_l1 (Like: d95fead6-e8a6-4247-9fb9-7835101a4560)',
        jsonSchemaExamples: ['d95fead6-e8a6-4247-9fb9-7835101a4560'],
      }),
      apiKey_l2: Schema.String.annotate({
        description: 'apikey_l2 (Like: c60f8db5-7904-4227-960d-27400c38b166)',
        jsonSchemaExamples: ['c60f8db5-7904-4227-960d-27400c38b166'],
      }),
      confirmPayment: Schema.String.annotate({
        description: 'Confirm Payment (Value = y/n)',
        jsonSchemaExamples: ['y'],
      }),
      paymentID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ description: 'Payment Id', jsonSchemaExamples: [34567878] }),
      transaction_id: Schema.String.annotate({
        description: 'transaction_id',
        jsonSchemaExamples: ['60a78ed201d88997746c91b5'],
      }),
    }),
  ),
})

export const patchAirtravelCoordinatesConfirmPlantingHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiKey_l1: Schema.String.annotate({
        description: 'apikey_l1 (Like: d95fead6-e8a6-4247-9fb9-7835101a4560)',
        jsonSchemaExamples: ['d95fead6-e8a6-4247-9fb9-7835101a4560'],
      }),
      apiKey_l2: Schema.String.annotate({
        description: 'apikey_l2 (Like: c60f8db5-7904-4227-960d-27400c38b166)',
        jsonSchemaExamples: ['c60f8db5-7904-4227-960d-27400c38b166'],
      }),
      confirmPlanting: Schema.String.annotate({
        description: 'Confirm Planting (Value = y/n)',
        jsonSchemaExamples: ['y'],
      }),
      transaction_id: Schema.String.annotate({
        description: 'transaction_id',
        jsonSchemaExamples: ['60a78ed201d88997746c91b5'],
      }),
    }),
  ),
})

export const patchAirtravelCoordinatesConfirmTransactionHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      confirmTransaction: Schema.String.annotate({
        description: 'Confirm Payment Of Transaction (Value = y/n)',
        jsonSchemaExamples: ['y'],
      }),
      transaction_id: Schema.String.annotate({
        description: 'transaction_id',
        jsonSchemaExamples: ['60a78ed201d88997746c91b5'],
      }),
    }),
  ),
})

export const postAirtravelMultilegHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AirtravelMultilegRequestSchema),
})

export const patchAirtravelMultilegConfirmCarbonOffsetHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      carbonOffset: Schema.String.annotate({
        description: 'Confirm Carbon Offset (Value = y/n)',
        jsonSchemaExamples: ['y'],
      }),
      contactEmail: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Contact email',
          jsonSchemaExamples: ['example@example.com'],
        }),
      ),
      contactFirstName: Schema.optionalKey(
        Schema.String.annotate({ description: 'Contact first name', jsonSchemaExamples: ['abc'] }),
      ),
      contactLastName: Schema.optionalKey(
        Schema.String.annotate({ description: 'Contact last name', jsonSchemaExamples: ['xyz'] }),
      ),
      transaction_id: Schema.String.annotate({
        description: 'transaction_id',
        jsonSchemaExamples: ['60a75c0e94c8cb95a6d0e02e'],
      }),
    }),
  ),
})

export const patchAirtravelMultilegConfirmPaymentHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiKey_l1: Schema.String.annotate({
        description: 'apikey_l1 (Like: d95fead6-e8a6-4247-9fb9-7835101a4560)',
        jsonSchemaExamples: ['d95fead6-e8a6-4247-9fb9-7835101a4560'],
      }),
      apiKey_l2: Schema.String.annotate({
        description: 'apikey_l2 (Like: c60f8db5-7904-4227-960d-27400c38b166)',
        jsonSchemaExamples: ['c60f8db5-7904-4227-960d-27400c38b166'],
      }),
      confirmPayment: Schema.String.annotate({
        description: 'Confirm Payment (Value = y/n)',
        jsonSchemaExamples: ['y'],
      }),
      paymentID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ description: 'Payment Id', jsonSchemaExamples: [34567878] }),
      transaction_id: Schema.String.annotate({
        description: 'transaction_id',
        jsonSchemaExamples: ['60a75c0e94c8cb95a6d0e02e'],
      }),
    }),
  ),
})

export const patchAirtravelMultilegConfirmPlantingHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiKey_l1: Schema.String.annotate({
        description: 'apikey_l1 (Like: d95fead6-e8a6-4247-9fb9-7835101a4560)',
        jsonSchemaExamples: ['d95fead6-e8a6-4247-9fb9-7835101a4560'],
      }),
      apiKey_l2: Schema.String.annotate({
        description: 'apikey_l2 (Like: c60f8db5-7904-4227-960d-27400c38b166)',
        jsonSchemaExamples: ['c60f8db5-7904-4227-960d-27400c38b166'],
      }),
      confirmPlanting: Schema.String.annotate({
        description: 'Confirm Planting (Value = y/n)',
        jsonSchemaExamples: ['y'],
      }),
      transaction_id: Schema.String.annotate({
        description: 'transaction_id',
        jsonSchemaExamples: ['60a75c0e94c8cb95a6d0e02e'],
      }),
    }),
  ),
})

export const patchAirtravelMultilegConfirmTransactionHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      confirmTransaction: Schema.String.annotate({
        description: 'Confirm Payment Of Transaction (Value = y/n)',
        jsonSchemaExamples: ['y'],
      }),
      transaction_id: Schema.String.annotate({
        description: 'transaction_id',
        jsonSchemaExamples: ['60a75c0e94c8cb95a6d0e02e'],
      }),
    }),
  ),
})

export const postEcommerceDeliveryHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.annotate({
        jsonSchemaExamples: ['application/x-www-form-urlencoded'],
      }),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiKey_l1: Schema.String.annotate({
        description: 'Client Api Key',
        jsonSchemaExamples: ['d95fead6-e8a6-4547-9fb9-7835101a3960'],
      }),
      apiKey_l2: Schema.String.annotate({
        description: 'Integration Partner Api Key',
        jsonSchemaExamples: ['c60f8db5-7204-4427-960d-27400c38b166'],
      }),
      destination_airport_code: Schema.optionalKey(
        Schema.String.annotate({
          description: 'valid airport code of destination',
          jsonSchemaExamples: ['BRU'],
        }),
      ),
      destination_latitude: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({
          description: 'valid latitude of destination',
          jsonSchemaExamples: [50.870752],
        }),
      destination_longitude: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ description: 'valid longitude of destination', jsonSchemaExamples: [4.66949] }),
      origin_airport_code: Schema.optionalKey(
        Schema.String.annotate({
          description: 'valid airport code of origin',
          jsonSchemaExamples: ['KHI'],
        }),
      ),
      origin_latitude: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ description: 'valid latitude of origin', jsonSchemaExamples: [23.372628] }),
      origin_longitude: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ description: 'valid longitude of origin', jsonSchemaExamples: [113.159339] }),
      volumetric_weight: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ description: "Volumetric weight' (like:2.70)", jsonSchemaExamples: [2.7] }),
      waybill_type: Schema.String.annotate({
        description: "this can be 'air only', 'road only' or 'air and road'",
        jsonSchemaExamples: ['road only'],
      }),
    }),
  ),
})

export const patchEcommerceDeliveryConfirmCarbonOffsetHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      carbonOffset: Schema.String.annotate({
        description: 'Confirm Carbon Offset (Value = y/n)',
        jsonSchemaExamples: ['y'],
      }),
      contactEmail: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Contact email',
          jsonSchemaExamples: ['example@example.com'],
        }),
      ),
      contactFirstName: Schema.optionalKey(
        Schema.String.annotate({ description: 'Contact first name', jsonSchemaExamples: ['abc'] }),
      ),
      contactLastName: Schema.optionalKey(
        Schema.String.annotate({ description: 'Contact last name', jsonSchemaExamples: ['xyz'] }),
      ),
      transaction_id: Schema.String.annotate({
        description: 'transaction_id',
        jsonSchemaExamples: ['60a766d401d88997746c91a0'],
      }),
    }),
  ),
})

export const patchEcommerceDeliveryConfirmPaymentHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiKey_l1: Schema.String.annotate({
        description: 'apikey_l1 (Like: d95fead6-e8a6-4247-9fb9-7835101a4560)',
        jsonSchemaExamples: ['d95fead6-e8a6-4247-9fb9-7835101a4560'],
      }),
      apiKey_l2: Schema.String.annotate({
        description: 'apikey_l2 (Like: c60f8db5-7904-4227-960d-27400c38b166)',
        jsonSchemaExamples: ['c60f8db5-7904-4227-960d-27400c38b166'],
      }),
      confirmPayment: Schema.String.annotate({
        description: 'Confirm Payment (Value = y/n)',
        jsonSchemaExamples: ['y'],
      }),
      paymentID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ description: 'Payment Id', jsonSchemaExamples: [34567878] }),
      transaction_id: Schema.String.annotate({
        description: 'transaction_id',
        jsonSchemaExamples: ['60a766d401d88997746c91a0'],
      }),
    }),
  ),
})

export const patchEcommerceDeliveryConfirmPlantingHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiKey_l1: Schema.String.annotate({
        description: 'apikey_l1 (Like: d95fead6-e8a6-4247-9fb9-7835101a4560)',
        jsonSchemaExamples: ['d95fead6-e8a6-4247-9fb9-7835101a4560'],
      }),
      apiKey_l2: Schema.String.annotate({
        description: 'apikey_l2 (Like: c60f8db5-7904-4227-960d-27400c38b166)',
        jsonSchemaExamples: ['c60f8db5-7904-4227-960d-27400c38b166'],
      }),
      confirmPlanting: Schema.String.annotate({
        description: 'Confirm Planting (Value = y/n)',
        jsonSchemaExamples: ['y'],
      }),
      transaction_id: Schema.String.annotate({
        description: 'transaction_id',
        jsonSchemaExamples: ['60a766d401d88997746c91a0'],
      }),
    }),
  ),
})

export const patchEcommerceDeliveryConfirmTransactionHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      confirmTransaction: Schema.String.annotate({
        description: 'Confirm Payment Of Transaction (Value = y/n)',
        jsonSchemaExamples: ['y'],
      }),
      transaction_id: Schema.String.annotate({
        description: 'transaction_id',
        jsonSchemaExamples: ['60a766d401d88997746c91a0'],
      }),
    }),
  ),
})

export const postRequestApiKeyHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiKey_l1: Schema.String.annotate({
        description: 'Api Key for client',
        jsonSchemaExamples: ['qNahlSrEaduQ'],
      }),
      apiKey_l2: Schema.String.annotate({
        description: 'Integration Partner Api Key',
        jsonSchemaExamples: ['eCqMeAfaDBWG'],
      }),
      email: Schema.String.annotate({
        description: 'User email',
        jsonSchemaExamples: ['abcd@gmail.com'],
      }),
      password: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ description: 'User password', jsonSchemaExamples: [234] }),
      userFirstName: Schema.String.annotate({
        description: 'User first name',
        jsonSchemaExamples: ['usman'],
      }),
      userLastName: Schema.String.annotate({
        description: 'User last name',
        jsonSchemaExamples: ['ch'],
      }),
    }),
  ),
})

export const postRoadDistanceHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiKey_l1: Schema.String.annotate({
        description: 'Client Api Key',
        jsonSchemaExamples: ['d95fead6-e8a6-4547-9fb9-7835101a3960'],
      }),
      apiKey_l2: Schema.String.annotate({
        description: 'Integration Partner Api Key',
        jsonSchemaExamples: ['c60f8db5-7204-4427-960d-27400c38b166'],
      }),
      travel_distance: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ jsonSchemaExamples: [2450] }),
      trip_end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({
          description: 'timestamp in epoch time (like: 1606780799)',
          jsonSchemaExamples: [18],
        }),
      trip_start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({
          description: 'timestamp in epoch time (like: 1604188800)',
          jsonSchemaExamples: [16],
        }),
      vehicle_make: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "vehicle make (like: Honda, Toyota, Smart), Required only when vehicle_type is 'personal car' ",
          jsonSchemaExamples: ['Honda'],
        }),
      ),
      vehicle_type: Schema.String.annotate({
        description: "Vehicle type can be 'personal car', 'light truck' or 'heavy-duty truck'",
        jsonSchemaExamples: ['personal car'],
      }),
      vehicle_year: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({
            description:
              "vehicle year (like: 2010, 2015, 2019), Required only when vehicle_type is 'personal car' ",
            jsonSchemaExamples: [2010],
          }),
      ),
    }),
  ),
})

export const patchRoadDistanceConfirmCarbonOffsetHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      carbonOffset: Schema.String.annotate({
        description: 'Confirm Carbon Offset (Value = y/n)',
        jsonSchemaExamples: ['y'],
      }),
      contactEmail: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Contact email',
          jsonSchemaExamples: ['example@example.com'],
        }),
      ),
      contactFirstName: Schema.optionalKey(
        Schema.String.annotate({ description: 'Contact first name', jsonSchemaExamples: ['abc'] }),
      ),
      contactLastName: Schema.optionalKey(
        Schema.String.annotate({ description: 'Contact last name', jsonSchemaExamples: ['xyz'] }),
      ),
      transaction_id: Schema.String.annotate({
        description: 'transaction_id',
        jsonSchemaExamples: ['60a7823401d88997746c91a7'],
      }),
    }),
  ),
})

export const patchRoadDistanceConfirmPaymentHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiKey_l1: Schema.String.annotate({
        description: 'apikey_l1 (Like: d95fead6-e8a6-4247-9fb9-7835101a4560)',
        jsonSchemaExamples: ['d95fead6-e8a6-4247-9fb9-7835101a4560'],
      }),
      apiKey_l2: Schema.String.annotate({
        description: 'apikey_l2 (Like: c60f8db5-7904-4227-960d-27400c38b166)',
        jsonSchemaExamples: ['c60f8db5-7904-4227-960d-27400c38b166'],
      }),
      confirmPayment: Schema.String.annotate({
        description: 'Confirm Payment (Value = y/n)',
        jsonSchemaExamples: ['y'],
      }),
      paymentID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ description: 'Payment Id', jsonSchemaExamples: [34567878] }),
      transaction_id: Schema.String.annotate({
        description: 'transaction_id',
        jsonSchemaExamples: ['60a7823401d88997746c91a7'],
      }),
    }),
  ),
})

export const patchRoadDistanceConfirmPlantingHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiKey_l1: Schema.String.annotate({
        description: 'apikey_l1 (Like: d95fead6-e8a6-4247-9fb9-7835101a4560)',
        jsonSchemaExamples: ['d95fead6-e8a6-4247-9fb9-7835101a4560'],
      }),
      apiKey_l2: Schema.String.annotate({
        description: 'apikey_l2 (Like: c60f8db5-7904-4227-960d-27400c38b166)',
        jsonSchemaExamples: ['c60f8db5-7904-4227-960d-27400c38b166'],
      }),
      confirmPlanting: Schema.String.annotate({
        description: 'Confirm Planting (Value = y/n)',
        jsonSchemaExamples: ['y'],
      }),
      transaction_id: Schema.String.annotate({
        description: 'transaction_id',
        jsonSchemaExamples: ['60a7823401d88997746c91a7'],
      }),
    }),
  ),
})

export const patchRoadDistanceConfirmTransactionHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      confirmTransaction: Schema.String.annotate({
        description: 'Confirm Payment Of Transaction (Value = y/n)',
        jsonSchemaExamples: ['y'],
      }),
      transaction_id: Schema.String.annotate({
        description: 'transaction_id',
        jsonSchemaExamples: ['60a7823401d88997746c91a7'],
      }),
    }),
  ),
})

export const postUrbanDeliveryHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiKey_l1: Schema.String.annotate({
        description: 'Client Api Key',
        jsonSchemaExamples: ['d95fead6-e8a6-4547-9fb9-7835101a3960'],
      }),
      apiKey_l2: Schema.String.annotate({
        description: 'Integration Partner Api Key',
        jsonSchemaExamples: ['c60f8db5-7204-4427-960d-27400c38b166'],
      }),
      destination_latitude: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({
          description: 'Destination latitude (like: 50.870752, value = -90<=x<=90)',
          jsonSchemaExamples: [-89.870752],
        }),
      destination_longitude: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({
          description: 'Destination longitude (like: 4.669490, value = -180<=x<=180)',
          jsonSchemaExamples: [179.66949],
        }),
      item_count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({
          description: "item_count' (like:2, value = 0<x<=100)",
          jsonSchemaExamples: [3],
        }),
      origin_latitude: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({
          description: 'Origin latitude (like: 23.372628, value = -90<=x<=90)',
          jsonSchemaExamples: [-89.372628],
        }),
      origin_longitude: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({
          description: 'Origin longitude (like: 113.159339, value = -180<=x<=180)',
          jsonSchemaExamples: [-179.159339],
        }),
      vehicle_type: Schema.String.annotate({
        description: 'Vehicle type (like: private car, motorcycle,cargo van,zero-emission)',
        jsonSchemaExamples: ['PRIVATE CAR'],
      }),
    }),
  ),
})

export const patchUrbanDeliveryConfirmCarbonOffsetHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      carbonOffset: Schema.String.annotate({
        description: 'Confirm Carbon Offset (Value = y/n)',
        jsonSchemaExamples: ['y'],
      }),
      contactEmail: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Contact email',
          jsonSchemaExamples: ['example@example.com'],
        }),
      ),
      contactFirstName: Schema.optionalKey(
        Schema.String.annotate({ description: 'Contact first name', jsonSchemaExamples: ['abc'] }),
      ),
      contactLastName: Schema.optionalKey(
        Schema.String.annotate({ description: 'Contact last name', jsonSchemaExamples: ['xyz'] }),
      ),
      transaction_id: Schema.String.annotate({
        description: 'transaction_id',
        jsonSchemaExamples: ['60a7875a01d88997746c91ae'],
      }),
    }),
  ),
})

export const patchUrbanDeliveryConfirmPaymentHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiKey_l1: Schema.String.annotate({
        description: 'apikey_l1 (Like: d95fead6-e8a6-4247-9fb9-7835101a4560)',
        jsonSchemaExamples: ['d95fead6-e8a6-4247-9fb9-7835101a4560'],
      }),
      apiKey_l2: Schema.String.annotate({
        description: 'apikey_l2 (Like: c60f8db5-7904-4227-960d-27400c38b166)',
        jsonSchemaExamples: ['c60f8db5-7904-4227-960d-27400c38b166'],
      }),
      confirmPayment: Schema.String.annotate({
        description: 'Confirm Payment (Value = y/n)',
        jsonSchemaExamples: ['y'],
      }),
      paymentID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ description: 'Payment Id', jsonSchemaExamples: [34567878] }),
      transaction_id: Schema.String.annotate({
        description: 'transaction_id',
        jsonSchemaExamples: ['60a7875a01d88997746c91ae'],
      }),
    }),
  ),
})

export const patchUrbanDeliveryConfirmPlantingHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiKey_l1: Schema.String.annotate({
        description: 'apikey_l1 (Like: d95fead6-e8a6-4247-9fb9-7835101a4560)',
        jsonSchemaExamples: ['d95fead6-e8a6-4247-9fb9-7835101a4560'],
      }),
      apiKey_l2: Schema.String.annotate({
        description: 'apikey_l2 (Like: c60f8db5-7904-4227-960d-27400c38b166)',
        jsonSchemaExamples: ['c60f8db5-7904-4227-960d-27400c38b166'],
      }),
      confirmPlanting: Schema.String.annotate({
        description: 'Confirm Planting (Value = y/n)',
        jsonSchemaExamples: ['y'],
      }),
      transaction_id: Schema.String.annotate({
        description: 'transaction_id',
        jsonSchemaExamples: ['60a7875a01d88997746c91ae'],
      }),
    }),
  ),
})

export const patchUrbanDeliveryConfirmTransactionHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      confirmTransaction: Schema.String.annotate({
        description: 'Confirm Payment Of Transaction (Value = y/n)',
        jsonSchemaExamples: ['y'],
      }),
      transaction_id: Schema.String.annotate({
        description: 'transaction_id',
        jsonSchemaExamples: ['60a7875a01d88997746c91ae'],
      }),
    }),
  ),
})
