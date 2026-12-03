import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AllowedOriginSchema,
  ApplePayInfoSchema,
  CreateMerchantApiCredentialRequestSchema,
  CreateMerchantRequestSchema,
  CreateMerchantUserRequestSchema,
  CreateMerchantWebhookRequestSchema,
  LogoSchema,
  PaymentMethodSetupInfoSchema,
  PayoutSettingsRequestSchema,
  ShippingLocationSchema,
  SplitConfigurationSchema,
  SplitConfigurationRuleSchema,
  StoreCreationRequestSchema,
  TerminalOrderRequestSchema,
  TerminalSettingsSchema,
  TestWebhookRequestSchema,
  UpdateMerchantApiCredentialRequestSchema,
  UpdateMerchantUserRequestSchema,
  UpdateMerchantWebhookRequestSchema,
  UpdatePaymentMethodInfoSchema,
  UpdatePayoutSettingsRequestSchema,
  UpdateSplitConfigurationLogicRequestSchema,
  UpdateSplitConfigurationRequestSchema,
  UpdateSplitConfigurationRuleRequestSchema,
  UpdateStoreRequestSchema,
  AssetUploadRequestSchema,
  CreateThemeRequestSchema,
  ThemeUpdateRequestSchema,
} from '../components'

export const merchantsHandler = new Hono()
  .get(
    '/merchants',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageNumber: Schema.optionalKey(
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
          pageSize: Schema.optionalKey(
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
    '/merchants',
    sValidator('json', Schema.toStandardSchemaV1(CreateMerchantRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/activate',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/apiCredentials',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageNumber: Schema.optionalKey(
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
          pageSize: Schema.optionalKey(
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
    '/merchants/:merchantId/apiCredentials',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CreateMerchantApiCredentialRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/apiCredentials/:apiCredentialId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ merchantId: Schema.String, apiCredentialId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/apiCredentials/:apiCredentialId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ merchantId: Schema.String, apiCredentialId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateMerchantApiCredentialRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/apiCredentials/:apiCredentialId/allowedOrigins',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ merchantId: Schema.String, apiCredentialId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/apiCredentials/:apiCredentialId/allowedOrigins',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ merchantId: Schema.String, apiCredentialId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AllowedOriginSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/apiCredentials/:apiCredentialId/allowedOrigins/:originId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merchantId: Schema.String,
          apiCredentialId: Schema.String,
          originId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/merchants/:merchantId/apiCredentials/:apiCredentialId/allowedOrigins/:originId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merchantId: Schema.String,
          apiCredentialId: Schema.String,
          originId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/apiCredentials/:apiCredentialId/generateApiKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ merchantId: Schema.String, apiCredentialId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/apiCredentials/:apiCredentialId/generateClientKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ merchantId: Schema.String, apiCredentialId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/billingEntities',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/paymentMethodSettings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.optionalKey(Schema.String),
          businessLineId: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(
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
          pageNumber: Schema.optionalKey(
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
    '/merchants/:merchantId/paymentMethodSettings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(PaymentMethodSetupInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/paymentMethodSettings/:paymentMethodId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ merchantId: Schema.String, paymentMethodId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/paymentMethodSettings/:paymentMethodId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ merchantId: Schema.String, paymentMethodId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdatePaymentMethodInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/paymentMethodSettings/:paymentMethodId/addApplePayDomains',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ merchantId: Schema.String, paymentMethodId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ApplePayInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/paymentMethodSettings/:paymentMethodId/getApplePayDomains',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ merchantId: Schema.String, paymentMethodId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/payoutSettings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/payoutSettings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(PayoutSettingsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/payoutSettings/:payoutSettingsId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ merchantId: Schema.String, payoutSettingsId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/merchants/:merchantId/payoutSettings/:payoutSettingsId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ merchantId: Schema.String, payoutSettingsId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/payoutSettings/:payoutSettingsId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ merchantId: Schema.String, payoutSettingsId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdatePayoutSettingsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/shippingLocations',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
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
    '/merchants/:merchantId/shippingLocations',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ShippingLocationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/splitConfigurations',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/splitConfigurations',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(SplitConfigurationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/splitConfigurations/:splitConfigurationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ merchantId: Schema.String, splitConfigurationId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/splitConfigurations/:splitConfigurationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ merchantId: Schema.String, splitConfigurationId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SplitConfigurationRuleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/merchants/:merchantId/splitConfigurations/:splitConfigurationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ merchantId: Schema.String, splitConfigurationId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/splitConfigurations/:splitConfigurationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ merchantId: Schema.String, splitConfigurationId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateSplitConfigurationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/merchants/:merchantId/splitConfigurations/:splitConfigurationId/rules/:ruleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merchantId: Schema.String,
          splitConfigurationId: Schema.String,
          ruleId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/splitConfigurations/:splitConfigurationId/rules/:ruleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merchantId: Schema.String,
          splitConfigurationId: Schema.String,
          ruleId: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateSplitConfigurationRuleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/splitConfigurations/:splitConfigurationId/rules/:ruleId/splitLogic/:splitLogicId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merchantId: Schema.String,
          splitConfigurationId: Schema.String,
          ruleId: Schema.String,
          splitLogicId: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateSplitConfigurationLogicRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/stores',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageNumber: Schema.optionalKey(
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
          pageSize: Schema.optionalKey(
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
          reference: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/stores',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(StoreCreationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/stores/:reference/terminalLogos',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ merchantId: Schema.String, reference: Schema.String }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ model: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/stores/:reference/terminalLogos',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ merchantId: Schema.String, reference: Schema.String }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ model: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(LogoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/stores/:reference/terminalSettings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ merchantId: Schema.String, reference: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/stores/:reference/terminalSettings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ merchantId: Schema.String, reference: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TerminalSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/stores/:storeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ merchantId: Schema.String, storeId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/stores/:storeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ merchantId: Schema.String, storeId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateStoreRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/terminalLogos',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ model: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/terminalLogos',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ model: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(LogoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/terminalModels',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/terminalOrders',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerOrderReference: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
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
    '/merchants/:merchantId/terminalOrders',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(TerminalOrderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/terminalOrders/:orderId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ merchantId: Schema.String, orderId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/terminalOrders/:orderId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ merchantId: Schema.String, orderId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TerminalOrderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/terminalOrders/:orderId/cancel',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ merchantId: Schema.String, orderId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/terminalProducts',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          country: Schema.String,
          terminalModelId: Schema.optionalKey(Schema.String),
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
    '/merchants/:merchantId/terminalSettings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/terminalSettings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(TerminalSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/users',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageNumber: Schema.optionalKey(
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
          pageSize: Schema.optionalKey(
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
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/users',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CreateMerchantUserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/users/:userId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ merchantId: Schema.String, userId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/users/:userId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ merchantId: Schema.String, userId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateMerchantUserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/webhooks',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageNumber: Schema.optionalKey(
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
          pageSize: Schema.optionalKey(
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
    '/merchants/:merchantId/webhooks',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CreateMerchantWebhookRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/webhooks/:webhookId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ merchantId: Schema.String, webhookId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/merchants/:merchantId/webhooks/:webhookId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ merchantId: Schema.String, webhookId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/webhooks/:webhookId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ merchantId: Schema.String, webhookId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateMerchantWebhookRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/webhooks/:webhookId/generateHmac',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ merchantId: Schema.String, webhookId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/webhooks/:webhookId/test',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ merchantId: Schema.String, webhookId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TestWebhookRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/terminalThemes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isLessThanOrEqualTo(10000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/terminalThemes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CreateThemeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/terminalThemes/unapply',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/terminalThemes/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/merchants/:merchantId/terminalThemes/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/terminalThemes/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String, id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ThemeUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/terminalThemes/:id/apply',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/terminalThemes/:id/assets',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String, id: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals([
            'logo',
            'homeScreen',
            'idleScreen',
            'afterPaymentScreen',
            'shopperEngagementScreen',
          ]),
          model: Schema.Literals([
            'All',
            'SFO1',
            'M450',
            'S1F2',
            'S1E2L',
            'S1F2L',
            'S1F4Pro',
            'S1E4Pro',
            'S1U2',
            'S1U2M4',
            'LDN1',
            'AMS1',
            'P630',
          ]),
        }),
      ),
    ),
    sValidator('form', Schema.toStandardSchemaV1(AssetUploadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/merchants/:merchantId/terminalThemes/:id/assets',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String, id: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals([
            'logo',
            'homeScreen',
            'idleScreen',
            'afterPaymentScreen',
            'shopperEngagementScreen',
          ]),
          model: Schema.Literals([
            'All',
            'SFO1',
            'M450',
            'S1F2',
            'S1E2L',
            'S1F2L',
            'S1F4Pro',
            'S1E4Pro',
            'S1U2',
            'S1U2M4',
            'LDN1',
            'AMS1',
            'P630',
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/terminalThemes/:id/assets/replace',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String, id: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals([
            'logo',
            'homeScreen',
            'idleScreen',
            'afterPaymentScreen',
            'shopperEngagementScreen',
          ]),
          model: Schema.Literals([
            'All',
            'SFO1',
            'M450',
            'S1F2',
            'S1E2L',
            'S1F2L',
            'S1F4Pro',
            'S1E4Pro',
            'S1U2',
            'S1U2M4',
            'LDN1',
            'AMS1',
            'P630',
          ]),
        }),
      ),
    ),
    sValidator('form', Schema.toStandardSchemaV1(AssetUploadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
