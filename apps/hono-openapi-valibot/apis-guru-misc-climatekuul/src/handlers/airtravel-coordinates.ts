import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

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
      v.object({
        'content-type': v.pipe(
          v.string(),
          v.metadata({ examples: ['application/x-www-form-urlencoded'] }),
        ),
      }),
    ),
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
          v.metadata({ examples: ['60a78ed201d88997746c91b5'] }),
        ),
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
          v.metadata({ examples: ['60a78ed201d88997746c91b5'] }),
        ),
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
          v.metadata({ examples: ['60a78ed201d88997746c91b5'] }),
        ),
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
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
