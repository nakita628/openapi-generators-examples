import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { AirtravelMultilegRequestSchema } from '../components'

export const airtravelMultilegHandler = new Hono()
  .post(
    '/airtravelMultileg',
    describeRoute({
      deprecated: false,
      operationId: 'airtravelMultileg',
      responses: { '200': { description: '', headers: {} } },
      servers: [{ url: 'http://api.climatekuul.com:8000/footprint', variables: {} }],
      summary: 'airtravelMultileg',
      tags: ['airtravelMultileg'],
    }),
    validator('json', Schema.toStandardSchemaV1(AirtravelMultilegRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/airtravelMultileg/confirmCarbonOffset',
    describeRoute({
      deprecated: false,
      operationId: 'confirmCarbonOffset3',
      responses: { '200': { description: '', headers: {} } },
      servers: [{ url: 'http://api.climatekuul.com:8000/footprint', variables: {} }],
      summary: 'confirmCarbonOffset',
      tags: ['airtravelMultileg'],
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
            jsonSchemaExamples: ['60a75c0e94c8cb95a6d0e02e'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/airtravelMultileg/confirmPayment',
    describeRoute({
      deprecated: false,
      operationId: 'confirmPayment3',
      responses: { '200': { description: '', headers: {} } },
      servers: [{ url: 'http://api.climatekuul.com:8000/footprint', variables: {} }],
      summary: 'confirmPayment',
      tags: ['airtravelMultileg'],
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
            jsonSchemaExamples: ['60a75c0e94c8cb95a6d0e02e'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/airtravelMultileg/confirmPlanting',
    describeRoute({
      deprecated: false,
      operationId: 'confirmsPlanting3',
      responses: { '200': { description: '', headers: {} } },
      servers: [{ url: 'http://api.climatekuul.com:8000/footprint', variables: {} }],
      summary: 'confirmPlanting',
      tags: ['airtravelMultileg'],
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
            jsonSchemaExamples: ['60a75c0e94c8cb95a6d0e02e'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/airtravelMultileg/confirmTransaction',
    describeRoute({
      deprecated: false,
      operationId: 'confirmPaymentOfTransaction3',
      responses: { '200': { description: '', headers: {} } },
      servers: [{ url: 'http://api.climatekuul.com:8000/footprint', variables: {} }],
      summary: 'confirmTransaction',
      tags: ['airtravelMultileg'],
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
            jsonSchemaExamples: ['60a75c0e94c8cb95a6d0e02e'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
