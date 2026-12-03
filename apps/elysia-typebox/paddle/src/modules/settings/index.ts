import { Elysia } from 'elysia'
import {
  ApiErrorSchema,
  AudienceOptInSchema,
  BalanceCurrencySchema,
  BalanceCurrencyCodeSchema,
  BalanceCurrencyUpdateSchema,
  CheckoutFeaturesSchema,
  CheckoutFeaturesUpdateSchema,
  CheckoutPaymentMethodSettingSchema,
  CheckoutPaymentMethodSettingUpdateSchema,
  CheckoutPaymentMethodSettingsSchema,
  CheckoutPaymentMethodSettingsUpdateSchema,
  CheckoutPaymentMethodsSchema,
  CheckoutPaymentMethodsUpdateSchema,
  CheckoutRecoverySchema,
  CheckoutRecoveryDiscountSchema,
  CheckoutRecoveryDiscountTypeSchema,
  CheckoutRecoveryDiscountUpdateSchema,
  CheckoutRecoveryUpdateSchema,
  CheckoutStylesOverlaySchema,
  CheckoutStylesOverlayUpdateSchema,
  CheckoutUrlSchema,
  CheckoutUrlUpdateSchema,
  CurrencyCodeSchema,
  CurrencyConversionSchema,
  CurrencyConversionUpdateSchema,
  CurrencyConversionsSchema,
  CurrencyConversionsUpdateSchema,
  DefaultTaxModeSchema,
  ErrorItemSchema,
  ErrorResponseSchema,
  ErrorResponseTypeSchema,
  MetaSchema,
  StatementDescriptorNameSchema,
  StatementDescriptorPreviewSchema,
  StatementDescriptorSettingsSchema,
  StatementDescriptorSettingsUpdateSchema,
  TaxSettingsSchema,
  TaxSettingsUpdateSchema,
} from '../../components/schemas'
import { SettingsModel } from './model'

