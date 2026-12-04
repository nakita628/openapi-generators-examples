import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { InvoiceNotificationRequestSchema } from '../components'

export const apiHandler = new Hono()
  .post(
    '/api/orders/extendsearch/orders',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          f_hasInputInvoice: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          f_creationDate: Schema.String.annotate({
            description:
              'Concatened value sufix {{creationDate}} and range date in Timestamp format.',
            jsonSchemaExamples: [
              'creationDate:[2021-11-01T00:00:00.000Z TO 2022-11-10T02:00:00.000Z]',
            ],
          }),
          page: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Number of the page to be retrieved.',
            jsonSchemaExamples: [1],
          }),
          per_page: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Number of orders per page.',
            jsonSchemaExamples: [15],
          }),
          q: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Full-text search for the orders.',
              jsonSchemaExamples: ['Postman Test'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/orders/pvt/document/:orderId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderId: Schema.String.annotate({ jsonSchemaExamples: ['70caf3941s6df1'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reason: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['data-validation'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/pvt/document/:orderId/actions/start-handling',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderId: Schema.String.annotate({ jsonSchemaExamples: ['70caf3941s6df1'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/pvt/document/:orderId/cancel',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderId: Schema.String.annotate({ jsonSchemaExamples: ['70caf3941s6df1'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reason: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Reason for cancelling the order.',
              jsonSchemaExamples: ['Unexpected stock shortage'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/pvt/document/:orderId/invoices',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderId: Schema.String.annotate({ jsonSchemaExamples: ['70caf3941s6df1'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(InvoiceNotificationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/pvt/document/:orderId/payment/:paymentId/notify-payment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderId: Schema.String.annotate({ jsonSchemaExamples: ['70caf3941s6df1'] }),
          paymentId: Schema.String.annotate({
            jsonSchemaExamples: ['45hsfg5jkyu1384jdsfgh654sfgj1'],
          }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
