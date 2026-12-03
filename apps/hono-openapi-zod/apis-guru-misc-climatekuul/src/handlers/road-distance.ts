import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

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
        travel_distance: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [2450] }),
        trip_end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'timestamp in epoch time (like: 1606780799)', examples: [18] }),
        trip_start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              "vehicle year (like: 2010, 2015, 2019), Required only when vehicle_type is 'personal car' ",
            examples: [2010],
          })
          .exactOptional(),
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
          .meta({ description: 'transaction_id', examples: ['60a7823401d88997746c91a7'] }),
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
          .meta({ description: 'transaction_id', examples: ['60a7823401d88997746c91a7'] }),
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
          .meta({ description: 'transaction_id', examples: ['60a7823401d88997746c91a7'] }),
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
      z.object({
        confirmTransaction: z
          .string()
          .meta({ description: 'Confirm Payment Of Transaction (Value = y/n)', examples: ['y'] }),
        transaction_id: z
          .string()
          .meta({ description: 'transaction_id', examples: ['60a7823401d88997746c91a7'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
