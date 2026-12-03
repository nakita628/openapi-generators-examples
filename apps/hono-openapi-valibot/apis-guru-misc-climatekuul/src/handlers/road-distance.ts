import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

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
      v.object({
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
      v.object({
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
          v.pipe(
            v.string(),
            v.description('Contact first name'),
            v.metadata({ examples: ['abc'] }),
          ),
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
      v.object({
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
      v.object({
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
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
