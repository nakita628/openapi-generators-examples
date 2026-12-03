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
  GiftSchema,
  InvoiceSchema,
  SubscriptionSchema,
} from '../components'

export const giftsHandler = new Hono()
  .post(
    '/gifts/create_for_items',
    describeRoute({
      tags: ['gifts'],
      summary: 'Create a gift subscription for items',
      description:
        'Create a gift subscription with items like plans, addons, or charges and gift it to an existing customer.\n',
      operationId: 'create_a_gift_subscription_for_items',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    gift: v.pipe(GiftSchema, v.description('Resource object representing gift\n')),
                    subscription: v.pipe(
                      SubscriptionSchema,
                      v.description('Resource object representing subscription\n'),
                    ),
                    invoice: v.optional(
                      v.pipe(
                        InvoiceSchema,
                        v.description('Resource object representing invoice\n'),
                      ),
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
          scheduled_at: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description(
                'Indicates the date on which the gift notification is sent to the receiver. If not passed, the receiver is notified immediately.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          auto_claim: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description(
              'When `true`\n, the claim happens automatically. When not passed, the default value in the site settings is used.\n',
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
          no_expiry: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description(
                'When `true`\n, indicates that the gift does not expire. Do not pass or pass as `false`\nwhen `auto_claim`\nis set.\n.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          claim_expiry_date: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description(
                'The date until which the gift can be claimed. Must be set to a value after `scheduled_at`.\nIf the gift is not claimed within `claim_expiry_date`\n, it will expire and the subscription will move to `cancelled`\nstate. When not passed, the value specified in the site settings will be used.\nPass as `NULL`\nor do not pass when `auto_claim`\nor `no_expiry`\nare set.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          coupon_ids: v.optional(
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(100)),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
              ),
              v.description(
                'List of coupons to be applied to this subscription. You can provide coupon ids or coupon codes.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          meta_data: v.optional(
            v.pipe(
              v.any(),
              v.description(
                'A [collection of key-value pairs](/docs/api/advanced-features) that provides extra information about the subscription.  \n**Constraints**\n\n* Character limit: 65,535.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          gifter: v.optional(
            v.pipe(
              v.object({
                customer_id: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(50)),
                  v.description('Gifter customer id.\n'),
                  v.metadata({ examples: [null], deprecated: false }),
                ),
                signature: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(50)),
                  v.description('Gifter sign-off name\n'),
                  v.metadata({ examples: [null], deprecated: false }),
                ),
                note: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(500)),
                    v.description('Personalized message for the gift.\n'),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
                payment_src_id: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(40)),
                    v.description('Identifier of the payment source\n'),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
              }),
              v.description('Parameters for gifter\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          gift_receiver: v.optional(
            v.pipe(
              v.object({
                customer_id: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(50)),
                  v.description('Receiver customer id.\n'),
                  v.metadata({ examples: [null], deprecated: false }),
                ),
                first_name: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(150)),
                  v.description('First name of the receiver as given by the gifter.\n'),
                  v.metadata({ examples: [null], deprecated: false }),
                ),
                last_name: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(150)),
                  v.description('Last name of the receiver as given by the gifter,\n'),
                  v.metadata({ examples: [null], deprecated: false }),
                ),
                email: v.pipe(
                  v.pipe(v.string(), v.email(), v.maxCodePoints(70)),
                  v.description(
                    'Email of the receiver. All gift related emails are sent to this email.\n',
                  ),
                  v.metadata({ examples: [null], deprecated: false }),
                ),
              }),
              v.description('Parameters for gift_receiver\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          payment_intent: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(150)),
                    v.description(
                      "Identifier for PaymentIntent generated by Chargebee.js. Applicable only when you are using Chargebee.js for completing the 3DS flow. The PaymentIntent should be in 'authorized' state while passing it here. You need not pass other PaymentIntent parameters if this is passed.\n",
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  gateway_account_id: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(50)),
                    v.description('The gateway account used for performing the 3DS flow.\n'),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  gw_token: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(65000)),
                    v.description(
                      'Identifier for 3DS transaction/verification object at the gateway. Can be passed only after successfully completing the 3DS flow. Refer [3DS implementation in Chargebee](/docs/api/3ds_card_payments)\nto find out the gateway-specific gw_token format. Applicable when you are using gateway APIs directly for completing the 3DS flow.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  payment_method_type: v.pipe(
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
                    v.description(
                      "The list of payment method types (For example, card, ideal, sofort, bancontact, etc.) this Payment Intent is allowed to use. If payment method type is empty, Card is taken as the default type for all gateways except Razorpay.\n\n* card - card\n* twint - Payments made via Twint\n* swish - Payments made via Swish\n* dotpay - dotpay\n* faster_payments - Faster Payments\n* upi - upi\n* kbc_payment_button - KBC Payment Button\n* klarna - Payments made via Klarna.\n* payme - Payments made via PayMe\n* thai_qr - Payments made via Thai QR.\n* go_pay - Payments made via GoPay\n* google_pay - google_pay\n* trustly - Trustly\n* naver_pay - Payments made via Naver Pay.\n* stablecoin - Payments made via Stablecoin.\n* paypal_express_checkout - paypal_express_checkout\n* pix - Pix\n* venmo - Venmo\n* klarna_pay_now - Klarna Pay Now\n* alipay - Payments made via Alipay.\n* tamara - Payments made via Tamara.\n* ideal - ideal\n* picpay - Payments made via PicPay.\n* pay_to - PayTo\n* ovo - Payments made via OVO.\n* boleto - boleto\n* pay_co - Payments made via PayCo\n* wechat_pay - Payments made via WeChat Pay.\n* cash_app_pay - Payments made via Cash App Pay.\n* rakuten_pay - Payments made via Rakuten Pay.\n* alipay_hk - Payments made via Alipay HK.\n* after_pay - Payments made via Afterpay\n* netbanking_emandates - netbanking_emandates\n* nequi - Payments made via Nequi.\n* grab_pay - Payments made via GrabPay\n* paypay - PayPay\n* payconiq_by_bancontact - Payments made via Payconiq by Bancontact.\n* mercado_pago - Payments made via Mercado Pago.\n* p24 - Payments made via Przelewy24 (P24).\n* electronic_payment_standard - Electronic Payment Standard\n* direct_debit - direct_debit\n* sepa_instant_transfer - Sepa Instant Transfer\n* bancontact - bancontact\n* wero - Payments made via Wero.\n* pay_by_bank - Pay By Bank\n* touch_n_go - Payments made via Touch 'n Go.\n* apple_pay - apple_pay\n* qpay - Payments made via Qpay.\n* online_banking_poland - Online Banking Poland\n* gcash - Payments made via GCash.\n* nupay - Payments made via NuPay.\n* giropay - giropay\n* momo - Payments made via MoMo.\n* sofort - sofort\n* amazon_payments - Amazon Payments\n* affirm_pay - Payments made via Affirm Pay.\n* kakao_pay - Payments made via Kakao Pay.\n* fpx - Payments made via FPX.\n* blik - Payments made via BLIK.\n* dana - Payments made via Dana.\n* south_korean_cards - Payments made via South Korean Cards\n* revolut_pay - Payments made via Revolut Pay.\n",
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  reference_id: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(65000)),
                    v.description(
                      'Identifier for Braintree permanent token. Applicable when you are using Braintree APIs for completing the 3DS flow.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  additional_information: v.pipe(
                    v.any(),
                    v.description(
                      "* `checkout_com`: While adding a new payment method using [permanent token](/docs/api/payment_sources/create-using-permanent-token) or passing raw card details to Checkout.com, `document` ID and `country_of_residence` are required to support payments through [dLocal](https://www.checkout.com/docs/previous/payments/payment-methods/cards/dlocal).\n\n  * `payer`: User related information.\n    * `country_of_residence`: This is required since the billing country associated with the user's payment method may not be the same as their country of residence. Hence the user's country of residence needs to be specified. The country code should be a [two-character ISO code](https://docs.checkout.com/resources/codes/country-codes).\n    * `document`: Document ID is the user's [identification number](https://docs.dlocal.com/api-documentation/payins-api-reference/country-reference#documents) based on their country.\n* `bluesnap`: While passing raw card details to BlueSnap, if `fraud_session_id` is added, [additional validation](https://developers.bluesnap.com/docs/fraud-prevention) is performed to avoid fraudulent transactions.\n\n  * `fraud`: Fraud identification related information.\n    * `fraud_session_id`: Your [BlueSnap fraud session ID](https://developers.bluesnap.com/docs/fraud-prevention#section-implementing-device-data-collector) required to perform anti-fraud validation.\n* `braintree`: While passing raw card details to Braintree, your `fraud_merchant_id` and the user's `device_session_id` can be added to perform [additional validation](https://developers.braintreepayments.com/guides/premium-fraud-management-tools/device-data-collection/javascript/v3#collecting-device-data) and avoid fraudulent transactions.\n\n  * `fraud`: Fraud identification related information.\n    * `device_session_id`: Session ID associated with the user's device.\n    * `fraud_merchant_id`: Your [merchant ID](https://developers.braintreepayments.com/guides/premium-fraud-management-tools/device-data-collection/javascript/v3#collecting-device-data) for fraud detection.\n* `chargebee_payments`: While passing raw card details to Chargebee Payments, if `fraud_session_id` is added, additional validation is performed to avoid fraudulent transactions.\n\n  * `fraud`: Fraud identification related information.\n    * `fraud_session_id`: Your Chargebee Payments fraud session ID required to perform anti-fraud validation.\n* `bank_of_america`: While passing raw card details to Bank of America, your user's `device_session_id` can be added to perform additional validation and avoid fraudulent transactions.\n\n  * `fraud`: Fraud identification related information.\n    * `device_session_id`: Session ID associated with the user's device.\n* `ecentric`: This parameter is used to verify and process payment method details in Ecentric. If the `merchant_id` parameter is included, Chargebee will vault it / perform a lookup and verification against this `merchant_id`, overriding the one configured in Chargebee. If tokens and processing occur in the same Merchant GUID, you can just skip this part.\n\n  * `merchant_id`: Merchant GUID where the card is vaulted or need to be vaulted.\n* `ebanx`: While passing raw card details to EBANX, the user's `document` is required for some countries and `device_session_id` can be added to perform [additional validation](https://developer.ebanx.com/docs/payments/guides/features/device-fingerprint#device-fingerprint) and avoid fraudulent transactions.\n\n  * `payer`: User related information.\n    * `document`: Document is the user's identification number based on their country.\n  * `fraud`: Fraud identification related information.\n    * `device_session_id`: Session ID associated with the user's device\n",
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                }),
              ),
              v.description('Parameters for payment_intent\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          shipping_address: v.optional(
            v.pipe(
              v.object({
                first_name: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(150)),
                    v.description('The first name of the contact.\n'),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
                last_name: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(150)),
                    v.description('The last name of the contact.\n'),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
                email: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.email(), v.maxCodePoints(70)),
                    v.description('The email address.\n'),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
                company: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(250)),
                    v.description('The company name.\n'),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
                phone: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(50)),
                    v.description('The phone number.\n'),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
                line1: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(150)),
                    v.description('Address line 1\n'),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
                line2: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(150)),
                    v.description('Address line 2\n'),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
                line3: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(150)),
                    v.description('Address line 3\n'),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
                city: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(50)),
                    v.description('The name of the city.\n'),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
                state_code: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(50)),
                    v.description(
                      'The [ISO 3166-2 state/province code](https://www.iso.org/obp/ui/#search/code)\nwithout the country prefix. Currently supported for USA, Canada and India. For instance, for Arizona (USA), set `state_code`\nas `AZ`\n(not `US-AZ`\n). For Tamil Nadu (India), set as `TN`\n(not `IN-TN`\n). For British Columbia (Canada), set as `BC`\n(not `CA-BC`\n).\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
                state: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(50)),
                    v.description(
                      'The state/province name. Is set by Chargebee automatically for US, Canada and India If `state_code`\nis provided.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
                zip: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(20)),
                    v.description(
                      'Zip or postal code. The number of characters is validated according to the rules [specified here](https://chromium-i18n.appspot.com/ssl-address)\n.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
                country: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(50)),
                    v.description(
                      'The billing address country of the customer. Must be one of [ISO 3166 alpha-2 country code](https://www.iso.org/iso-3166-country-codes.html)\n.\n\n**Note**:\nIf you enter an invalid country code, the system will return an error.  \n**Brexit**\n\nIf you have enabled [EU VAT](https://www.chargebee.com/docs/eu-vat.html) in 2021 or later, or have [manually enable](https://www.chargebee.com/docs/brexit.html#what-needs-to-be-done-in-chargebee) the Brexit configuration, then `XI` (the code for **United Kingdom - Northern Ireland**) is available as an option.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
                validation_status: v.pipe(
                  v.optional(
                    v.picklist(['not_validated', 'valid', 'partially_valid', 'invalid']),
                    'not_validated',
                  ),
                  v.description(
                    'The address verification status.\n\n* partially_valid - The address is valid for taxability but has not been validated for shipping.\n* invalid - Address is invalid.\n* not_validated - Address is not yet validated.\n* valid - Address was validated successfully.\n',
                  ),
                  v.metadata({ examples: [null], deprecated: false }),
                ),
              }),
              v.description('Parameters for shipping_address\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          subscription_items: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  item_price_id: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(100)),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description('The unique identifier of the item price.\n'),
                    v.metadata({ examples: [null] }),
                  ),
                  quantity: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.optional(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                              v.minValue(-2147483648),
                              v.maxValue(2147483647),
                              v.minValue(1),
                            ),
                            '1',
                          ),
                          v.metadata({ examples: [null], deprecated: false, default: 1 }),
                        ),
                      ),
                    ),
                    v.description('The quantity of the item purchased\n'),
                    v.metadata({ examples: [null] }),
                  ),
                  quantity_in_decimal: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(33)),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      'The decimal representation of the quantity of the item purchased. Can be provided for quantity-based item prices and only when [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                  unit_price: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?\d+$/),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                            v.minValue(0n),
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      'The price/per unit price of the item. The value is interpreted as per the type of [currency](/docs/api/currencies).  \n**Prerequisites**\n\n* The `pricing_model` of the item price is `flat_fee` or `per_unit`.\n* [Price overriding](https://www.chargebee.com/docs/price-override.html) is enabled for the site.  \n**Default value**\n\n* [`item_price.price`](/docs/api/item_prices/item_price-object#price).\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                  unit_price_in_decimal: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(39)),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      'The price/per unit price of the item in major units of the [currency](/docs/api/currencies). When not provided, the [value set for the item price](/docs/api/item_prices/item_price-object#price) is used.  \n**Prerequisites**\n\n* The `pricing_model` of the item price is `flat_fee` or `per_unit`.\n* [Multi-decimal](https://www.chargebee.com/docs/billing/2.0/site-configuration/multi-decimal-support#configuring-multi-decimal-support) pricing is enabled.\n* [Price overriding](https://www.chargebee.com/docs/2.0/price-override.html) is enabled for the site.  \n**Default value**\n\n* [`item_price.price_in_decimal`](/docs/api/item_prices/item_price-object#price_in_decimal).\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                }),
              ),
              v.description('Parameters for subscription_items\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          item_tiers: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  item_price_id: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(100)),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      'The id of the item price for which the tier price is being overridden.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                  starting_unit: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                            v.minValue(1),
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      'The lowest value in the quantity tier.  \n**Constraints**\n\n* Must be zero for the lowest tier.\n* For all other tiers, it must be equal to the `ending_unit` of the next lower tier.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                  ending_unit: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      'The highest value in the quantity tier.  \n**Constraints**\n\n* Not applicable for the highest tier.\n* Must be equal to the `starting_unit` of the next higher tier.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                  price: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.optional(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?\d+$/),
                              v.transform((input) => BigInt(input)),
                              v.minValue(-9223372036854775808n),
                              v.maxValue(9223372036854775807n),
                              v.minValue(0n),
                            ),
                            '0',
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      'The overridden price of the tier. The value depends on the [type of currency](/docs/api/currencies).\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                  starting_unit_in_decimal: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(33)),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      'The decimal representation of the lowest value of quantity in this tier.  \n**Constraints**\n\n* Must be zero for the lowest tier.\n* For all other tiers, it must be equal to the `ending_unit_in_decimal` of the next lower tier.  \n**Prerequisite**\n\n* [Multi-decimal](https://www.chargebee.com/docs/billing/2.0/site-configuration/multi-decimal-support#configuring-multi-decimal-support) pricing is enabled.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                  ending_unit_in_decimal: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(33)),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      'The decimal representation of the highest value of quantity in this tier.  \n**Constraints**\n\n* Not applicable for the highest tier.\n* Must be equal to the `starting_unit_in_decimal` of the next higher tier.  \n**Prerequisite**\n\n* [Multi-decimal](https://www.chargebee.com/docs/billing/2.0/site-configuration/multi-decimal-support#configuring-multi-decimal-support) pricing is enabled.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                  price_in_decimal: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(39)),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      '* The decimal representation of the per-unit price for the tier when the [item_price.pricing_model](/docs/api/item_prices/item_price-object#pricing_model) is `tiered` or `volume`.\n* The decimal representation of the total price for the item when the [item_price.pricing_model](/docs/api/item_prices/item_price-object#pricing_model) is `stairstep`.\n\n**Constraints**\n\n* The value must be in major units of the [currency](/docs/api/currencies).  \n**Prerequisite**\n\n* [Multi-decimal](https://www.chargebee.com/docs/billing/2.0/site-configuration/multi-decimal-support#configuring-multi-decimal-support) pricing is enabled.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                }),
              ),
              v.description('Parameters for item_tiers\n'),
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
    '/gifts/:gift-id/cancel',
    describeRoute({
      tags: ['gifts'],
      summary: 'Cancel a gift',
      description:
        "This API allows to cancel gifts. Only gift in 'scheduled' and 'unclaimed' states can be cancelled.\n",
      operationId: 'cancel_a_gift',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    gift: v.pipe(GiftSchema, v.description('Resource object representing gift\n')),
                    subscription: v.pipe(
                      SubscriptionSchema,
                      v.description('Resource object representing subscription\n'),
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
    validator('param', v.object({ 'gift-id': v.string() })),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gifts/:gift-id/update_gift',
    describeRoute({
      tags: ['gifts'],
      summary: 'Update a gift',
      description:
        'Updates the attributes of a gift.  \n\n### Prerequisites \\& Constraints\n\n* The gift must be in the `scheduled` [status](/docs/api/gifts/gift-object#status).\n',
      operationId: 'update_a_gift',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    gift: v.pipe(GiftSchema, v.description('Resource object representing gift\n')),
                    subscription: v.pipe(
                      SubscriptionSchema,
                      v.description('Resource object representing subscription\n'),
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
    validator('param', v.object({ 'gift-id': v.string() })),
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
        v.partial(
          v.object({
            scheduled_at: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description(
                'The new date/time at which the gift notification email is to be sent. The value must be greater than the current time. If [`no_expiry`](/docs/api/gifts/gift-object#no_expiry) is false, the value must also be less than [`claim_expiry_date`](/docs/api/gifts/gift-object#claim_expiry_date).\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
            comment: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(250)),
              v.description(
                'An internal comment. The comments are not retrievable via API and are only available on request via [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support).\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
            gift_receiver: v.pipe(
              v.partial(
                v.object({
                  email: v.pipe(
                    v.pipe(v.string(), v.email(), v.maxCodePoints(70)),
                    v.description(
                      'The email address of the gift recipient. Must be a valid email address.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  first_name: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(150)),
                    v.description('First name of the recipient.\n'),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  last_name: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(150)),
                    v.description('Last name of the recipient.\n'),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                }),
              ),
              v.description('Parameters for gift_receiver.\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          }),
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gifts',
    describeRoute({
      tags: ['gifts'],
      summary: 'List gifts',
      description: 'Retrieves the list of gifts.\n',
      operationId: 'list_gifts',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    list: v.pipe(
                      v.array(
                        v.pipe(
                          v.object({
                            gift: v.pipe(
                              GiftSchema,
                              v.description('Resource object representing gift'),
                            ),
                            subscription: v.pipe(
                              SubscriptionSchema,
                              v.description('Resource object representing subscription'),
                            ),
                          }),
                          v.metadata({ examples: [null] }),
                        ),
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                    next_offset: v.optional(
                      v.pipe(
                        v.pipe(v.string(), v.maxCodePoints(1000)),
                        v.description(
                          'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
                        ),
                        v.metadata({ examples: [null] }),
                      ),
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
      'query',
      v.object({
        limit: v.pipe(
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
          v.metadata({ examples: [null], default: 10 }),
        ),
        offset: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.metadata({ examples: [null] })),
        ),
        status: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.picklist(['scheduled', 'unclaimed', 'claimed', 'cancelled', 'expired']),
                  v.description(
                    '* `scheduled` - Gift has been scheduled.\n* `unclaimed` - Gift is not yet claimed and is ready to be claimed.\n* `claimed` - Gift is claimed.\n* `cancelled` - Gift is cancelled.\n* `expired` - Gift is expired.',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                is_not: v.pipe(
                  v.picklist(['scheduled', 'unclaimed', 'claimed', 'cancelled', 'expired']),
                  v.description(
                    '* `scheduled` - Gift has been scheduled.\n* `unclaimed` - Gift is not yet claimed and is ready to be claimed.\n* `claimed` - Gift is claimed.\n* `cancelled` - Gift is cancelled.\n* `expired` - Gift is expired.',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                in: v.pipe(
                  v.picklist(['scheduled', 'unclaimed', 'claimed', 'cancelled', 'expired']),
                  v.description(
                    '* `scheduled` - Gift has been scheduled.\n* `unclaimed` - Gift is not yet claimed and is ready to be claimed.\n* `claimed` - Gift is claimed.\n* `cancelled` - Gift is cancelled.\n* `expired` - Gift is expired.',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                not_in: v.pipe(
                  v.picklist(['scheduled', 'unclaimed', 'claimed', 'cancelled', 'expired']),
                  v.description(
                    '* `scheduled` - Gift has been scheduled.\n* `unclaimed` - Gift is not yet claimed and is ready to be claimed.\n* `claimed` - Gift is claimed.\n* `cancelled` - Gift is cancelled.\n* `expired` - Gift is expired.',
                  ),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['claimed'], deprecated: false }),
          ),
        ),
        gift_receiver: v.optional(
          v.pipe(
            v.partial(
              v.object({
                email: v.pipe(
                  v.partial(
                    v.object({
                      is: v.pipe(
                        v.pipe(v.string(), v.minCodePoints(1)),
                        v.metadata({ examples: [null] }),
                      ),
                      is_not: v.pipe(
                        v.pipe(v.string(), v.minCodePoints(1)),
                        v.metadata({ examples: [null] }),
                      ),
                      starts_with: v.pipe(
                        v.pipe(v.string(), v.minCodePoints(1)),
                        v.metadata({ examples: [null] }),
                      ),
                    }),
                  ),
                  v.description(
                    'Email of the receiver. All gift related emails are sent to this email.\n',
                  ),
                  v.metadata({ examples: ['john@test.com'], deprecated: false }),
                ),
                customer_id: v.pipe(
                  v.partial(
                    v.object({
                      is: v.pipe(
                        v.pipe(v.string(), v.minCodePoints(1)),
                        v.metadata({ examples: [null] }),
                      ),
                      is_not: v.pipe(
                        v.pipe(v.string(), v.minCodePoints(1)),
                        v.metadata({ examples: [null] }),
                      ),
                      starts_with: v.pipe(
                        v.pipe(v.string(), v.minCodePoints(1)),
                        v.metadata({ examples: [null] }),
                      ),
                    }),
                  ),
                  v.description('Receiver customer id.\n'),
                  v.metadata({ examples: ['1xRt6ifdr'], deprecated: false }),
                ),
              }),
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
        gifter: v.optional(
          v.pipe(
            v.partial(
              v.object({
                customer_id: v.pipe(
                  v.partial(
                    v.object({
                      is: v.pipe(
                        v.pipe(v.string(), v.minCodePoints(1)),
                        v.metadata({ examples: [null] }),
                      ),
                      is_not: v.pipe(
                        v.pipe(v.string(), v.minCodePoints(1)),
                        v.metadata({ examples: [null] }),
                      ),
                      starts_with: v.pipe(
                        v.pipe(v.string(), v.minCodePoints(1)),
                        v.metadata({ examples: [null] }),
                      ),
                    }),
                  ),
                  v.description('Gifter customer id.\n'),
                  v.metadata({ examples: ['1xRt6ifdr'], deprecated: false }),
                ),
              }),
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
      }),
    ),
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
  .get(
    '/gifts/:gift-id',
    describeRoute({
      tags: ['gifts'],
      summary: 'Retrieve a gift',
      description:
        "Retrieves a gift subscription. This API accepts the gift 'id' and returns the gift along with the subscription.\n",
      operationId: 'retrieve_a_gift',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    gift: v.pipe(GiftSchema, v.description('Resource object representing gift\n')),
                    subscription: v.pipe(
                      SubscriptionSchema,
                      v.description('Resource object representing subscription\n'),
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
    validator('param', v.object({ 'gift-id': v.string() })),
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
    '/gifts/:gift-id/claim',
    describeRoute({
      tags: ['gifts'],
      summary: 'Claim a gift',
      description:
        "Claiming a gift will move the status to 'claimed'. Only gifts in 'unclaimed' state can be claimed.\n",
      operationId: 'claim_a_gift',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    gift: v.pipe(GiftSchema, v.description('Resource object representing gift\n')),
                    subscription: v.pipe(
                      SubscriptionSchema,
                      v.description('Resource object representing subscription\n'),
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
    validator('param', v.object({ 'gift-id': v.string() })),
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
    (c) => { throw new Error('Not implemented') },
  )
