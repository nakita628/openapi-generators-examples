import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const Leg1Schema = z
  .object({
    destination_airport_code: z.string(),
    origin_airport_code: z.string(),
    travel_class: z.string(),
  })
  .meta({
    examples: [
      { destination_airport_code: 'DXB', origin_airport_code: 'KHI', travel_class: 'Economy' },
    ],
  })

export type Leg1 = z.infer<typeof Leg1Schema>

export const AirtravelMultilegRequestSchema = z
  .object({
    apiKey_l1: z.string(),
    apiKey_l2: z.string(),
    contactEmail: z.string(),
    contactFirstName: z.string(),
    contactLastName: z.string(),
    leg1: Leg1Schema,
    leg2: Leg1Schema,
    leg3: Leg1Schema,
    legs_count: z.string(),
    number_of_passengers: z.string(),
    travel_mode: z.string(),
  })
  .meta({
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
  })

export type AirtravelMultilegRequest = z.infer<typeof AirtravelMultilegRequestSchema>

export const postAirtravelCoordinatesHandler = defineHandler({
  header: z.object({
    'content-type': z.string().meta({ examples: ['application/x-www-form-urlencoded'] }),
  }),
  form: z.object({
    apiKey_l1: z
      .string()
      .meta({ description: 'Client Api Key', examples: ['d95fead6-e8a6-4547-9fb9-7835101a3960'] }),
    apiKey_l2: z
      .string()
      .meta({
        description: 'Integration Partner Api Key',
        examples: ['c60f8db5-7204-4427-960d-27400c38b166'],
      }),
    destination_airport_latitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({
        description: 'Destination latitude (like:  50.870752, value = -90<=x<=90)',
        examples: [24.9056],
      }),
    destination_airport_longitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({
        description: 'Destination longitude (like:  4.669490, value = -180<=x<=180)',
        examples: [67.1569],
      }),
    number_of_passengers: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Number of passengers (like: 1, 2 ,3 )', examples: [2] }),
    origin_airport_latitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({
        description: 'Origin latitude (like: 23.372628 value = -90<=x<=90 )',
        examples: [31.5208],
      }),
    origin_airport_longitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({
        description: 'Origin longitude (like: 113.159339, value = -180<=x<=180 )',
        examples: [74.4028],
      }),
    travel_class: z
      .string()
      .meta({
        description:
          "Travel class can be 'First Class', 'Economy', 'Business' or 'Premium Economy'",
        examples: ['Economy'],
      }),
    travel_mode: z
      .string()
      .meta({
        description: "Travel mode can be 'one way' or 'round trip'",
        examples: ['round trip'],
      }),
  }),
})

export const patchAirtravelCoordinatesConfirmCarbonOffsetHandler = defineHandler({
  form: z.object({
    carbonOffset: z
      .string()
      .meta({ description: 'Confirm Carbon Offset (Value = y/n)', examples: ['y'] }),
    contactEmail: z
      .string()
      .meta({ description: 'Contact email', examples: ['example@example.com'] })
      .exactOptional(),
    contactFirstName: z
      .string()
      .meta({ description: 'Contact first name', examples: ['abc'] })
      .exactOptional(),
    contactLastName: z
      .string()
      .meta({ description: 'Contact last name', examples: ['xyz'] })
      .exactOptional(),
    transaction_id: z
      .string()
      .meta({ description: 'transaction_id', examples: ['60a78ed201d88997746c91b5'] }),
  }),
})

export const patchAirtravelCoordinatesConfirmPaymentHandler = defineHandler({
  form: z.object({
    apiKey_l1: z
      .string()
      .meta({
        description: 'apikey_l1 (Like: d95fead6-e8a6-4247-9fb9-7835101a4560)',
        examples: ['d95fead6-e8a6-4247-9fb9-7835101a4560'],
      }),
    apiKey_l2: z
      .string()
      .meta({
        description: 'apikey_l2 (Like: c60f8db5-7904-4227-960d-27400c38b166)',
        examples: ['c60f8db5-7904-4227-960d-27400c38b166'],
      }),
    confirmPayment: z
      .string()
      .meta({ description: 'Confirm Payment (Value = y/n)', examples: ['y'] }),
    paymentID: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Payment Id', examples: [34567878] }),
    transaction_id: z
      .string()
      .meta({ description: 'transaction_id', examples: ['60a78ed201d88997746c91b5'] }),
  }),
})

