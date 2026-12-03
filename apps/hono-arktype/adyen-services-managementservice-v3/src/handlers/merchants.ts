import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/merchants', sValidator('json', CreateMerchantRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/merchants/:merchantId', sValidator('param', type({ merchantId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/merchants/:merchantId/activate',
    sValidator('param', type({ merchantId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/apiCredentials',
    sValidator('param', type({ merchantId: 'string' })),
    sValidator(
      'query',
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/apiCredentials',
    sValidator('param', type({ merchantId: 'string' })),
    sValidator('json', CreateMerchantApiCredentialRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/apiCredentials/:apiCredentialId',
    sValidator('param', type({ merchantId: 'string', apiCredentialId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/apiCredentials/:apiCredentialId',
    sValidator('param', type({ merchantId: 'string', apiCredentialId: 'string' })),
    sValidator('json', UpdateMerchantApiCredentialRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/apiCredentials/:apiCredentialId/allowedOrigins',
    sValidator('param', type({ merchantId: 'string', apiCredentialId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/apiCredentials/:apiCredentialId/allowedOrigins',
    sValidator('param', type({ merchantId: 'string', apiCredentialId: 'string' })),
    sValidator('json', AllowedOriginSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/apiCredentials/:apiCredentialId/allowedOrigins/:originId',
    sValidator(
      'param',
      type({ merchantId: 'string', apiCredentialId: 'string', originId: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/merchants/:merchantId/apiCredentials/:apiCredentialId/allowedOrigins/:originId',
    sValidator(
      'param',
      type({ merchantId: 'string', apiCredentialId: 'string', originId: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/apiCredentials/:apiCredentialId/generateApiKey',
    sValidator('param', type({ merchantId: 'string', apiCredentialId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/apiCredentials/:apiCredentialId/generateClientKey',
    sValidator('param', type({ merchantId: 'string', apiCredentialId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/billingEntities',
    sValidator('param', type({ merchantId: 'string' })),
    sValidator('query', type({ 'name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/paymentMethodSettings',
    sValidator('param', type({ merchantId: 'string' })),
    sValidator(
      'query',
      type({
        'storeId?': 'string',
        'businessLineId?': 'string',
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/paymentMethodSettings',
    sValidator('param', type({ merchantId: 'string' })),
    sValidator('json', PaymentMethodSetupInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/paymentMethodSettings/:paymentMethodId',
    sValidator('param', type({ merchantId: 'string', paymentMethodId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/paymentMethodSettings/:paymentMethodId',
    sValidator('param', type({ merchantId: 'string', paymentMethodId: 'string' })),
    sValidator('json', UpdatePaymentMethodInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/paymentMethodSettings/:paymentMethodId/addApplePayDomains',
    sValidator('param', type({ merchantId: 'string', paymentMethodId: 'string' })),
    sValidator('json', ApplePayInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/paymentMethodSettings/:paymentMethodId/getApplePayDomains',
    sValidator('param', type({ merchantId: 'string', paymentMethodId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/payoutSettings',
    sValidator('param', type({ merchantId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/payoutSettings',
    sValidator('param', type({ merchantId: 'string' })),
    sValidator('json', PayoutSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/payoutSettings/:payoutSettingsId',
    sValidator('param', type({ merchantId: 'string', payoutSettingsId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/merchants/:merchantId/payoutSettings/:payoutSettingsId',
    sValidator('param', type({ merchantId: 'string', payoutSettingsId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/payoutSettings/:payoutSettingsId',
    sValidator('param', type({ merchantId: 'string', payoutSettingsId: 'string' })),
    sValidator('json', UpdatePayoutSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/shippingLocations',
    sValidator('param', type({ merchantId: 'string' })),
    sValidator(
      'query',
      type({
        'name?': 'string',
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/shippingLocations',
    sValidator('param', type({ merchantId: 'string' })),
    sValidator('json', ShippingLocationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/splitConfigurations',
    sValidator('param', type({ merchantId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/splitConfigurations',
    sValidator('param', type({ merchantId: 'string' })),
    sValidator('json', SplitConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/splitConfigurations/:splitConfigurationId',
    sValidator('param', type({ merchantId: 'string', splitConfigurationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/splitConfigurations/:splitConfigurationId',
    sValidator('param', type({ merchantId: 'string', splitConfigurationId: 'string' })),
    sValidator('json', SplitConfigurationRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/merchants/:merchantId/splitConfigurations/:splitConfigurationId',
    sValidator('param', type({ merchantId: 'string', splitConfigurationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/splitConfigurations/:splitConfigurationId',
    sValidator('param', type({ merchantId: 'string', splitConfigurationId: 'string' })),
    sValidator('json', UpdateSplitConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/merchants/:merchantId/splitConfigurations/:splitConfigurationId/rules/:ruleId',
    sValidator(
      'param',
      type({ merchantId: 'string', splitConfigurationId: 'string', ruleId: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/splitConfigurations/:splitConfigurationId/rules/:ruleId',
    sValidator(
      'param',
      type({ merchantId: 'string', splitConfigurationId: 'string', ruleId: 'string' }),
    ),
    sValidator('json', UpdateSplitConfigurationRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/splitConfigurations/:splitConfigurationId/rules/:ruleId/splitLogic/:splitLogicId',
    sValidator(
      'param',
      type({
        merchantId: 'string',
        splitConfigurationId: 'string',
        ruleId: 'string',
        splitLogicId: 'string',
      }),
    ),
    sValidator('json', UpdateSplitConfigurationLogicRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/stores',
    sValidator('param', type({ merchantId: 'string' })),
    sValidator(
      'query',
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'reference?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/stores',
    sValidator('param', type({ merchantId: 'string' })),
    sValidator('json', StoreCreationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/stores/:reference/terminalLogos',
    sValidator('param', type({ merchantId: 'string', reference: 'string' })),
    sValidator('query', type({ model: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/stores/:reference/terminalLogos',
    sValidator('param', type({ merchantId: 'string', reference: 'string' })),
    sValidator('query', type({ model: 'string' })),
    sValidator('json', LogoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/stores/:reference/terminalSettings',
    sValidator('param', type({ merchantId: 'string', reference: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/stores/:reference/terminalSettings',
    sValidator('param', type({ merchantId: 'string', reference: 'string' })),
    sValidator('json', TerminalSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/stores/:storeId',
    sValidator('param', type({ merchantId: 'string', storeId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/stores/:storeId',
    sValidator('param', type({ merchantId: 'string', storeId: 'string' })),
    sValidator('json', UpdateStoreRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/terminalLogos',
    sValidator('param', type({ merchantId: 'string' })),
    sValidator('query', type({ model: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/terminalLogos',
    sValidator('param', type({ merchantId: 'string' })),
    sValidator('query', type({ model: 'string' })),
    sValidator('json', LogoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/terminalModels',
    sValidator('param', type({ merchantId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/terminalOrders',
    sValidator('param', type({ merchantId: 'string' })),
    sValidator(
      'query',
      type({
        'customerOrderReference?': 'string',
        'status?': 'string',
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/terminalOrders',
    sValidator('param', type({ merchantId: 'string' })),
    sValidator('json', TerminalOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/terminalOrders/:orderId',
    sValidator('param', type({ merchantId: 'string', orderId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/terminalOrders/:orderId',
    sValidator('param', type({ merchantId: 'string', orderId: 'string' })),
    sValidator('json', TerminalOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/terminalOrders/:orderId/cancel',
    sValidator('param', type({ merchantId: 'string', orderId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/terminalProducts',
    sValidator('param', type({ merchantId: 'string' })),
    sValidator(
      'query',
      type({
        country: 'string',
        'terminalModelId?': 'string',
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/terminalSettings',
    sValidator('param', type({ merchantId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/terminalSettings',
    sValidator('param', type({ merchantId: 'string' })),
    sValidator('json', TerminalSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/users',
    sValidator('param', type({ merchantId: 'string' })),
    sValidator(
      'query',
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'username?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/users',
    sValidator('param', type({ merchantId: 'string' })),
    sValidator('json', CreateMerchantUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/users/:userId',
    sValidator('param', type({ merchantId: 'string', userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/users/:userId',
    sValidator('param', type({ merchantId: 'string', userId: 'string' })),
    sValidator('json', UpdateMerchantUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/webhooks',
    sValidator('param', type({ merchantId: 'string' })),
    sValidator(
      'query',
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/webhooks',
    sValidator('param', type({ merchantId: 'string' })),
    sValidator('json', CreateMerchantWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/webhooks/:webhookId',
    sValidator('param', type({ merchantId: 'string', webhookId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/merchants/:merchantId/webhooks/:webhookId',
    sValidator('param', type({ merchantId: 'string', webhookId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/webhooks/:webhookId',
    sValidator('param', type({ merchantId: 'string', webhookId: 'string' })),
    sValidator('json', UpdateMerchantWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/webhooks/:webhookId/generateHmac',
    sValidator('param', type({ merchantId: 'string', webhookId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/webhooks/:webhookId/test',
    sValidator('param', type({ merchantId: 'string', webhookId: 'string' })),
    sValidator('json', TestWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/terminalThemes',
    sValidator('param', type({ merchantId: 'string' })),
    sValidator(
      'query',
      type({
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 10000',
          ),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/terminalThemes',
    sValidator('param', type({ merchantId: 'string' })),
    sValidator('json', CreateThemeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/terminalThemes/unapply',
    sValidator('param', type({ merchantId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/terminalThemes/:id',
    sValidator('param', type({ merchantId: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/merchants/:merchantId/terminalThemes/:id',
    sValidator('param', type({ merchantId: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/terminalThemes/:id',
    sValidator('param', type({ merchantId: 'string', id: 'string' })),
    sValidator('json', ThemeUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/terminalThemes/:id/apply',
    sValidator('param', type({ merchantId: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/terminalThemes/:id/assets',
    sValidator('param', type({ merchantId: 'string', id: 'string' })),
    sValidator(
      'query',
      type({
        type: "'logo' | 'homeScreen' | 'idleScreen' | 'afterPaymentScreen' | 'shopperEngagementScreen'",
        model:
          "'All' | 'SFO1' | 'M450' | 'S1F2' | 'S1E2L' | 'S1F2L' | 'S1F4Pro' | 'S1E4Pro' | 'S1U2' | 'S1U2M4' | 'LDN1' | 'AMS1' | 'P630'",
      }),
    ),
    sValidator('form', AssetUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/merchants/:merchantId/terminalThemes/:id/assets',
    sValidator('param', type({ merchantId: 'string', id: 'string' })),
    sValidator(
      'query',
      type({
        type: "'logo' | 'homeScreen' | 'idleScreen' | 'afterPaymentScreen' | 'shopperEngagementScreen'",
        model:
          "'All' | 'SFO1' | 'M450' | 'S1F2' | 'S1E2L' | 'S1F2L' | 'S1F4Pro' | 'S1E4Pro' | 'S1U2' | 'S1U2M4' | 'LDN1' | 'AMS1' | 'P630'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/terminalThemes/:id/assets/replace',
    sValidator('param', type({ merchantId: 'string', id: 'string' })),
    sValidator(
      'query',
      type({
        type: "'logo' | 'homeScreen' | 'idleScreen' | 'afterPaymentScreen' | 'shopperEngagementScreen'",
        model:
          "'All' | 'SFO1' | 'M450' | 'S1F2' | 'S1E2L' | 'S1F2L' | 'S1F4Pro' | 'S1E4Pro' | 'S1U2' | 'S1U2M4' | 'LDN1' | 'AMS1' | 'P630'",
      }),
    ),
    sValidator('form', AssetUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
