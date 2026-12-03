import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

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
            jsonSchemaExamples: ['60a7823401d88997746c91a7'],
          }),
        }),
      ),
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
            jsonSchemaExamples: ['60a7823401d88997746c91a7'],
          }),
        }),
      ),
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
            jsonSchemaExamples: ['60a7823401d88997746c91a7'],
          }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