export const patchAirtravelCoordinatesConfirmPlantingHandler = defineHandler({
  form: z.object({
    apiKey_l1: z
      .string()
      .meta({
        description: 'apikey_l1 (Like: d95fead6-e8a6-4247-9fb9-7835101a4560)',
        examples: ['d95fead6-e8a6-4247-9fb9-7835101a4560'],
      }),
    apiKey_l2: z
      .string()
      .meta({
        description: 'apikey_l2 (Like: c60f8db5-7904-4227-960d-27400c38b166)',
        examples: ['c60f8db5-7904-4227-960d-27400c38b166'],
      }),
    confirmPlanting: z
      .string()
      .meta({ description: 'Confirm Planting (Value = y/n)', examples: ['y'] }),
    transaction_id: z
      .string()
      .meta({ description: 'transaction_id', examples: ['60a78ed201d88997746c91b5'] }),
  }),
})

export const patchAirtravelCoordinatesConfirmTransactionHandler = defineHandler({
  form: z.object({
    confirmTransaction: z
      .string()
      .meta({ description: 'Confirm Payment Of Transaction (Value = y/n)', examples: ['y'] }),
    transaction_id: z
      .string()
      .meta({ description: 'transaction_id', examples: ['60a78ed201d88997746c91b5'] }),
  }),
})

export const postAirtravelMultilegHandler = defineHandler({ json: AirtravelMultilegRequestSchema })

export const patchAirtravelMultilegConfirmCarbonOffsetHandler = defineHandler({
  form: z.object({
    carbonOffset: z
      .string()
      .meta({ description: 'Confirm Carbon Offset (Value = y/n)', examples: ['y'] }),
    contactEmail: z
      .string()
      .meta({ description: 'Contact email', examples: ['example@example.com'] })
      .exactOptional(),
    contactFirstName: z
      .string()
      .meta({ description: 'Contact first name', examples: ['abc'] })
      .exactOptional(),
    contactLastName: z
      .string()
      .meta({ description: 'Contact last name', examples: ['xyz'] })
      .exactOptional(),
    transaction_id: z
      .string()
      .meta({ description: 'transaction_id', examples: ['60a75c0e94c8cb95a6d0e02e'] }),
  }),
})

export const patchAirtravelMultilegConfirmPaymentHandler = defineHandler({
  form: z.object({
    apiKey_l1: z
      .string()
      .meta({
        description: 'apikey_l1 (Like: d95fead6-e8a6-4247-9fb9-7835101a4560)',
        examples: ['d95fead6-e8a6-4247-9fb9-7835101a4560'],
      }),
    apiKey_l2: z
      .string()
      .meta({
        description: 'apikey_l2 (Like: c60f8db5-7904-4227-960d-27400c38b166)',
        examples: ['c60f8db5-7904-4227-960d-27400c38b166'],
      }),
    confirmPayment: z
      .string()
      .meta({ description: 'Confirm Payment (Value = y/n)', examples: ['y'] }),
    paymentID: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Payment Id', examples: [34567878] }),
    transaction_id: z
      .string()
      .meta({ description: 'transaction_id', examples: ['60a75c0e94c8cb95a6d0e02e'] }),
  }),
})

export const patchAirtravelMultilegConfirmPlantingHandler = defineHandler({
  form: z.object({
    apiKey_l1: z
      .string()
      .meta({
        description: 'apikey_l1 (Like: d95fead6-e8a6-4247-9fb9-7835101a4560)',
        examples: ['d95fead6-e8a6-4247-9fb9-7835101a4560'],
      }),
    apiKey_l2: z
      .string()
      .meta({
        description: 'apikey_l2 (Like: c60f8db5-7904-4227-960d-27400c38b166)',
        examples: ['c60f8db5-7904-4227-960d-27400c38b166'],
      }),
    confirmPlanting: z
      .string()
      .meta({ description: 'Confirm Planting (Value = y/n)', examples: ['y'] }),
    transaction_id: z
      .string()
      .meta({ description: 'transaction_id', examples: ['60a75c0e94c8cb95a6d0e02e'] }),
  }),
})

export const patchAirtravelMultilegConfirmTransactionHandler = defineHandler({
  form: z.object({
    confirmTransaction: z
      .string()
      .meta({ description: 'Confirm Payment Of Transaction (Value = y/n)', examples: ['y'] }),
    transaction_id: z
      .string()
      .meta({ description: 'transaction_id', examples: ['60a75c0e94c8cb95a6d0e02e'] }),
  }),
})

