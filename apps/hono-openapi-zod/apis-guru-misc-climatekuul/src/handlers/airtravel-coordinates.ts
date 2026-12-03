import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const airtravelCoordinatesHandler = new Hono()
  .post(
    '/airtravelCoordinates',
    describeRoute({
      deprecated: false,
      operationId: 'airtravelCoordinates',
      responses: { '200': { description: '', headers: {} } },
      servers: [{ url: 'http://api.climatekuul.com:8000/footprint', variables: {} }],
      summary: 'airtravelCoordinates',
      tags: ['AirtravelCoordinates'],
    }),
    validator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/x-www-form-urlencoded'] }),
      }),
    ),
    validator(
      'form',
      z.object({
        apiKey_l1: z
          .string()
          .meta({
            description: 'Client Api Key',
            examples: ['d95fead6-e8a6-4547-9fb9-7835101a3960'],
          }),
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/airtravelCoordinates/confirmCarbonOffset',
    describeRoute({
      deprecated: false,
      operationId: 'confirmCarbonOffset4',
      responses: { '200': { description: '', headers: {} } },
      servers: [{ url: 'http://api.climatekuul.com:8000/footprint', variables: {} }],
      summary: 'confirmCarbonOffset',
      tags: ['AirtravelCoordinates'],
    }),
    validator(
      'form',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/airtravelCoordinates/confirmPayment',
    describeRoute({
      deprecated: false,
      operationId: 'confirmPayment4',
      responses: { '200': { description: '', headers: {} } },
      servers: [{ url: 'http://api.climatekuul.com:8000/footprint', variables: {} }],
      summary: 'confirmPayment',
      tags: ['AirtravelCoordinates'],
    }),
    validator(
      'form',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Payment Id', examples: [34567878] }),
        transaction_id: z
          .string()
          .meta({ description: 'transaction_id', examples: ['60a78ed201d88997746c91b5'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/airtravelCoordinates/confirmPlanting',
    describeRoute({
      deprecated: false,
      operationId: 'confirmsPlanting4',
      responses: { '200': { description: '', headers: {} } },
      servers: [{ url: 'http://api.climatekuul.com:8000/footprint', variables: {} }],
      summary: 'confirmPlanting',
      tags: ['AirtravelCoordinates'],
    }),
    validator(
      'form',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/airtravelCoordinates/confirmTransaction',
    describeRoute({
      deprecated: false,
      operationId: 'confirmPaymentOfTransaction4',
      responses: { '200': { description: '', headers: {} } },
      servers: [{ url: 'http://api.climatekuul.com:8000/footprint', variables: {} }],
      summary: 'confirmTransaction',
      tags: ['AirtravelCoordinates'],
    }),
    validator(
      'form',
      z.object({
        confirmTransaction: z
          .string()
          .meta({ description: 'Confirm Payment Of Transaction (Value = y/n)', examples: ['y'] }),
        transaction_id: z
          .string()
          .meta({ description: 'transaction_id', examples: ['60a78ed201d88997746c91b5'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
