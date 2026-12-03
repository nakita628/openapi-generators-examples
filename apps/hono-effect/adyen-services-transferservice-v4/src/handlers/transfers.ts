import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  ApproveTransfersRequestSchema,
  CancelTransfersRequestSchema,
  ReturnTransferRequestSchema,
  TransferInfoSchema,
} from '../components'

export const transfersHandler = new Hono()
  .get(
    '/transfers',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          balancePlatform: Schema.optionalKey(Schema.String),
          accountHolderId: Schema.optionalKey(Schema.String),
          balanceAccountId: Schema.optionalKey(Schema.String),
          paymentInstrumentId: Schema.optionalKey(Schema.String),
          reference: Schema.optionalKey(Schema.String),
          category: Schema.optionalKey(
            Schema.Literals([
              'bank',
              'card',
              'grants',
              'interest',
              'internal',
              'issuedCard',
              'migration',
              'platformPayment',
              'topUp',
              'upgrade',
            ]),
          ),
          createdSince: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          createdUntil: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          sortOrder: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfers',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(Schema.String),
          'www-authenticate': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TransferInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfers/approve',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(Schema.String),
          'www-authenticate': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ApproveTransfersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfers/cancel',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CancelTransfersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transfers/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfers/:transferId/returns',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ transferId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ReturnTransferRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
