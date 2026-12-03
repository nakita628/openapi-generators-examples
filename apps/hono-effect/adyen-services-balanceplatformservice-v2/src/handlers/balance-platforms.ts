import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  BalanceWebhookSettingInfoSchema,
  BalanceWebhookSettingInfoUpdateSchema,
  CreateTransferLimitRequestSchema,
  LimitStatusSchema,
  ScopeSchema,
  TransferTypeSchema,
} from '../components'

export const balancePlatformsHandler = new Hono()
  .get(
    '/balancePlatforms/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balancePlatforms/:id/accountHolders',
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balancePlatforms/:id/transactionRules',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balancePlatforms/:balancePlatformId/payoutSchedules',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ balancePlatformId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          countryCode: Schema.optionalKey(Schema.String),
          currency: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balancePlatforms/:balancePlatformId/payoutSchedules/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ balancePlatformId: Schema.String, id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balancePlatforms/:balancePlatformId/webhooks/:webhookId/settings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ balancePlatformId: Schema.String, webhookId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/balancePlatforms/:balancePlatformId/webhooks/:webhookId/settings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ balancePlatformId: Schema.String, webhookId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BalanceWebhookSettingInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balancePlatforms/:balancePlatformId/webhooks/:webhookId/settings/:settingId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          balancePlatformId: Schema.String,
          webhookId: Schema.String,
          settingId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/balancePlatforms/:balancePlatformId/webhooks/:webhookId/settings/:settingId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          balancePlatformId: Schema.String,
          webhookId: Schema.String,
          settingId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/balancePlatforms/:balancePlatformId/webhooks/:webhookId/settings/:settingId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          balancePlatformId: Schema.String,
          webhookId: Schema.String,
          settingId: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BalanceWebhookSettingInfoUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balancePlatforms/:id/transferLimits',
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
    '/balancePlatforms/:id/transferLimits',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CreateTransferLimitRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balancePlatforms/:id/transferLimits/:transferLimitId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, transferLimitId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/balancePlatforms/:id/transferLimits/:transferLimitId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, transferLimitId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