export const postEcommerceDeliveryHandler = defineHandler({
  header: z.object({
    'content-type': z.string().meta({ examples: ['application/x-www-form-urlencoded'] }),
  }),
  form: z.object({
    apiKey_l1: z
      .string()
      .meta({ description: 'Client Api Key', examples: ['d95fead6-e8a6-4547-9fb9-7835101a3960'] }),
    apiKey_l2: z
      .string()
      .meta({
        description: 'Integration Partner Api Key',
        examples: ['c60f8db5-7204-4427-960d-27400c38b166'],
      }),
    destination_airport_code: z
      .string()
      .meta({ description: 'valid airport code of destination', examples: ['BRU'] })
      .exactOptional(),
    destination_latitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ description: 'valid latitude of destination', examples: [50.870752] }),
    destination_longitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ description: 'valid longitude of destination', examples: [4.66949] }),
    origin_airport_code: z
      .string()
      .meta({ description: 'valid airport code of origin', examples: ['KHI'] })
      .exactOptional(),
    origin_latitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ description: 'valid latitude of origin', examples: [23.372628] }),
    origin_longitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ description: 'valid longitude of origin', examples: [113.159339] }),
    volumetric_weight: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ description: "Volumetric weight' (like:2.70)", examples: [2.7] }),
    waybill_type: z
      .string()
      .meta({
        description: "this can be 'air only', 'road only' or 'air and road'",
        examples: ['road only'],
      }),
  }),
})

export const patchEcommerceDeliveryConfirmCarbonOffsetHandler = defineHandler({
  form: z.object({
    carbonOffset: z
      .string()
      .meta({ description: 'Confirm Carbon Offset (Value = y/n)', examples: ['y'] }),
    contactEmail: z
      .string()
      .meta({ description: 'Contact email', examples: ['example@example.com'] })
      .exactOptional(),
    contactFirstName: z
      .string()
      .meta({ description: 'Contact first name', examples: ['abc'] })
      .exactOptional(),
    contactLastName: z
      .string()
      .meta({ description: 'Contact last name', examples: ['xyz'] })
      .exactOptional(),
    transaction_id: z
      .string()
      .meta({ description: 'transaction_id', examples: ['60a766d401d88997746c91a0'] }),
  }),
})

export const patchEcommerceDeliveryConfirmPaymentHandler = defineHandler({
  form: z.object({
    apiKey_l1: z
      .string()
      .meta({
        description: 'apikey_l1 (Like: d95fead6-e8a6-4247-9fb9-7835101a4560)',
        examples: ['d95fead6-e8a6-4247-9fb9-7835101a4560'],
      }),
    apiKey_l2: z
      .string()
      .meta({
        description: 'apikey_l2 (Like: c60f8db5-7904-4227-960d-27400c38b166)',
        examples: ['c60f8db5-7904-4227-960d-27400c38b166'],
      }),
    confirmPayment: z
      .string()
      .meta({ description: 'Confirm Payment (Value = y/n)', examples: ['y'] }),
    paymentID: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Payment Id', examples: [34567878] }),
    transaction_id: z
      .string()
      .meta({ description: 'transaction_id', examples: ['60a766d401d88997746c91a0'] }),
  }),
})

export const patchEcommerceDeliveryConfirmPlantingHandler = defineHandler({
  form: z.object({
    apiKey_l1: z
      .string()
      .meta({
        description: 'apikey_l1 (Like: d95fead6-e8a6-4247-9fb9-7835101a4560)',
        examples: ['d95fead6-e8a6-4247-9fb9-7835101a4560'],
      }),
    apiKey_l2: z
      .string()
      .meta({
        description: 'apikey_l2 (Like: c60f8db5-7904-4227-960d-27400c38b166)',
        examples: ['c60f8db5-7904-4227-960d-27400c38b166'],
      }),
    confirmPlanting: z
      .string()
      .meta({ description: 'Confirm Planting (Value = y/n)', examples: ['y'] }),
    transaction_id: z
      .string()
      .meta({ description: 'transaction_id', examples: ['60a766d401d88997746c91a0'] }),
  }),
})

export const patchEcommerceDeliveryConfirmTransactionHandler = defineHandler({
  form: z.object({
    confirmTransaction: z
      .string()
      .meta({ description: 'Confirm Payment Of Transaction (Value = y/n)', examples: ['y'] }),
    transaction_id: z
      .string()
      .meta({ description: 'transaction_id', examples: ['60a766d401d88997746c91a0'] }),
  }),
})

