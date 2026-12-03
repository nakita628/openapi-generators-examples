import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/merchants', sValidator('json', CreateMerchantRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/merchants/:merchantId',
    sValidator('param', z.object({ merchantId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/activate',
    sValidator('param', z.object({ merchantId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/apiCredentials',
    sValidator('param', z.object({ merchantId: z.string() })),
    sValidator(
      'query',
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/apiCredentials',
    sValidator('param', z.object({ merchantId: z.string() })),
    sValidator('json', CreateMerchantApiCredentialRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/apiCredentials/:apiCredentialId',
    sValidator('param', z.object({ merchantId: z.string(), apiCredentialId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/apiCredentials/:apiCredentialId',
    sValidator('param', z.object({ merchantId: z.string(), apiCredentialId: z.string() })),
    sValidator('json', UpdateMerchantApiCredentialRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/apiCredentials/:apiCredentialId/allowedOrigins',
    sValidator('param', z.object({ merchantId: z.string(), apiCredentialId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/apiCredentials/:apiCredentialId/allowedOrigins',
    sValidator('param', z.object({ merchantId: z.string(), apiCredentialId: z.string() })),
    sValidator('json', AllowedOriginSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/apiCredentials/:apiCredentialId/allowedOrigins/:originId',
    sValidator(
      'param',
      z.object({ merchantId: z.string(), apiCredentialId: z.string(), originId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/merchants/:merchantId/apiCredentials/:apiCredentialId/allowedOrigins/:originId',
    sValidator(
      'param',
      z.object({ merchantId: z.string(), apiCredentialId: z.string(), originId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/apiCredentials/:apiCredentialId/generateApiKey',
    sValidator('param', z.object({ merchantId: z.string(), apiCredentialId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/apiCredentials/:apiCredentialId/generateClientKey',
    sValidator('param', z.object({ merchantId: z.string(), apiCredentialId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/billingEntities',
    sValidator('param', z.object({ merchantId: z.string() })),
    sValidator('query', z.object({ name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/paymentMethodSettings',
    sValidator('param', z.object({ merchantId: z.string() })),
    sValidator(
      'query',
      z.object({
        storeId: z.string().exactOptional(),
        businessLineId: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/paymentMethodSettings',
    sValidator('param', z.object({ merchantId: z.string() })),
    sValidator('json', PaymentMethodSetupInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/paymentMethodSettings/:paymentMethodId',
    sValidator('param', z.object({ merchantId: z.string(), paymentMethodId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/paymentMethodSettings/:paymentMethodId',
    sValidator('param', z.object({ merchantId: z.string(), paymentMethodId: z.string() })),
    sValidator('json', UpdatePaymentMethodInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/paymentMethodSettings/:paymentMethodId/addApplePayDomains',
    sValidator('param', z.object({ merchantId: z.string(), paymentMethodId: z.string() })),
    sValidator('json', ApplePayInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/paymentMethodSettings/:paymentMethodId/getApplePayDomains',
    sValidator('param', z.object({ merchantId: z.string(), paymentMethodId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/payoutSettings',
    sValidator('param', z.object({ merchantId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/payoutSettings',
    sValidator('param', z.object({ merchantId: z.string() })),
    sValidator('json', PayoutSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/payoutSettings/:payoutSettingsId',
    sValidator('param', z.object({ merchantId: z.string(), payoutSettingsId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/merchants/:merchantId/payoutSettings/:payoutSettingsId',
    sValidator('param', z.object({ merchantId: z.string(), payoutSettingsId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/payoutSettings/:payoutSettingsId',
    sValidator('param', z.object({ merchantId: z.string(), payoutSettingsId: z.string() })),
    sValidator('json', UpdatePayoutSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/shippingLocations',
    sValidator('param', z.object({ merchantId: z.string() })),
    sValidator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/shippingLocations',
    sValidator('param', z.object({ merchantId: z.string() })),
    sValidator('json', ShippingLocationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/splitConfigurations',
    sValidator('param', z.object({ merchantId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/splitConfigurations',
    sValidator('param', z.object({ merchantId: z.string() })),
    sValidator('json', SplitConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/splitConfigurations/:splitConfigurationId',
    sValidator('param', z.object({ merchantId: z.string(), splitConfigurationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/splitConfigurations/:splitConfigurationId',
    sValidator('param', z.object({ merchantId: z.string(), splitConfigurationId: z.string() })),
    sValidator('json', SplitConfigurationRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/merchants/:merchantId/splitConfigurations/:splitConfigurationId',
    sValidator('param', z.object({ merchantId: z.string(), splitConfigurationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/splitConfigurations/:splitConfigurationId',
    sValidator('param', z.object({ merchantId: z.string(), splitConfigurationId: z.string() })),
    sValidator('json', UpdateSplitConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/merchants/:merchantId/splitConfigurations/:splitConfigurationId/rules/:ruleId',
    sValidator(
      'param',
      z.object({ merchantId: z.string(), splitConfigurationId: z.string(), ruleId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/splitConfigurations/:splitConfigurationId/rules/:ruleId',
    sValidator(
      'param',
      z.object({ merchantId: z.string(), splitConfigurationId: z.string(), ruleId: z.string() }),
    ),
    sValidator('json', UpdateSplitConfigurationRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/splitConfigurations/:splitConfigurationId/rules/:ruleId/splitLogic/:splitLogicId',
    sValidator(
      'param',
      z.object({
        merchantId: z.string(),
        splitConfigurationId: z.string(),
        ruleId: z.string(),
        splitLogicId: z.string(),
      }),
    ),
    sValidator('json', UpdateSplitConfigurationLogicRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/stores',
    sValidator('param', z.object({ merchantId: z.string() })),
    sValidator(
      'query',
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        reference: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/stores',
    sValidator('param', z.object({ merchantId: z.string() })),
    sValidator('json', StoreCreationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/stores/:reference/terminalLogos',
    sValidator('param', z.object({ merchantId: z.string(), reference: z.string() })),
    sValidator('query', z.object({ model: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/stores/:reference/terminalLogos',
    sValidator('param', z.object({ merchantId: z.string(), reference: z.string() })),
    sValidator('query', z.object({ model: z.string() })),
    sValidator('json', LogoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/stores/:reference/terminalSettings',
    sValidator('param', z.object({ merchantId: z.string(), reference: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/stores/:reference/terminalSettings',
    sValidator('param', z.object({ merchantId: z.string(), reference: z.string() })),
    sValidator('json', TerminalSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/stores/:storeId',
    sValidator('param', z.object({ merchantId: z.string(), storeId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/stores/:storeId',
    sValidator('param', z.object({ merchantId: z.string(), storeId: z.string() })),
    sValidator('json', UpdateStoreRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/terminalLogos',
    sValidator('param', z.object({ merchantId: z.string() })),
    sValidator('query', z.object({ model: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/terminalLogos',
    sValidator('param', z.object({ merchantId: z.string() })),
    sValidator('query', z.object({ model: z.string() })),
    sValidator('json', LogoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/terminalModels',
    sValidator('param', z.object({ merchantId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/terminalOrders',
    sValidator('param', z.object({ merchantId: z.string() })),
    sValidator(
      'query',
      z.object({
        customerOrderReference: z.string().exactOptional(),
        status: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/terminalOrders',
    sValidator('param', z.object({ merchantId: z.string() })),
    sValidator('json', TerminalOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/terminalOrders/:orderId',
    sValidator('param', z.object({ merchantId: z.string(), orderId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/terminalOrders/:orderId',
    sValidator('param', z.object({ merchantId: z.string(), orderId: z.string() })),
    sValidator('json', TerminalOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/terminalOrders/:orderId/cancel',
    sValidator('param', z.object({ merchantId: z.string(), orderId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/terminalProducts',
    sValidator('param', z.object({ merchantId: z.string() })),
    sValidator(
      'query',
      z.object({
        country: z.string(),
        terminalModelId: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/terminalSettings',
    sValidator('param', z.object({ merchantId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/terminalSettings',
    sValidator('param', z.object({ merchantId: z.string() })),
    sValidator('json', TerminalSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/users',
    sValidator('param', z.object({ merchantId: z.string() })),
    sValidator(
      'query',
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        username: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/users',
    sValidator('param', z.object({ merchantId: z.string() })),
    sValidator('json', CreateMerchantUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/users/:userId',
    sValidator('param', z.object({ merchantId: z.string(), userId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/users/:userId',
    sValidator('param', z.object({ merchantId: z.string(), userId: z.string() })),
    sValidator('json', UpdateMerchantUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/webhooks',
    sValidator('param', z.object({ merchantId: z.string() })),
    sValidator(
      'query',
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/webhooks',
    sValidator('param', z.object({ merchantId: z.string() })),
    sValidator('json', CreateMerchantWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/webhooks/:webhookId',
    sValidator('param', z.object({ merchantId: z.string(), webhookId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/merchants/:merchantId/webhooks/:webhookId',
    sValidator('param', z.object({ merchantId: z.string(), webhookId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/webhooks/:webhookId',
    sValidator('param', z.object({ merchantId: z.string(), webhookId: z.string() })),
    sValidator('json', UpdateMerchantWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/webhooks/:webhookId/generateHmac',
    sValidator('param', z.object({ merchantId: z.string(), webhookId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/webhooks/:webhookId/test',
    sValidator('param', z.object({ merchantId: z.string(), webhookId: z.string() })),
    sValidator('json', TestWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/terminalThemes',
    sValidator('param', z.object({ merchantId: z.string() })),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(10)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(10000),
          )
          .default(1)
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/terminalThemes',
    sValidator('param', z.object({ merchantId: z.string() })),
    sValidator('json', CreateThemeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/terminalThemes/unapply',
    sValidator('param', z.object({ merchantId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/terminalThemes/:id',
    sValidator('param', z.object({ merchantId: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/merchants/:merchantId/terminalThemes/:id',
    sValidator('param', z.object({ merchantId: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/terminalThemes/:id',
    sValidator('param', z.object({ merchantId: z.string(), id: z.string() })),
    sValidator('json', ThemeUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/terminalThemes/:id/apply',
    sValidator('param', z.object({ merchantId: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/terminalThemes/:id/assets',
    sValidator('param', z.object({ merchantId: z.string(), id: z.string() })),
    sValidator(
      'query',
      z.object({
        type: z.enum([
          'logo',
          'homeScreen',
          'idleScreen',
          'afterPaymentScreen',
          'shopperEngagementScreen',
        ]),
        model: z.enum([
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
    sValidator('param', z.object({ merchantId: z.string(), id: z.string() })),
    sValidator(
      'query',
      z.object({
        type: z.enum([
          'logo',
          'homeScreen',
          'idleScreen',
          'afterPaymentScreen',
          'shopperEngagementScreen',
        ]),
        model: z.enum([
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
    sValidator('param', z.object({ merchantId: z.string(), id: z.string() })),
    sValidator(
      'query',
      z.object({
        type: z.enum([
          'logo',
          'homeScreen',
          'idleScreen',
          'afterPaymentScreen',
          'shopperEngagementScreen',
        ]),
        model: z.enum([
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
