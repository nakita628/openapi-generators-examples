import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  TransactionSchema,
} from '../components'

export const transactionsHandler = new Hono()
  .get(
    '/transactions',
    describeRoute({
      tags: ['transactions'],
      summary: 'List transactions',
      description:
        'Lists all the transactions.  \n**Note:**\n\nFor better query performance, we recommend using a `date` filter (for example, `date[after]` or `date[between]`) when listing transactions. If you are already filtering by `updated_at`, you do not need to also filter by `date`.\n',
      operationId: 'list_transactions',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  list: type(
                    type({
                      transaction: TransactionSchema.describe(
                        'Resource object representing transaction\n',
                      ),
                    }),
                  ).array(),
                  'next_offset?': type('string')
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                    )
                    .describe(
                      'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
                    ),
                }),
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
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'offset?': type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
        'include_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'id?': type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_not?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'starts_with?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'in?': type('string').and(/^\[(.*)(,.*)*\]$/),
          'not_in?': type('string').and(/^\[(.*)(,.*)*\]$/),
        }),
        'customer_id?': type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_not?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'starts_with?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_present?': "'true' | 'false'",
          'in?': type('string').and(/^\[(.*)(,.*)*\]$/),
          'not_in?': type('string').and(/^\[(.*)(,.*)*\]$/),
        }),
        'subscription_id?': type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_not?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'starts_with?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_present?': "'true' | 'false'",
          'in?': type('string').and(/^\[(.*)(,.*)*\]$/),
          'not_in?': type('string').and(/^\[(.*)(,.*)*\]$/),
        }),
        'payment_source_id?': type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_not?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'starts_with?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_present?': "'true' | 'false'",
          'in?': type('string').and(/^\[(.*)(,.*)*\]$/),
          'not_in?': type('string').and(/^\[(.*)(,.*)*\]$/),
        }),
        'payment_method?': type({
          'is?': type
            .enumerated(
              'card',
              'cash',
              'check',
              'chargeback',
              'bank_transfer',
              'amazon_payments',
              'paypal_express_checkout',
              'direct_debit',
              'alipay',
              'unionpay',
              'apple_pay',
              'wechat_pay',
              'ach_credit',
              'sepa_credit',
              'ideal',
              'google_pay',
              'sofort',
              'bancontact',
              'giropay',
              'dotpay',
              'other',
              'upi',
              'netbanking_emandates',
              'custom',
              'boleto',
              'venmo',
              'pay_to',
              'faster_payments',
              'sepa_instant_transfer',
              'automated_bank_transfer',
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
              'pix',
              'twint',
              'go_pay',
              'grab_pay',
              'pay_co',
              'after_pay',
              'swish',
              'payme',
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
            )
            .describe(
              "* `card` - Card\n* `cash` - Cash\n* `check` - Check\n* `chargeback` - Only applicable for a transaction of [type](transactions#transaction_type) = `refund`. This value is set by Chargebee when an automated [chargeback](https://www.chargebee.com/docs/chargeback.html#chargeback-process) occurs. You can also set this explicitly when [recording a refund](transactions#record_an_offline_refund).\n* `bank_transfer` - Bank Transfer\n* `amazon_payments` - Amazon Payments\n* `paypal_express_checkout` - Paypal Express Checkout\n* `direct_debit` - Direct Debit\n* `alipay` - Alipay\n* `unionpay` - Unionpay\n* `apple_pay` - Apple Pay\n* `wechat_pay` - WeChat Pay\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `ideal` - IDEAL\n* `google_pay` - Google Pay\n* `sofort` - Sofort\n* `bancontact` - Bancontact\n* `giropay` - giropay\n* `dotpay` - Dotpay\n* `other` - Payment Methods other than the above types\n* `app_store` - **(Deprecated)** App Store\n* `upi` - upi\n* `netbanking_emandates` - netbanking_emandates\n* `play_store` - **(Deprecated)** Play Store\n* `custom` - Custom\n* `boleto` - boleto\n* `venmo` - Venmo\n* `pay_to` - PayTo\n* `faster_payments` - Faster Payments\n* `sepa_instant_transfer` - Sepa Instant Transfer\n* `automated_bank_transfer` - Automated Bank Transfer\n* `klarna_pay_now` - Klarna Pay Now\n* `online_banking_poland` - Online Banking Poland\n* `payconiq_by_bancontact` - Payconiq by Bancontact\n* `electronic_payment_standard` - Payments made via Electronic Payment Standard.\n* `kbc_payment_button` - Payments made via KBC Payment Button.\n* `pay_by_bank` - Payments made via Pay By Bank.\n* `trustly` - Payments made via Trustly.\n* `stablecoin` - Stablecoin\n* `kakao_pay` - Kakao Pay\n* `naver_pay` - Naver Pay\n* `revolut_pay` - Revolut Pay\n* `cash_app_pay` - Cash App Pay\n* `pix` - Payments made via Pix\n* `twint` - Twint\n* `go_pay` - Go Pay\n* `grab_pay` - Grab Pay\n* `pay_co` - Pay Co\n* `after_pay` - After Pay\n* `swish` - Swish\n* `payme` - PayMe\n* `klarna` - Payments made via Klarna\n* `alipay_hk` - Alipay HK\n* `paypay` - PayPay\n* `gcash` - GCash\n* `south_korean_cards` - Payments made via South Korean Cards\n* `paynow` - Payments made via PayNow\n* `bizum` - Payments made via Bizum\n* `promptpay` - Payments made via PromptPay\n* `dana` - Dana\n* `touch_n_go` - Touch 'n Go\n* `tamara` - Tamara\n* `qpay` - Qpay\n* `ovo` - OVO\n* `momo` - MoMo\n* `mercado_pago` - Mercado Pago\n* `nequi` - Nequi\n* `nupay` - NuPay\n* `picpay` - PicPay\n* `thai_qr` - Thai QR\n* `blik` - BLIK\n* `fpx` - FPX\n* `wero` - Wero\n* `p24` - Przelewy24 (P24)\n* `affirm_pay` - Affirm Pay\n* `rakuten_pay` - Rakuten Pay\n",
            ),
          'is_not?': type
            .enumerated(
              'card',
              'cash',
              'check',
              'chargeback',
              'bank_transfer',
              'amazon_payments',
              'paypal_express_checkout',
              'direct_debit',
              'alipay',
              'unionpay',
              'apple_pay',
              'wechat_pay',
              'ach_credit',
              'sepa_credit',
              'ideal',
              'google_pay',
              'sofort',
              'bancontact',
              'giropay',
              'dotpay',
              'other',
              'upi',
              'netbanking_emandates',
              'custom',
              'boleto',
              'venmo',
              'pay_to',
              'faster_payments',
              'sepa_instant_transfer',
              'automated_bank_transfer',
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
              'pix',
              'twint',
              'go_pay',
              'grab_pay',
              'pay_co',
              'after_pay',
              'swish',
              'payme',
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
            )
            .describe(
              "* `card` - Card\n* `cash` - Cash\n* `check` - Check\n* `chargeback` - Only applicable for a transaction of [type](transactions#transaction_type) = `refund`. This value is set by Chargebee when an automated [chargeback](https://www.chargebee.com/docs/chargeback.html#chargeback-process) occurs. You can also set this explicitly when [recording a refund](transactions#record_an_offline_refund).\n* `bank_transfer` - Bank Transfer\n* `amazon_payments` - Amazon Payments\n* `paypal_express_checkout` - Paypal Express Checkout\n* `direct_debit` - Direct Debit\n* `alipay` - Alipay\n* `unionpay` - Unionpay\n* `apple_pay` - Apple Pay\n* `wechat_pay` - WeChat Pay\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `ideal` - IDEAL\n* `google_pay` - Google Pay\n* `sofort` - Sofort\n* `bancontact` - Bancontact\n* `giropay` - giropay\n* `dotpay` - Dotpay\n* `other` - Payment Methods other than the above types\n* `app_store` - **(Deprecated)** App Store\n* `upi` - upi\n* `netbanking_emandates` - netbanking_emandates\n* `play_store` - **(Deprecated)** Play Store\n* `custom` - Custom\n* `boleto` - boleto\n* `venmo` - Venmo\n* `pay_to` - PayTo\n* `faster_payments` - Faster Payments\n* `sepa_instant_transfer` - Sepa Instant Transfer\n* `automated_bank_transfer` - Automated Bank Transfer\n* `klarna_pay_now` - Klarna Pay Now\n* `online_banking_poland` - Online Banking Poland\n* `payconiq_by_bancontact` - Payconiq by Bancontact\n* `electronic_payment_standard` - Payments made via Electronic Payment Standard.\n* `kbc_payment_button` - Payments made via KBC Payment Button.\n* `pay_by_bank` - Payments made via Pay By Bank.\n* `trustly` - Payments made via Trustly.\n* `stablecoin` - Stablecoin\n* `kakao_pay` - Kakao Pay\n* `naver_pay` - Naver Pay\n* `revolut_pay` - Revolut Pay\n* `cash_app_pay` - Cash App Pay\n* `pix` - Payments made via Pix\n* `twint` - Twint\n* `go_pay` - Go Pay\n* `grab_pay` - Grab Pay\n* `pay_co` - Pay Co\n* `after_pay` - After Pay\n* `swish` - Swish\n* `payme` - PayMe\n* `klarna` - Payments made via Klarna\n* `alipay_hk` - Alipay HK\n* `paypay` - PayPay\n* `gcash` - GCash\n* `south_korean_cards` - Payments made via South Korean Cards\n* `paynow` - Payments made via PayNow\n* `bizum` - Payments made via Bizum\n* `promptpay` - Payments made via PromptPay\n* `dana` - Dana\n* `touch_n_go` - Touch 'n Go\n* `tamara` - Tamara\n* `qpay` - Qpay\n* `ovo` - OVO\n* `momo` - MoMo\n* `mercado_pago` - Mercado Pago\n* `nequi` - Nequi\n* `nupay` - NuPay\n* `picpay` - PicPay\n* `thai_qr` - Thai QR\n* `blik` - BLIK\n* `fpx` - FPX\n* `wero` - Wero\n* `p24` - Przelewy24 (P24)\n* `affirm_pay` - Affirm Pay\n* `rakuten_pay` - Rakuten Pay\n",
            ),
          'in?': type
            .enumerated(
              'card',
              'cash',
              'check',
              'chargeback',
              'bank_transfer',
              'amazon_payments',
              'paypal_express_checkout',
              'direct_debit',
              'alipay',
              'unionpay',
              'apple_pay',
              'wechat_pay',
              'ach_credit',
              'sepa_credit',
              'ideal',
              'google_pay',
              'sofort',
              'bancontact',
              'giropay',
              'dotpay',
              'other',
              'upi',
              'netbanking_emandates',
              'custom',
              'boleto',
              'venmo',
              'pay_to',
              'faster_payments',
              'sepa_instant_transfer',
              'automated_bank_transfer',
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
              'pix',
              'twint',
              'go_pay',
              'grab_pay',
              'pay_co',
              'after_pay',
              'swish',
              'payme',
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
            )
            .describe(
              "* `card` - Card\n* `cash` - Cash\n* `check` - Check\n* `chargeback` - Only applicable for a transaction of [type](transactions#transaction_type) = `refund`. This value is set by Chargebee when an automated [chargeback](https://www.chargebee.com/docs/chargeback.html#chargeback-process) occurs. You can also set this explicitly when [recording a refund](transactions#record_an_offline_refund).\n* `bank_transfer` - Bank Transfer\n* `amazon_payments` - Amazon Payments\n* `paypal_express_checkout` - Paypal Express Checkout\n* `direct_debit` - Direct Debit\n* `alipay` - Alipay\n* `unionpay` - Unionpay\n* `apple_pay` - Apple Pay\n* `wechat_pay` - WeChat Pay\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `ideal` - IDEAL\n* `google_pay` - Google Pay\n* `sofort` - Sofort\n* `bancontact` - Bancontact\n* `giropay` - giropay\n* `dotpay` - Dotpay\n* `other` - Payment Methods other than the above types\n* `app_store` - **(Deprecated)** App Store\n* `upi` - upi\n* `netbanking_emandates` - netbanking_emandates\n* `play_store` - **(Deprecated)** Play Store\n* `custom` - Custom\n* `boleto` - boleto\n* `venmo` - Venmo\n* `pay_to` - PayTo\n* `faster_payments` - Faster Payments\n* `sepa_instant_transfer` - Sepa Instant Transfer\n* `automated_bank_transfer` - Automated Bank Transfer\n* `klarna_pay_now` - Klarna Pay Now\n* `online_banking_poland` - Online Banking Poland\n* `payconiq_by_bancontact` - Payconiq by Bancontact\n* `electronic_payment_standard` - Payments made via Electronic Payment Standard.\n* `kbc_payment_button` - Payments made via KBC Payment Button.\n* `pay_by_bank` - Payments made via Pay By Bank.\n* `trustly` - Payments made via Trustly.\n* `stablecoin` - Stablecoin\n* `kakao_pay` - Kakao Pay\n* `naver_pay` - Naver Pay\n* `revolut_pay` - Revolut Pay\n* `cash_app_pay` - Cash App Pay\n* `pix` - Payments made via Pix\n* `twint` - Twint\n* `go_pay` - Go Pay\n* `grab_pay` - Grab Pay\n* `pay_co` - Pay Co\n* `after_pay` - After Pay\n* `swish` - Swish\n* `payme` - PayMe\n* `klarna` - Payments made via Klarna\n* `alipay_hk` - Alipay HK\n* `paypay` - PayPay\n* `gcash` - GCash\n* `south_korean_cards` - Payments made via South Korean Cards\n* `paynow` - Payments made via PayNow\n* `bizum` - Payments made via Bizum\n* `promptpay` - Payments made via PromptPay\n* `dana` - Dana\n* `touch_n_go` - Touch 'n Go\n* `tamara` - Tamara\n* `qpay` - Qpay\n* `ovo` - OVO\n* `momo` - MoMo\n* `mercado_pago` - Mercado Pago\n* `nequi` - Nequi\n* `nupay` - NuPay\n* `picpay` - PicPay\n* `thai_qr` - Thai QR\n* `blik` - BLIK\n* `fpx` - FPX\n* `wero` - Wero\n* `p24` - Przelewy24 (P24)\n* `affirm_pay` - Affirm Pay\n* `rakuten_pay` - Rakuten Pay\n",
            ),
          'not_in?': type
            .enumerated(
              'card',
              'cash',
              'check',
              'chargeback',
              'bank_transfer',
              'amazon_payments',
              'paypal_express_checkout',
              'direct_debit',
              'alipay',
              'unionpay',
              'apple_pay',
              'wechat_pay',
              'ach_credit',
              'sepa_credit',
              'ideal',
              'google_pay',
              'sofort',
              'bancontact',
              'giropay',
              'dotpay',
              'other',
              'upi',
              'netbanking_emandates',
              'custom',
              'boleto',
              'venmo',
              'pay_to',
              'faster_payments',
              'sepa_instant_transfer',
              'automated_bank_transfer',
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
              'pix',
              'twint',
              'go_pay',
              'grab_pay',
              'pay_co',
              'after_pay',
              'swish',
              'payme',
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
            )
            .describe(
              "* `card` - Card\n* `cash` - Cash\n* `check` - Check\n* `chargeback` - Only applicable for a transaction of [type](transactions#transaction_type) = `refund`. This value is set by Chargebee when an automated [chargeback](https://www.chargebee.com/docs/chargeback.html#chargeback-process) occurs. You can also set this explicitly when [recording a refund](transactions#record_an_offline_refund).\n* `bank_transfer` - Bank Transfer\n* `amazon_payments` - Amazon Payments\n* `paypal_express_checkout` - Paypal Express Checkout\n* `direct_debit` - Direct Debit\n* `alipay` - Alipay\n* `unionpay` - Unionpay\n* `apple_pay` - Apple Pay\n* `wechat_pay` - WeChat Pay\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `ideal` - IDEAL\n* `google_pay` - Google Pay\n* `sofort` - Sofort\n* `bancontact` - Bancontact\n* `giropay` - giropay\n* `dotpay` - Dotpay\n* `other` - Payment Methods other than the above types\n* `app_store` - **(Deprecated)** App Store\n* `upi` - upi\n* `netbanking_emandates` - netbanking_emandates\n* `play_store` - **(Deprecated)** Play Store\n* `custom` - Custom\n* `boleto` - boleto\n* `venmo` - Venmo\n* `pay_to` - PayTo\n* `faster_payments` - Faster Payments\n* `sepa_instant_transfer` - Sepa Instant Transfer\n* `automated_bank_transfer` - Automated Bank Transfer\n* `klarna_pay_now` - Klarna Pay Now\n* `online_banking_poland` - Online Banking Poland\n* `payconiq_by_bancontact` - Payconiq by Bancontact\n* `electronic_payment_standard` - Payments made via Electronic Payment Standard.\n* `kbc_payment_button` - Payments made via KBC Payment Button.\n* `pay_by_bank` - Payments made via Pay By Bank.\n* `trustly` - Payments made via Trustly.\n* `stablecoin` - Stablecoin\n* `kakao_pay` - Kakao Pay\n* `naver_pay` - Naver Pay\n* `revolut_pay` - Revolut Pay\n* `cash_app_pay` - Cash App Pay\n* `pix` - Payments made via Pix\n* `twint` - Twint\n* `go_pay` - Go Pay\n* `grab_pay` - Grab Pay\n* `pay_co` - Pay Co\n* `after_pay` - After Pay\n* `swish` - Swish\n* `payme` - PayMe\n* `klarna` - Payments made via Klarna\n* `alipay_hk` - Alipay HK\n* `paypay` - PayPay\n* `gcash` - GCash\n* `south_korean_cards` - Payments made via South Korean Cards\n* `paynow` - Payments made via PayNow\n* `bizum` - Payments made via Bizum\n* `promptpay` - Payments made via PromptPay\n* `dana` - Dana\n* `touch_n_go` - Touch 'n Go\n* `tamara` - Tamara\n* `qpay` - Qpay\n* `ovo` - OVO\n* `momo` - MoMo\n* `mercado_pago` - Mercado Pago\n* `nequi` - Nequi\n* `nupay` - NuPay\n* `picpay` - PicPay\n* `thai_qr` - Thai QR\n* `blik` - BLIK\n* `fpx` - FPX\n* `wero` - Wero\n* `p24` - Przelewy24 (P24)\n* `affirm_pay` - Affirm Pay\n* `rakuten_pay` - Rakuten Pay\n",
            ),
        }),
        'gateway?': type({
          'is?': type
            .enumerated(
              'chargebee',
              'chargebee_payments',
              'adyen',
              'stripe',
              'wepay',
              'braintree',
              'authorize_net',
              'paypal_pro',
              'pin',
              'eway',
              'eway_rapid',
              'worldpay',
              'balanced_payments',
              'beanstream',
              'bluepay',
              'elavon',
              'first_data_global',
              'hdfc',
              'migs',
              'nmi',
              'ogone',
              'paymill',
              'paypal_payflow_pro',
              'sage_pay',
              'tco',
              'wirecard',
              'amazon_payments',
              'paypal_express_checkout',
              'gocardless',
              'orbital',
              'moneris_us',
              'moneris',
              'bluesnap',
              'cybersource',
              'vantiv',
              'checkout_com',
              'paypal',
              'ingenico_direct',
              'exact',
              'mollie',
              'quickbooks',
              'razorpay',
              'global_payments',
              'bank_of_america',
              'ecentric',
              'metrics_global',
              'windcave',
              'pay_com',
              'ebanx',
              'dlocal',
              'nuvei',
              'solidgate',
              'paystack',
              'jp_morgan',
              'deutsche_bank',
              'ezidebit',
              'twikey',
              'tempus',
              'moyasar',
              'payway',
              'payu',
              'not_applicable',
            )
            .describe(
              '* `chargebee` - Chargebee test gateway.\n* `chargebee_payments` - Chargebee Pay gateway\n* `adyen` - Adyen is a payment gateway.\n* `stripe` - Stripe is a payment gateway.\n* `wepay` - WePay is a payment gateway.\n* `braintree` - Braintree is a payment gateway.\n* `authorize_net` - Authorize.net is a payment gateway\n* `paypal_pro` - PayPal Pro Account is a payment gateway.\n* `pin` - Pin is a payment gateway\n* `eway` - eWAY Account is a payment gateway.\n* `eway_rapid` - eWAY Rapid is a payment gateway.\n* `worldpay` - WorldPay is a payment gateway\n* `balanced_payments` - Balanced is a payment gateway\n* `beanstream` - Bambora(formerly known as Beanstream) is a payment gateway.\n* `bluepay` - BluePay is a payment gateway.\n* `elavon` - Elavon Virtual Merchant is a payment solution.\n* `first_data_global` - First Data Global Gateway Virtual Terminal Account\n* `hdfc` - HDFC Account is a payment gateway.\n* `migs` - MasterCard Internet Gateway Service payment gateway.\n* `nmi` - NMI is a payment gateway.\n* `ogone` - Ingenico ePayments (formerly known as Ogone) is a payment gateway.\n* `paymill` - PAYMILL is a payment gateway.\n* `paypal_payflow_pro` - PayPal Payflow Pro is a payment gateway.\n* `sage_pay` - Sage Pay is a payment gateway.\n* `tco` - 2Checkout is a payment gateway.\n* `wirecard` - WireCard Account is a payment service provider.\n* `amazon_payments` - Amazon Payments is a payment service provider.\n* `paypal_express_checkout` - PayPal Express Checkout is a payment gateway.\n* `gocardless` - GoCardless is a payment service provider.\n* `orbital` - Chase Paymentech(Orbital) is a payment gateway.\n* `moneris_us` - Moneris USA is a payment gateway.\n* `moneris` - Moneris is a payment gateway.\n* `bluesnap` - BlueSnap is a payment gateway.\n* `cybersource` - CyberSource is a payment gateway.\n* `vantiv` - Vantiv is a payment gateway.\n* `checkout_com` - Checkout.com is a payment gateway.\n* `paypal` - PayPal Commerce is a payment gateway.\n* `ingenico_direct` - Worldline Online Payments is a payment gateway.\n* `exact` - Exact Payments is a payment gateway.\n* `mollie` - Mollie is a payment gateway.\n* `quickbooks` - Intuit QuickBooks Payments gateway\n* `razorpay` - Razorpay is a fast growing payment service provider in India working with all leading banks and support for major local payment methods including Netbanking, UPI etc.\n* `global_payments` - Global Payments is a payment service provider.\n* `bank_of_america` - Bank of America Gateway\n* `ecentric` - Ecentric provides a seamless payment processing service in South Africa specializing on omnichannel capabilities.\n* `metrics_global` - Metrics global is a leading payment service provider providing unified payment services in the US.\n* `windcave` - Windcave provides an end to end payment processing solution in ANZ and other leading global markets.\n* `pay_com` - Pay.com provides payment services focused on simplicity and hassle-free operations for businesses of all sizes.\n* `ebanx` - EBANX is a payment gateway, enabling businesses to accept diverse local payment methods from various countries for increased market reach and conversion.\n* `dlocal` - Dlocal provides payment solutions for global commerce by accepting local payment methods.\n* `nuvei` - Nuvei is a secure and reliable payment processing solution that allows you to accept payments from customers and suitable for various types of businesses.\n* `solidgate` - Solidgate is a secure and reliable payment processing solution that allows you to accept payments from customers and suitable for various types of businesses.\n* `paystack` - Paystack is a payment gateway for businesses in Africa. It enables secure payment acceptance both online and offline.\n* `jp_morgan` - J.P. Morgan Mobility Payment Solutions is a payment gateway that enables you to securely accept and manage digital payments across different `payment_source_type`.\n* `deutsche_bank` - Deutsche Bank is the leading German bank with strong European roots and a global network.\n* `ezidebit` -\n  Ezidebit is a payment gateway integration based in Australia that supports automated direct debit, BPAY, and card payments for businesses.  \n  Ezidebit is in beta.\n* `twikey` - Twikey is a payment gateway that provides automated payment collection and mandate management solutions.\n* `tempus` - Tempus Technologies is a payment gateway and payments technology provider offering secure payment processing with end-to-end encryption (P2PE) and tokenization.\n* `moyasar` - Moyasar is a fully integrated online payment services that makes accepting payments simple and secure\n* `payway` - Payway is a payment gateway that enables secure card and payment acceptance.\n* `payu` - PayU is a payment gateway that enables secure card payment acceptance via PaymentsOS.\n* `not_applicable` - Indicates that payment gateway is not applicable for this resource.\n',
            ),
          'is_not?': type
            .enumerated(
              'chargebee',
              'chargebee_payments',
              'adyen',
              'stripe',
              'wepay',
              'braintree',
              'authorize_net',
              'paypal_pro',
              'pin',
              'eway',
              'eway_rapid',
              'worldpay',
              'balanced_payments',
              'beanstream',
              'bluepay',
              'elavon',
              'first_data_global',
              'hdfc',
              'migs',
              'nmi',
              'ogone',
              'paymill',
              'paypal_payflow_pro',
              'sage_pay',
              'tco',
              'wirecard',
              'amazon_payments',
              'paypal_express_checkout',
              'gocardless',
              'orbital',
              'moneris_us',
              'moneris',
              'bluesnap',
              'cybersource',
              'vantiv',
              'checkout_com',
              'paypal',
              'ingenico_direct',
              'exact',
              'mollie',
              'quickbooks',
              'razorpay',
              'global_payments',
              'bank_of_america',
              'ecentric',
              'metrics_global',
              'windcave',
              'pay_com',
              'ebanx',
              'dlocal',
              'nuvei',
              'solidgate',
              'paystack',
              'jp_morgan',
              'deutsche_bank',
              'ezidebit',
              'twikey',
              'tempus',
              'moyasar',
              'payway',
              'payu',
              'not_applicable',
            )
            .describe(
              '* `chargebee` - Chargebee test gateway.\n* `chargebee_payments` - Chargebee Pay gateway\n* `adyen` - Adyen is a payment gateway.\n* `stripe` - Stripe is a payment gateway.\n* `wepay` - WePay is a payment gateway.\n* `braintree` - Braintree is a payment gateway.\n* `authorize_net` - Authorize.net is a payment gateway\n* `paypal_pro` - PayPal Pro Account is a payment gateway.\n* `pin` - Pin is a payment gateway\n* `eway` - eWAY Account is a payment gateway.\n* `eway_rapid` - eWAY Rapid is a payment gateway.\n* `worldpay` - WorldPay is a payment gateway\n* `balanced_payments` - Balanced is a payment gateway\n* `beanstream` - Bambora(formerly known as Beanstream) is a payment gateway.\n* `bluepay` - BluePay is a payment gateway.\n* `elavon` - Elavon Virtual Merchant is a payment solution.\n* `first_data_global` - First Data Global Gateway Virtual Terminal Account\n* `hdfc` - HDFC Account is a payment gateway.\n* `migs` - MasterCard Internet Gateway Service payment gateway.\n* `nmi` - NMI is a payment gateway.\n* `ogone` - Ingenico ePayments (formerly known as Ogone) is a payment gateway.\n* `paymill` - PAYMILL is a payment gateway.\n* `paypal_payflow_pro` - PayPal Payflow Pro is a payment gateway.\n* `sage_pay` - Sage Pay is a payment gateway.\n* `tco` - 2Checkout is a payment gateway.\n* `wirecard` - WireCard Account is a payment service provider.\n* `amazon_payments` - Amazon Payments is a payment service provider.\n* `paypal_express_checkout` - PayPal Express Checkout is a payment gateway.\n* `gocardless` - GoCardless is a payment service provider.\n* `orbital` - Chase Paymentech(Orbital) is a payment gateway.\n* `moneris_us` - Moneris USA is a payment gateway.\n* `moneris` - Moneris is a payment gateway.\n* `bluesnap` - BlueSnap is a payment gateway.\n* `cybersource` - CyberSource is a payment gateway.\n* `vantiv` - Vantiv is a payment gateway.\n* `checkout_com` - Checkout.com is a payment gateway.\n* `paypal` - PayPal Commerce is a payment gateway.\n* `ingenico_direct` - Worldline Online Payments is a payment gateway.\n* `exact` - Exact Payments is a payment gateway.\n* `mollie` - Mollie is a payment gateway.\n* `quickbooks` - Intuit QuickBooks Payments gateway\n* `razorpay` - Razorpay is a fast growing payment service provider in India working with all leading banks and support for major local payment methods including Netbanking, UPI etc.\n* `global_payments` - Global Payments is a payment service provider.\n* `bank_of_america` - Bank of America Gateway\n* `ecentric` - Ecentric provides a seamless payment processing service in South Africa specializing on omnichannel capabilities.\n* `metrics_global` - Metrics global is a leading payment service provider providing unified payment services in the US.\n* `windcave` - Windcave provides an end to end payment processing solution in ANZ and other leading global markets.\n* `pay_com` - Pay.com provides payment services focused on simplicity and hassle-free operations for businesses of all sizes.\n* `ebanx` - EBANX is a payment gateway, enabling businesses to accept diverse local payment methods from various countries for increased market reach and conversion.\n* `dlocal` - Dlocal provides payment solutions for global commerce by accepting local payment methods.\n* `nuvei` - Nuvei is a secure and reliable payment processing solution that allows you to accept payments from customers and suitable for various types of businesses.\n* `solidgate` - Solidgate is a secure and reliable payment processing solution that allows you to accept payments from customers and suitable for various types of businesses.\n* `paystack` - Paystack is a payment gateway for businesses in Africa. It enables secure payment acceptance both online and offline.\n* `jp_morgan` - J.P. Morgan Mobility Payment Solutions is a payment gateway that enables you to securely accept and manage digital payments across different `payment_source_type`.\n* `deutsche_bank` - Deutsche Bank is the leading German bank with strong European roots and a global network.\n* `ezidebit` -\n  Ezidebit is a payment gateway integration based in Australia that supports automated direct debit, BPAY, and card payments for businesses.  \n  Ezidebit is in beta.\n* `twikey` - Twikey is a payment gateway that provides automated payment collection and mandate management solutions.\n* `tempus` - Tempus Technologies is a payment gateway and payments technology provider offering secure payment processing with end-to-end encryption (P2PE) and tokenization.\n* `moyasar` - Moyasar is a fully integrated online payment services that makes accepting payments simple and secure\n* `payway` - Payway is a payment gateway that enables secure card and payment acceptance.\n* `payu` - PayU is a payment gateway that enables secure card payment acceptance via PaymentsOS.\n* `not_applicable` - Indicates that payment gateway is not applicable for this resource.\n',
            ),
          'in?': type
            .enumerated(
              'chargebee',
              'chargebee_payments',
              'adyen',
              'stripe',
              'wepay',
              'braintree',
              'authorize_net',
              'paypal_pro',
              'pin',
              'eway',
              'eway_rapid',
              'worldpay',
              'balanced_payments',
              'beanstream',
              'bluepay',
              'elavon',
              'first_data_global',
              'hdfc',
              'migs',
              'nmi',
              'ogone',
              'paymill',
              'paypal_payflow_pro',
              'sage_pay',
              'tco',
              'wirecard',
              'amazon_payments',
              'paypal_express_checkout',
              'gocardless',
              'orbital',
              'moneris_us',
              'moneris',
              'bluesnap',
              'cybersource',
              'vantiv',
              'checkout_com',
              'paypal',
              'ingenico_direct',
              'exact',
              'mollie',
              'quickbooks',
              'razorpay',
              'global_payments',
              'bank_of_america',
              'ecentric',
              'metrics_global',
              'windcave',
              'pay_com',
              'ebanx',
              'dlocal',
              'nuvei',
              'solidgate',
              'paystack',
              'jp_morgan',
              'deutsche_bank',
              'ezidebit',
              'twikey',
              'tempus',
              'moyasar',
              'payway',
              'payu',
              'not_applicable',
            )
            .describe(
              '* `chargebee` - Chargebee test gateway.\n* `chargebee_payments` - Chargebee Pay gateway\n* `adyen` - Adyen is a payment gateway.\n* `stripe` - Stripe is a payment gateway.\n* `wepay` - WePay is a payment gateway.\n* `braintree` - Braintree is a payment gateway.\n* `authorize_net` - Authorize.net is a payment gateway\n* `paypal_pro` - PayPal Pro Account is a payment gateway.\n* `pin` - Pin is a payment gateway\n* `eway` - eWAY Account is a payment gateway.\n* `eway_rapid` - eWAY Rapid is a payment gateway.\n* `worldpay` - WorldPay is a payment gateway\n* `balanced_payments` - Balanced is a payment gateway\n* `beanstream` - Bambora(formerly known as Beanstream) is a payment gateway.\n* `bluepay` - BluePay is a payment gateway.\n* `elavon` - Elavon Virtual Merchant is a payment solution.\n* `first_data_global` - First Data Global Gateway Virtual Terminal Account\n* `hdfc` - HDFC Account is a payment gateway.\n* `migs` - MasterCard Internet Gateway Service payment gateway.\n* `nmi` - NMI is a payment gateway.\n* `ogone` - Ingenico ePayments (formerly known as Ogone) is a payment gateway.\n* `paymill` - PAYMILL is a payment gateway.\n* `paypal_payflow_pro` - PayPal Payflow Pro is a payment gateway.\n* `sage_pay` - Sage Pay is a payment gateway.\n* `tco` - 2Checkout is a payment gateway.\n* `wirecard` - WireCard Account is a payment service provider.\n* `amazon_payments` - Amazon Payments is a payment service provider.\n* `paypal_express_checkout` - PayPal Express Checkout is a payment gateway.\n* `gocardless` - GoCardless is a payment service provider.\n* `orbital` - Chase Paymentech(Orbital) is a payment gateway.\n* `moneris_us` - Moneris USA is a payment gateway.\n* `moneris` - Moneris is a payment gateway.\n* `bluesnap` - BlueSnap is a payment gateway.\n* `cybersource` - CyberSource is a payment gateway.\n* `vantiv` - Vantiv is a payment gateway.\n* `checkout_com` - Checkout.com is a payment gateway.\n* `paypal` - PayPal Commerce is a payment gateway.\n* `ingenico_direct` - Worldline Online Payments is a payment gateway.\n* `exact` - Exact Payments is a payment gateway.\n* `mollie` - Mollie is a payment gateway.\n* `quickbooks` - Intuit QuickBooks Payments gateway\n* `razorpay` - Razorpay is a fast growing payment service provider in India working with all leading banks and support for major local payment methods including Netbanking, UPI etc.\n* `global_payments` - Global Payments is a payment service provider.\n* `bank_of_america` - Bank of America Gateway\n* `ecentric` - Ecentric provides a seamless payment processing service in South Africa specializing on omnichannel capabilities.\n* `metrics_global` - Metrics global is a leading payment service provider providing unified payment services in the US.\n* `windcave` - Windcave provides an end to end payment processing solution in ANZ and other leading global markets.\n* `pay_com` - Pay.com provides payment services focused on simplicity and hassle-free operations for businesses of all sizes.\n* `ebanx` - EBANX is a payment gateway, enabling businesses to accept diverse local payment methods from various countries for increased market reach and conversion.\n* `dlocal` - Dlocal provides payment solutions for global commerce by accepting local payment methods.\n* `nuvei` - Nuvei is a secure and reliable payment processing solution that allows you to accept payments from customers and suitable for various types of businesses.\n* `solidgate` - Solidgate is a secure and reliable payment processing solution that allows you to accept payments from customers and suitable for various types of businesses.\n* `paystack` - Paystack is a payment gateway for businesses in Africa. It enables secure payment acceptance both online and offline.\n* `jp_morgan` - J.P. Morgan Mobility Payment Solutions is a payment gateway that enables you to securely accept and manage digital payments across different `payment_source_type`.\n* `deutsche_bank` - Deutsche Bank is the leading German bank with strong European roots and a global network.\n* `ezidebit` -\n  Ezidebit is a payment gateway integration based in Australia that supports automated direct debit, BPAY, and card payments for businesses.  \n  Ezidebit is in beta.\n* `twikey` - Twikey is a payment gateway that provides automated payment collection and mandate management solutions.\n* `tempus` - Tempus Technologies is a payment gateway and payments technology provider offering secure payment processing with end-to-end encryption (P2PE) and tokenization.\n* `moyasar` - Moyasar is a fully integrated online payment services that makes accepting payments simple and secure\n* `payway` - Payway is a payment gateway that enables secure card and payment acceptance.\n* `payu` - PayU is a payment gateway that enables secure card payment acceptance via PaymentsOS.\n* `not_applicable` - Indicates that payment gateway is not applicable for this resource.\n',
            ),
          'not_in?': type
            .enumerated(
              'chargebee',
              'chargebee_payments',
              'adyen',
              'stripe',
              'wepay',
              'braintree',
              'authorize_net',
              'paypal_pro',
              'pin',
              'eway',
              'eway_rapid',
              'worldpay',
              'balanced_payments',
              'beanstream',
              'bluepay',
              'elavon',
              'first_data_global',
              'hdfc',
              'migs',
              'nmi',
              'ogone',
              'paymill',
              'paypal_payflow_pro',
              'sage_pay',
              'tco',
              'wirecard',
              'amazon_payments',
              'paypal_express_checkout',
              'gocardless',
              'orbital',
              'moneris_us',
              'moneris',
              'bluesnap',
              'cybersource',
              'vantiv',
              'checkout_com',
              'paypal',
              'ingenico_direct',
              'exact',
              'mollie',
              'quickbooks',
              'razorpay',
              'global_payments',
              'bank_of_america',
              'ecentric',
              'metrics_global',
              'windcave',
              'pay_com',
              'ebanx',
              'dlocal',
              'nuvei',
              'solidgate',
              'paystack',
              'jp_morgan',
              'deutsche_bank',
              'ezidebit',
              'twikey',
              'tempus',
              'moyasar',
              'payway',
              'payu',
              'not_applicable',
            )
            .describe(
              '* `chargebee` - Chargebee test gateway.\n* `chargebee_payments` - Chargebee Pay gateway\n* `adyen` - Adyen is a payment gateway.\n* `stripe` - Stripe is a payment gateway.\n* `wepay` - WePay is a payment gateway.\n* `braintree` - Braintree is a payment gateway.\n* `authorize_net` - Authorize.net is a payment gateway\n* `paypal_pro` - PayPal Pro Account is a payment gateway.\n* `pin` - Pin is a payment gateway\n* `eway` - eWAY Account is a payment gateway.\n* `eway_rapid` - eWAY Rapid is a payment gateway.\n* `worldpay` - WorldPay is a payment gateway\n* `balanced_payments` - Balanced is a payment gateway\n* `beanstream` - Bambora(formerly known as Beanstream) is a payment gateway.\n* `bluepay` - BluePay is a payment gateway.\n* `elavon` - Elavon Virtual Merchant is a payment solution.\n* `first_data_global` - First Data Global Gateway Virtual Terminal Account\n* `hdfc` - HDFC Account is a payment gateway.\n* `migs` - MasterCard Internet Gateway Service payment gateway.\n* `nmi` - NMI is a payment gateway.\n* `ogone` - Ingenico ePayments (formerly known as Ogone) is a payment gateway.\n* `paymill` - PAYMILL is a payment gateway.\n* `paypal_payflow_pro` - PayPal Payflow Pro is a payment gateway.\n* `sage_pay` - Sage Pay is a payment gateway.\n* `tco` - 2Checkout is a payment gateway.\n* `wirecard` - WireCard Account is a payment service provider.\n* `amazon_payments` - Amazon Payments is a payment service provider.\n* `paypal_express_checkout` - PayPal Express Checkout is a payment gateway.\n* `gocardless` - GoCardless is a payment service provider.\n* `orbital` - Chase Paymentech(Orbital) is a payment gateway.\n* `moneris_us` - Moneris USA is a payment gateway.\n* `moneris` - Moneris is a payment gateway.\n* `bluesnap` - BlueSnap is a payment gateway.\n* `cybersource` - CyberSource is a payment gateway.\n* `vantiv` - Vantiv is a payment gateway.\n* `checkout_com` - Checkout.com is a payment gateway.\n* `paypal` - PayPal Commerce is a payment gateway.\n* `ingenico_direct` - Worldline Online Payments is a payment gateway.\n* `exact` - Exact Payments is a payment gateway.\n* `mollie` - Mollie is a payment gateway.\n* `quickbooks` - Intuit QuickBooks Payments gateway\n* `razorpay` - Razorpay is a fast growing payment service provider in India working with all leading banks and support for major local payment methods including Netbanking, UPI etc.\n* `global_payments` - Global Payments is a payment service provider.\n* `bank_of_america` - Bank of America Gateway\n* `ecentric` - Ecentric provides a seamless payment processing service in South Africa specializing on omnichannel capabilities.\n* `metrics_global` - Metrics global is a leading payment service provider providing unified payment services in the US.\n* `windcave` - Windcave provides an end to end payment processing solution in ANZ and other leading global markets.\n* `pay_com` - Pay.com provides payment services focused on simplicity and hassle-free operations for businesses of all sizes.\n* `ebanx` - EBANX is a payment gateway, enabling businesses to accept diverse local payment methods from various countries for increased market reach and conversion.\n* `dlocal` - Dlocal provides payment solutions for global commerce by accepting local payment methods.\n* `nuvei` - Nuvei is a secure and reliable payment processing solution that allows you to accept payments from customers and suitable for various types of businesses.\n* `solidgate` - Solidgate is a secure and reliable payment processing solution that allows you to accept payments from customers and suitable for various types of businesses.\n* `paystack` - Paystack is a payment gateway for businesses in Africa. It enables secure payment acceptance both online and offline.\n* `jp_morgan` - J.P. Morgan Mobility Payment Solutions is a payment gateway that enables you to securely accept and manage digital payments across different `payment_source_type`.\n* `deutsche_bank` - Deutsche Bank is the leading German bank with strong European roots and a global network.\n* `ezidebit` -\n  Ezidebit is a payment gateway integration based in Australia that supports automated direct debit, BPAY, and card payments for businesses.  \n  Ezidebit is in beta.\n* `twikey` - Twikey is a payment gateway that provides automated payment collection and mandate management solutions.\n* `tempus` - Tempus Technologies is a payment gateway and payments technology provider offering secure payment processing with end-to-end encryption (P2PE) and tokenization.\n* `moyasar` - Moyasar is a fully integrated online payment services that makes accepting payments simple and secure\n* `payway` - Payway is a payment gateway that enables secure card and payment acceptance.\n* `payu` - PayU is a payment gateway that enables secure card payment acceptance via PaymentsOS.\n* `not_applicable` - Indicates that payment gateway is not applicable for this resource.\n',
            ),
        }),
        'gateway_account_id?': type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_not?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'starts_with?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'in?': type('string').and(/^\[(.*)(,.*)*\]$/),
          'not_in?': type('string').and(/^\[(.*)(,.*)*\]$/),
        }),
        'id_at_gateway?': type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_not?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'starts_with?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        }),
        'reference_number?': type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_not?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'starts_with?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_present?': "'true' | 'false'",
        }),
        'type?': type({
          'is?': type("'authorization' | 'payment' | 'refund' | 'payment_reversal'").describe(
            "* `authorization` - The transaction represents an authorization for capturing the [amount](transactions#transaction_amount) from the customer's [payment_source](payment_sources).\n* `payment` - The transaction represents capture of [amount](transactions#transaction_amount) from the customer's [payment_source](payment_sources).\n* `refund` - The transaction represents a refund of [amount](transactions#transaction_amount) to the customer's [payment_source](payment_sources).\n* `payment_reversal` - Indicates a reversal transaction.\n",
          ),
          'is_not?': type("'authorization' | 'payment' | 'refund' | 'payment_reversal'").describe(
            "* `authorization` - The transaction represents an authorization for capturing the [amount](transactions#transaction_amount) from the customer's [payment_source](payment_sources).\n* `payment` - The transaction represents capture of [amount](transactions#transaction_amount) from the customer's [payment_source](payment_sources).\n* `refund` - The transaction represents a refund of [amount](transactions#transaction_amount) to the customer's [payment_source](payment_sources).\n* `payment_reversal` - Indicates a reversal transaction.\n",
          ),
          'in?': type("'authorization' | 'payment' | 'refund' | 'payment_reversal'").describe(
            "* `authorization` - The transaction represents an authorization for capturing the [amount](transactions#transaction_amount) from the customer's [payment_source](payment_sources).\n* `payment` - The transaction represents capture of [amount](transactions#transaction_amount) from the customer's [payment_source](payment_sources).\n* `refund` - The transaction represents a refund of [amount](transactions#transaction_amount) to the customer's [payment_source](payment_sources).\n* `payment_reversal` - Indicates a reversal transaction.\n",
          ),
          'not_in?': type("'authorization' | 'payment' | 'refund' | 'payment_reversal'").describe(
            "* `authorization` - The transaction represents an authorization for capturing the [amount](transactions#transaction_amount) from the customer's [payment_source](payment_sources).\n* `payment` - The transaction represents capture of [amount](transactions#transaction_amount) from the customer's [payment_source](payment_sources).\n* `refund` - The transaction represents a refund of [amount](transactions#transaction_amount) to the customer's [payment_source](payment_sources).\n* `payment_reversal` - Indicates a reversal transaction.\n",
          ),
        }),
        'date?': type({
          'after?': type('string').and(/^\d{10}$/),
          'before?': type('string').and(/^\d{10}$/),
          'on?': type('string').and(/^\d{10}$/),
          'between?': type('string').and(/^\[\d{10},\d{10}\]$/),
        }),
        'amount?': type({
          'is?': type('string').and(/^-?\d+$/),
          'is_not?': type('string').and(/^-?\d+$/),
          'lt?': type('string').and(/^-?\d+$/),
          'lte?': type('string').and(/^-?\d+$/),
          'gt?': type('string').and(/^-?\d+$/),
          'gte?': type('string').and(/^-?\d+$/),
          'between?': type('string').and(/^\[-?\d+,-?\d+\]$/),
        }),
        'amount_capturable?': type({
          'is?': type('string').and(/^-?\d+$/),
          'is_not?': type('string').and(/^-?\d+$/),
          'lt?': type('string').and(/^-?\d+$/),
          'lte?': type('string').and(/^-?\d+$/),
          'gt?': type('string').and(/^-?\d+$/),
          'gte?': type('string').and(/^-?\d+$/),
          'between?': type('string').and(/^\[-?\d+,-?\d+\]$/),
        }),
        'status?': type({
          'is?': type(
            "'in_progress' | 'success' | 'voided' | 'failure' | 'timeout' | 'needs_attention' | 'late_failure'",
          ).describe(
            "* `in_progress` - Transaction is being processed by the gateway. This typically happens for [direct debit transactions](https://www.chargebee.com/docs/direct-debit-payments.html) or, in case of cards, refund transactions. Such transactions can take 2-7 days to complete, depending on the gateway and payment method.\n* `success` - The transaction is successful.\n* `voided` - The transaction got voided or authorization expired at gateway.\n* `failure` - Transaction failed. Refer the 'error_code' and 'error_text' fields to know the reason for failure\n* `timeout` - Transaction failed because of Gateway not accepting the connection.\n* `needs_attention` - Connection with Gateway got terminated abruptly. So, status of this transaction needs to be resolved manually\n* `late_failure` - This status indicates that late failure has been recorded for the transaction that has encountered success state in the previous stage.\n",
          ),
          'is_not?': type(
            "'in_progress' | 'success' | 'voided' | 'failure' | 'timeout' | 'needs_attention' | 'late_failure'",
          ).describe(
            "* `in_progress` - Transaction is being processed by the gateway. This typically happens for [direct debit transactions](https://www.chargebee.com/docs/direct-debit-payments.html) or, in case of cards, refund transactions. Such transactions can take 2-7 days to complete, depending on the gateway and payment method.\n* `success` - The transaction is successful.\n* `voided` - The transaction got voided or authorization expired at gateway.\n* `failure` - Transaction failed. Refer the 'error_code' and 'error_text' fields to know the reason for failure\n* `timeout` - Transaction failed because of Gateway not accepting the connection.\n* `needs_attention` - Connection with Gateway got terminated abruptly. So, status of this transaction needs to be resolved manually\n* `late_failure` - This status indicates that late failure has been recorded for the transaction that has encountered success state in the previous stage.\n",
          ),
          'in?': type(
            "'in_progress' | 'success' | 'voided' | 'failure' | 'timeout' | 'needs_attention' | 'late_failure'",
          ).describe(
            "* `in_progress` - Transaction is being processed by the gateway. This typically happens for [direct debit transactions](https://www.chargebee.com/docs/direct-debit-payments.html) or, in case of cards, refund transactions. Such transactions can take 2-7 days to complete, depending on the gateway and payment method.\n* `success` - The transaction is successful.\n* `voided` - The transaction got voided or authorization expired at gateway.\n* `failure` - Transaction failed. Refer the 'error_code' and 'error_text' fields to know the reason for failure\n* `timeout` - Transaction failed because of Gateway not accepting the connection.\n* `needs_attention` - Connection with Gateway got terminated abruptly. So, status of this transaction needs to be resolved manually\n* `late_failure` - This status indicates that late failure has been recorded for the transaction that has encountered success state in the previous stage.\n",
          ),
          'not_in?': type(
            "'in_progress' | 'success' | 'voided' | 'failure' | 'timeout' | 'needs_attention' | 'late_failure'",
          ).describe(
            "* `in_progress` - Transaction is being processed by the gateway. This typically happens for [direct debit transactions](https://www.chargebee.com/docs/direct-debit-payments.html) or, in case of cards, refund transactions. Such transactions can take 2-7 days to complete, depending on the gateway and payment method.\n* `success` - The transaction is successful.\n* `voided` - The transaction got voided or authorization expired at gateway.\n* `failure` - Transaction failed. Refer the 'error_code' and 'error_text' fields to know the reason for failure\n* `timeout` - Transaction failed because of Gateway not accepting the connection.\n* `needs_attention` - Connection with Gateway got terminated abruptly. So, status of this transaction needs to be resolved manually\n* `late_failure` - This status indicates that late failure has been recorded for the transaction that has encountered success state in the previous stage.\n",
          ),
        }),
        'updated_at?': type({
          'after?': type('string').and(/^\d{10}$/),
          'before?': type('string').and(/^\d{10}$/),
          'on?': type('string').and(/^\d{10}$/),
          'between?': type('string').and(/^\[\d{10},\d{10}\]$/),
        }),
        'sort_by?': type({
          'asc?': "'date' | 'updated_at'",
          'desc?': "'date' | 'updated_at'",
          '+': 'delete',
        }),
      }),
    ),
    validator(
      'header',
      type({
        'chargebee-request-origin-device?': type('string').describe(
          'The device from which the customer has made the request',
        ),
        'chargebee-request-origin-user?': type('string.email').describe(
          'The email address of your customer/user. Use this when the email address has only ASCII characters.',
        ),
        'chargebee-request-origin-user-encoded?': type('string.email').describe(
          'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
        ),
        'chargebee-request-origin-ip?': type('string')
          .and(
            /^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\-]*[a-fA-F0-9])\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$/,
          )
          .describe('The IP address of the customer where the request originated'),
        'chargebee-business-entity-id?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transactions/:transaction-id/reconcile',
    describeRoute({
      tags: ['transactions'],
      summary: 'Reconcile transaction',
      description:
        'Update selected attributes of the transaction resource: `status`, `id_at_gateway`, and `customer_id`. Use this API for reconciliation purposes where the status of a transaction is in [needs_attention](/docs/api/transactions/transaction-object#status) that can be updated to either [success](/docs/api/transactions/transaction-object#status) or [failure](/docs/api/transactions/transaction-object#status) status.\n',
      operationId: 'reconcile_transaction',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  transaction: TransactionSchema.describe(
                    'Resource object representing transaction\n',
                  ),
                }),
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
    validator('param', type({ 'transaction-id': 'string' })),
    validator(
      'header',
      type({
        'chargebee-request-origin-device?': type('string').describe(
          'The device from which the customer has made the request',
        ),
        'chargebee-request-origin-user?': type('string.email').describe(
          'The email address of your customer/user. Use this when the email address has only ASCII characters.',
        ),
        'chargebee-request-origin-user-encoded?': type('string.email').describe(
          'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
        ),
        'chargebee-request-origin-ip?': type('string')
          .and(
            /^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\-]*[a-fA-F0-9])\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$/,
          )
          .describe('The IP address of the customer where the request originated'),
        'chargebee-event-actions?': type("'all-disabled'").describe(
          'skip all actions to be done on the events',
        ),
        'chargebee-event-email?': type("'all-disabled'").describe('skip only emails'),
        'chargebee-event-webhook?': type("'all-disabled'").describe(' skip only webhooks'),
        'chargebee-business-entity-id?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          ),
      }),
    ),
    validator(
      'form',
      type({
        'id_at_gateway?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe(
            'The identifier with which this transaction is referred in gateway. The `id_at_gateway`\ncan only be updated when the transaction status is in [needs_attention](/docs/api/transactions/transaction-object#status).  \n**Note**:\n\n* It is mandatory to pass this parameter value for updating the transaction status from `needs_attention` to `success`. It is recommended to pass this value if available in the gateway.\n* An error occurs when the provided `id_at_gateway` value does not match the `id_at_gateway` value stored against the transaction in Chargebee.\n',
          ),
        'customer_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Unique identifier of the customer for which this transaction is made. This is needed only when the transaction is successful but not associated with any customer.  \n**Note**:\n\nAn error occurs when the provided `customer_id`\nvalue does not match the `customer_id`\nvalue stored against the transaction in Chargebee.\n',
          ),
        'status?': type("'success' | 'failure'").describe(
          'The status of this transaction. The status can only be updated when the transaction status is in [needs_attention](/docs/api/transactions/transaction-object#status)\nstate.\n\n* failure -\n  When the transaction is in failure status.  \n  **Note**:\n\n  When the transaction is updated to [failure](/docs/api/transactions/transaction-object#status) status and the invoice is associated with the transaction,\n\n  * the invoice will be moved to the [payment_due](/docs/api/invoices/invoice-object#status) status if the [dunning](https://www.chargebee.com/docs/payments/2.0/dunning-v2.html) is configured.\n  * the invoice will be moved to the [not_paid](/docs/api/invoices/invoice-object#status) status if the [dunning](https://www.chargebee.com/docs/payments/2.0/dunning-v2.html) is not configured.\n* success -\n  When the transaction is successful.  \n  **Note**:\n\n  When the transaction is updated to [success](/docs/api/transactions/transaction-object#status)\n  status, - and the invoice is associated with the transaction, the transaction [amount](/docs/api/transactions/transaction-object#amount) will be applied to the invoice.\n\n  * and no invoice is associated but the customer is associated with the transaction, [customer_excess_payments](/docs/api/customers/customer-object#excess_payments) will be updated.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transactions/:transaction-id',
    describeRoute({
      tags: ['transactions'],
      summary: 'Retrieve a transaction',
      description: 'Retrieve a transaction identified by its unique id.\n',
      operationId: 'retrieve_a_transaction',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  transaction: TransactionSchema.describe(
                    'Resource object representing transaction\n',
                  ),
                }),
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
    validator('param', type({ 'transaction-id': 'string' })),
    validator(
      'header',
      type({
        'chargebee-request-origin-device?': type('string').describe(
          'The device from which the customer has made the request',
        ),
        'chargebee-request-origin-user?': type('string.email').describe(
          'The email address of your customer/user. Use this when the email address has only ASCII characters.',
        ),
        'chargebee-request-origin-user-encoded?': type('string.email').describe(
          'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
        ),
        'chargebee-request-origin-ip?': type('string')
          .and(
            /^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\-]*[a-fA-F0-9])\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$/,
          )
          .describe('The IP address of the customer where the request originated'),
        'chargebee-business-entity-id?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transactions/:transaction-id/refund',
    describeRoute({
      tags: ['transactions'],
      summary: 'Refund a payment',
      description:
        'Refunds an online payment. Applicable only for `transaction`s of [type](/docs/api/transactions/transaction-object#type) = `payment`. You can only refund a `transaction` whose [status](/docs/api/transactions/transaction-object#status) is `success`.  \n* Not supported for ach_credit, sepa_credit, cash, check, bank_transfer, other.\n* Contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support) to enable this endpoint.\n',
      operationId: 'refund_a_payment',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  transaction: TransactionSchema.describe(
                    'Resource object representing transaction\n',
                  ),
                }),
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
    validator('param', type({ 'transaction-id': 'string' })),
    validator(
      'header',
      type({
        'chargebee-request-origin-device?': type('string').describe(
          'The device from which the customer has made the request',
        ),
        'chargebee-request-origin-user?': type('string.email').describe(
          'The email address of your customer/user. Use this when the email address has only ASCII characters.',
        ),
        'chargebee-request-origin-user-encoded?': type('string.email').describe(
          'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
        ),
        'chargebee-request-origin-ip?': type('string')
          .and(
            /^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\-]*[a-fA-F0-9])\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$/,
          )
          .describe('The IP address of the customer where the request originated'),
        'chargebee-event-actions?': type("'all-disabled'").describe(
          'skip all actions to be done on the events',
        ),
        'chargebee-event-email?': type("'all-disabled'").describe('skip only emails'),
        'chargebee-event-webhook?': type("'all-disabled'").describe(' skip only webhooks'),
        'chargebee-business-entity-id?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          ),
      }),
    ),
    validator(
      'form',
      type({
        'amount?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe(
            'The amount to be refunded. Must not exceed [amount_unused](/docs/api/transactions/transaction-object#amount_unused).\nIf not passed then all of [amount_unused](/docs/api/transactions/transaction-object#amount_unused)\nis refunded.\n',
          ),
        'comment?': type('string')
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
          .describe('Remarks, if any, on the refund.\n'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transactions/:transaction-id/record_refund',
    describeRoute({
      tags: ['transactions'],
      summary: 'Record an offline refund',
      description:
        'Records a refund made offline. Applicable only for `transaction`s of [type](/docs/api/transactions/transaction-object#type) = `payment`.\n',
      operationId: 'record_an_offline_refund',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  transaction: TransactionSchema.describe(
                    'Resource object representing transaction\n',
                  ),
                }),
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
    validator('param', type({ 'transaction-id': 'string' })),
    validator(
      'header',
      type({
        'chargebee-request-origin-device?': type('string').describe(
          'The device from which the customer has made the request',
        ),
        'chargebee-request-origin-user?': type('string.email').describe(
          'The email address of your customer/user. Use this when the email address has only ASCII characters.',
        ),
        'chargebee-request-origin-user-encoded?': type('string.email').describe(
          'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
        ),
        'chargebee-request-origin-ip?': type('string')
          .and(
            /^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\-]*[a-fA-F0-9])\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$/,
          )
          .describe('The IP address of the customer where the request originated'),
        'chargebee-event-actions?': type("'all-disabled'").describe(
          'skip all actions to be done on the events',
        ),
        'chargebee-event-email?': type("'all-disabled'").describe('skip only emails'),
        'chargebee-event-webhook?': type("'all-disabled'").describe(' skip only webhooks'),
        'chargebee-business-entity-id?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          ),
      }),
    ),
    validator(
      'form',
      type({
        'amount?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe(
            'The amount to be recorded as refunded. Must not exceed [amount_unused](/docs/api/transactions/transaction-object#amount_unused).\nIf not passed then all of [amount_unused](/docs/api/transactions/transaction-object#amount_unused)\nis recorded as refunded.\n',
          ),
        payment_method: type(
          "'cash' | 'check' | 'chargeback' | 'bank_transfer' | 'other' | 'custom'",
        ).describe(
          'The payment method used to make the refund.\n\n* check - Check\n* cash - Cash\n* custom - Custom\n* chargeback -\n  Only applicable for a transaction of [type](/docs/api/transactions/transaction-object#type)\n  = `refund`.\n  This value is set by Chargebee when an automated [chargeback](https://www.chargebee.com/docs/chargeback.html#chargeback-process)\n  occurs. You can also set this explicitly when [recording a refund](/docs/api/transactions/record-an-offline-refund)\n  .\n* other - Payment Methods other than the above types\n* bank_transfer - Bank Transfer\n',
        ),
        date: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('The date when the refund was made.\n'),
        'reference_number?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe(
            'The reference number for this transaction. For example, the check number when `payment_method`\n= `check`\n.\n',
          ),
        'custom_payment_method_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Identifier of the custom payment method of this transaction.\n'),
        'comment?': type('string')
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
          .describe('Remarks, if any, on the refund.\n'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transactions/:transaction-id/void',
    describeRoute({
      tags: ['transactions'],
      summary: 'Void an authorization transaction',
      description:
        "This API voids the specific authorization transaction in order to release the blocked funds from the customer's card. Voiding an already captured or voided transaction is not possible.\n",
      operationId: 'void_an_authorization_transaction',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  transaction: TransactionSchema.describe(
                    'Resource object representing transaction\n',
                  ),
                }),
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
    validator('param', type({ 'transaction-id': 'string' })),
    validator(
      'header',
      type({
        'chargebee-request-origin-device?': type('string').describe(
          'The device from which the customer has made the request',
        ),
        'chargebee-request-origin-user?': type('string.email').describe(
          'The email address of your customer/user. Use this when the email address has only ASCII characters.',
        ),
        'chargebee-request-origin-user-encoded?': type('string.email').describe(
          'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
        ),
        'chargebee-request-origin-ip?': type('string')
          .and(
            /^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\-]*[a-fA-F0-9])\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$/,
          )
          .describe('The IP address of the customer where the request originated'),
        'chargebee-event-actions?': type("'all-disabled'").describe(
          'skip all actions to be done on the events',
        ),
        'chargebee-event-email?': type("'all-disabled'").describe('skip only emails'),
        'chargebee-event-webhook?': type("'all-disabled'").describe(' skip only webhooks'),
        'chargebee-business-entity-id?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transactions/create_authorization',
    describeRoute({
      tags: ['transactions'],
      summary: 'Create an authorization payment',
      description:
        "Authorizes a specific amount in customer's Credit card, which can be collected within a span of time. Read more on authorization and capture [here](https://www.chargebee.com/docs/payments/2.0/payment-gateways-and-configuration/stripe#auth-and-capture).  \n* Supported only for Card payments.\n* Currently supported only for **Stripe**.\n",
      operationId: 'create_an_authorization_payment',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  transaction: TransactionSchema.describe(
                    'Resource object representing transaction\n',
                  ),
                }),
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
      type({
        'chargebee-request-origin-device?': type('string').describe(
          'The device from which the customer has made the request',
        ),
        'chargebee-request-origin-user?': type('string.email').describe(
          'The email address of your customer/user. Use this when the email address has only ASCII characters.',
        ),
        'chargebee-request-origin-user-encoded?': type('string.email').describe(
          'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
        ),
        'chargebee-request-origin-ip?': type('string')
          .and(
            /^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\-]*[a-fA-F0-9])\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$/,
          )
          .describe('The IP address of the customer where the request originated'),
        'chargebee-event-actions?': type("'all-disabled'").describe(
          'skip all actions to be done on the events',
        ),
        'chargebee-event-email?': type("'all-disabled'").describe('skip only emails'),
        'chargebee-event-webhook?': type("'all-disabled'").describe(' skip only webhooks'),
        'chargebee-business-entity-id?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          ),
      }),
    ),
    validator(
      'form',
      type({
        customer_id: type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Identifier of the customer.\n'),
        'payment_source_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
          .describe('Payment source to be used for authorizing the transaction.\n'),
        'currency_code?': type('string')
          .narrow((data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'))
          .describe('The currency code (ISO 4217 format) of the transaction amount.\n'),
        amount: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('The amount to be blocked.\n'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transactions/:transaction-id/delete_offline_transaction',
    describeRoute({
      tags: ['transactions'],
      summary: 'Delete an offline transaction',
      description:
        'This API deletes an offline transaction. However, to delete an offline transaction all payment allocations associated with the transaction must be removed.\n',
      operationId: 'delete_an_offline_transaction',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  transaction: TransactionSchema.describe(
                    'Resource object representing transaction\n',
                  ),
                }),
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
    validator('param', type({ 'transaction-id': 'string' })),
    validator(
      'header',
      type({
        'chargebee-request-origin-device?': type('string').describe(
          'The device from which the customer has made the request',
        ),
        'chargebee-request-origin-user?': type('string.email').describe(
          'The email address of your customer/user. Use this when the email address has only ASCII characters.',
        ),
        'chargebee-request-origin-user-encoded?': type('string.email').describe(
          'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
        ),
        'chargebee-request-origin-ip?': type('string')
          .and(
            /^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\-]*[a-fA-F0-9])\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$/,
          )
          .describe('The IP address of the customer where the request originated'),
        'chargebee-event-actions?': type("'all-disabled'").describe(
          'skip all actions to be done on the events',
        ),
        'chargebee-event-email?': type("'all-disabled'").describe('skip only emails'),
        'chargebee-event-webhook?': type("'all-disabled'").describe(' skip only webhooks'),
        'chargebee-business-entity-id?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          ),
      }),
    ),
    validator(
      'form',
      type({
        'comment?': type('string')
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
          .describe(
            'An internal [comment](/docs/api/comments)\nto be added for this operation, to the invoice. This comment is displayed on the Chargebee UI. It is not displayed on any customer-facing [Hosted Page](/docs/api/hosted_pages)\nor any document such as the [Invoice PDF](/docs/api/invoices/retrieve-invoice-as-pdf)\n.\n',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
