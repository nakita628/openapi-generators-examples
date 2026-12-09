import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  NewAccountSchema,
  AuthenticationDataSchema,
  NewCardSchema,
  NewApiApplicationSchema,
  NewBatchSchema,
  NewPaymentRequestSchema,
  BatchItemBankTransferMode1Schema,
  BatchItemBankTransferMode2Schema,
  AliasSchema,
} from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/apps/accesstokens',
    sValidator('json', Schema.toStandardSchemaV1(AuthenticationDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/accounts', (c) => { throw new Error('Not implemented') })
  .post('/v1/accounts', sValidator('json', Schema.toStandardSchemaV1(NewAccountSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/accounts/:ican',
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
  .get('/v1/cards', (c) => { throw new Error('Not implemented') })
  .post('/v1/cards', sValidator('json', Schema.toStandardSchemaV1(NewCardSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/me/cards/:cardId/transactions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cardId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({
            description: 'The cardid of the card to retrieve the associated transactions',
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ description: 'The number of records to return' }),
          ),
          offset: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ description: 'The page of records to return' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/me/cards/:cardId/block',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cardId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ description: 'The cardid of the card to block' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/me/cards/:cardId/unblock',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cardId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ description: 'The cardid of the card to unblock' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/paymentrequests',
    sValidator('json', Schema.toStandardSchemaV1(NewPaymentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/paymentrequests/:paymentRequestCode',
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
    '/v1/aspsps',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ currency: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/users', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/users/:userId',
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
  .get('/v1/apps', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/apps',
    sValidator('json', Schema.toStandardSchemaV1(NewApiApplicationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:applicationId/permissions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({
            description:
              'The number associated with the app to retrieve the associated permissions',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/apps/permissions', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/payees',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description: 'The number of records to return. Defaults to 10 - max is 200.',
            }),
          ),
          offset: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payees/:payeeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payeeId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ description: 'The unique ID of the payee.', jsonSchemaExamples: [346748] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payees/:payeeId/transactions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payeeId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ description: 'The unique ID of the payee.', jsonSchemaExamples: [346748] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/directdebits',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ mandateUuid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/directdebits/:directDebitUuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          directDebitUuid: Schema.String.annotate({
            description: 'The uuid of the direct debit to retrieve.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/directdebits/:directDebitUuid/reject',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          directDebitUuid: Schema.String.annotate({
            description: 'The uuid of the direct debit to retrieve.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/mandates', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/mandates/:mandateUuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mandateUuid: Schema.String.annotate({
            description: 'The uuid of the mandate to retrieve.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/mandates/:mandateUuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mandateUuid: Schema.String.annotate({
            description: 'The uuid of the mandate to update.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AliasSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/mandates/:mandateUuid/cancel',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mandateUuid: Schema.String.annotate({
            description: 'The uuid of the mandate to cancel.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/mandates/:mandateUuid/activate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mandateUuid: Schema.String.annotate({
            description: 'The uuid of the mandate to activate.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/batches',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          batchTypes: Schema.optionalKey(
            Schema.Literals([
              'INTERNAL_TRANSFER',
              'BANK_TRANSFER',
              'INTERNATIONAL_TRANSFER',
              'NEW_PAYEE',
            ]).annotate({
              description: 'The type of the batch. Can be one of the listed enums.',
              jsonSchemaExamples: ['INTERNAL_TRANSFER'],
            }),
          ),
          orderBy: Schema.optionalKey(
            Schema.Literal('DATE').annotate({
              description: 'You can order the batches by date. No other options at this time',
              jsonSchemaExamples: ['DATE'],
            }),
          ),
          order: Schema.optionalKey(
            Schema.Literals(['DESC', 'ASC']).annotate({
              description: 'You can order the batches by ascending or descending order.',
              jsonSchemaExamples: ['DESC'],
            }),
          ),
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
  .post('/v1/batches', sValidator('json', Schema.toStandardSchemaV1(NewBatchSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/batches/:batchUuid/internaltransfers',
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
    '/v1/batches/:batchUuid/internaltransfers',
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
                description: 'The account ID for the fire.com account the funds are taken from',
                jsonSchemaExamples: [2001],
              }),
          ),
          icanTo: Schema.optionalKey(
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
                description: 'The account ID for the fire.com account the funds are directed to',
                jsonSchemaExamples: [3221],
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
                  'The amount of funds to be transferred. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
                jsonSchemaExamples: [10000],
              }),
          ),
          ref: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The reference on the transaction',
              jsonSchemaExamples: ['Moving funds to Operating Account'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/batches/:batchUuid/banktransfers',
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
    '/v1/batches/:batchUuid/banktransfers',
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
        Schema.Union([BatchItemBankTransferMode1Schema, BatchItemBankTransferMode2Schema]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/batches/:batchUuid/internaltransfers/:itemUuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          batchUuid: Schema.String.annotate({
            description: 'The uuid of the batch.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
          itemUuid: Schema.String.annotate({
            description: 'The uuid of the item to remove.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/batches/:batchUuid/banktransfers/:itemUuid',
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
    '/v1/batches/:batchUuid',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/batches/:batchUuid',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/batches/:batchUuid',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/batches/:batchUuid/approvals',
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
    (c) => { throw new Error('Not implemented') },
  )
