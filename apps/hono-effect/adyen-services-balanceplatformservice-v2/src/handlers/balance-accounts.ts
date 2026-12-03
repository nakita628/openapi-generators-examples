import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  BalanceAccountInfoSchema,
  BalanceAccountUpdateRequestSchema,
  CreateSweepConfigurationV2Schema,
  UpdateSweepConfigurationV2Schema,
  ApproveTransferLimitRequestSchema,
  BalanceAccountConfigurationRequestSchema,
  BalanceAccountConfigurationUpdateSchema,
  CreateRecurringTopUpSchema,
  CreateTransferLimitRequestSchema,
  LimitStatusSchema,
  RecurringTopUpUpdateSchema,
  ScopeSchema,
  TransferTypeSchema,
} from '../components'

export const balanceAccountsHandler = new Hono()
  .post(
    '/balanceAccounts',
    sValidator('json', Schema.toStandardSchemaV1(BalanceAccountInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceAccounts/:balanceAccountId/sweeps',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ balanceAccountId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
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
    '/balanceAccounts/:balanceAccountId/sweeps',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ balanceAccountId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateSweepConfigurationV2Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceAccounts/:balanceAccountId/sweeps/:sweepId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ balanceAccountId: Schema.String, sweepId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/balanceAccounts/:balanceAccountId/sweeps/:sweepId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ balanceAccountId: Schema.String, sweepId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/balanceAccounts/:balanceAccountId/sweeps/:sweepId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ balanceAccountId: Schema.String, sweepId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateSweepConfigurationV2Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceAccounts/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/balanceAccounts/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(BalanceAccountUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceAccounts/:id/paymentInstruments',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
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
          status: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceAccounts/:id/transactionRules',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceAccounts/:balanceAccountId/payoutSchedules',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ balanceAccountId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          currency: Schema.optionalKey(Schema.String),
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/balanceAccounts/:balanceAccountId/payoutSchedules',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ balanceAccountId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BalanceAccountConfigurationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceAccounts/:balanceAccountId/payoutSchedules/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ balanceAccountId: Schema.String, id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/balanceAccounts/:balanceAccountId/payoutSchedules/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ balanceAccountId: Schema.String, id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/balanceAccounts/:balanceAccountId/payoutSchedules/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ balanceAccountId: Schema.String, id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BalanceAccountConfigurationUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceAccounts/:balanceAccountId/payoutSchedules/:id/executions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ balanceAccountId: Schema.String, id: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          results: Schema.optionalKey(Schema.String),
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
              .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(10)),
          ),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceAccounts/:balanceAccountId/recurringTopUps',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ balanceAccountId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/balanceAccounts/:balanceAccountId/recurringTopUps',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ balanceAccountId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateRecurringTopUpSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/balanceAccounts/:balanceAccountId/recurringTopUps/:topUpId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ balanceAccountId: Schema.String, topUpId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/balanceAccounts/:balanceAccountId/recurringTopUps/:topUpId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ balanceAccountId: Schema.String, topUpId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RecurringTopUpUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceAccounts/:balanceAccountId/sweeps/:sweepId/executions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ balanceAccountId: Schema.String, sweepId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          results: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(10))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceAccounts/:id/transferLimits',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope: Schema.optionalKey(ScopeSchema),
          transferType: Schema.optionalKey(TransferTypeSchema),
          status: Schema.optionalKey(LimitStatusSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/balanceAccounts/:id/transferLimits',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'www-authenticate': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateTransferLimitRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/balanceAccounts/:id/transferLimits/approve',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'www-authenticate': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ApproveTransferLimitRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceAccounts/:id/transferLimits/current',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope: Schema.optionalKey(ScopeSchema),
          transferType: Schema.optionalKey(TransferTypeSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceAccounts/:id/transferLimits/:transferLimitId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, transferLimitId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/balanceAccounts/:id/transferLimits/:transferLimitId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, transferLimitId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
