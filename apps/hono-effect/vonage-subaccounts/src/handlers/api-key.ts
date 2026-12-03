import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  ModifySubaccountRequestSchema,
  NewSubaccountRequestSchema,
  TransferBalanceOrCreditRequestSchema,
  TransferNumberRequestSchema,
} from '../components'

export const apiKeyHandler = new Hono()
  .get(
    '/:api_key/balance-transfers',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ api_key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.String,
          end_date: Schema.optionalKey(Schema.String),
          subaccount: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:api_key/balance-transfers',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ api_key: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(TransferBalanceOrCreditRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:api_key/credit-transfers',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ api_key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.String,
          end_date: Schema.optionalKey(Schema.String),
          subaccount: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:api_key/credit-transfers',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ api_key: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(TransferBalanceOrCreditRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:api_key/subaccounts',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ api_key: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:api_key/subaccounts',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ api_key: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(NewSubaccountRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:api_key/subaccounts/:subaccount_key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ api_key: Schema.String, subaccount_key: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/:api_key/subaccounts/:subaccount_key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ api_key: Schema.String, subaccount_key: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ModifySubaccountRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:api_key/transfer-number',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ api_key: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(TransferNumberRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
