import { t, type UnwrapSchema } from 'elysia'
import { PaymentIntentSchema } from '../../components/schemas'

export const PaymentIntentsModel = {
  retrieve_a_payment_intentParams: t.Object({ 'payment-intent-id': t.String() }),
  retrieve_a_payment_intentHeaders: t.Object({
    'chargebee-request-origin-device': t.Optional(
      t.String({
        example: 'Android',
        description: 'The device from which the customer has made the request',
      }),
    ),
    'chargebee-request-origin-user': t.Optional(
      t.String({
        format: 'email',
        example: 'user@example.com',
        description:
          'The email address of your customer/user. Use this when the email address has only ASCII characters.',
      }),
    ),
    'chargebee-request-origin-user-encoded': t.Optional(
      t.String({
        format: 'email',
        example: 'dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t',
        description:
          'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
      }),
    ),
    'chargebee-request-origin-ip': t.Optional(
      t.String({
        pattern:
          '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
        example: '192.168.1.2',
        description: 'The IP address of the customer where the request originated',
      }),
    ),
    'chargebee-business-entity-id': t.Optional(
      t.String({
        maxLength: 50,
        description:
          'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
      }),
    ),
  }),
  retrieve_a_payment_intentResponse200: t.Object(
    { payment_intent: PaymentIntentSchema },
    { example: null },
  ),
  update_a_payment_intentParams: t.Object({ 'payment-intent-id': t.String() }),
  update_a_payment_intentHeaders: t.Object({
    'chargebee-request-origin-device': t.Optional(
      t.String({
        example: 'Android',
        description: 'The device from which the customer has made the request',
      }),
    ),
    'chargebee-request-origin-user': t.Optional(
      t.String({
        format: 'email',
        example: 'user@example.com',
        description:
          'The email address of your customer/user. Use this when the email address has only ASCII characters.',
      }),
    ),
    'chargebee-request-origin-user-encoded': t.Optional(
      t.String({
        format: 'email',
        example: 'dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t',
        description:
          'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
      }),
    ),
    'chargebee-request-origin-ip': t.Optional(
      t.String({
        pattern:
          '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
        example: '192.168.1.2',
        description: 'The IP address of the customer where the request originated',
      }),
    ),
    'chargebee-event-actions': t.Optional(
      t.Literal('all-disabled', { description: 'skip all actions to be done on the events' }),
    ),
    'chargebee-event-email': t.Optional(
      t.Literal('all-disabled', { description: 'skip only emails' }),
    ),
    'chargebee-event-webhook': t.Optional(
      t.Literal('all-disabled', { description: ' skip only webhooks' }),
    ),
    'chargebee-business-entity-id': t.Optional(
      t.String({
        maxLength: 50,
        description:
          'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
      }),
    ),
  }),
  update_a_payment_intentBody: t.Object(
    {
      amount: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 0,
          maximum: 9007199254740991,
          example: null,
          description: 'Amount(in cents) to be authorized for 3DS flow.\n',
          deprecated: false,
        }),
      ),
      currency_code: t.Optional(
        t.String({
          maxLength: 3,
          example: null,
          description: 'The currency code (ISO 4217 format) of the amount used in transaction.\n',
          deprecated: false,
        }),
      ),
      gateway_account_id: t.Optional(
        t.String({
          maxLength: 50,
          example: null,
          description: 'The gateway account used for performing the 3DS flow.\n',
          deprecated: false,
        }),
      ),
      payment_method_type: t.Optional(
        t.UnionEnum(
          [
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
          ],
          {
            example: null,
            description:
              "The payment method of this intent.\n\n* google_pay - google_pay\n* pay_co - Payments made via PayCo\n* tamara - Payments made via Tamara.\n* alipay_hk - Payments made via Alipay HK.\n* ovo - Payments made via OVO.\n* apple_pay - apple_pay\n* cash_app_pay - Payments made via Cash App Pay.\n* ideal - ideal\n* bancontact - bancontact\n* nequi - Payments made via Nequi.\n* netbanking_emandates - netbanking_emandates\n* pay_to - PayTo\n* trustly - Trustly\n* venmo - Venmo\n* after_pay - Payments made via Afterpay\n* alipay - Payments made via Alipay.\n* picpay - Payments made via PicPay.\n* dotpay - dotpay\n* giropay - giropay\n* fpx - Payments made via FPX.\n* sofort - sofort\n* momo - Payments made via MoMo.\n* sepa_instant_transfer - Sepa Instant Transfer\n* paypay - PayPay\n* gcash - Payments made via GCash.\n* mercado_pago - Payments made via Mercado Pago.\n* nupay - Payments made via NuPay.\n* kakao_pay - Payments made via Kakao Pay.\n* blik - Payments made via BLIK.\n* direct_debit - direct_debit\n* dana - Payments made via Dana.\n* paypal_express_checkout - paypal_express_checkout\n* touch_n_go - Payments made via Touch 'n Go.\n* boleto - boleto\n* faster_payments - Faster Payments\n* rakuten_pay - Payments made via Rakuten Pay.\n* pix - Pix\n* qpay - Payments made via Qpay.\n* klarna_pay_now - Klarna Pay Now\n* revolut_pay - Payments made via Revolut Pay.\n* naver_pay - Payments made via Naver Pay.\n* amazon_payments - Amazon Payments\n* electronic_payment_standard - Electronic Payment Standard\n* stablecoin - Payments made via Stablecoin.\n* grab_pay - Payments made via GrabPay\n* card - card\n* upi - upi\n* affirm_pay - Payments made via Affirm Pay.\n* p24 - Payments made via Przelewy24 (P24).\n* south_korean_cards - Payments made via South Korean Cards\n* thai_qr - Payments made via Thai QR.\n* online_banking_poland - Online Banking Poland\n* klarna - Payments made via Klarna.\n* wero - Payments made via Wero.\n* pay_by_bank - Pay By Bank\n* go_pay - Payments made via GoPay\n* swish - Payments made via Swish\n* payconiq_by_bancontact - Payments made via Payconiq by Bancontact.\n* twint - Payments made via Twint\n* payme - Payments made via PayMe\n* wechat_pay - Payments made via WeChat Pay.\n* kbc_payment_button - KBC Payment Button\n",
            default: 'card',
            deprecated: false,
          },
        ),
      ),
      success_url: t.Optional(
        t.String({
          maxLength: 250,
          example: null,
          description:
            'The URL the customer will be directed to once 3DS verification is successful. Applicable only when `payment_method_type`\nis `ideal`\n, `sofort`\n, `dotpay`\nor `giropay`\n.\n',
          deprecated: false,
        }),
      ),
      failure_url: t.Optional(
        t.String({
          maxLength: 250,
          example: null,
          description:
            'The URL the customer will be directed to when 3DS verification fails. Applicable only when `payment_method_type`\nis `ideal`\n, `sofort`\n, `dotpay`\nor `giropay`\n.\n',
          deprecated: false,
        }),
      ),
      payment_method_options: t.Optional(
        t.Object(
          {},
          {
            example: null,
            description:
              'Payment method-specific options for this PaymentIntent. Only `card` is supported; keys for other payment method types are ignored.\n\n* `card`: Options for card payments.\n  * `three_d_secure`: Options for 3DS authentication.\n    * `challenge_preference`: The preferred 3DS flow. Applicable only when `payment_method_type` is `card` and 3DS is enabled for the gateway account. Supported for Stripe, Adyen, and BlueSnap; ignored for other gateways. The gateway or card issuer can override the preference.\n      * `no_preference`: Chargebee, the gateway, and the issuer decide the 3DS flow.\n      * `no_challenge`: Requests a frictionless flow without a challenge.\n      * `challenge`: Requests a challenge flow.\n\nIf not specified, the existing preference is retained. To clear it, pass `payment_method_options` with no `challenge_preference`.\n',
            deprecated: false,
          },
        ),
      ),
    },
    { example: null },
  ),
  update_a_payment_intentResponse200: t.Object(
    { payment_intent: PaymentIntentSchema },
    { example: null },
  ),
  create_a_payment_intentHeaders: t.Object({
    'chargebee-request-origin-device': t.Optional(
      t.String({
        example: 'Android',
        description: 'The device from which the customer has made the request',
      }),
    ),
    'chargebee-request-origin-user': t.Optional(
      t.String({
        format: 'email',
        example: 'user@example.com',
        description:
          'The email address of your customer/user. Use this when the email address has only ASCII characters.',
      }),
    ),
    'chargebee-request-origin-user-encoded': t.Optional(
      t.String({
        format: 'email',
        example: 'dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t',
        description:
          'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
      }),
    ),
    'chargebee-request-origin-ip': t.Optional(
      t.String({
        pattern:
          '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
        example: '192.168.1.2',
        description: 'The IP address of the customer where the request originated',
      }),
    ),
    'chargebee-event-actions': t.Optional(
      t.Literal('all-disabled', { description: 'skip all actions to be done on the events' }),
    ),
    'chargebee-event-email': t.Optional(
      t.Literal('all-disabled', { description: 'skip only emails' }),
    ),
    'chargebee-event-webhook': t.Optional(
      t.Literal('all-disabled', { description: ' skip only webhooks' }),
    ),
    'chargebee-business-entity-id': t.Optional(
      t.String({
        maxLength: 50,
        description:
          'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
      }),
    ),
  }),
  create_a_payment_intentBody: t.Object(
    {
      business_entity_id: t.Optional(
        t.String({
          maxLength: 50,
          example: null,
          description:
            'Sets the [context]() for this operation to the [business entity](/docs/api/advanced-features) specified. Applicable only when multiple business entities have been created for the site. When this parameter is provided, the operation is able to read/write data associated only to the business entity specified. When not provided, the operation can read/write data for the entire site.  \n**Note**\n\nAn alternative way of passing this parameter is by means of a [custom HTTP header](/docs/api/advanced-features).  \n**See also**\n[Customer resource lookup and creation.](/docs/api/payment_intents)\n',
          deprecated: false,
        }),
      ),
      brand_id: t.Optional(
        t.String({
          maxLength: 50,
          example: null,
          description:
            'The unique ID of the [brand](/docs/api/brands) this payment intent should be linked to. Applicable only when multiple brands have been created for the site. An alternative way of passing this parameter is by means of the `chargebee-brand-id` custom HTTP header; when both are provided, they must specify the same brand.  \n**Default behavior**\n\n* When not provided, the payment intent is linked to the brand of the customer it is created for, or to the default brand defined for the site when no customer is specified.\n',
          deprecated: false,
        }),
      ),
      customer_id: t.Optional(
        t.String({
          maxLength: 50,
          example: null,
          description:
            "The unique identifier of the customer for whom the `payment_intent` will be created. If specified, the `payment_intent` will be used exclusively for that customer. If not specified, the `payment_intent` won't be associated with any customer and will be available for any customer.  \n**See also**\n\n[Customer resource lookup and creation](/docs/api/payment_intents)\n.\n",
          deprecated: false,
        }),
      ),
      amount: t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: null,
        description: 'Amount(in cents) to be authorized for 3DS flow.\n',
        deprecated: false,
      }),
      currency_code: t.String({
        maxLength: 3,
        example: null,
        description: 'The currency code (ISO 4217 format) of the amount used in transaction.\n',
        deprecated: false,
      }),
      gateway_account_id: t.Optional(
        t.String({
          maxLength: 50,
          example: null,
          description: 'The gateway account used for performing the 3DS flow.\n',
          deprecated: false,
        }),
      ),
      reference_id: t.Optional(
        t.String({
          maxLength: 200,
          example: null,
          description:
            'Reference for payment method at gateway. Only applicable when the PaymentIntent is created for cards stored in the gateway.\n',
          deprecated: false,
        }),
      ),
      defer_payment_method_type: t.Optional(
        t.BooleanString({
          example: null,
          description:
            'When set to `true`, the binding of the payment method type and related fields is deferred during intent creation. As a result, fields such as `gateway_account_id`, `gateway`, `payment_method_type`, and `reference_id` provided in this request will be ignored until the intent is updated with a selected payment method.\n',
          default: false,
          deprecated: false,
        }),
      ),
      payment_method_type: t.Optional(
        t.UnionEnum(
          [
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
          ],
          {
            example: null,
            description:
              "The payment method of this intent.\n\n* google_pay - google_pay\n* pay_co - Payments made via PayCo\n* tamara - Payments made via Tamara.\n* alipay_hk - Payments made via Alipay HK.\n* ovo - Payments made via OVO.\n* apple_pay - apple_pay\n* cash_app_pay - Payments made via Cash App Pay.\n* ideal - ideal\n* bancontact - bancontact\n* nequi - Payments made via Nequi.\n* netbanking_emandates - netbanking_emandates\n* pay_to - PayTo\n* trustly - Trustly\n* venmo - Venmo\n* after_pay - Payments made via Afterpay\n* alipay - Payments made via Alipay.\n* picpay - Payments made via PicPay.\n* dotpay - dotpay\n* giropay - giropay\n* fpx - Payments made via FPX.\n* sofort - sofort\n* momo -\n  Payments made via MoMo.  \n  **Constraints**\n\n  * The payment intent currency must be `VND`.\n* sepa_instant_transfer - Sepa Instant Transfer\n* paypay - PayPay\n* gcash - Payments made via GCash.\n* mercado_pago - Payments made via Mercado Pago.\n* nupay - Payments made via NuPay.\n* kakao_pay - Payments made via Kakao Pay.\n* blik - Payments made via BLIK.\n* direct_debit - direct_debit\n* dana - Payments made via Dana.\n* paypal_express_checkout - paypal_express_checkout\n* touch_n_go - Payments made via Touch 'n Go.\n* boleto - boleto\n* faster_payments - Faster Payments\n* rakuten_pay -\n  Payments made via Rakuten Pay.  \n  **Constraints**\n\n  * The payment intent currency must be `JPY`.\n* pix - Pix\n* qpay - Payments made via Qpay.\n* klarna_pay_now - Klarna Pay Now\n* revolut_pay - Payments made via Revolut Pay.\n* naver_pay - Payments made via Naver Pay.\n* amazon_payments - Amazon Payments\n* electronic_payment_standard - Electronic Payment Standard\n* stablecoin - Payments made via Stablecoin.\n* grab_pay - Payments made via GrabPay\n* card - card\n* upi - upi\n* affirm_pay - Payments made via Affirm Pay.\n* p24 - Payments made via Przelewy24 (P24).\n* south_korean_cards - Payments made via South Korean Cards\n* thai_qr - Payments made via Thai QR.\n* online_banking_poland - Online Banking Poland\n* klarna - Payments made via Klarna.\n* wero - Payments made via Wero.\n* pay_by_bank - Pay By Bank\n* go_pay - Payments made via GoPay\n* swish - Payments made via Swish\n* payconiq_by_bancontact - Payments made via Payconiq by Bancontact.\n* twint - Payments made via Twint\n* payme - Payments made via PayMe\n* wechat_pay - Payments made via WeChat Pay.\n* kbc_payment_button - KBC Payment Button\n",
            default: 'card',
            deprecated: false,
          },
        ),
      ),
      success_url: t.Optional(
        t.String({
          maxLength: 250,
          example: null,
          description:
            'The URL the customer will be directed to once 3DS verification is successful. Applicable only when `payment_method_type`\nis `ideal`\n, `sofort`\n, `dotpay`\nor `giropay`\n.\n',
          deprecated: false,
        }),
      ),
      failure_url: t.Optional(
        t.String({
          maxLength: 250,
          example: null,
          description:
            'The URL the customer will be directed to when 3DS verification fails. Applicable only when `payment_method_type`\nis `ideal`\n, `sofort`\n, `dotpay`\nor `giropay`\n.\n',
          deprecated: false,
        }),
      ),
      payment_method_options: t.Optional(
        t.Object(
          {},
          {
            example: null,
            description:
              'Payment method-specific options for this PaymentIntent. Only `card` is supported; keys for other payment method types are ignored.\n\n* `card`: Options for card payments.\n  * `three_d_secure`: Options for 3DS authentication.\n    * `challenge_preference`: The preferred 3DS flow. Applicable only when `payment_method_type` is `card` and 3DS is enabled for the gateway account. Supported for Stripe, Adyen, and BlueSnap; ignored for other gateways. The gateway or card issuer can override the preference.\n      * `no_preference`: Chargebee, the gateway, and the issuer decide the 3DS flow.\n      * `no_challenge`: Requests a frictionless flow without a challenge.\n      * `challenge`: Requests a challenge flow.\n',
            deprecated: false,
          },
        ),
      ),
    },
    { example: null },
  ),
  create_a_payment_intentResponse200: t.Object(
    { payment_intent: PaymentIntentSchema },
    { example: null },
  ),
} as const

export type PaymentIntentsModel = {
  [k in keyof typeof PaymentIntentsModel]: UnwrapSchema<(typeof PaymentIntentsModel)[k]>
}