export const postRequestApiKeyHandler = defineHandler({
  form: z.object({
    apiKey_l1: z.string().meta({ description: 'Api Key for client', examples: ['qNahlSrEaduQ'] }),
    apiKey_l2: z
      .string()
      .meta({ description: 'Integration Partner Api Key', examples: ['eCqMeAfaDBWG'] }),
    email: z.string().meta({ description: 'User email', examples: ['abcd@gmail.com'] }),
    password: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'User password', examples: [234] }),
    userFirstName: z.string().meta({ description: 'User first name', examples: ['usman'] }),
    userLastName: z.string().meta({ description: 'User last name', examples: ['ch'] }),
  }),
})

export const postRoadDistanceHandler = defineHandler({
  form: z.object({
    apiKey_l1: z
      .string()
      .meta({ description: 'Client Api Key', examples: ['d95fead6-e8a6-4547-9fb9-7835101a3960'] }),
    apiKey_l2: z
      .string()
      .meta({
        description: 'Integration Partner Api Key',
        examples: ['c60f8db5-7204-4427-960d-27400c38b166'],
      }),
    travel_distance: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [2450] }),
    trip_end: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'timestamp in epoch time (like: 1606780799)', examples: [18] }),
    trip_start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'timestamp in epoch time (like: 1604188800)', examples: [16] }),
    vehicle_make: z
      .string()
      .meta({
        description:
          "vehicle make (like: Honda, Toyota, Smart), Required only when vehicle_type is 'personal car' ",
        examples: ['Honda'],
      })
      .exactOptional(),
    vehicle_type: z
      .string()
      .meta({
        description: "Vehicle type can be 'personal car', 'light truck' or 'heavy-duty truck'",
        examples: ['personal car'],
      }),
    vehicle_year: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({
        description:
          "vehicle year (like: 2010, 2015, 2019), Required only when vehicle_type is 'personal car' ",
        examples: [2010],
      })
      .exactOptional(),
  }),
})

export const patchRoadDistanceConfirmCarbonOffsetHandler = defineHandler({
  form: z.object({
    carbonOffset: z
      .string()
      .meta({ description: 'Confirm Carbon Offset (Value = y/n)', examples: ['y'] }),
    contactEmail: z
      .string()
      .meta({ description: 'Contact email', examples: ['example@example.com'] })
      .exactOptional(),
    contactFirstName: z
      .string()
      .meta({ description: 'Contact first name', examples: ['abc'] })
      .exactOptional(),
    contactLastName: z
      .string()
      .meta({ description: 'Contact last name', examples: ['xyz'] })
      .exactOptional(),
    transaction_id: z
      .string()
      .meta({ description: 'transaction_id', examples: ['60a7823401d88997746c91a7'] }),
  }),
})

export const patchRoadDistanceConfirmPaymentHandler = defineHandler({
  form: z.object({
    apiKey_l1: z
      .string()
      .meta({
        description: 'apikey_l1 (Like: d95fead6-e8a6-4247-9fb9-7835101a4560)',
        examples: ['d95fead6-e8a6-4247-9fb9-7835101a4560'],
      }),
    apiKey_l2: z
      .string()
      .meta({
        description: 'apikey_l2 (Like: c60f8db5-7904-4227-960d-27400c38b166)',
        examples: ['c60f8db5-7904-4227-960d-27400c38b166'],
      }),
    confirmPayment: z
      .string()
      .meta({ description: 'Confirm Payment (Value = y/n)', examples: ['y'] }),
    paymentID: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Payment Id', examples: [34567878] }),
    transaction_id: z
      .string()
      .meta({ description: 'transaction_id', examples: ['60a7823401d88997746c91a7'] }),
  }),
})

export const patchRoadDistanceConfirmPlantingHandler = defineHandler({
  form: z.object({
    apiKey_l1: z
      .string()
      .meta({
        description: 'apikey_l1 (Like: d95fead6-e8a6-4247-9fb9-7835101a4560)',
        examples: ['d95fead6-e8a6-4247-9fb9-7835101a4560'],
      }),
    apiKey_l2: z
      .string()
      .meta({
        description: 'apikey_l2 (Like: c60f8db5-7904-4227-960d-27400c38b166)',
        examples: ['c60f8db5-7904-4227-960d-27400c38b166'],
      }),
    confirmPlanting: z
      .string()
      .meta({ description: 'Confirm Planting (Value = y/n)', examples: ['y'] }),
    transaction_id: z
      .string()
      .meta({ description: 'transaction_id', examples: ['60a7823401d88997746c91a7'] }),
  }),
})

export const patchRoadDistanceConfirmTransactionHandler = defineHandler({
  form: z.object({
    confirmTransaction: z
      .string()
      .meta({ description: 'Confirm Payment Of Transaction (Value = y/n)', examples: ['y'] }),
    transaction_id: z
      .string()
      .meta({ description: 'transaction_id', examples: ['60a7823401d88997746c91a7'] }),
  }),
})

