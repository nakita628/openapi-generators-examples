import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { AccountConfigurationSchema, StatusSchema } from '../components'

export const v2Handler = new Hono()
  .get('/v2/accounts', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/accounts/:ican',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ican: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ description: 'The ican of the account to retrieve' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/accounts/:ican',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ican: Schema.String.annotate({
            description: 'The unique id for the account',
            jsonSchemaExamples: ['12345'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AccountConfigurationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/accounts/:ican/internationaldetails',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ican: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ description: 'The ican of the account to retrieve' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/activities', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/paymentrequests/:paymentRequestCode/payments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentRequestCode: Schema.String.annotate({
            description: 'The unique 8-character code identifying the payment request.',
            jsonSchemaExamples: ['1234abcd'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/paymentrequests/:paymentRequestCode/reports',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentRequestCode: Schema.String.annotate({
            description: 'The unique 8-character code identifying the payment request.',
            jsonSchemaExamples: ['1234abcd'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/paymentrequests/sent', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/paymentrequests/:paymentRequestCode/public',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentRequestCode: Schema.String.annotate({
            description: 'The unique 8-character code identifying the payment request.',
            jsonSchemaExamples: ['1234abcd'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/fx/rate',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sellCurrency: Schema.String.annotate({
            description: 'The currency the money is currently in',
          }),
          buyCurrency: Schema.String.annotate({
            description: 'The currency the money is being converted to',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/limits', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/webhooks/:webhookId/events/:event/test',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhookId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ description: 'The ID of the webhook to test', jsonSchemaExamples: [32] }),
          event: Schema.Literals([
            'LODGEMENT_RECEIVED',
            'PAYMENT_RECEIVED',
            'PAYMENT_REQUEST_PAYMENT_RECEIVED',
            'ACCOUNT_CREATED',
            'CARD_CREATED',
            'CARD_AUTHORISATION',
            'CARD_SETTLEMENT',
            'PAYMENT_REQUEST_PAYMENT_AUTHORISED',
            'PIS_LODGEMENT_RECEIVED',
          ]).annotate({
            description:
              'The type of event to send. Currently only one event type is associated with each webhook, however this may change in future.',
            jsonSchemaExamples: ['CARD_AUTHORISATION'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/webhooks', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/batches/:batchUuid/newpayees',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          batchUuid: Schema.String.annotate({
            description: 'The UUID for the batch',
            jsonSchemaExamples: ['2DF456A-1234-5ABC-BAC0-C0CED23544F1'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/:paymentUuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentUuid: Schema.String.annotate({
            description: 'The unique id for the transaction.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/batches/:batchUuid/internationaltransfers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          batchUuid: Schema.String.annotate({
            description: 'The uuid of the batch.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
              jsonSchemaExamples: ['0'],
            }),
          ),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description: 'The number of records to return. Defaults to 10 - max is 200.',
              jsonSchemaExamples: ['10'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/batches/:batchUuid/internationaltransfers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          batchUuid: Schema.String.annotate({
            description: 'The uuid of the batch.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          icanFrom: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'The Fire account ID for the fire.com account the funds are taken from.',
                jsonSchemaExamples: [2001],
              }),
          ),
          payeeId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'The ID of the existing payee',
                jsonSchemaExamples: [15002],
              }),
          ),
          amount: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'The value of the payment in the beneficiary currency. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
                jsonSchemaExamples: [500],
              }),
          ),
          myRef: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The reference on the transaction for your records - not shown to the beneficiary.',
              jsonSchemaExamples: ['Payment to John Smith for Consultancy in device.'],
            }),
          ),
          yourRef: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The reference on the transaction - displayed on the beneficiary bank statement.',
              jsonSchemaExamples: ['ACME LTD - INV 23434'],
            }),
          ),
          paymentReason: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The reason for the payment, used for transaction monitoring purposes. Must be one of Invoice Payment|Salary/Dividend Payment|Expenses|Savings|Other',
              jsonSchemaExamples: ['Invoice Payment, Salary/Dividend Payment'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/batches/:batchUuid/internationaltransfers/:itemUuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          batchUuid: Schema.String.annotate({
            description: 'The uuid of the batch.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
          itemUuid: Schema.String.annotate({ description: 'The uuid of the item to remove.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/users/:userId/address',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ description: 'Lists a specific User', jsonSchemaExamples: [14059] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/services', (c) => { throw new Error('Not implemented') })
  .put(
    '/v2/paymentrequests/:paymentRequestCode/status',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentRequestCode: Schema.String.annotate({
            description: 'The code of the payment request to update',
            jsonSchemaExamples: ['xyzabcde'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(StatusSchema)),
    (c) => { throw new Error('Not implemented') },
  )