export const settings = new Elysia()
  .model({
    ApiError: ApiErrorSchema,
    AudienceOptIn: AudienceOptInSchema,
    BalanceCurrency: BalanceCurrencySchema,
    BalanceCurrencyCode: BalanceCurrencyCodeSchema,
    BalanceCurrencyUpdate: BalanceCurrencyUpdateSchema,
    CheckoutFeatures: CheckoutFeaturesSchema,
    CheckoutFeaturesUpdate: CheckoutFeaturesUpdateSchema,
    CheckoutPaymentMethodSetting: CheckoutPaymentMethodSettingSchema,
    CheckoutPaymentMethodSettingUpdate: CheckoutPaymentMethodSettingUpdateSchema,
    CheckoutPaymentMethodSettings: CheckoutPaymentMethodSettingsSchema,
    CheckoutPaymentMethodSettingsUpdate: CheckoutPaymentMethodSettingsUpdateSchema,
    CheckoutPaymentMethods: CheckoutPaymentMethodsSchema,
    CheckoutPaymentMethodsUpdate: CheckoutPaymentMethodsUpdateSchema,
    CheckoutRecovery: CheckoutRecoverySchema,
    CheckoutRecoveryDiscount: CheckoutRecoveryDiscountSchema,
    CheckoutRecoveryDiscountType: CheckoutRecoveryDiscountTypeSchema,
    CheckoutRecoveryDiscountUpdate: CheckoutRecoveryDiscountUpdateSchema,
    CheckoutRecoveryUpdate: CheckoutRecoveryUpdateSchema,
    CheckoutStylesOverlay: CheckoutStylesOverlaySchema,
    CheckoutStylesOverlayUpdate: CheckoutStylesOverlayUpdateSchema,
    CheckoutUrl: CheckoutUrlSchema,
    CheckoutUrlUpdate: CheckoutUrlUpdateSchema,
    CurrencyCode: CurrencyCodeSchema,
    CurrencyConversion: CurrencyConversionSchema,
    CurrencyConversionUpdate: CurrencyConversionUpdateSchema,
    CurrencyConversions: CurrencyConversionsSchema,
    CurrencyConversionsUpdate: CurrencyConversionsUpdateSchema,
    DefaultTaxMode: DefaultTaxModeSchema,
    ErrorItem: ErrorItemSchema,
    ErrorResponse: ErrorResponseSchema,
    ErrorResponseType: ErrorResponseTypeSchema,
    Meta: MetaSchema,
    StatementDescriptorName: StatementDescriptorNameSchema,
    StatementDescriptorPreview: StatementDescriptorPreviewSchema,
    StatementDescriptorSettings: StatementDescriptorSettingsSchema,
    StatementDescriptorSettingsUpdate: StatementDescriptorSettingsUpdateSchema,
    TaxSettings: TaxSettingsSchema,
    TaxSettingsUpdate: TaxSettingsUpdateSchema,
  })
  .get('/settings/balance-currency', () => { throw new Error('Not implemented') }, {
    response: { 200: SettingsModel.getBalanceCurrencyResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Settings'],
      summary: 'Get balance currency settings',
      description:
        "Returns the balance currency settings for your account.\n\nIncludes the currency that your Paddle balance is held in and paid out from (`primary`), the currency that you'd like it to be held in instead (`preferred`), and the currencies enabled for your account (`enabled`).",
      operationId: 'get-balance-currency',
    },
  })
  .patch('/settings/balance-currency', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BalanceCurrencyUpdate',
    response: { 200: SettingsModel.updateBalanceCurrencyResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Settings'],
      summary: 'Update balance currency settings',
      description:
        "Updates the balance currency settings for your account.\n\nYou can only change `preferred`. Paddle then updates `primary` to match, but when depends on your account.\n\nIf more than one currency is in `enabled`, Paddle updates `primary` immediately. `preferred` must be one of the currencies in `enabled`, otherwise the request returns an `invalid_field` error.\n\nOtherwise, Paddle updates `primary` when your balance is zero. That's immediately if it's already zero, or after your next payout if it isn't. Until then, `primary` and `preferred` are different.\n\nIf successful, your response includes a copy of the updated balance currency settings entity.",
      operationId: 'update-balance-currency',
    },
  })
  .get('/settings/checkout-features', () => { throw new Error('Not implemented') }, {
    response: { 200: SettingsModel.getCheckoutFeaturesResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Settings'],
      summary: 'Get checkout feature settings',
      description:
        'Returns the checkout feature settings for your account.\n\nIncludes whether discount codes (`discounts_enabled`), the marketing consent checkbox (`audience_opt_in`), and saved payment methods (`saved_payment_methods_enabled`) are enabled at checkout.',
      operationId: 'get-checkout-features',
    },
  })
  .patch('/settings/checkout-features', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CheckoutFeaturesUpdate',
    response: { 200: SettingsModel.updateCheckoutFeaturesResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Settings'],
      summary: 'Update checkout feature settings',
      description:
        'Updates the checkout feature settings for your account.\n\nSend only the fields that you want to change. Fields that you omit keep their current value.\n\nIf successful, your response includes a copy of the updated checkout feature settings entity.',
      operationId: 'update-checkout-features',
    },
  })
  .get('/settings/checkout-payment-methods', () => { throw new Error('Not implemented') }, {
    response: {
      200: SettingsModel.getCheckoutPaymentMethodSettingsResponse200,
      default: 'ErrorResponse',
    },
    detail: {
      tags: ['Settings'],
      summary: 'Get checkout payment method settings',
      description:
        'Returns the checkout payment method settings for your account.\n\nEvery supported payment method is always present, with your stored preference (`enabled`) and whether Paddle offers it on your account (`available`).',
      operationId: 'get-checkout-payment-method-settings',
    },
  })
  .patch('/settings/checkout-payment-methods', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CheckoutPaymentMethodSettingsUpdate',
    response: {
      200: SettingsModel.updateCheckoutPaymentMethodSettingsResponse200,
      default: 'ErrorResponse',
    },
    detail: {
      tags: ['Settings'],
      summary: 'Update checkout payment method settings',
      description:
        "Updates the checkout payment method settings for your account.\n\nSend only the payment methods that you want to change. Payment methods that you omit keep their current value. Paddle sets `available`, so you can't update it.\n\nReturns a `checkout_payment_method_not_available` error if you enable a payment method that isn't available on your account, and a `checkout_payment_method_unknown` error if the request includes a payment method that Paddle doesn't recognize.\n\nIf successful, your response includes a copy of the updated checkout payment method settings entity.",
      operationId: 'update-checkout-payment-method-settings',
    },
  })
  .get('/settings/checkout-recovery', () => { throw new Error('Not implemented') }, {
    response: { 200: SettingsModel.getCheckoutRecoveryResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Settings'],
      summary: 'Get checkout recovery settings',
      description:
        'Returns the checkout recovery settings for your account.\n\nThese control whether Paddle emails customers who abandon a checkout, and the discount that the email offers.',
      operationId: 'get-checkout-recovery',
    },
  })
  .patch('/settings/checkout-recovery', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CheckoutRecoveryUpdate',
    response: { 200: SettingsModel.updateCheckoutRecoveryResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Settings'],
      summary: 'Update checkout recovery settings',
      description:
        'Updates the checkout recovery settings for your account.\n\nSend only the fields that you want to change. Fields that you omit keep their current value. Pass `null` to clear `discount` and stop offering a discount.\n\nIf successful, your response includes a copy of the updated checkout recovery settings entity.',
      operationId: 'update-checkout-recovery',
    },
  })
  .get('/settings/checkout-styles-overlay', () => { throw new Error('Not implemented') }, {
    response: { 200: SettingsModel.getCheckoutStylesOverlayResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Settings'],
      summary: 'Get overlay checkout style settings',
      description:
        'Returns the overlay checkout style settings for your account.\n\nIncludes the brand color (`primary_checkout_color`) used by overlay checkout.',
      operationId: 'get-checkout-styles-overlay',
    },
  })
  .patch('/settings/checkout-styles-overlay', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CheckoutStylesOverlayUpdate',
    response: {
      200: SettingsModel.updateCheckoutStylesOverlayResponse200,
      default: 'ErrorResponse',
    },
    detail: {
      tags: ['Settings'],
      summary: 'Update overlay checkout style settings',
      description:
        'Updates the overlay checkout style settings for your account.\n\nSend only the fields that you want to change. Fields that you omit keep their current value. Pass `null` to clear `primary_checkout_color` and use the default checkout color.\n\nIf successful, your response includes a copy of the updated overlay checkout style settings entity.',
      operationId: 'update-checkout-styles-overlay',
    },
  })
  .get('/settings/checkout-url', () => { throw new Error('Not implemented') }, {
    response: { 200: SettingsModel.getCheckoutUrlResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Settings'],
      summary: 'Get checkout URL settings',
      description:
        'Returns the checkout URL settings for your account.\n\nIncludes your default payment link (`default_url`), which is the URL that Paddle opens when a checkout is created without a URL of its own.',
      operationId: 'get-checkout-url',
    },
  })
  .patch('/settings/checkout-url', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CheckoutUrlUpdate',
    response: { 200: SettingsModel.updateCheckoutUrlResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Settings'],
      summary: 'Update checkout URL settings',
      description:
        "Updates the checkout URL settings for your account.\n\nPass `null` to clear `default_url`.\n\nIn live accounts, the URL's domain must be an approved checkout domain for your account, or the request returns a `checkout_url_domain_not_approved` error. Sandbox accounts accept any `https` URL.\n\nIf successful, your response includes a copy of the updated checkout URL settings entity.",
      operationId: 'update-checkout-url',
    },
  })
  .get('/settings/currency-conversions', () => { throw new Error('Not implemented') }, {
    response: { 200: SettingsModel.getCurrencyConversionsResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Settings'],
      summary: 'Get currency conversion settings',
      description:
        "Returns the currency conversion settings for your account.\n\nWhen a currency is enabled, Paddle automatically converts prices into it at checkout for customers whose local currency it is. A price override for the customer's country takes precedence over the converted price. When a currency isn't enabled, those customers see the price in its base currency instead. These settings don't limit which currencies you can use for prices or price overrides.\n\nThe response is keyed by currency code and includes every supported currency, whether or not you've changed it. It isn't paginated.",
      operationId: 'get-currency-conversions',
    },
  })
  .patch('/settings/currency-conversions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CurrencyConversionsUpdate',
    response: { 200: SettingsModel.updateCurrencyConversionsResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Settings'],
      summary: 'Update currency conversion settings',
      description:
        "Updates the currency conversion settings for your account.\n\nSend only the currency codes that you want to change. Currency codes that you omit keep their current value. You can't add or remove a currency code.\n\nIf successful, your response includes a copy of the updated currency conversion settings entity, with every supported currency, not only the ones that you changed.",
      operationId: 'update-currency-conversions',
    },
  })
  .get('/settings/statement-descriptor', () => { throw new Error('Not implemented') }, {
    response: {
      200: SettingsModel.getStatementDescriptorSettingsResponse200,
      default: 'ErrorResponse',
    },
    detail: {
      tags: ['Settings'],
      summary: 'Get statement descriptor settings',
      description:
        "Returns the statement descriptor settings for your account.\n\nThe statement descriptor is the name that appears on a customer's bank or card statement.\n\nReturns a `statement_descriptor_not_found` error if no statement descriptor exists for your account yet.",
      operationId: 'get-statement-descriptor-settings',
    },
  })
  .patch('/settings/statement-descriptor', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'StatementDescriptorSettingsUpdate',
    response: {
      200: SettingsModel.updateStatementDescriptorSettingsResponse200,
      default: 'ErrorResponse',
    },
    detail: {
      tags: ['Settings'],
      summary: 'Update statement descriptor settings',
      description:
        "Updates the statement descriptor settings for your account.\n\nPaddle sets `preview` based on `name`, so you can't update it directly.\n\nReturns a `statement_descriptor_invalid_name` error if the supplied name doesn't meet the format requirements, a `statement_descriptor_in_use` error if the supplied name is already in use, and a `statement_descriptor_not_found` error if no statement descriptor exists for your account yet.\n\nIf successful, your response includes a copy of the updated statement descriptor settings entity.",
      operationId: 'update-statement-descriptor-settings',
    },
  })
  .get('/settings/tax', () => { throw new Error('Not implemented') }, {
    response: { 200: SettingsModel.getTaxSettingsResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Settings'],
      summary: 'Get tax settings',
      description:
        'Returns the tax settings for your account.\n\nIncludes the default tax mode (`default_tax_mode`) that Paddle uses for prices with a `tax_mode` of `account_setting`.',
      operationId: 'get-tax-settings',
    },
  })
  .patch('/settings/tax', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TaxSettingsUpdate',
    response: { 200: SettingsModel.updateTaxSettingsResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Settings'],
      summary: 'Update tax settings',
      description:
        'Updates the tax settings for your account.\n\nIf successful, your response includes a copy of the updated tax settings entity.',
      operationId: 'update-tax-settings',
    },
  })
