import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const ecommerceDeliveryHandler = new Hono()
  .post(
    '/ecommerceDelivery',
    describeRoute({
      deprecated: false,
      operationId: 'ecommerceDelivery',
      responses: { '200': { description: '', headers: {} } },
      servers: [{ url: 'http://api.climatekuul.com:8000/footprint', variables: {} }],
      summary: 'ecommerceDelivery',
      tags: ['EcommerceDelivery'],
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
            .annotate({
              description: 'valid longitude of destination',
              jsonSchemaExamples: [4.66949],
            }),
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
            .annotate({
              description: 'valid longitude of origin',
              jsonSchemaExamples: [113.159339],
            }),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ecommerceDelivery/confirmCarbonOffset',
    describeRoute({
      deprecated: false,
      operationId: 'confirmCarbonOffset1',
      responses: { '200': { description: '', headers: {} } },
      servers: [{ url: 'http://api.climatekuul.com:8000/footprint', variables: {} }],
      summary: 'confirmCarbonOffset',
      tags: ['EcommerceDelivery'],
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
            jsonSchemaExamples: ['60a766d401d88997746c91a0'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ecommerceDelivery/confirmPayment',
    describeRoute({
      deprecated: false,
      operationId: 'confirmPayment1',
      responses: { '200': { description: '', headers: {} } },
      servers: [{ url: 'http://api.climatekuul.com:8000/footprint', variables: {} }],
      summary: 'confirmPayment',
      tags: ['EcommerceDelivery'],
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
            jsonSchemaExamples: ['60a766d401d88997746c91a0'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ecommerceDelivery/confirmPlanting',
    describeRoute({
      deprecated: false,
      operationId: 'confirmsPlanting2',
      responses: { '200': { description: '', headers: {} } },
      servers: [{ url: 'http://api.climatekuul.com:8000/footprint', variables: {} }],
      summary: 'confirmPlanting',
      tags: ['EcommerceDelivery'],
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
            jsonSchemaExamples: ['60a766d401d88997746c91a0'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ecommerceDelivery/confirmTransaction',
    describeRoute({
      deprecated: false,
      operationId: 'confirmPaymentOfTransaction1',
      responses: { '200': { description: '', headers: {} } },
      servers: [{ url: 'http://api.climatekuul.com:8000/footprint', variables: {} }],
      summary: 'confirmTransaction',
      tags: ['EcommerceDelivery'],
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
            jsonSchemaExamples: ['60a766d401d88997746c91a0'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