export const postUrbanDeliveryHandler = defineHandler({
  form: z.object({
    apiKey_l1: z
      .string()
      .meta({ description: 'Client Api Key', examples: ['d95fead6-e8a6-4547-9fb9-7835101a3960'] }),
    apiKey_l2: z
      .string()
      .meta({
        description: 'Integration Partner Api Key',
        examples: ['c60f8db5-7204-4427-960d-27400c38b166'],
      }),
    destination_latitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({
        description: 'Destination latitude (like: 50.870752, value = -90<=x<=90)',
        examples: [-89.870752],
      }),
    destination_longitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({
        description: 'Destination longitude (like: 4.669490, value = -180<=x<=180)',
        examples: [179.66949],
      }),
    item_count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: "item_count' (like:2, value = 0<x<=100)", examples: [3] }),
    origin_latitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({
        description: 'Origin latitude (like: 23.372628, value = -90<=x<=90)',
        examples: [-89.372628],
      }),
    origin_longitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({
        description: 'Origin longitude (like: 113.159339, value = -180<=x<=180)',
        examples: [-179.159339],
      }),
    vehicle_type: z
      .string()
      .meta({
        description: 'Vehicle type (like: private car, motorcycle,cargo van,zero-emission)',
        examples: ['PRIVATE CAR'],
      }),
  }),
})

export const patchUrbanDeliveryConfirmCarbonOffsetHandler = defineHandler({
  form: z.object({
    carbonOffset: z
      .string()
      .meta({ description: 'Confirm Carbon Offset (Value = y/n)', examples: ['y'] }),
    contactEmail: z
      .string()
      .meta({ description: 'Contact email', examples: ['example@example.com'] })
      .exactOptional(),
    contactFirstName: z
      .string()
      .meta({ description: 'Contact first name', examples: ['abc'] })
      .exactOptional(),
    contactLastName: z
      .string()
      .meta({ description: 'Contact last name', examples: ['xyz'] })
      .exactOptional(),
    transaction_id: z
      .string()
      .meta({ description: 'transaction_id', examples: ['60a7875a01d88997746c91ae'] }),
  }),
})

export const patchUrbanDeliveryConfirmPaymentHandler = defineHandler({
  form: z.object({
    apiKey_l1: z
      .string()
      .meta({
        description: 'apikey_l1 (Like: d95fead6-e8a6-4247-9fb9-7835101a4560)',
        examples: ['d95fead6-e8a6-4247-9fb9-7835101a4560'],
      }),
    apiKey_l2: z
      .string()
      .meta({
        description: 'apikey_l2 (Like: c60f8db5-7904-4227-960d-27400c38b166)',
        examples: ['c60f8db5-7904-4227-960d-27400c38b166'],
      }),
    confirmPayment: z
      .string()
      .meta({ description: 'Confirm Payment (Value = y/n)', examples: ['y'] }),
    paymentID: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Payment Id', examples: [34567878] }),
    transaction_id: z
      .string()
      .meta({ description: 'transaction_id', examples: ['60a7875a01d88997746c91ae'] }),
  }),
})

export const patchUrbanDeliveryConfirmPlantingHandler = defineHandler({
  form: z.object({
    apiKey_l1: z
      .string()
      .meta({
        description: 'apikey_l1 (Like: d95fead6-e8a6-4247-9fb9-7835101a4560)',
        examples: ['d95fead6-e8a6-4247-9fb9-7835101a4560'],
      }),
    apiKey_l2: z
      .string()
      .meta({
        description: 'apikey_l2 (Like: c60f8db5-7904-4227-960d-27400c38b166)',
        examples: ['c60f8db5-7904-4227-960d-27400c38b166'],
      }),
    confirmPlanting: z
      .string()
      .meta({ description: 'Confirm Planting (Value = y/n)', examples: ['y'] }),
    transaction_id: z
      .string()
      .meta({ description: 'transaction_id', examples: ['60a7875a01d88997746c91ae'] }),
  }),
})

export const patchUrbanDeliveryConfirmTransactionHandler = defineHandler({
  form: z.object({
    confirmTransaction: z
      .string()
      .meta({ description: 'Confirm Payment Of Transaction (Value = y/n)', examples: ['y'] }),
    transaction_id: z
      .string()
      .meta({ description: 'transaction_id', examples: ['60a7875a01d88997746c91ae'] }),
  }),
})
