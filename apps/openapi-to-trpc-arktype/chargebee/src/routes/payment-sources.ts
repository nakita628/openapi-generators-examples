import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CustomerSchema,
  GatewayPaymentMethodTokenSchema,
  PaymentSourceSchema,
  ThirdPartyPaymentMethodSchema,
} from '../components'

const t = initTRPC.create()

export const paymentSourcesRouter = t.router({
  postPaymentSourcesCreateUsingPermanentToken: t.procedure
    .output(
      type({
        customer: CustomerSchema.describe('Resource object representing customer\n'),
        payment_source: PaymentSourceSchema.describe(
          'Resource object representing payment_source\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentSourcesCustPaymentSourceIdDelete: t.procedure
    .input(type({ 'cust-payment-source-id': 'string' }))
    .output(
      type({
        customer: CustomerSchema.describe('Resource object representing customer\n'),
        payment_source: PaymentSourceSchema.describe(
          'Resource object representing payment_source\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentSourcesCreateCard: t.procedure
    .output(
      type({
        customer: CustomerSchema.describe('Resource object representing customer\n'),
        payment_source: PaymentSourceSchema.describe(
          'Resource object representing payment_source\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentSourcesCustPaymentSourceIdGatewayPaymentMethodTokens: t.procedure
    .input(
      type({
        'cust-payment-source-id': 'string',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'offset?': type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
        'include_deleted?': 'boolean',
      }),
    )
    .output(
      type({
        list: type(
          type({
            gateway_payment_method_token: GatewayPaymentMethodTokenSchema.describe(
              'Resource object representing gateway_payment_method_token',
            ),
          }),
        ).array(),
        'next_offset?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentSourcesCustPaymentSourceIdVerifyBankAccount: t.procedure
    .input(type({ 'cust-payment-source-id': 'string' }))
    .output(
      type({
        payment_source: PaymentSourceSchema.describe(
          'Resource object representing payment_source\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentSources: t.procedure
    .input(
      type({
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'offset?': type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
        'subscription_id?': type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
        'include_deleted?': 'boolean',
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
          'in?': type('string').and(/^\[(.*)(,.*)*\]$/),
          'not_in?': type('string').and(/^\[(.*)(,.*)*\]$/),
        }),
        'type?': type({
          'is?': type
            .enumerated(
              'card',
              'paypal_express_checkout',
              'amazon_payments',
              'direct_debit',
              'generic',
              'alipay',
              'unionpay',
              'apple_pay',
              'wechat_pay',
              'ideal',
              'google_pay',
              'sofort',
              'bancontact',
              'giropay',
              'dotpay',
              'upi',
              'netbanking_emandates',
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
            )
            .describe(
              "* `card` - Card based payment including credit cards and debit cards. Details about the card can be obtained from the card resource.\n* `paypal_express_checkout` - Payments made via PayPal Express Checkout.\n* `amazon_payments` - Payments made via Amazon Payments.\n* `direct_debit` - Represents bank account for which the direct debit or ACH agreement/mandate is created.\n* `generic` - Payments made via Generic Payment Method.\n* `alipay` - Payments made via Alipay\n* `unionpay` - Payments made via UnionPay.\n* `apple_pay` - Payments made via Apple Pay.\n* `wechat_pay` - Payments made via WeChat Pay\n* `ideal` - Payments made via iDEAL.\n* `google_pay` - Payments made via Google Pay.\n* `sofort` - Payments made via Sofort.\n* `bancontact` - Payments made via Bancontact Card.\n* `giropay` - Payments made via giropay.\n* `dotpay` - Payments made via Dotpay.\n* `upi` - UPI Payments.\n* `netbanking_emandates` - Netbanking (eMandates) Payments.\n* `venmo` - Payments made via Venmo\n* `pay_to` - Payments made via PayTo\n* `faster_payments` - Payments made via Faster Payments\n* `sepa_instant_transfer` - Payments made via Sepa Instant Transfer\n* `automated_bank_transfer` - Represents virtual bank account using which the payment will be done.\n* `klarna_pay_now` - Payments made via Klarna Pay Now\n* `online_banking_poland` - Payments made via Online Banking Poland\n* `payconiq_by_bancontact` - Payments made via Payconiq by Bancontact\n* `electronic_payment_standard` - Payments made via Electronic Payment Standard.\n* `kbc_payment_button` - Payments made via KBC Payment Button.\n* `pay_by_bank` - Payments made via Pay By Bank.\n* `trustly` - Payments made via Trustly.\n* `stablecoin` - Payments made via Stablecoin\n* `kakao_pay` - Payments made via Kakao Pay\n* `naver_pay` - Payments made via Naver Pay\n* `revolut_pay` - Payments made via Revolut Pay\n* `cash_app_pay` - Payments made via Cash App Pay\n* `twint` - Payments made via Twint\n* `go_pay` - Payments made via Go Pay\n* `grab_pay` - Payments made via Grab Pay\n* `pay_co` - Payments made via Pay Co\n* `after_pay` - Payments made via After pay\n* `swish` - Payments made via Swish\n* `payme` - Payments made via PayMe\n* `pix` - Payments made via Pix\n* `klarna` - Payments made via Klarna\n* `alipay_hk` - Payments made via Alipay HK\n* `paypay` - Payments made via PayPay\n* `gcash` - Payments made via GCash\n* `south_korean_cards` - Payments made via South Korean Cards\n* `paynow` - Payments made via PayNow\n* `bizum` - Payments made via Bizum\n* `promptpay` - Payments made via PromptPay\n* `dana` - Payments made via Dana\n* `touch_n_go` - Payments made via Touch 'n Go\n* `tamara` - Payments made via Tamara\n* `qpay` - Payments made via Qpay\n* `ovo` - Payments made via OVO.\n* `momo` - Payments made via MoMo.\n* `mercado_pago` - Payments made via Mercado Pago.\n* `nequi` - Payments made via Nequi.\n* `nupay` - Payments made via NuPay.\n* `picpay` - Payments made via PicPay.\n* `thai_qr` - Payments made via Thai QR.\n* `blik` - Payments made via BLIK.\n* `fpx` - Payments made via FPX.\n* `wero` - Payments made via Wero.\n* `p24` - Payments made via Przelewy24 (P24).\n* `affirm_pay` - Payments made via Affirm Pay.\n* `rakuten_pay` - Payments made via Rakuten Pay.\n",
            ),
          'is_not?': type
            .enumerated(
              'card',
              'paypal_express_checkout',
              'amazon_payments',
              'direct_debit',
              'generic',
              'alipay',
              'unionpay',
              'apple_pay',
              'wechat_pay',
              'ideal',
              'google_pay',
              'sofort',
              'bancontact',
              'giropay',
              'dotpay',
              'upi',
              'netbanking_emandates',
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
            )
            .describe(
              "* `card` - Card based payment including credit cards and debit cards. Details about the card can be obtained from the card resource.\n* `paypal_express_checkout` - Payments made via PayPal Express Checkout.\n* `amazon_payments` - Payments made via Amazon Payments.\n* `direct_debit` - Represents bank account for which the direct debit or ACH agreement/mandate is created.\n* `generic` - Payments made via Generic Payment Method.\n* `alipay` - Payments made via Alipay\n* `unionpay` - Payments made via UnionPay.\n* `apple_pay` - Payments made via Apple Pay.\n* `wechat_pay` - Payments made via WeChat Pay\n* `ideal` - Payments made via iDEAL.\n* `google_pay` - Payments made via Google Pay.\n* `sofort` - Payments made via Sofort.\n* `bancontact` - Payments made via Bancontact Card.\n* `giropay` - Payments made via giropay.\n* `dotpay` - Payments made via Dotpay.\n* `upi` - UPI Payments.\n* `netbanking_emandates` - Netbanking (eMandates) Payments.\n* `venmo` - Payments made via Venmo\n* `pay_to` - Payments made via PayTo\n* `faster_payments` - Payments made via Faster Payments\n* `sepa_instant_transfer` - Payments made via Sepa Instant Transfer\n* `automated_bank_transfer` - Represents virtual bank account using which the payment will be done.\n* `klarna_pay_now` - Payments made via Klarna Pay Now\n* `online_banking_poland` - Payments made via Online Banking Poland\n* `payconiq_by_bancontact` - Payments made via Payconiq by Bancontact\n* `electronic_payment_standard` - Payments made via Electronic Payment Standard.\n* `kbc_payment_button` - Payments made via KBC Payment Button.\n* `pay_by_bank` - Payments made via Pay By Bank.\n* `trustly` - Payments made via Trustly.\n* `stablecoin` - Payments made via Stablecoin\n* `kakao_pay` - Payments made via Kakao Pay\n* `naver_pay` - Payments made via Naver Pay\n* `revolut_pay` - Payments made via Revolut Pay\n* `cash_app_pay` - Payments made via Cash App Pay\n* `twint` - Payments made via Twint\n* `go_pay` - Payments made via Go Pay\n* `grab_pay` - Payments made via Grab Pay\n* `pay_co` - Payments made via Pay Co\n* `after_pay` - Payments made via After pay\n* `swish` - Payments made via Swish\n* `payme` - Payments made via PayMe\n* `pix` - Payments made via Pix\n* `klarna` - Payments made via Klarna\n* `alipay_hk` - Payments made via Alipay HK\n* `paypay` - Payments made via PayPay\n* `gcash` - Payments made via GCash\n* `south_korean_cards` - Payments made via South Korean Cards\n* `paynow` - Payments made via PayNow\n* `bizum` - Payments made via Bizum\n* `promptpay` - Payments made via PromptPay\n* `dana` - Payments made via Dana\n* `touch_n_go` - Payments made via Touch 'n Go\n* `tamara` - Payments made via Tamara\n* `qpay` - Payments made via Qpay\n* `ovo` - Payments made via OVO.\n* `momo` - Payments made via MoMo.\n* `mercado_pago` - Payments made via Mercado Pago.\n* `nequi` - Payments made via Nequi.\n* `nupay` - Payments made via NuPay.\n* `picpay` - Payments made via PicPay.\n* `thai_qr` - Payments made via Thai QR.\n* `blik` - Payments made via BLIK.\n* `fpx` - Payments made via FPX.\n* `wero` - Payments made via Wero.\n* `p24` - Payments made via Przelewy24 (P24).\n* `affirm_pay` - Payments made via Affirm Pay.\n* `rakuten_pay` - Payments made via Rakuten Pay.\n",
            ),
          'in?': type
            .enumerated(
              'card',
              'paypal_express_checkout',
              'amazon_payments',
              'direct_debit',
              'generic',
              'alipay',
              'unionpay',
              'apple_pay',
              'wechat_pay',
              'ideal',
              'google_pay',
              'sofort',
              'bancontact',
              'giropay',
              'dotpay',
              'upi',
              'netbanking_emandates',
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
            )
            .describe(
              "* `card` - Card based payment including credit cards and debit cards. Details about the card can be obtained from the card resource.\n* `paypal_express_checkout` - Payments made via PayPal Express Checkout.\n* `amazon_payments` - Payments made via Amazon Payments.\n* `direct_debit` - Represents bank account for which the direct debit or ACH agreement/mandate is created.\n* `generic` - Payments made via Generic Payment Method.\n* `alipay` - Payments made via Alipay\n* `unionpay` - Payments made via UnionPay.\n* `apple_pay` - Payments made via Apple Pay.\n* `wechat_pay` - Payments made via WeChat Pay\n* `ideal` - Payments made via iDEAL.\n* `google_pay` - Payments made via Google Pay.\n* `sofort` - Payments made via Sofort.\n* `bancontact` - Payments made via Bancontact Card.\n* `giropay` - Payments made via giropay.\n* `dotpay` - Payments made via Dotpay.\n* `upi` - UPI Payments.\n* `netbanking_emandates` - Netbanking (eMandates) Payments.\n* `venmo` - Payments made via Venmo\n* `pay_to` - Payments made via PayTo\n* `faster_payments` - Payments made via Faster Payments\n* `sepa_instant_transfer` - Payments made via Sepa Instant Transfer\n* `automated_bank_transfer` - Represents virtual bank account using which the payment will be done.\n* `klarna_pay_now` - Payments made via Klarna Pay Now\n* `online_banking_poland` - Payments made via Online Banking Poland\n* `payconiq_by_bancontact` - Payments made via Payconiq by Bancontact\n* `electronic_payment_standard` - Payments made via Electronic Payment Standard.\n* `kbc_payment_button` - Payments made via KBC Payment Button.\n* `pay_by_bank` - Payments made via Pay By Bank.\n* `trustly` - Payments made via Trustly.\n* `stablecoin` - Payments made via Stablecoin\n* `kakao_pay` - Payments made via Kakao Pay\n* `naver_pay` - Payments made via Naver Pay\n* `revolut_pay` - Payments made via Revolut Pay\n* `cash_app_pay` - Payments made via Cash App Pay\n* `twint` - Payments made via Twint\n* `go_pay` - Payments made via Go Pay\n* `grab_pay` - Payments made via Grab Pay\n* `pay_co` - Payments made via Pay Co\n* `after_pay` - Payments made via After pay\n* `swish` - Payments made via Swish\n* `payme` - Payments made via PayMe\n* `pix` - Payments made via Pix\n* `klarna` - Payments made via Klarna\n* `alipay_hk` - Payments made via Alipay HK\n* `paypay` - Payments made via PayPay\n* `gcash` - Payments made via GCash\n* `south_korean_cards` - Payments made via South Korean Cards\n* `paynow` - Payments made via PayNow\n* `bizum` - Payments made via Bizum\n* `promptpay` - Payments made via PromptPay\n* `dana` - Payments made via Dana\n* `touch_n_go` - Payments made via Touch 'n Go\n* `tamara` - Payments made via Tamara\n* `qpay` - Payments made via Qpay\n* `ovo` - Payments made via OVO.\n* `momo` - Payments made via MoMo.\n* `mercado_pago` - Payments made via Mercado Pago.\n* `nequi` - Payments made via Nequi.\n* `nupay` - Payments made via NuPay.\n* `picpay` - Payments made via PicPay.\n* `thai_qr` - Payments made via Thai QR.\n* `blik` - Payments made via BLIK.\n* `fpx` - Payments made via FPX.\n* `wero` - Payments made via Wero.\n* `p24` - Payments made via Przelewy24 (P24).\n* `affirm_pay` - Payments made via Affirm Pay.\n* `rakuten_pay` - Payments made via Rakuten Pay.\n",
            ),
          'not_in?': type
            .enumerated(
              'card',
              'paypal_express_checkout',
              'amazon_payments',
              'direct_debit',
              'generic',
              'alipay',
              'unionpay',
              'apple_pay',
              'wechat_pay',
              'ideal',
              'google_pay',
              'sofort',
              'bancontact',
              'giropay',
              'dotpay',
              'upi',
              'netbanking_emandates',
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
            )
            .describe(
              "* `card` - Card based payment including credit cards and debit cards. Details about the card can be obtained from the card resource.\n* `paypal_express_checkout` - Payments made via PayPal Express Checkout.\n* `amazon_payments` - Payments made via Amazon Payments.\n* `direct_debit` - Represents bank account for which the direct debit or ACH agreement/mandate is created.\n* `generic` - Payments made via Generic Payment Method.\n* `alipay` - Payments made via Alipay\n* `unionpay` - Payments made via UnionPay.\n* `apple_pay` - Payments made via Apple Pay.\n* `wechat_pay` - Payments made via WeChat Pay\n* `ideal` - Payments made via iDEAL.\n* `google_pay` - Payments made via Google Pay.\n* `sofort` - Payments made via Sofort.\n* `bancontact` - Payments made via Bancontact Card.\n* `giropay` - Payments made via giropay.\n* `dotpay` - Payments made via Dotpay.\n* `upi` - UPI Payments.\n* `netbanking_emandates` - Netbanking (eMandates) Payments.\n* `venmo` - Payments made via Venmo\n* `pay_to` - Payments made via PayTo\n* `faster_payments` - Payments made via Faster Payments\n* `sepa_instant_transfer` - Payments made via Sepa Instant Transfer\n* `automated_bank_transfer` - Represents virtual bank account using which the payment will be done.\n* `klarna_pay_now` - Payments made via Klarna Pay Now\n* `online_banking_poland` - Payments made via Online Banking Poland\n* `payconiq_by_bancontact` - Payments made via Payconiq by Bancontact\n* `electronic_payment_standard` - Payments made via Electronic Payment Standard.\n* `kbc_payment_button` - Payments made via KBC Payment Button.\n* `pay_by_bank` - Payments made via Pay By Bank.\n* `trustly` - Payments made via Trustly.\n* `stablecoin` - Payments made via Stablecoin\n* `kakao_pay` - Payments made via Kakao Pay\n* `naver_pay` - Payments made via Naver Pay\n* `revolut_pay` - Payments made via Revolut Pay\n* `cash_app_pay` - Payments made via Cash App Pay\n* `twint` - Payments made via Twint\n* `go_pay` - Payments made via Go Pay\n* `grab_pay` - Payments made via Grab Pay\n* `pay_co` - Payments made via Pay Co\n* `after_pay` - Payments made via After pay\n* `swish` - Payments made via Swish\n* `payme` - Payments made via PayMe\n* `pix` - Payments made via Pix\n* `klarna` - Payments made via Klarna\n* `alipay_hk` - Payments made via Alipay HK\n* `paypay` - Payments made via PayPay\n* `gcash` - Payments made via GCash\n* `south_korean_cards` - Payments made via South Korean Cards\n* `paynow` - Payments made via PayNow\n* `bizum` - Payments made via Bizum\n* `promptpay` - Payments made via PromptPay\n* `dana` - Payments made via Dana\n* `touch_n_go` - Payments made via Touch 'n Go\n* `tamara` - Payments made via Tamara\n* `qpay` - Payments made via Qpay\n* `ovo` - Payments made via OVO.\n* `momo` - Payments made via MoMo.\n* `mercado_pago` - Payments made via Mercado Pago.\n* `nequi` - Payments made via Nequi.\n* `nupay` - Payments made via NuPay.\n* `picpay` - Payments made via PicPay.\n* `thai_qr` - Payments made via Thai QR.\n* `blik` - Payments made via BLIK.\n* `fpx` - Payments made via FPX.\n* `wero` - Payments made via Wero.\n* `p24` - Payments made via Przelewy24 (P24).\n* `affirm_pay` - Payments made via Affirm Pay.\n* `rakuten_pay` - Payments made via Rakuten Pay.\n",
            ),
        }),
        'status?': type({
          'is?': type(
            "'valid' | 'expiring' | 'expired' | 'invalid' | 'pending_verification'",
          ).describe(
            "* `valid` - A payment source that is valid and active.\n* `expiring` - A payment source that is expiring (like card's status based on its expiry date).\n* `expired` - A payment source that has expired\n* `invalid` - The billing agreement cannot be used. It might become valid again either automatically or due to  customer action.\n* `pending_verification` - The payment source needs to be verified",
          ),
          'is_not?': type(
            "'valid' | 'expiring' | 'expired' | 'invalid' | 'pending_verification'",
          ).describe(
            "* `valid` - A payment source that is valid and active.\n* `expiring` - A payment source that is expiring (like card's status based on its expiry date).\n* `expired` - A payment source that has expired\n* `invalid` - The billing agreement cannot be used. It might become valid again either automatically or due to  customer action.\n* `pending_verification` - The payment source needs to be verified",
          ),
          'in?': type(
            "'valid' | 'expiring' | 'expired' | 'invalid' | 'pending_verification'",
          ).describe(
            "* `valid` - A payment source that is valid and active.\n* `expiring` - A payment source that is expiring (like card's status based on its expiry date).\n* `expired` - A payment source that has expired\n* `invalid` - The billing agreement cannot be used. It might become valid again either automatically or due to  customer action.\n* `pending_verification` - The payment source needs to be verified",
          ),
          'not_in?': type(
            "'valid' | 'expiring' | 'expired' | 'invalid' | 'pending_verification'",
          ).describe(
            "* `valid` - A payment source that is valid and active.\n* `expiring` - A payment source that is expiring (like card's status based on its expiry date).\n* `expired` - A payment source that has expired\n* `invalid` - The billing agreement cannot be used. It might become valid again either automatically or due to  customer action.\n* `pending_verification` - The payment source needs to be verified",
          ),
        }),
        'updated_at?': type({
          'after?': type('string').and(/^\d{10}$/),
          'before?': type('string').and(/^\d{10}$/),
          'on?': type('string').and(/^\d{10}$/),
          'between?': type('string').and(/^\[\d{10},\d{10}\]$/),
        }),
        'created_at?': type({
          'after?': type('string').and(/^\d{10}$/),
          'before?': type('string').and(/^\d{10}$/),
          'on?': type('string').and(/^\d{10}$/),
          'between?': type('string').and(/^\[\d{10},\d{10}\]$/),
        }),
        'sort_by?': type({
          'asc?': "'created_at' | 'updated_at'",
          'desc?': "'created_at' | 'updated_at'",
          '+': 'delete',
        }),
      }),
    )
    .output(
      type({
        list: type(
          type({
            payment_source: PaymentSourceSchema.describe(
              'Resource object representing payment_source',
            ),
          }),
        ).array(),
        'next_offset?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentSourcesCustPaymentSourceIdExportPaymentSource: t.procedure
    .input(type({ 'cust-payment-source-id': 'string' }))
    .output(
      type({
        third_party_payment_method: ThirdPartyPaymentMethodSchema.describe(
          'Resource object representing third_party_payment_method\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentSourcesCreateUsingPaymentIntent: t.procedure
    .output(
      type({
        customer: CustomerSchema.describe('Resource object representing customer\n'),
        payment_source: PaymentSourceSchema.describe(
          'Resource object representing payment_source\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentSourcesCustPaymentSourceId: t.procedure
    .input(type({ 'cust-payment-source-id': 'string' }))
    .output(
      type({
        payment_source: PaymentSourceSchema.describe(
          'Resource object representing payment_source\n',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentSourcesCreateVoucherPaymentSource: t.procedure
    .output(
      type({
        customer: CustomerSchema.describe('Resource object representing customer\n'),
        payment_source: PaymentSourceSchema.describe(
          'Resource object representing payment_source\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentSourcesCreateUsingTempToken: t.procedure
    .output(
      type({
        customer: CustomerSchema.describe('Resource object representing customer\n'),
        payment_source: PaymentSourceSchema.describe(
          'Resource object representing payment_source\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentSourcesCustPaymentSourceIdUpdateCard: t.procedure
    .input(type({ 'cust-payment-source-id': 'string' }))
    .output(
      type({
        customer: CustomerSchema.describe('Resource object representing customer\n'),
        payment_source: PaymentSourceSchema.describe(
          'Resource object representing payment_source\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentSourcesCustPaymentSourceIdSwitchGatewayAccount: t.procedure
    .input(type({ 'cust-payment-source-id': 'string' }))
    .output(
      type({
        customer: CustomerSchema.describe('Resource object representing customer\n'),
        payment_source: PaymentSourceSchema.describe(
          'Resource object representing payment_source\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentSourcesCreateUsingToken: t.procedure
    .output(
      type({
        customer: CustomerSchema.describe('Resource object representing customer\n'),
        payment_source: PaymentSourceSchema.describe(
          'Resource object representing payment_source\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentSourcesCustPaymentSourceIdDeleteLocal: t.procedure
    .input(type({ 'cust-payment-source-id': 'string' }))
    .output(
      type({
        customer: CustomerSchema.describe('Resource object representing customer\n'),
        payment_source: PaymentSourceSchema.describe(
          'Resource object representing payment_source\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentSourcesCreateBankAccount: t.procedure
    .output(
      type({
        customer: CustomerSchema.describe('Resource object representing customer\n'),
        payment_source: PaymentSourceSchema.describe(
          'Resource object representing payment_source\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentSourcesCustPaymentSourceIdUpdateBankAccount: t.procedure
    .input(type({ 'cust-payment-source-id': 'string' }))
    .output(
      type({
        customer: CustomerSchema.describe('Resource object representing customer\n'),
        payment_source: PaymentSourceSchema.describe(
          'Resource object representing payment_source\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
