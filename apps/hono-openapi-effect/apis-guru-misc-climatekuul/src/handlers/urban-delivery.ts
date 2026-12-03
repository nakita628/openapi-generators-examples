import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const urbanDeliveryHandler = new Hono()
  .post(
    '/urbanDelivery',
    describeRoute({
      deprecated: false,
      operationId: 'urbanDelivery',
      responses: { '200': { description: '', headers: {} } },
      servers: [{ url: 'http://api.climatekuul.com:8000/footprint', variables: {} }],
      summary: 'urbanDelivery',
      tags: ['UrbanDelivery'],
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/urbanDelivery/confirmCarbonOffset',
    describeRoute({
      deprecated: false,
      operationId: 'confirmCarbonOffset',
      responses: { '200': { description: '', headers: {} } },
      servers: [{ url: 'http://api.climatekuul.com:8000/footprint', variables: {} }],
      summary: 'confirmCarbonOffset',
      tags: ['UrbanDelivery'],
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
            jsonSchemaExamples: ['60a7875a01d88997746c91ae'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/urbanDelivery/confirmPayment',
    describeRoute({
      deprecated: false,
      operationId: 'confirmPayment',
      responses: { '200': { description: '', headers: {} } },
      servers: [{ url: 'http://api.climatekuul.com:8000/footprint', variables: {} }],
      summary: 'confirmPayment',
      tags: ['UrbanDelivery'],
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
            jsonSchemaExamples: ['60a7875a01d88997746c91ae'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/urbanDelivery/confirmPlanting',
    describeRoute({
      deprecated: false,
      operationId: 'confirmsPlanting',
      responses: { '200': { description: '', headers: {} } },
      servers: [{ url: 'http://api.climatekuul.com:8000/footprint', variables: {} }],
      summary: 'confirmPlanting',
      tags: ['UrbanDelivery'],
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
            jsonSchemaExamples: ['60a7875a01d88997746c91ae'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/urbanDelivery/confirmTransaction',
    describeRoute({
      deprecated: false,
      operationId: 'confirmPaymentOfTransaction',
      responses: { '200': { description: '', headers: {} } },
      servers: [{ url: 'http://api.climatekuul.com:8000/footprint', variables: {} }],
      summary: 'confirmTransaction',
      tags: ['UrbanDelivery'],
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
            jsonSchemaExamples: ['60a7875a01d88997746c91ae'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
