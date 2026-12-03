import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({
            jsonSchemaExamples: ['application/x-www-form-urlencoded'],
          }),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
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
      Schema.toStandardSchemaV1(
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
            Schema.String.annotate({
              description: 'Contact first name',
              jsonSchemaExamples: ['abc'],
            }),
          ),
          contactLastName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Contact last name',
              jsonSchemaExamples: ['xyz'],
            }),
          ),
          transaction_id: Schema.String.annotate({
            description: 'transaction_id',
            jsonSchemaExamples: ['60a78ed201d88997746c91b5'],
          }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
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
      Schema.toStandardSchemaV1(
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
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
