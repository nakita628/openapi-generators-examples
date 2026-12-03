import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
import {
  CancelGiftCardTransactionRequestSchema,
  CreateGiftCardRequestSchema,
  CreateGiftCardTransactionRequestSchema,
  GetGiftCardusingJSONRequestSchema,
  SettleGiftCardTransactionRequestSchema,
} from '../components'

export const giftcardsHandler = new Hono()
  .post(
    '/giftcards',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'x-vtex-api-appkey': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppKey}}')),
          ),
          'x-vtex-api-apptoken': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppToken}}')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateGiftCardRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/giftcards/_search',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'rest-range': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('giftcard=0-49')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GetGiftCardusingJSONRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcards/:giftCardID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          giftCardID: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('2'))),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcards/:giftCardID/transactions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          giftCardID: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('2'))),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/giftcards/:giftCardID/transactions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          giftCardID: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('7'))),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateGiftCardTransactionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcards/:giftCardID/transactions/:transactionID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          giftCardID: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('6'))),
          transactionID: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('b47690')),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcards/:giftCardID/transactions/:transactionID/authorization',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          giftCardID: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('6'))),
          transactionID: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('b47690')),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcards/:giftCardID/transactions/:transactionID/cancellations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          giftCardID: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('6'))),
          transactionID: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('b47690')),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/giftcards/:giftCardID/transactions/:transactionID/cancellations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          giftCardID: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('6'))),
          transactionID: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('b476900c')),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CancelGiftCardTransactionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcards/:giftCardID/transactions/:transactionID/settlements',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          giftCardID: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('7'))),
          transactionID: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('b47690')),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/giftcards/:giftCardID/transactions/:transactionID/settlements',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          giftCardID: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('6'))),
          transactionID: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('b47690')),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SettleGiftCardTransactionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
