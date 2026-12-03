import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/merchants', tbValidator('json', CreateMerchantRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/merchants/:merchantId',
    tbValidator('param', Type.Object({ merchantId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/activate',
    tbValidator('param', Type.Object({ merchantId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/apiCredentials',
    tbValidator('param', Type.Object({ merchantId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/apiCredentials',
    tbValidator('param', Type.Object({ merchantId: Type.String() })),
    tbValidator('json', CreateMerchantApiCredentialRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/apiCredentials/:apiCredentialId',
    tbValidator(
      'param',
      Type.Object({ merchantId: Type.String(), apiCredentialId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/apiCredentials/:apiCredentialId',
    tbValidator(
      'param',
      Type.Object({ merchantId: Type.String(), apiCredentialId: Type.String() }),
    ),
    tbValidator('json', UpdateMerchantApiCredentialRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/apiCredentials/:apiCredentialId/allowedOrigins',
    tbValidator(
      'param',
      Type.Object({ merchantId: Type.String(), apiCredentialId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/apiCredentials/:apiCredentialId/allowedOrigins',
    tbValidator(
      'param',
      Type.Object({ merchantId: Type.String(), apiCredentialId: Type.String() }),
    ),
    tbValidator('json', AllowedOriginSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/apiCredentials/:apiCredentialId/allowedOrigins/:originId',
    tbValidator(
      'param',
      Type.Object({
        merchantId: Type.String(),
        apiCredentialId: Type.String(),
        originId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/merchants/:merchantId/apiCredentials/:apiCredentialId/allowedOrigins/:originId',
    tbValidator(
      'param',
      Type.Object({
        merchantId: Type.String(),
        apiCredentialId: Type.String(),
        originId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/apiCredentials/:apiCredentialId/generateApiKey',
    tbValidator(
      'param',
      Type.Object({ merchantId: Type.String(), apiCredentialId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/apiCredentials/:apiCredentialId/generateClientKey',
    tbValidator(
      'param',
      Type.Object({ merchantId: Type.String(), apiCredentialId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/billingEntities',
    tbValidator('param', Type.Object({ merchantId: Type.String() })),
    tbValidator('query', Type.Object({ name: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/paymentMethodSettings',
    tbValidator('param', Type.Object({ merchantId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        storeId: Type.Optional(Type.String()),
        businessLineId: Type.Optional(Type.String()),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/paymentMethodSettings',
    tbValidator('param', Type.Object({ merchantId: Type.String() })),
    tbValidator('json', PaymentMethodSetupInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/paymentMethodSettings/:paymentMethodId',
    tbValidator(
      'param',
      Type.Object({ merchantId: Type.String(), paymentMethodId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/paymentMethodSettings/:paymentMethodId',
    tbValidator(
      'param',
      Type.Object({ merchantId: Type.String(), paymentMethodId: Type.String() }),
    ),
    tbValidator('json', UpdatePaymentMethodInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/paymentMethodSettings/:paymentMethodId/addApplePayDomains',
    tbValidator(
      'param',
      Type.Object({ merchantId: Type.String(), paymentMethodId: Type.String() }),
    ),
    tbValidator('json', ApplePayInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/paymentMethodSettings/:paymentMethodId/getApplePayDomains',
    tbValidator(
      'param',
      Type.Object({ merchantId: Type.String(), paymentMethodId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/payoutSettings',
    tbValidator('param', Type.Object({ merchantId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/payoutSettings',
    tbValidator('param', Type.Object({ merchantId: Type.String() })),
    tbValidator('json', PayoutSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/payoutSettings/:payoutSettingsId',
    tbValidator(
      'param',
      Type.Object({ merchantId: Type.String(), payoutSettingsId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/merchants/:merchantId/payoutSettings/:payoutSettingsId',
    tbValidator(
      'param',
      Type.Object({ merchantId: Type.String(), payoutSettingsId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/payoutSettings/:payoutSettingsId',
    tbValidator(
      'param',
      Type.Object({ merchantId: Type.String(), payoutSettingsId: Type.String() }),
    ),
    tbValidator('json', UpdatePayoutSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/shippingLocations',
    tbValidator('param', Type.Object({ merchantId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.String()),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/shippingLocations',
    tbValidator('param', Type.Object({ merchantId: Type.String() })),
    tbValidator('json', ShippingLocationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/splitConfigurations',
    tbValidator('param', Type.Object({ merchantId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/splitConfigurations',
    tbValidator('param', Type.Object({ merchantId: Type.String() })),
    tbValidator('json', SplitConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/splitConfigurations/:splitConfigurationId',
    tbValidator(
      'param',
      Type.Object({ merchantId: Type.String(), splitConfigurationId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/splitConfigurations/:splitConfigurationId',
    tbValidator(
      'param',
      Type.Object({ merchantId: Type.String(), splitConfigurationId: Type.String() }),
    ),
    tbValidator('json', SplitConfigurationRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/merchants/:merchantId/splitConfigurations/:splitConfigurationId',
    tbValidator(
      'param',
      Type.Object({ merchantId: Type.String(), splitConfigurationId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/splitConfigurations/:splitConfigurationId',
    tbValidator(
      'param',
      Type.Object({ merchantId: Type.String(), splitConfigurationId: Type.String() }),
    ),
    tbValidator('json', UpdateSplitConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/merchants/:merchantId/splitConfigurations/:splitConfigurationId/rules/:ruleId',
    tbValidator(
      'param',
      Type.Object({
        merchantId: Type.String(),
        splitConfigurationId: Type.String(),
        ruleId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/splitConfigurations/:splitConfigurationId/rules/:ruleId',
    tbValidator(
      'param',
      Type.Object({
        merchantId: Type.String(),
        splitConfigurationId: Type.String(),
        ruleId: Type.String(),
      }),
    ),
    tbValidator('json', UpdateSplitConfigurationRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/splitConfigurations/:splitConfigurationId/rules/:ruleId/splitLogic/:splitLogicId',
    tbValidator(
      'param',
      Type.Object({
        merchantId: Type.String(),
        splitConfigurationId: Type.String(),
        ruleId: Type.String(),
        splitLogicId: Type.String(),
      }),
    ),
    tbValidator('json', UpdateSplitConfigurationLogicRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/stores',
    tbValidator('param', Type.Object({ merchantId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        reference: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/stores',
    tbValidator('param', Type.Object({ merchantId: Type.String() })),
    tbValidator('json', StoreCreationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/stores/:reference/terminalLogos',
    tbValidator('param', Type.Object({ merchantId: Type.String(), reference: Type.String() })),
    tbValidator('query', Type.Object({ model: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/stores/:reference/terminalLogos',
    tbValidator('param', Type.Object({ merchantId: Type.String(), reference: Type.String() })),
    tbValidator('query', Type.Object({ model: Type.String() })),
    tbValidator('json', LogoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/stores/:reference/terminalSettings',
    tbValidator('param', Type.Object({ merchantId: Type.String(), reference: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/stores/:reference/terminalSettings',
    tbValidator('param', Type.Object({ merchantId: Type.String(), reference: Type.String() })),
    tbValidator('json', TerminalSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/stores/:storeId',
    tbValidator('param', Type.Object({ merchantId: Type.String(), storeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/stores/:storeId',
    tbValidator('param', Type.Object({ merchantId: Type.String(), storeId: Type.String() })),
    tbValidator('json', UpdateStoreRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/terminalLogos',
    tbValidator('param', Type.Object({ merchantId: Type.String() })),
    tbValidator('query', Type.Object({ model: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/terminalLogos',
    tbValidator('param', Type.Object({ merchantId: Type.String() })),
    tbValidator('query', Type.Object({ model: Type.String() })),
    tbValidator('json', LogoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/terminalModels',
    tbValidator('param', Type.Object({ merchantId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/terminalOrders',
    tbValidator('param', Type.Object({ merchantId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        customerOrderReference: Type.Optional(Type.String()),
        status: Type.Optional(Type.String()),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/terminalOrders',
    tbValidator('param', Type.Object({ merchantId: Type.String() })),
    tbValidator('json', TerminalOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/terminalOrders/:orderId',
    tbValidator('param', Type.Object({ merchantId: Type.String(), orderId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/terminalOrders/:orderId',
    tbValidator('param', Type.Object({ merchantId: Type.String(), orderId: Type.String() })),
    tbValidator('json', TerminalOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/terminalOrders/:orderId/cancel',
    tbValidator('param', Type.Object({ merchantId: Type.String(), orderId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/terminalProducts',
    tbValidator('param', Type.Object({ merchantId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        country: Type.String(),
        terminalModelId: Type.Optional(Type.String()),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/terminalSettings',
    tbValidator('param', Type.Object({ merchantId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/terminalSettings',
    tbValidator('param', Type.Object({ merchantId: Type.String() })),
    tbValidator('json', TerminalSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/users',
    tbValidator('param', Type.Object({ merchantId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        username: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/users',
    tbValidator('param', Type.Object({ merchantId: Type.String() })),
    tbValidator('json', CreateMerchantUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/users/:userId',
    tbValidator('param', Type.Object({ merchantId: Type.String(), userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/users/:userId',
    tbValidator('param', Type.Object({ merchantId: Type.String(), userId: Type.String() })),
    tbValidator('json', UpdateMerchantUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/webhooks',
    tbValidator('param', Type.Object({ merchantId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/webhooks',
    tbValidator('param', Type.Object({ merchantId: Type.String() })),
    tbValidator('json', CreateMerchantWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/webhooks/:webhookId',
    tbValidator('param', Type.Object({ merchantId: Type.String(), webhookId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/merchants/:merchantId/webhooks/:webhookId',
    tbValidator('param', Type.Object({ merchantId: Type.String(), webhookId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/webhooks/:webhookId',
    tbValidator('param', Type.Object({ merchantId: Type.String(), webhookId: Type.String() })),
    tbValidator('json', UpdateMerchantWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/webhooks/:webhookId/generateHmac',
    tbValidator('param', Type.Object({ merchantId: Type.String(), webhookId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/webhooks/:webhookId/test',
    tbValidator('param', Type.Object({ merchantId: Type.String(), webhookId: Type.String() })),
    tbValidator('json', TestWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/terminalThemes',
    tbValidator('param', Type.Object({ merchantId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 10000,
              () => 'must be <= 10000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        search: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/terminalThemes',
    tbValidator('param', Type.Object({ merchantId: Type.String() })),
    tbValidator('json', CreateThemeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/terminalThemes/unapply',
    tbValidator('param', Type.Object({ merchantId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/terminalThemes/:id',
    tbValidator('param', Type.Object({ merchantId: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/merchants/:merchantId/terminalThemes/:id',
    tbValidator('param', Type.Object({ merchantId: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/merchants/:merchantId/terminalThemes/:id',
    tbValidator('param', Type.Object({ merchantId: Type.String(), id: Type.String() })),
    tbValidator('json', ThemeUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/terminalThemes/:id/apply',
    tbValidator('param', Type.Object({ merchantId: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/terminalThemes/:id/assets',
    tbValidator('param', Type.Object({ merchantId: Type.String(), id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        type: Type.Union([
          Type.Literal('logo'),
          Type.Literal('homeScreen'),
          Type.Literal('idleScreen'),
          Type.Literal('afterPaymentScreen'),
          Type.Literal('shopperEngagementScreen'),
        ]),
        model: Type.Union([
          Type.Literal('All'),
          Type.Literal('SFO1'),
          Type.Literal('M450'),
          Type.Literal('S1F2'),
          Type.Literal('S1E2L'),
          Type.Literal('S1F2L'),
          Type.Literal('S1F4Pro'),
          Type.Literal('S1E4Pro'),
          Type.Literal('S1U2'),
          Type.Literal('S1U2M4'),
          Type.Literal('LDN1'),
          Type.Literal('AMS1'),
          Type.Literal('P630'),
        ]),
      }),
    ),
    tbValidator('form', AssetUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/merchants/:merchantId/terminalThemes/:id/assets',
    tbValidator('param', Type.Object({ merchantId: Type.String(), id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        type: Type.Union([
          Type.Literal('logo'),
          Type.Literal('homeScreen'),
          Type.Literal('idleScreen'),
          Type.Literal('afterPaymentScreen'),
          Type.Literal('shopperEngagementScreen'),
        ]),
        model: Type.Union([
          Type.Literal('All'),
          Type.Literal('SFO1'),
          Type.Literal('M450'),
          Type.Literal('S1F2'),
          Type.Literal('S1E2L'),
          Type.Literal('S1F2L'),
          Type.Literal('S1F4Pro'),
          Type.Literal('S1E4Pro'),
          Type.Literal('S1U2'),
          Type.Literal('S1U2M4'),
          Type.Literal('LDN1'),
          Type.Literal('AMS1'),
          Type.Literal('P630'),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/terminalThemes/:id/assets/replace',
    tbValidator('param', Type.Object({ merchantId: Type.String(), id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        type: Type.Union([
          Type.Literal('logo'),
          Type.Literal('homeScreen'),
          Type.Literal('idleScreen'),
          Type.Literal('afterPaymentScreen'),
          Type.Literal('shopperEngagementScreen'),
        ]),
        model: Type.Union([
          Type.Literal('All'),
          Type.Literal('SFO1'),
          Type.Literal('M450'),
          Type.Literal('S1F2'),
          Type.Literal('S1E2L'),
          Type.Literal('S1F2L'),
          Type.Literal('S1F4Pro'),
          Type.Literal('S1E4Pro'),
          Type.Literal('S1U2'),
          Type.Literal('S1U2M4'),
          Type.Literal('LDN1'),
          Type.Literal('AMS1'),
          Type.Literal('P630'),
        ]),
      }),
    ),
    tbValidator('form', AssetUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
