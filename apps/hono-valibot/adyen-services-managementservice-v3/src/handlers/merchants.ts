import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          pageNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/merchants', sValidator('json', CreateMerchantRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/merchants/:merchantId',
    sValidator('param', v.object({ merchantId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/activate',
    sValidator('param', v.object({ merchantId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/apiCredentials',
    sValidator('param', v.object({ merchantId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          pageNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/apiCredentials',
    sValidator('param', v.object({ merchantId: v.string() })),
    sValidator('json', CreateMerchantApiCredentialRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/apiCredentials/:apiCredentialId',
    sValidator('param', v.object({ merchantId: v.string(), apiCredentialId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/apiCredentials/:apiCredentialId',
    sValidator('param', v.object({ merchantId: v.string(), apiCredentialId: v.string() })),
    sValidator('json', UpdateMerchantApiCredentialRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/apiCredentials/:apiCredentialId/allowedOrigins',
    sValidator('param', v.object({ merchantId: v.string(), apiCredentialId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/apiCredentials/:apiCredentialId/allowedOrigins',
    sValidator('param', v.object({ merchantId: v.string(), apiCredentialId: v.string() })),
    sValidator('json', AllowedOriginSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/apiCredentials/:apiCredentialId/allowedOrigins/:originId',
    sValidator(
      'param',
      v.object({ merchantId: v.string(), apiCredentialId: v.string(), originId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/merchants/:merchantId/apiCredentials/:apiCredentialId/allowedOrigins/:originId',
    sValidator(
      'param',
      v.object({ merchantId: v.string(), apiCredentialId: v.string(), originId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/apiCredentials/:apiCredentialId/generateApiKey',
    sValidator('param', v.object({ merchantId: v.string(), apiCredentialId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/apiCredentials/:apiCredentialId/generateClientKey',
    sValidator('param', v.object({ merchantId: v.string(), apiCredentialId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/billingEntities',
    sValidator('param', v.object({ merchantId: v.string() })),
    sValidator('query', v.partial(v.object({ name: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/paymentMethodSettings',
    sValidator('param', v.object({ merchantId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          storeId: v.string(),
          businessLineId: v.string(),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/paymentMethodSettings',
    sValidator('param', v.object({ merchantId: v.string() })),
    sValidator('json', PaymentMethodSetupInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/paymentMethodSettings/:paymentMethodId',
    sValidator('param', v.object({ merchantId: v.string(), paymentMethodId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/paymentMethodSettings/:paymentMethodId',
    sValidator('param', v.object({ merchantId: v.string(), paymentMethodId: v.string() })),
    sValidator('json', UpdatePaymentMethodInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/paymentMethodSettings/:paymentMethodId/addApplePayDomains',
    sValidator('param', v.object({ merchantId: v.string(), paymentMethodId: v.string() })),
    sValidator('json', ApplePayInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/paymentMethodSettings/:paymentMethodId/getApplePayDomains',
    sValidator('param', v.object({ merchantId: v.string(), paymentMethodId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/payoutSettings',
    sValidator('param', v.object({ merchantId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/payoutSettings',
    sValidator('param', v.object({ merchantId: v.string() })),
    sValidator('json', PayoutSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/payoutSettings/:payoutSettingsId',
    sValidator('param', v.object({ merchantId: v.string(), payoutSettingsId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/merchants/:merchantId/payoutSettings/:payoutSettingsId',
    sValidator('param', v.object({ merchantId: v.string(), payoutSettingsId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/payoutSettings/:payoutSettingsId',
    sValidator('param', v.object({ merchantId: v.string(), payoutSettingsId: v.string() })),
    sValidator('json', UpdatePayoutSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/shippingLocations',
    sValidator('param', v.object({ merchantId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          name: v.string(),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/shippingLocations',
    sValidator('param', v.object({ merchantId: v.string() })),
    sValidator('json', ShippingLocationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/splitConfigurations',
    sValidator('param', v.object({ merchantId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/splitConfigurations',
    sValidator('param', v.object({ merchantId: v.string() })),
    sValidator('json', SplitConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/splitConfigurations/:splitConfigurationId',
    sValidator('param', v.object({ merchantId: v.string(), splitConfigurationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/splitConfigurations/:splitConfigurationId',
    sValidator('param', v.object({ merchantId: v.string(), splitConfigurationId: v.string() })),
    sValidator('json', SplitConfigurationRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/merchants/:merchantId/splitConfigurations/:splitConfigurationId',
    sValidator('param', v.object({ merchantId: v.string(), splitConfigurationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/splitConfigurations/:splitConfigurationId',
    sValidator('param', v.object({ merchantId: v.string(), splitConfigurationId: v.string() })),
    sValidator('json', UpdateSplitConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/merchants/:merchantId/splitConfigurations/:splitConfigurationId/rules/:ruleId',
    sValidator(
      'param',
      v.object({ merchantId: v.string(), splitConfigurationId: v.string(), ruleId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/splitConfigurations/:splitConfigurationId/rules/:ruleId',
    sValidator(
      'param',
      v.object({ merchantId: v.string(), splitConfigurationId: v.string(), ruleId: v.string() }),
    ),
    sValidator('json', UpdateSplitConfigurationRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/splitConfigurations/:splitConfigurationId/rules/:ruleId/splitLogic/:splitLogicId',
    sValidator(
      'param',
      v.object({
        merchantId: v.string(),
        splitConfigurationId: v.string(),
        ruleId: v.string(),
        splitLogicId: v.string(),
      }),
    ),
    sValidator('json', UpdateSplitConfigurationLogicRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/stores',
    sValidator('param', v.object({ merchantId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          pageNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          reference: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/stores',
    sValidator('param', v.object({ merchantId: v.string() })),
    sValidator('json', StoreCreationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/stores/:reference/terminalLogos',
    sValidator('param', v.object({ merchantId: v.string(), reference: v.string() })),
    sValidator('query', v.object({ model: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/stores/:reference/terminalLogos',
    sValidator('param', v.object({ merchantId: v.string(), reference: v.string() })),
    sValidator('query', v.object({ model: v.string() })),
    sValidator('json', LogoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/stores/:reference/terminalSettings',
    sValidator('param', v.object({ merchantId: v.string(), reference: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/stores/:reference/terminalSettings',
    sValidator('param', v.object({ merchantId: v.string(), reference: v.string() })),
    sValidator('json', TerminalSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/stores/:storeId',
    sValidator('param', v.object({ merchantId: v.string(), storeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/stores/:storeId',
    sValidator('param', v.object({ merchantId: v.string(), storeId: v.string() })),
    sValidator('json', UpdateStoreRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/terminalLogos',
    sValidator('param', v.object({ merchantId: v.string() })),
    sValidator('query', v.object({ model: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/terminalLogos',
    sValidator('param', v.object({ merchantId: v.string() })),
    sValidator('query', v.object({ model: v.string() })),
    sValidator('json', LogoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/terminalModels',
    sValidator('param', v.object({ merchantId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/terminalOrders',
    sValidator('param', v.object({ merchantId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          customerOrderReference: v.string(),
          status: v.string(),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/terminalOrders',
    sValidator('param', v.object({ merchantId: v.string() })),
    sValidator('json', TerminalOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/terminalOrders/:orderId',
    sValidator('param', v.object({ merchantId: v.string(), orderId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/terminalOrders/:orderId',
    sValidator('param', v.object({ merchantId: v.string(), orderId: v.string() })),
    sValidator('json', TerminalOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/terminalOrders/:orderId/cancel',
    sValidator('param', v.object({ merchantId: v.string(), orderId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/terminalProducts',
    sValidator('param', v.object({ merchantId: v.string() })),
    sValidator(
      'query',
      v.object({
        country: v.string(),
        terminalModelId: v.optional(v.string()),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/terminalSettings',
    sValidator('param', v.object({ merchantId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/terminalSettings',
    sValidator('param', v.object({ merchantId: v.string() })),
    sValidator('json', TerminalSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/users',
    sValidator('param', v.object({ merchantId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          pageNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          username: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/users',
    sValidator('param', v.object({ merchantId: v.string() })),
    sValidator('json', CreateMerchantUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/users/:userId',
    sValidator('param', v.object({ merchantId: v.string(), userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/users/:userId',
    sValidator('param', v.object({ merchantId: v.string(), userId: v.string() })),
    sValidator('json', UpdateMerchantUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/webhooks',
    sValidator('param', v.object({ merchantId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          pageNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/webhooks',
    sValidator('param', v.object({ merchantId: v.string() })),
    sValidator('json', CreateMerchantWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/webhooks/:webhookId',
    sValidator('param', v.object({ merchantId: v.string(), webhookId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/merchants/:merchantId/webhooks/:webhookId',
    sValidator('param', v.object({ merchantId: v.string(), webhookId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/webhooks/:webhookId',
    sValidator('param', v.object({ merchantId: v.string(), webhookId: v.string() })),
    sValidator('json', UpdateMerchantWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/webhooks/:webhookId/generateHmac',
    sValidator('param', v.object({ merchantId: v.string(), webhookId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/webhooks/:webhookId/test',
    sValidator('param', v.object({ merchantId: v.string(), webhookId: v.string() })),
    sValidator('json', TestWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/terminalThemes',
    sValidator('param', v.object({ merchantId: v.string() })),
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(10000),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        search: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/terminalThemes',
    sValidator('param', v.object({ merchantId: v.string() })),
    sValidator('json', CreateThemeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/terminalThemes/unapply',
    sValidator('param', v.object({ merchantId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/terminalThemes/:id',
    sValidator('param', v.object({ merchantId: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/merchants/:merchantId/terminalThemes/:id',
    sValidator('param', v.object({ merchantId: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/terminalThemes/:id',
    sValidator('param', v.object({ merchantId: v.string(), id: v.string() })),
    sValidator('json', ThemeUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/terminalThemes/:id/apply',
    sValidator('param', v.object({ merchantId: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/terminalThemes/:id/assets',
    sValidator('param', v.object({ merchantId: v.string(), id: v.string() })),
    sValidator(
      'query',
      v.object({
        type: v.picklist([
          'logo',
          'homeScreen',
          'idleScreen',
          'afterPaymentScreen',
          'shopperEngagementScreen',
        ]),
        model: v.picklist([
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
    sValidator('form', AssetUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/merchants/:merchantId/terminalThemes/:id/assets',
    sValidator('param', v.object({ merchantId: v.string(), id: v.string() })),
    sValidator(
      'query',
      v.object({
        type: v.picklist([
          'logo',
          'homeScreen',
          'idleScreen',
          'afterPaymentScreen',
          'shopperEngagementScreen',
        ]),
        model: v.picklist([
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/terminalThemes/:id/assets/replace',
    sValidator('param', v.object({ merchantId: v.string(), id: v.string() })),
    sValidator(
      'query',
      v.object({
        type: v.picklist([
          'logo',
          'homeScreen',
          'idleScreen',
          'afterPaymentScreen',
          'shopperEngagementScreen',
        ]),
        model: v.picklist([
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
    sValidator('form', AssetUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
