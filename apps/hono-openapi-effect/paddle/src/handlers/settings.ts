import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  RequestIdSchema,
  MetaSchema,
  ErrorResponseSchema,
  BalanceCurrencySchema,
  BalanceCurrencyUpdateSchema,
  CheckoutFeaturesSchema,
  CheckoutFeaturesUpdateSchema,
  CheckoutPaymentMethodSettingsSchema,
  CheckoutPaymentMethodSettingsUpdateSchema,
  CheckoutRecoverySchema,
  CheckoutRecoveryUpdateSchema,
  CheckoutStylesOverlaySchema,
  CheckoutStylesOverlayUpdateSchema,
  CheckoutUrlSchema,
  CheckoutUrlUpdateSchema,
  CurrencyConversionsSchema,
  CurrencyConversionsUpdateSchema,
  StatementDescriptorSettingsSchema,
  StatementDescriptorSettingsUpdateSchema,
  TaxSettingsSchema,
  TaxSettingsUpdateSchema,
} from '../components'

export const settingsHandler = new Hono()
  .get(
    '/settings/balance-currency',
    describeRoute({
      operationId: 'get-balance-currency',
      summary: 'Get balance currency settings',
      description:
        "Returns the balance currency settings for your account.\n\nIncludes the currency that your Paddle balance is held in and paid out from (`primary`), the currency that you'd like it to be held in instead (`preferred`), and the currencies enabled for your account (`enabled`).",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: BalanceCurrencySchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Get balance currency settings (200)': {
                  summary: 'Get balance currency settings (200)',
                  value: {
                    data: { primary: 'USD', preferred: 'USD', enabled: ['USD'] },
                    meta: { request_id: '9bcdcc29-e180-4055-ad3d-d37e5dc5e56d' },
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      tags: ['Settings'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/settings/get-balance-currency',
        description: 'Get balance currency settings',
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/settings/balance-currency',
    describeRoute({
      operationId: 'update-balance-currency',
      summary: 'Update balance currency settings',
      description:
        "Updates the balance currency settings for your account.\n\nYou can only change `preferred`. Paddle then updates `primary` to match, but when depends on your account.\n\nIf more than one currency is in `enabled`, Paddle updates `primary` immediately. `preferred` must be one of the currencies in `enabled`, otherwise the request returns an `invalid_field` error.\n\nOtherwise, Paddle updates `primary` when your balance is zero. That's immediately if it's already zero, or after your next payout if it isn't. Until then, `primary` and `preferred` are different.\n\nIf successful, your response includes a copy of the updated balance currency settings entity.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: BalanceCurrencySchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Update balance currency settings (200)': {
                  summary: 'Update balance currency settings (200)',
                  value: {
                    data: { primary: 'USD', preferred: 'GBP', enabled: ['USD'] },
                    meta: { request_id: '9bcdcc29-e180-4055-ad3d-d37e5dc5e56d' },
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      tags: ['Settings'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/settings/update-balance-currency',
        description: 'Update balance currency settings',
      },
    }),
    validator('json', Schema.toStandardSchemaV1(BalanceCurrencyUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/checkout-features',
    describeRoute({
      operationId: 'get-checkout-features',
      summary: 'Get checkout feature settings',
      description:
        'Returns the checkout feature settings for your account.\n\nIncludes whether discount codes (`discounts_enabled`), the marketing consent checkbox (`audience_opt_in`), and saved payment methods (`saved_payment_methods_enabled`) are enabled at checkout.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: CheckoutFeaturesSchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Get checkout feature settings (200)': {
                  summary: 'Get checkout feature settings (200)',
                  value: {
                    data: {
                      discounts_enabled: true,
                      audience_opt_in: 'choice',
                      saved_payment_methods_enabled: true,
                    },
                    meta: { request_id: '8f6e6c8e-6f2b-4b1c-9b2b-6f5e9e2b5e2b' },
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      tags: ['Settings'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/settings/get-checkout-features',
        description: 'Get checkout feature settings',
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/settings/checkout-features',
    describeRoute({
      operationId: 'update-checkout-features',
      summary: 'Update checkout feature settings',
      description:
        'Updates the checkout feature settings for your account.\n\nSend only the fields that you want to change. Fields that you omit keep their current value.\n\nIf successful, your response includes a copy of the updated checkout feature settings entity.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: CheckoutFeaturesSchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Update checkout feature settings (200)': {
                  summary: 'Update checkout feature settings (200)',
                  value: {
                    data: {
                      discounts_enabled: true,
                      audience_opt_in: 'choice',
                      saved_payment_methods_enabled: true,
                    },
                    meta: { request_id: '3a2d1e4c-7b8f-4a6d-9c1e-2f4b6a8d0c3e' },
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      tags: ['Settings'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/settings/update-checkout-features',
        description: 'Update checkout feature settings',
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CheckoutFeaturesUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/checkout-payment-methods',
    describeRoute({
      operationId: 'get-checkout-payment-method-settings',
      summary: 'Get checkout payment method settings',
      description:
        'Returns the checkout payment method settings for your account.\n\nEvery supported payment method is always present, with your stored preference (`enabled`) and whether Paddle offers it on your account (`available`).',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: CheckoutPaymentMethodSettingsSchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Get checkout payment method settings (200)': {
                  summary: 'Get checkout payment method settings (200)',
                  value: {
                    data: {
                      payment_methods: {
                        alipay: { enabled: false, available: true },
                        apple_pay: { enabled: true, available: true },
                        bancontact: { enabled: false, available: true },
                        blik: { enabled: false, available: false },
                        card: { enabled: true, available: true },
                        google_pay: { enabled: true, available: true },
                        ideal: { enabled: false, available: true },
                        kakao_pay: { enabled: false, available: false },
                        mb_way: { enabled: false, available: false },
                        naver_pay: { enabled: false, available: false },
                        payco: { enabled: false, available: false },
                        paypal: { enabled: true, available: true },
                        pix: { enabled: false, available: false },
                        samsung_pay: { enabled: false, available: false },
                        south_korea_local_card: { enabled: false, available: false },
                        upi: { enabled: false, available: false },
                        wechat_pay: { enabled: false, available: false },
                      },
                    },
                    meta: { request_id: '7a06c9f2-95b1-4b4e-9e33-19d301401b30' },
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      tags: ['Settings'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/settings/get-checkout-payment-method-settings',
        description: 'Get checkout payment method settings',
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/settings/checkout-payment-methods',
    describeRoute({
      operationId: 'update-checkout-payment-method-settings',
      summary: 'Update checkout payment method settings',
      description:
        "Updates the checkout payment method settings for your account.\n\nSend only the payment methods that you want to change. Payment methods that you omit keep their current value. Paddle sets `available`, so you can't update it.\n\nReturns a `checkout_payment_method_not_available` error if you enable a payment method that isn't available on your account, and a `checkout_payment_method_unknown` error if the request includes a payment method that Paddle doesn't recognize.\n\nIf successful, your response includes a copy of the updated checkout payment method settings entity.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: CheckoutPaymentMethodSettingsSchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Update checkout payment method settings (200)': {
                  summary: 'Update checkout payment method settings (200)',
                  value: {
                    data: {
                      payment_methods: {
                        alipay: { enabled: false, available: true },
                        apple_pay: { enabled: true, available: true },
                        bancontact: { enabled: false, available: true },
                        blik: { enabled: false, available: false },
                        card: { enabled: true, available: true },
                        google_pay: { enabled: true, available: true },
                        ideal: { enabled: false, available: true },
                        kakao_pay: { enabled: false, available: false },
                        mb_way: { enabled: false, available: false },
                        naver_pay: { enabled: false, available: false },
                        payco: { enabled: false, available: false },
                        paypal: { enabled: true, available: true },
                        pix: { enabled: false, available: false },
                        samsung_pay: { enabled: false, available: false },
                        south_korea_local_card: { enabled: false, available: false },
                        upi: { enabled: false, available: false },
                        wechat_pay: { enabled: false, available: false },
                      },
                    },
                    meta: { request_id: '45cbcb2f-6a71-4b09-8a05-4c9e11b10c11' },
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      tags: ['Settings'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/settings/update-checkout-payment-method-settings',
        description: 'Update checkout payment method settings',
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CheckoutPaymentMethodSettingsUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/checkout-recovery',
    describeRoute({
      operationId: 'get-checkout-recovery',
      summary: 'Get checkout recovery settings',
      description:
        'Returns the checkout recovery settings for your account.\n\nThese control whether Paddle emails customers who abandon a checkout, and the discount that the email offers.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: CheckoutRecoverySchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Get checkout recovery settings (200)': {
                  summary: 'Get checkout recovery settings (200)',
                  value: {
                    data: { enabled: true, discount: { type: 'percentage', amount: '10' } },
                    meta: { request_id: 'd1a2f3b4-5c6d-4e7f-8a9b-0c1d2e3f4a5b' },
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      tags: ['Settings'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/settings/get-checkout-recovery',
        description: 'Get checkout recovery settings',
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/settings/checkout-recovery',
    describeRoute({
      operationId: 'update-checkout-recovery',
      summary: 'Update checkout recovery settings',
      description:
        'Updates the checkout recovery settings for your account.\n\nSend only the fields that you want to change. Fields that you omit keep their current value. Pass `null` to clear `discount` and stop offering a discount.\n\nIf successful, your response includes a copy of the updated checkout recovery settings entity.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: CheckoutRecoverySchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Update checkout recovery settings (200)': {
                  summary: 'Update checkout recovery settings (200)',
                  value: {
                    data: { enabled: true, discount: { type: 'percentage', amount: '10' } },
                    meta: { request_id: 'd1a2f3b4-5c6d-4e7f-8a9b-0c1d2e3f4a5b' },
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      tags: ['Settings'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/settings/update-checkout-recovery',
        description: 'Update checkout recovery settings',
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CheckoutRecoveryUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/checkout-styles-overlay',
    describeRoute({
      operationId: 'get-checkout-styles-overlay',
      summary: 'Get overlay checkout style settings',
      description:
        'Returns the overlay checkout style settings for your account.\n\nIncludes the brand color (`primary_checkout_color`) used by overlay checkout.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: CheckoutStylesOverlaySchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Get overlay checkout style settings (200)': {
                  summary: 'Get overlay checkout style settings (200)',
                  value: {
                    data: { primary_checkout_color: '#4F46E5' },
                    meta: { request_id: '8f6e6c8e-6f2b-4b1c-9b2b-6f5e9e2b5e2b' },
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      tags: ['Settings'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/settings/get-checkout-styles-overlay',
        description: 'Get overlay checkout style settings',
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/settings/checkout-styles-overlay',
    describeRoute({
      operationId: 'update-checkout-styles-overlay',
      summary: 'Update overlay checkout style settings',
      description:
        'Updates the overlay checkout style settings for your account.\n\nSend only the fields that you want to change. Fields that you omit keep their current value. Pass `null` to clear `primary_checkout_color` and use the default checkout color.\n\nIf successful, your response includes a copy of the updated overlay checkout style settings entity.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: CheckoutStylesOverlaySchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Update overlay checkout style settings (200)': {
                  summary: 'Update overlay checkout style settings (200)',
                  value: {
                    data: { primary_checkout_color: '#2E1065' },
                    meta: { request_id: '8f6e6c8e-6f2b-4b1c-9b2b-6f5e9e2b5e2b' },
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      tags: ['Settings'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/settings/update-checkout-styles-overlay',
        description: 'Update overlay checkout style settings',
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CheckoutStylesOverlayUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/checkout-url',
    describeRoute({
      operationId: 'get-checkout-url',
      summary: 'Get checkout URL settings',
      description:
        'Returns the checkout URL settings for your account.\n\nIncludes your default payment link (`default_url`), which is the URL that Paddle opens when a checkout is created without a URL of its own.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: CheckoutUrlSchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Get checkout URL settings (200)': {
                  summary: 'Get checkout URL settings (200)',
                  value: {
                    data: { default_url: 'https://example.com/buy' },
                    meta: { request_id: 'd1a2f3b4-5c6d-4e7f-8a9b-0c1d2e3f4a5b' },
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      tags: ['Settings'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/settings/get-checkout-url',
        description: 'Get checkout URL settings',
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/settings/checkout-url',
    describeRoute({
      operationId: 'update-checkout-url',
      summary: 'Update checkout URL settings',
      description:
        "Updates the checkout URL settings for your account.\n\nPass `null` to clear `default_url`.\n\nIn live accounts, the URL's domain must be an approved checkout domain for your account, or the request returns a `checkout_url_domain_not_approved` error. Sandbox accounts accept any `https` URL.\n\nIf successful, your response includes a copy of the updated checkout URL settings entity.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: CheckoutUrlSchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Update checkout URL settings (200)': {
                  summary: 'Update checkout URL settings (200)',
                  value: {
                    data: { default_url: 'https://example.com/checkout' },
                    meta: { request_id: '7b8c9d0e-1f2a-4b3c-9d4e-5f6a7b8c9d0e' },
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      tags: ['Settings'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/settings/update-checkout-url',
        description: 'Update checkout URL settings',
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CheckoutUrlUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/currency-conversions',
    describeRoute({
      operationId: 'get-currency-conversions',
      summary: 'Get currency conversion settings',
      description:
        "Returns the currency conversion settings for your account.\n\nWhen a currency is enabled, Paddle automatically converts prices into it at checkout for customers whose local currency it is. A price override for the customer's country takes precedence over the converted price. When a currency isn't enabled, those customers see the price in its base currency instead. These settings don't limit which currencies you can use for prices or price overrides.\n\nThe response is keyed by currency code and includes every supported currency, whether or not you've changed it. It isn't paginated.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: CurrencyConversionsSchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Get currency conversion settings (200)': {
                  summary: 'Get currency conversion settings (200)',
                  value: {
                    data: {
                      ARS: { enabled: false },
                      AUD: { enabled: true },
                      BRL: { enabled: false },
                      CAD: { enabled: true },
                      CHF: { enabled: false },
                      CLP: { enabled: false },
                      CNY: { enabled: false },
                      COP: { enabled: false },
                      CZK: { enabled: false },
                      DKK: { enabled: false },
                      EUR: { enabled: true },
                      GBP: { enabled: false },
                      HKD: { enabled: false },
                      HUF: { enabled: false },
                      ILS: { enabled: false },
                      INR: { enabled: false },
                      JPY: { enabled: true },
                      KRW: { enabled: false },
                      MXN: { enabled: false },
                      NOK: { enabled: false },
                      NZD: { enabled: false },
                      PEN: { enabled: false },
                      PLN: { enabled: false },
                      RUB: { enabled: false },
                      SEK: { enabled: false },
                      SGD: { enabled: false },
                      THB: { enabled: false },
                      TRY: { enabled: false },
                      TWD: { enabled: false },
                      UAH: { enabled: false },
                      USD: { enabled: true },
                      VND: { enabled: false },
                      ZAR: { enabled: false },
                    },
                    meta: { request_id: '9bcdcc29-e180-4055-ad3d-d37e5dc5e56d' },
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      tags: ['Settings'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/settings/get-currency-conversions',
        description: 'Get currency conversion settings',
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/settings/currency-conversions',
    describeRoute({
      operationId: 'update-currency-conversions',
      summary: 'Update currency conversion settings',
      description:
        "Updates the currency conversion settings for your account.\n\nSend only the currency codes that you want to change. Currency codes that you omit keep their current value. You can't add or remove a currency code.\n\nIf successful, your response includes a copy of the updated currency conversion settings entity, with every supported currency, not only the ones that you changed.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: CurrencyConversionsSchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Update currency conversion settings (200)': {
                  summary: 'Update currency conversion settings (200)',
                  value: {
                    data: {
                      ARS: { enabled: false },
                      AUD: { enabled: true },
                      BRL: { enabled: false },
                      CAD: { enabled: true },
                      CHF: { enabled: false },
                      CLP: { enabled: false },
                      CNY: { enabled: false },
                      COP: { enabled: false },
                      CZK: { enabled: false },
                      DKK: { enabled: false },
                      EUR: { enabled: true },
                      GBP: { enabled: true },
                      HKD: { enabled: false },
                      HUF: { enabled: false },
                      ILS: { enabled: false },
                      INR: { enabled: false },
                      JPY: { enabled: true },
                      KRW: { enabled: false },
                      MXN: { enabled: false },
                      NOK: { enabled: false },
                      NZD: { enabled: false },
                      PEN: { enabled: false },
                      PLN: { enabled: false },
                      RUB: { enabled: false },
                      SEK: { enabled: false },
                      SGD: { enabled: false },
                      THB: { enabled: false },
                      TRY: { enabled: false },
                      TWD: { enabled: false },
                      UAH: { enabled: false },
                      USD: { enabled: true },
                      VND: { enabled: false },
                      ZAR: { enabled: false },
                    },
                    meta: { request_id: '9bcdcc29-e180-4055-ad3d-d37e5dc5e56d' },
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      tags: ['Settings'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/settings/update-currency-conversions',
        description: 'Update currency conversion settings',
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CurrencyConversionsUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/statement-descriptor',
    describeRoute({
      operationId: 'get-statement-descriptor-settings',
      summary: 'Get statement descriptor settings',
      description:
        "Returns the statement descriptor settings for your account.\n\nThe statement descriptor is the name that appears on a customer's bank or card statement.\n\nReturns a `statement_descriptor_not_found` error if no statement descriptor exists for your account yet.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: StatementDescriptorSettingsSchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Get statement descriptor settings (200)': {
                  summary: 'Get statement descriptor settings (200)',
                  value: {
                    data: {
                      name: 'AEROEDIT',
                      preview: { default: 'PADDLE.NET* AEROEDIT', paypal: 'PAYPAL *PADDLE.NET' },
                    },
                    meta: { request_id: '68f8f52a-757e-4b4e-9e33-19d301401b30' },
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      tags: ['Settings'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/settings/get-statement-descriptor-settings',
        description: 'Get statement descriptor settings',
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/settings/statement-descriptor',
    describeRoute({
      operationId: 'update-statement-descriptor-settings',
      summary: 'Update statement descriptor settings',
      description:
        "Updates the statement descriptor settings for your account.\n\nPaddle sets `preview` based on `name`, so you can't update it directly.\n\nReturns a `statement_descriptor_invalid_name` error if the supplied name doesn't meet the format requirements, a `statement_descriptor_in_use` error if the supplied name is already in use, and a `statement_descriptor_not_found` error if no statement descriptor exists for your account yet.\n\nIf successful, your response includes a copy of the updated statement descriptor settings entity.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: StatementDescriptorSettingsSchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Update statement descriptor settings (200)': {
                  summary: 'Update statement descriptor settings (200)',
                  value: {
                    data: {
                      name: 'AEROEDIT',
                      preview: { default: 'PADDLE.NET* AEROEDIT', paypal: 'PAYPAL *PADDLE.NET' },
                    },
                    meta: { request_id: '13cbcb2f-6a71-4b09-8a05-4c9e11b10c11' },
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      tags: ['Settings'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/settings/update-statement-descriptor-settings',
        description: 'Update statement descriptor settings',
      },
    }),
    validator('json', Schema.toStandardSchemaV1(StatementDescriptorSettingsUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/tax',
    describeRoute({
      operationId: 'get-tax-settings',
      summary: 'Get tax settings',
      description:
        'Returns the tax settings for your account.\n\nIncludes the default tax mode (`default_tax_mode`) that Paddle uses for prices with a `tax_mode` of `account_setting`.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: TaxSettingsSchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Get tax settings (200)': {
                  summary: 'Get tax settings (200)',
                  value: {
                    data: { default_tax_mode: 'exclusive' },
                    meta: { request_id: '9bcdcc29-e180-4055-ad3d-d37e5dc5e56d' },
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      tags: ['Settings'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/settings/get-tax-settings',
        description: 'Get tax settings',
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/settings/tax',
    describeRoute({
      operationId: 'update-tax-settings',
      summary: 'Update tax settings',
      description:
        'Updates the tax settings for your account.\n\nIf successful, your response includes a copy of the updated tax settings entity.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: TaxSettingsSchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Update tax settings (200)': {
                  summary: 'Update tax settings (200)',
                  value: {
                    data: { default_tax_mode: 'inclusive' },
                    meta: { request_id: '9bcdcc29-e180-4055-ad3d-d37e5dc5e56d' },
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      tags: ['Settings'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/settings/update-tax-settings',
        description: 'Update tax settings',
      },
    }),
    validator('json', Schema.toStandardSchemaV1(TaxSettingsUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
