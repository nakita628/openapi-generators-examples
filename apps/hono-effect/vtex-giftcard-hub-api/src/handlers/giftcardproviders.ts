import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
import {
  CreateGiftCardCancellationTransactionRequestSchema,
  CreateGiftCardTransactionRequestSchema,
  CreateGiftCardinGiftCardProviderRequestSchema,
  CreateUpdateGiftCardProviderbyIDRequestSchema,
  GetGiftCardfromGiftCardProviderRequestSchema,
} from '../components'

export const giftcardprovidersHandler = new Hono()
  .get(
    '/giftcardproviders',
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
            Schema.withDecodingDefaultType(Effect.succeed('resources=0-49')),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/giftcardproviders/:giftCardProviderID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          giftCardProviderID: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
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
          'x-vtex-api-appkey': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppKey}}')),
          ),
          'x-vtex-api-apptoken': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppToken}}')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateUpdateGiftCardProviderbyIDRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/giftcardproviders/:giftCardProviderID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          giftCardProviderID: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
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
          'x-vtex-api-appkey': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppKey}}')),
          ),
          'x-vtex-api-apptoken': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppToken}}')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/giftcardproviders/:giftCardProviderID/giftcards',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          giftCardProviderID: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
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
          'x-vtex-api-appkey': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppKey}}')),
          ),
          'x-vtex-api-apptoken': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppToken}}')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateGiftCardinGiftCardProviderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/giftcardproviders/:giftCardProviderID/giftcards/_search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          giftCardProviderID: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('insert example here')),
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
          'x-vtex-api-appkey': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppKey}}')),
          ),
          'x-vtex-api-apptoken': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppToken}}')),
          ),
          'rest-range': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('resources=0-49')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GetGiftCardfromGiftCardProviderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          giftCardProviderID: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
          ),
          giftCardID: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('6'))),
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
          'x-vtex-api-appkey': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppKey}}')),
          ),
          'x-vtex-api-apptoken': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppToken}}')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID/transactions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          giftCardProviderID: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
          ),
          giftCardID: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('6'))),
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
          'x-vtex-api-appkey': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppKey}}')),
          ),
          'x-vtex-api-apptoken': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppToken}}')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID/transactions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          giftCardProviderID: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
          ),
          giftCardID: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('6'))),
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
          'x-vtex-api-appkey': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppKey}}')),
          ),
          'x-vtex-api-apptoken': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppToken}}')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateGiftCardTransactionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID/transactions/:tId/cancellations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          giftCardProviderID: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
          ),
          giftCardID: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('6'))),
          tId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('b47690'))),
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
          'x-vtex-api-appkey': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppKey}}')),
          ),
          'x-vtex-api-apptoken': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppToken}}')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID/transactions/:tId/cancellations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          giftCardProviderID: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
          ),
          giftCardID: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('6'))),
          tId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('b47690'))),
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
          'x-vtex-api-appkey': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppKey}}')),
          ),
          'x-vtex-api-apptoken': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppToken}}')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(CreateGiftCardCancellationTransactionRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID/transactions/:tId/settlements',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          giftCardProviderID: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
          ),
          giftCardID: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('6'))),
          tId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('b47690'))),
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
          'x-vtex-api-appkey': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppKey}}')),
          ),
          'x-vtex-api-apptoken': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppToken}}')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID/transactions/:tId/settlements',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          giftCardProviderID: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
          ),
          giftCardID: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('6'))),
          tId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('b47690'))),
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
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID/transactions/:transactionID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          giftCardProviderID: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
          ),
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
          'x-vtex-api-appkey': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppKey}}')),
          ),
          'x-vtex-api-apptoken': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppToken}}')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID/transactions/:transactionID/authorization',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          giftCardProviderID: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
          ),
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
          'x-vtex-api-appkey': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppKey}}')),
          ),
          'x-vtex-api-apptoken': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppToken}}')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcardproviders/:giftCardProviderId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          giftCardProviderId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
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
          'x-vtex-api-appkey': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppKey}}')),
          ),
          'x-vtex-api-apptoken': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppToken}}')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
