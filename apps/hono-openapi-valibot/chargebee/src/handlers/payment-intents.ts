import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  _400Schema,
  _401Schema,
  _403Schema,
  _404Schema,
  _405Schema,
  _409Schema,
  _422Schema,
  _429Schema,
  _500Schema,
  _503Schema,
  PaymentIntentSchema,
} from '../components'

export const paymentIntentsHandler = new Hono()
  .get(
    '/payment_intents/:payment-intent-id',
    describeRoute({
      tags: ['payment_intents'],
      summary: 'Retrieve a payment intent',
      description: 'Retrieves the PaymentIntent resource.\n',
      operationId: 'retrieve_a_payment_intent',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    payment_intent: v.pipe(
                      PaymentIntentSchema,
                      v.description('Resource object representing payment_intent\n'),
                    ),
                  }),
                  v.metadata({ examples: [null] }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_400Schema) } },
        },
        '401': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_401Schema) } },
        },
        '403': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_403Schema) } },
        },
        '404': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_404Schema) } },
        },
        '405': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_405Schema) } },
        },
        '409': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_409Schema) } },
        },
        '422': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_422Schema) } },
        },
        '429': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_429Schema) } },
        },
        '500': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_500Schema) } },
        },
        '503': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_503Schema) } },
        },
      },
      deprecated: false,
      security: [{ BasicAuth: [] }],
    }),
    validator('param', v.object({ 'payment-intent-id': v.string() })),
    validator(
      'header',
      v.partial(
        v.object({
          'chargebee-request-origin-device': v.pipe(
            v.string(),
            v.description('The device from which the customer has made the request'),
            v.metadata({ examples: ['Android'] }),
          ),
          'chargebee-request-origin-user': v.pipe(
            v.pipe(v.string(), v.email()),
            v.description(
              'The email address of your customer/user. Use this when the email address has only ASCII characters.',
            ),
            v.metadata({ examples: ['user@example.com'] }),
          ),
          'chargebee-request-origin-user-encoded': v.pipe(
            v.pipe(v.string(), v.email()),
            v.description(
              'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
            ),
            v.metadata({ examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'] }),
          ),
          'chargebee-request-origin-ip': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\-]*[a-fA-F0-9])\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$/,
              ),
            ),
            v.description('The IP address of the customer where the request originated'),
            v.metadata({ examples: ['192.168.1.2'] }),
          ),
          'chargebee-business-entity-id': v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description(
              'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_intents/:payment-intent-id',
    describeRoute({
      tags: ['payment_intents'],
      summary: 'Update a payment intent',
      description:
        'Updating properties on a PaymentIntent object. All the subsequent 3DS transaction attempts will have the updated values.\n',
      operationId: 'update_a_payment_intent',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    payment_intent: v.pipe(
                      PaymentIntentSchema,
                      v.description('Resource object representing payment_intent\n'),
                    ),
                  }),
                  v.metadata({ examples: [null] }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_400Schema) } },
        },
        '401': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_401Schema) } },
        },
        '403': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_403Schema) } },
        },
        '404': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_404Schema) } },
        },
        '405': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_405Schema) } },
        },
        '409': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_409Schema) } },
        },
        '422': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_422Schema) } },
        },
        '429': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_429Schema) } },
        },
        '500': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_500Schema) } },
        },
        '503': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_503Schema) } },
        },
      },
      deprecated: false,
      security: [{ BasicAuth: [] }],
    }),
    validator('param', v.object({ 'payment-intent-id': v.string() })),
    validator(
      'header',
      v.partial(
        v.object({
          'chargebee-request-origin-device': v.pipe(
            v.string(),
            v.description('The device from which the customer has made the request'),
            v.metadata({ examples: ['Android'] }),
          ),
          'chargebee-request-origin-user': v.pipe(
            v.pipe(v.string(), v.email()),
            v.description(
              'The email address of your customer/user. Use this when the email address has only ASCII characters.',
            ),
            v.metadata({ examples: ['user@example.com'] }),
          ),
          'chargebee-request-origin-user-encoded': v.pipe(
            v.pipe(v.string(), v.email()),
            v.description(
              'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
            ),
            v.metadata({ examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'] }),
          ),
          'chargebee-request-origin-ip': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\-]*[a-fA-F0-9])\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$/,
              ),
            ),
            v.description('The IP address of the customer where the request originated'),
            v.metadata({ examples: ['192.168.1.2'] }),
          ),
          'chargebee-event-actions': v.pipe(
            v.literal('all-disabled'),
            v.description('skip all actions to be done on the events'),
          ),
          'chargebee-event-email': v.pipe(
            v.literal('all-disabled'),
            v.description('skip only emails'),
          ),
          'chargebee-event-webhook': v.pipe(
            v.literal('all-disabled'),
            v.description(' skip only webhooks'),
          ),
          'chargebee-business-entity-id': v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description(
              'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
            ),
          ),
        }),
      ),
    ),
    validator(
      'form',
      v.pipe(
        v.object({
          amount: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(0n),
              ),
              v.description('Amount(in cents) to be authorized for 3DS flow.\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          currency_code: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(3)),
              v.description(
                'The currency code (ISO 4217 format) of the amount used in transaction.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          gateway_account_id: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description('The gateway account used for performing the 3DS flow.\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          payment_method_type: v.pipe(
            v.optional(
              v.picklist([
                'card',
                'ideal',
                'sofort',
                'bancontact',
                'google_pay',
                'dotpay',
                'giropay',
                'apple_pay',
                'upi',
                'netbanking_emandates',
                'paypal_express_checkout',
                'direct_debit',
                'boleto',
                'venmo',
                'amazon_payments',
                'pay_to',
                'faster_payments',
                'sepa_instant_transfer',
                'klarna_pay_now',
                'online_banking_poland',
                'payconiq_by_bancontact',
                'electronic_payment_standard',
                'kbc_payment_button',
                'pay_by_bank',
                'trustly',
                'stablecoin',
                'kakao_pay',
                'naver_pay',
                'revolut_pay',
                'cash_app_pay',
                'wechat_pay',
                'alipay',
                'twint',
                'go_pay',
                'grab_pay',
                'pay_co',
                'after_pay',
                'swish',
                'payme',
                'pix',
                'klarna',
                'alipay_hk',
                'paypay',
                'gcash',
                'south_korean_cards',
                'paynow',
                'bizum',
                'promptpay',
                'dana',
                'touch_n_go',
                'tamara',
                'qpay',
                'ovo',
                'momo',
                'mercado_pago',
                'nequi',
                'nupay',
                'picpay',
                'thai_qr',
                'blik',
                'fpx',
                'wero',
                'p24',
                'affirm_pay',
                'rakuten_pay',
              ]),
              'card',
            ),
            v.description(
              "The payment method of this intent.\n\n* google_pay - google_pay\n* pay_co - Payments made via PayCo\n* tamara - Payments made via Tamara.\n* alipay_hk - Payments made via Alipay HK.\n* ovo - Payments made via OVO.\n* apple_pay - apple_pay\n* cash_app_pay - Payments made via Cash App Pay.\n* ideal - ideal\n* bancontact - bancontact\n* nequi - Payments made via Nequi.\n* netbanking_emandates - netbanking_emandates\n* pay_to - PayTo\n* trustly - Trustly\n* venmo - Venmo\n* after_pay - Payments made via Afterpay\n* alipay - Payments made via Alipay.\n* picpay - Payments made via PicPay.\n* dotpay - dotpay\n* giropay - giropay\n* fpx - Payments made via FPX.\n* sofort - sofort\n* momo - Payments made via MoMo.\n* sepa_instant_transfer - Sepa Instant Transfer\n* paypay - PayPay\n* gcash - Payments made via GCash.\n* mercado_pago - Payments made via Mercado Pago.\n* nupay - Payments made via NuPay.\n* kakao_pay - Payments made via Kakao Pay.\n* blik - Payments made via BLIK.\n* direct_debit - direct_debit\n* dana - Payments made via Dana.\n* paypal_express_checkout - paypal_express_checkout\n* touch_n_go - Payments made via Touch 'n Go.\n* boleto - boleto\n* faster_payments - Faster Payments\n* rakuten_pay - Payments made via Rakuten Pay.\n* pix - Pix\n* qpay - Payments made via Qpay.\n* klarna_pay_now - Klarna Pay Now\n* revolut_pay - Payments made via Revolut Pay.\n* naver_pay - Payments made via Naver Pay.\n* amazon_payments - Amazon Payments\n* electronic_payment_standard - Electronic Payment Standard\n* stablecoin - Payments made via Stablecoin.\n* grab_pay - Payments made via GrabPay\n* card - card\n* upi - upi\n* affirm_pay - Payments made via Affirm Pay.\n* p24 - Payments made via Przelewy24 (P24).\n* south_korean_cards - Payments made via South Korean Cards\n* thai_qr - Payments made via Thai QR.\n* online_banking_poland - Online Banking Poland\n* klarna - Payments made via Klarna.\n* wero - Payments made via Wero.\n* pay_by_bank - Pay By Bank\n* go_pay - Payments made via GoPay\n* swish - Payments made via Swish\n* payconiq_by_bancontact - Payments made via Payconiq by Bancontact.\n* twint - Payments made via Twint\n* payme - Payments made via PayMe\n* wechat_pay - Payments made via WeChat Pay.\n* kbc_payment_button - KBC Payment Button\n",
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
          success_url: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(250)),
              v.description(
                'The URL the customer will be directed to once 3DS verification is successful. Applicable only when `payment_method_type`\nis `ideal`\n, `sofort`\n, `dotpay`\nor `giropay`\n.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          failure_url: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(250)),
              v.description(
                'The URL the customer will be directed to when 3DS verification fails. Applicable only when `payment_method_type`\nis `ideal`\n, `sofort`\n, `dotpay`\nor `giropay`\n.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          payment_method_options: v.optional(
            v.pipe(
              v.any(),
              v.description(
                'Payment method-specific options for this PaymentIntent. Only `card` is supported; keys for other payment method types are ignored.\n\n* `card`: Options for card payments.\n  * `three_d_secure`: Options for 3DS authentication.\n    * `challenge_preference`: The preferred 3DS flow. Applicable only when `payment_method_type` is `card` and 3DS is enabled for the gateway account. Supported for Stripe, Adyen, and BlueSnap; ignored for other gateways. The gateway or card issuer can override the preference.\n      * `no_preference`: Chargebee, the gateway, and the issuer decide the 3DS flow.\n      * `no_challenge`: Requests a frictionless flow without a challenge.\n      * `challenge`: Requests a challenge flow.\n\nIf not specified, the existing preference is retained. To clear it, pass `payment_method_options` with no `challenge_preference`.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_intents',
    describeRoute({
      tags: ['payment_intents'],
      summary: 'Create a payment intent',
      description:
        'Creates a PaymentIntent object. This is to be used with Chargebee.js API to complete the 3DS flow for new or stored cards.\n\nWhile creating, specify the appropriate gateway account and amount. Exact amount can be estimated using our [Estimate API](/docs/api/estimates).\n\n#### Customer resource lookup and creation\n\nWhen [customer[id]](/docs/api/payment_intents/create-a-payment-intent#customer_id) is provided for this operation, it is looked up by Chargebee, and if found, the payment_intent is created for it. If not found, the `payment_intent` is created without any customer association and will be available for any customer.\n\n##### Multiple business entities\n\nIf multiple [business entities](/docs/api/advanced-features) are created for the site, the customer resource lookup and creation happen within the [context](/docs/api/advanced-features) of the business entity [specified](/docs/api/advanced-features#mbe-header-main) in this API call. If no business entity is specified, the customer resource lookup is performed within the [site context](/docs/api/advanced-features), and if not found, the resource is created for the [default business entity](/docs/api/advanced-features) of the site.\n',
      operationId: 'create_a_payment_intent',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    payment_intent: v.pipe(
                      PaymentIntentSchema,
                      v.description('Resource object representing payment_intent\n'),
                    ),
                  }),
                  v.metadata({ examples: [null] }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_400Schema) } },
        },
        '401': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_401Schema) } },
        },
        '403': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_403Schema) } },
        },
        '404': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_404Schema) } },
        },
        '405': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_405Schema) } },
        },
        '409': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_409Schema) } },
        },
        '422': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_422Schema) } },
        },
        '429': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_429Schema) } },
        },
        '500': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_500Schema) } },
        },
        '503': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_503Schema) } },
        },
      },
      deprecated: false,
      security: [{ BasicAuth: [] }],
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'chargebee-request-origin-device': v.pipe(
            v.string(),
            v.description('The device from which the customer has made the request'),
            v.metadata({ examples: ['Android'] }),
          ),
          'chargebee-request-origin-user': v.pipe(
            v.pipe(v.string(), v.email()),
            v.description(
              'The email address of your customer/user. Use this when the email address has only ASCII characters.',
            ),
            v.metadata({ examples: ['user@example.com'] }),
          ),
          'chargebee-request-origin-user-encoded': v.pipe(
            v.pipe(v.string(), v.email()),
            v.description(
              'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
            ),
            v.metadata({ examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'] }),
          ),
          'chargebee-request-origin-ip': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\-]*[a-fA-F0-9])\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$/,
              ),
            ),
            v.description('The IP address of the customer where the request originated'),
            v.metadata({ examples: ['192.168.1.2'] }),
          ),
          'chargebee-event-actions': v.pipe(
            v.literal('all-disabled'),
            v.description('skip all actions to be done on the events'),
          ),
          'chargebee-event-email': v.pipe(
            v.literal('all-disabled'),
            v.description('skip only emails'),
          ),
          'chargebee-event-webhook': v.pipe(
            v.literal('all-disabled'),
            v.description(' skip only webhooks'),
          ),
          'chargebee-business-entity-id': v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description(
              'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
            ),
          ),
        }),
      ),
    ),
    validator(
      'form',
      v.pipe(
        v.object({
          business_entity_id: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description(
                'Sets the [context]() for this operation to the [business entity](/docs/api/advanced-features) specified. Applicable only when multiple business entities have been created for the site. When this parameter is provided, the operation is able to read/write data associated only to the business entity specified. When not provided, the operation can read/write data for the entire site.  \n**Note**\n\nAn alternative way of passing this parameter is by means of a [custom HTTP header](/docs/api/advanced-features).  \n**See also**\n[Customer resource lookup and creation.](/docs/api/payment_intents)\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          brand_id: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description(
                'The unique ID of the [brand](/docs/api/brands) this payment intent should be linked to. Applicable only when multiple brands have been created for the site. An alternative way of passing this parameter is by means of the `chargebee-brand-id` custom HTTP header; when both are provided, they must specify the same brand.  \n**Default behavior**\n\n* When not provided, the payment intent is linked to the brand of the customer it is created for, or to the default brand defined for the site when no customer is specified.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          customer_id: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description(
                "The unique identifier of the customer for whom the `payment_intent` will be created. If specified, the `payment_intent` will be used exclusively for that customer. If not specified, the `payment_intent` won't be associated with any customer and will be available for any customer.  \n**See also**\n\n[Customer resource lookup and creation](/docs/api/payment_intents)\n.\n",
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          amount: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(0n),
            ),
            v.description('Amount(in cents) to be authorized for 3DS flow.\n'),
            v.metadata({ examples: [null], deprecated: false }),
          ),
          currency_code: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(3)),
            v.description(
              'The currency code (ISO 4217 format) of the amount used in transaction.\n',
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
          gateway_account_id: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description('The gateway account used for performing the 3DS flow.\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          reference_id: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(200)),
              v.description(
                'Reference for payment method at gateway. Only applicable when the PaymentIntent is created for cards stored in the gateway.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          defer_payment_method_type: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description(
              'When set to `true`, the binding of the payment method type and related fields is deferred during intent creation. As a result, fields such as `gateway_account_id`, `gateway`, `payment_method_type`, and `reference_id` provided in this request will be ignored until the intent is updated with a selected payment method.\n',
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
          payment_method_type: v.pipe(
            v.optional(
              v.picklist([
                'card',
                'ideal',
                'sofort',
                'bancontact',
                'google_pay',
                'dotpay',
                'giropay',
                'apple_pay',
                'upi',
                'netbanking_emandates',
                'paypal_express_checkout',
                'direct_debit',
                'boleto',
                'venmo',
                'amazon_payments',
                'pay_to',
                'faster_payments',
                'sepa_instant_transfer',
                'klarna_pay_now',
                'online_banking_poland',
                'payconiq_by_bancontact',
                'electronic_payment_standard',
                'kbc_payment_button',
                'pay_by_bank',
                'trustly',
                'stablecoin',
                'kakao_pay',
                'naver_pay',
                'revolut_pay',
                'cash_app_pay',
                'wechat_pay',
                'alipay',
                'twint',
                'go_pay',
                'grab_pay',
                'pay_co',
                'after_pay',
                'swish',
                'payme',
                'pix',
                'klarna',
                'alipay_hk',
                'paypay',
                'gcash',
                'south_korean_cards',
                'paynow',
                'bizum',
                'promptpay',
                'dana',
                'touch_n_go',
                'tamara',
                'qpay',
                'ovo',
                'momo',
                'mercado_pago',
                'nequi',
                'nupay',
                'picpay',
                'thai_qr',
                'blik',
                'fpx',
                'wero',
                'p24',
                'affirm_pay',
                'rakuten_pay',
              ]),
              'card',
            ),
            v.description(
              "The payment method of this intent.\n\n* google_pay - google_pay\n* pay_co - Payments made via PayCo\n* tamara - Payments made via Tamara.\n* alipay_hk - Payments made via Alipay HK.\n* ovo - Payments made via OVO.\n* apple_pay - apple_pay\n* cash_app_pay - Payments made via Cash App Pay.\n* ideal - ideal\n* bancontact - bancontact\n* nequi - Payments made via Nequi.\n* netbanking_emandates - netbanking_emandates\n* pay_to - PayTo\n* trustly - Trustly\n* venmo - Venmo\n* after_pay - Payments made via Afterpay\n* alipay - Payments made via Alipay.\n* picpay - Payments made via PicPay.\n* dotpay - dotpay\n* giropay - giropay\n* fpx - Payments made via FPX.\n* sofort - sofort\n* momo -\n  Payments made via MoMo.  \n  **Constraints**\n\n  * The payment intent currency must be `VND`.\n* sepa_instant_transfer - Sepa Instant Transfer\n* paypay - PayPay\n* gcash - Payments made via GCash.\n* mercado_pago - Payments made via Mercado Pago.\n* nupay - Payments made via NuPay.\n* kakao_pay - Payments made via Kakao Pay.\n* blik - Payments made via BLIK.\n* direct_debit - direct_debit\n* dana - Payments made via Dana.\n* paypal_express_checkout - paypal_express_checkout\n* touch_n_go - Payments made via Touch 'n Go.\n* boleto - boleto\n* faster_payments - Faster Payments\n* rakuten_pay -\n  Payments made via Rakuten Pay.  \n  **Constraints**\n\n  * The payment intent currency must be `JPY`.\n* pix - Pix\n* qpay - Payments made via Qpay.\n* klarna_pay_now - Klarna Pay Now\n* revolut_pay - Payments made via Revolut Pay.\n* naver_pay - Payments made via Naver Pay.\n* amazon_payments - Amazon Payments\n* electronic_payment_standard - Electronic Payment Standard\n* stablecoin - Payments made via Stablecoin.\n* grab_pay - Payments made via GrabPay\n* card - card\n* upi - upi\n* affirm_pay - Payments made via Affirm Pay.\n* p24 - Payments made via Przelewy24 (P24).\n* south_korean_cards - Payments made via South Korean Cards\n* thai_qr - Payments made via Thai QR.\n* online_banking_poland - Online Banking Poland\n* klarna - Payments made via Klarna.\n* wero - Payments made via Wero.\n* pay_by_bank - Pay By Bank\n* go_pay - Payments made via GoPay\n* swish - Payments made via Swish\n* payconiq_by_bancontact - Payments made via Payconiq by Bancontact.\n* twint - Payments made via Twint\n* payme - Payments made via PayMe\n* wechat_pay - Payments made via WeChat Pay.\n* kbc_payment_button - KBC Payment Button\n",
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
          success_url: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(250)),
              v.description(
                'The URL the customer will be directed to once 3DS verification is successful. Applicable only when `payment_method_type`\nis `ideal`\n, `sofort`\n, `dotpay`\nor `giropay`\n.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          failure_url: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(250)),
              v.description(
                'The URL the customer will be directed to when 3DS verification fails. Applicable only when `payment_method_type`\nis `ideal`\n, `sofort`\n, `dotpay`\nor `giropay`\n.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          payment_method_options: v.optional(
            v.pipe(
              v.any(),
              v.description(
                'Payment method-specific options for this PaymentIntent. Only `card` is supported; keys for other payment method types are ignored.\n\n* `card`: Options for card payments.\n  * `three_d_secure`: Options for 3DS authentication.\n    * `challenge_preference`: The preferred 3DS flow. Applicable only when `payment_method_type` is `card` and 3DS is enabled for the gateway account. Supported for Stripe, Adyen, and BlueSnap; ignored for other gateways. The gateway or card issuer can override the preference.\n      * `no_preference`: Chargebee, the gateway, and the issuer decide the 3DS flow.\n      * `no_challenge`: Requests a frictionless flow without a challenge.\n      * `challenge`: Requests a challenge flow.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
