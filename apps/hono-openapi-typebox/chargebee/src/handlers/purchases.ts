import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
  EstimateSchema,
  PurchaseSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const purchasesHandler = new Hono()
  .post(
    '/purchases',
    describeRoute({
      tags: ['purchases'],
      summary: 'Create a purchase',
      description:
        "Creates a `purchase` resource. A purchase can contain one or more of the following:\n\n* subscriptions (a [subscription](/docs/api/subscriptions) resource consists of item prices such that at least one of the item prices belongs to an [item](/docs/api/items) of `type` `plan`.)\n* group of one-time charges (aka [charge item prices](/docs/api/item_prices))\n\nWhen you call this API, the invoices for the subscription(s) and one-time charge(s) are created immediately and not left [unbilled](/docs/api/subscriptions/create-subscription-for-items#invoice_immediately)\n. The exception is a subscription group whose subscription starts in trial, which is possible when trial support for purchases is enabled for the site. No charges are raised for such a group until the trial ends. When no group in the purchase raises charges, no invoice is created and `purchase.invoice_ids` is empty.  \n**Note**\n\nProviding `shipping_addresses[]` is required when the [Orders feature](https://www.chargebee.com/docs/2.0/orders.html#configuration_step-1-configure-site-wide-settings) has been enabled.\n\n### Specifying `purchase_item` groups\n\nWhen creating a purchase, you must specify the *group* or `index` to which each item price belongs. You can do this by setting the `purchase_items[index]` for each item price. Item prices with the same `purchase_items[index]` belong to the same group.\nThe grouping of item prices allows you to specify the `discounts[]` applicable for each group and indicate which item prices should be added to any subscriptions you want to create. Groups can be one of two types:\n\n* Subscription groups\n* One-time charge groups\n\nThe following subsections describe the types of groups in detail.  \n**Note**\n\nYou can specify up to 10 groups,\n\n* with a recommended subscription group of 5. To increase this limit to a maximum of 8, contact eap@chargebee.com.\n* with a maximum of 10 one-time charge groups by default.\n\nThe total limit for group items for a single purchase is 60.\n\n#### Subscription groups\n\nTo create a subscription, specify a *subscription group* . A subscription [group](/docs/api/purchases) is a group of item prices that contains exactly one item price of `type` `plan`. Multi-plan subscriptions are not supported: a group cannot contain more than one plan item price. To create multiple subscriptions, provide multiple subscription groups. Plans in different groups can belong to different [item families](/docs/api/item_families). When item families are enabled, item prices in one group must belong to the same item family as that group's plan.  \n**Note**\n\nA subscription group can have up to 20 non-plan item prices. To increase this limit to a maximum of 60, contact eap@chargebee.com.\n\n#### Custom Fields\n\nPurchase API supports custom fields of Subscriptions, use the following format to specify custom fields in Purchase API: **`subscription_info[custom_field]`**.\n\n#### One-time charge groups\n\nA one-time charge [group](/docs/api/purchases) is a group of charge item prices (i.e. item prices belonging to items of `type` `charge`). Charge item prices can be added to subscription groups as well. The charges within and across each one-time group must be unique.  \n**Note**\n\n* A one-time charge group can have up to 20 item prices. To increase this limit to a maximum of 60, contact eap@chargebee.com.\n* A charge item price can only be added to a single one-time charge group. However, it can be part of multiple [subscription groups](/docs/api/purchases).\n\n### Applying discounts\n\nDiscounts, both [manual discounts](/docs/api/discounts) and [coupons](/docs/api/coupons), can be applied to groups by specifying the `discounts[]` array. You cannot target one item price in a group. A manual discount applies to the invoice for the group. A coupon with [apply_on](/docs/api/coupons/coupon-object#apply_on) set to `invoice_amount` applies to the invoice `sub_total`. A coupon configured for specific item prices applies only to those item prices.\n\nThe following table describes the method of application based on whether `discounts[index][i]` is provided:  \n\n|                      |                                                                                                                                                                   **`discounts[index][i]` is provided**                                                                                                                                                                    |                                                                                                                                                                                                                 **`discounts[index][i]` is not provided**                                                                                                                                                                                                                  |\n|----------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|\n| **Coupons**          | * The coupon is applied exclusively to the invoice for group `i`. * The coupon is applied exclusively to the invoice created immediately upon invoking this API. * If group `i` is a [subscription group](/docs/api/purchases), then the coupon is applied to invoices for subscription renewals based on coupon attributes such as `duration_type` and `max_redemptions`. | * The coupon must have [apply_on](/docs/api/coupons/coupon-object#apply_on) set to `invoice_amount`. A coupon configured for specific item prices is rejected unless you pass `discounts[index][i]`. * The coupon is applied to the first invoice only, irrespective of [coupon.duration_type](/docs/api/coupons/coupon-object#duration_type) or [coupon.max_redemptions](/docs/api/coupons/coupon-object#max_redemptions). * The coupon is not applied to later invoices. |\n| **Manual discounts** | * The manual discount is applied exclusively to the invoice for group `i`. * The manual discount is applied exclusively to the invoice created immediately upon invoking this API. * The manual discount is not applied to subsequent invoices, such as those generated upon subscription renewal.                                                                         | * The manual discount is applied only to the first invoice for the purchase. * The manual discount is not applied to later invoices.                                                                                                                                                                                                                                                                                                                                       |\n\n**Note**\n\nFor a subscription group whose subscription is in trial, no invoice is created for the group when this API is invoked. A discount with `discounts[index][i]` set to that group is kept on the subscription and applied when the subscription is first invoiced. A discount without `discounts[index][i]` applies only to the first invoice, so it cannot be passed when the purchase creates no invoice.\n\n### Limitations\n\nItem prices in a subscription group are validated the same way as in [Create a subscription](/docs/api/subscriptions/create-subscription-for-items). This operation also has the following limitations.\n\n#### Item prices\n\n* A subscription group contains exactly one item price of `type` `plan`. You cannot create one subscription with more than one plan item price. Multi-plan subscriptions are not supported.\n* Plans in different subscription groups can belong to different [item families](/docs/api/item_families). When item families are enabled, item prices in one group must belong to the same item family as that group's plan.\n* You cannot set a service period for a charge. This operation has no equivalent of [subscription_items[service_period_days]](/docs/api/subscriptions/create-subscription-for-items#subscription_items_service_period_days).\n\n#### Subscriptions\n\n* You cannot set [free_period](/docs/api/subscriptions/create-subscription-for-items#free_period).\n* You cannot set [start_date](/docs/api/subscriptions/create-subscription-for-items#start_date). Each subscription starts immediately. A group can start in trial only when trial support for purchases is enabled and you set `subscription_info[trial_end]`.\n* [Calendar billing](https://www.chargebee.com/docs/calendar-billing.html#alignment-of-billing-date) settings for the site apply. You cannot override them with [billing_alignment_mode](/docs/api/subscriptions/create-subscription-for-items#billing_alignment_mode).\n* Each subscription uses the customer's [auto_collection](/docs/api/customers/customer-object#auto_collection). You cannot override it for the subscription.\n* Only the current term is charged. You cannot set [terms_to_charge](/docs/api/subscriptions/create-subscription-for-items#terms_to_charge).\n* You cannot create [ramps](/docs/api/ramps) or schedule a subscription change in this request. After the subscriptions are created, use [Create a subscription ramp](/docs/api/ramps/create-a-ramp) or [Update a subscription](/docs/api/subscriptions/update-subscription-for-items).\n* The `purchase` resource cannot be changed after it is created. Update each subscription with the subscription operations.\n\n#### Multiple business entities\n\nThis operation does not accept [business_entity_id](/docs/api/subscriptions/create-subscription-for-items#business_entity_id). Calling it on a site where [multiple business entities](https://www.chargebee.com/docs/2.0/mbe.html) are enabled returns an error.\n\n#### Invoices\n\n* When the purchase raises invoiceable charges and [consolidated invoicing](https://www.chargebee.com/docs/2.0/consolidated-invoicing.html) is enabled for the customer, Chargebee consolidates those charges. Subscription differences can still produce more than one invoice. When consolidated invoicing is disabled, each subscription gets its own invoice. A trial-only purchase, where every subscription group starts in trial and no one-time charges are raised, creates no invoice and `purchase.invoice_ids` is empty.\n* Invoices for subscriptions and one-time charges are created immediately and are not left [unbilled](/docs/api/subscriptions/create-subscription-for-items#invoice_immediately). A subscription group that starts in trial is the exception: no charges are raised for that group until the trial ends.\n* This operation does not accept a net-term parameter. Net terms already set on the customer still apply. When those terms are greater than zero, the invoice is posted and payment collection waits until the due date. When the terms are zero and the customer's [auto_collection](/docs/api/customers/customer-object#auto_collection) is `on`, Chargebee attempts to collect payment while closing the invoice. The operation fails if the customer has no valid payment method, or if collection fails. When `auto_collection` is `off`, the invoice is closed with payment due.\n",
      operationId: 'create_a_purchase',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ purchase: PurchaseSchema }, { examples: [null] })),
              ),
            },
          },
        },
        '400': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_400Schema)) } },
        },
        '401': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_401Schema)) } },
        },
        '403': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_403Schema)) } },
        },
        '404': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_404Schema)) } },
        },
        '405': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_405Schema)) } },
        },
        '409': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_409Schema)) } },
        },
        '422': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_422Schema)) } },
        },
        '429': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_429Schema)) } },
        },
        '500': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_500Schema)) } },
        },
        '503': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_503Schema)) } },
        },
      },
      deprecated: false,
      security: [{ BasicAuth: [] }],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'chargebee-request-origin-device': Type.Optional(
            Type.String({
              description: 'The device from which the customer has made the request',
              examples: ['Android'],
            }),
          ),
          'chargebee-request-origin-user': Type.Optional(
            Type.String({
              format: 'email',
              description:
                'The email address of your customer/user. Use this when the email address has only ASCII characters.',
              examples: ['user@example.com'],
            }),
          ),
          'chargebee-request-origin-user-encoded': Type.Optional(
            Type.String({
              format: 'email',
              description:
                'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
              examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
            }),
          ),
          'chargebee-request-origin-ip': Type.Optional(
            Type.String({
              pattern:
                '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
              description: 'The IP address of the customer where the request originated',
              examples: ['192.168.1.2'],
            }),
          ),
          'chargebee-event-actions': Type.Optional(
            Type.Literal('all-disabled', {
              description: 'skip all actions to be done on the events',
            }),
          ),
          'chargebee-event-email': Type.Optional(
            Type.Literal('all-disabled', { description: 'skip only emails' }),
          ),
          'chargebee-event-webhook': Type.Optional(
            Type.Literal('all-disabled', { description: ' skip only webhooks' }),
          ),
          'chargebee-business-entity-id': Type.Optional(
            Type.String({
              maxLength: 50,
              description:
                'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            customer_id: Type.String({
              maxLength: 50,
              description:
                'The unique identifier of the [customer](/docs/api/customers)\nthat made this purchase.\n',
              examples: [null],
              deprecated: false,
            }),
            payment_source_id: Type.Optional(
              Type.String({
                maxLength: 40,
                description:
                  "Payment source attached to this purchase. If present, the customer's payment sources won't be used to collect any payment for this purchase.\n",
                examples: [null],
                deprecated: false,
              }),
            ),
            replace_primary_payment_source: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  default: 'true',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            invoice_info: Type.Optional(
              Type.Object(
                {
                  po_number: Type.Optional(
                    Type.String({
                      maxLength: 100,
                      description:
                        'The [purchase order number](https://www.chargebee.com/docs/2.0/po-number.html)\nfor this purchase. This is reflected in all the subscriptions and invoices under this purchase.\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  notes: Type.Optional(
                    Type.String({
                      maxLength: 2000,
                      description:
                        'A customer-facing note added to the PDF of the first invoice associated with this purchase. This is added to [invoice.notes](/docs/api/invoices/invoice-object#notes).\nSubsequent invoices do not have this note.\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                },
                {
                  description: 'Parameters for invoice_info\n',
                  examples: [null],
                  deprecated: false,
                },
              ),
            ),
            payment_schedule: Type.Optional(
              Type.Object(
                {
                  scheme_id: Type.Optional(
                    Type.String({
                      maxLength: 40,
                      description:
                        'The identifier of the `payment_schedule_scheme`\n, used to create the payment schedules.\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  amount: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                },
                {
                  description: 'Parameters for `payment_schedule`\n',
                  examples: [null],
                  deprecated: false,
                },
              ),
            ),
            statement_descriptor: Type.Optional(
              Type.Object(
                {
                  descriptor: Type.Optional(
                    Type.String({
                      maxLength: 65000,
                      description:
                        'Payment transaction descriptor text to help your customer easily recognize the transaction. When you pass this value it will override the [transaction descriptor](https://www.chargebee.com/docs/2.0/transaction_descriptors.html)\ntext configured on your Chargebee site for the first [consolidated invoice](https://www.chargebee.com/docs/2.0/consolidated-invoicing.html)\n.\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                },
                {
                  description: 'Parameters for statement_descriptor\n',
                  examples: [null],
                  deprecated: false,
                },
              ),
            ),
            payment_intent: Type.Optional(
              Type.Object(
                {
                  id: Type.Optional(
                    Type.String({
                      maxLength: 150,
                      description:
                        "Identifier for PaymentIntent generated by Chargebee.js. Applicable only when you are using Chargebee.js for completing the 3DS flow. The PaymentIntent should be in 'authorized' state while passing it here. You need not pass other PaymentIntent parameters if this is passed.\n",
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  gateway_account_id: Type.Optional(
                    Type.String({
                      maxLength: 50,
                      description: 'The gateway account used for performing the 3DS flow.\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  gw_token: Type.Optional(
                    Type.String({
                      maxLength: 65000,
                      description:
                        'Identifier for 3DS transaction/verification object at the gateway. Can be passed only after successfully completing the 3DS flow. Refer [3DS implementation in Chargebee](/docs/api/3ds_card_payments#3ds-gateway-side-implementation) to find out the gateway-specific gw_token format. Applicable when you are using gateway APIs directly for completing the 3DS flow.\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  payment_method_type: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('card'),
                        Type.Literal('ideal'),
                        Type.Literal('sofort'),
                        Type.Literal('bancontact'),
                        Type.Literal('google_pay'),
                        Type.Literal('dotpay'),
                        Type.Literal('giropay'),
                        Type.Literal('apple_pay'),
                        Type.Literal('upi'),
                        Type.Literal('netbanking_emandates'),
                        Type.Literal('paypal_express_checkout'),
                        Type.Literal('direct_debit'),
                        Type.Literal('boleto'),
                        Type.Literal('venmo'),
                        Type.Literal('amazon_payments'),
                        Type.Literal('pay_to'),
                        Type.Literal('faster_payments'),
                        Type.Literal('sepa_instant_transfer'),
                        Type.Literal('klarna_pay_now'),
                        Type.Literal('online_banking_poland'),
                        Type.Literal('payconiq_by_bancontact'),
                        Type.Literal('electronic_payment_standard'),
                        Type.Literal('kbc_payment_button'),
                        Type.Literal('pay_by_bank'),
                        Type.Literal('trustly'),
                        Type.Literal('stablecoin'),
                        Type.Literal('kakao_pay'),
                        Type.Literal('naver_pay'),
                        Type.Literal('revolut_pay'),
                        Type.Literal('cash_app_pay'),
                        Type.Literal('wechat_pay'),
                        Type.Literal('alipay'),
                        Type.Literal('twint'),
                        Type.Literal('go_pay'),
                        Type.Literal('grab_pay'),
                        Type.Literal('pay_co'),
                        Type.Literal('after_pay'),
                        Type.Literal('swish'),
                        Type.Literal('payme'),
                        Type.Literal('pix'),
                        Type.Literal('klarna'),
                        Type.Literal('alipay_hk'),
                        Type.Literal('paypay'),
                        Type.Literal('gcash'),
                        Type.Literal('south_korean_cards'),
                        Type.Literal('paynow'),
                        Type.Literal('bizum'),
                        Type.Literal('promptpay'),
                        Type.Literal('dana'),
                        Type.Literal('touch_n_go'),
                        Type.Literal('tamara'),
                        Type.Literal('qpay'),
                        Type.Literal('ovo'),
                        Type.Literal('momo'),
                        Type.Literal('mercado_pago'),
                        Type.Literal('nequi'),
                        Type.Literal('nupay'),
                        Type.Literal('picpay'),
                        Type.Literal('thai_qr'),
                        Type.Literal('blik'),
                        Type.Literal('fpx'),
                        Type.Literal('wero'),
                        Type.Literal('p24'),
                        Type.Literal('affirm_pay'),
                        Type.Literal('rakuten_pay'),
                      ],
                      {
                        description:
                          "The list of payment method types (For example, card, ideal, sofort, bancontact, etc.) this Payment Intent is allowed to use. If payment method type is empty, Card is taken as the default type for all gateways except Razorpay.\n\n* card - Card based payment including credit cards and debit cards.\n* swish - Swish\n* twint - Twint\n* dotpay - Payments made via Dotpay.\n* faster_payments - Faster Payments\n* upi - UPI Payments.\n* kbc_payment_button - KBC Payment Button\n* klarna - Klarna\n* payme - PayMe\n* thai_qr - Payments made via Thai QR.\n* go_pay - Go Pay\n* google_pay - Payments made via Google Pay.\n* trustly - Trustly\n* naver_pay - Naver Pay\n* stablecoin - Stablecoin\n* paypal_express_checkout - Payments made via PayPal Express Checkout.\n* pix - Payments made via Pix\n* venmo - Venmo\n* klarna_pay_now - Klarna Pay Now\n* alipay - Alipay\n* tamara - Payments made via Tamara.\n* ideal - Payments made via iDEAL.\n* picpay - Payments made via PicPay.\n* pay_to - PayTo\n* ovo - Payments made via OVO.\n* boleto - Payments made via Boleto.\n* pay_co - Pay Co\n* wechat_pay - WeChat Pay\n* cash_app_pay - Cash App Pay\n* rakuten_pay - Payments made via Rakuten Pay.\n* alipay_hk - Payments made via Alipay HK.\n* after_pay - After Pay\n* netbanking_emandates - Netbanking (eMandates) Payments.\n* nequi - Payments made via Nequi.\n* grab_pay - Grab Pay\n* paypay - PayPay\n* payconiq_by_bancontact - Payconiq by Bancontact\n* mercado_pago - Payments made via Mercado Pago.\n* p24 - Payments made via Przelewy24 (P24).\n* electronic_payment_standard - Electronic Payment Standard\n* direct_debit - Payments made via Direct Debit.\n* sepa_instant_transfer - Sepa Instant Transfer\n* bancontact - Payments made via Bancontact Card.\n* wero - Payments made via Wero.\n* pay_by_bank - Pay By Bank\n* touch_n_go - Payments made via Touch 'n Go.\n* apple_pay - Payments made via Apple Pay.\n* qpay - Payments made via Qpay.\n* online_banking_poland - Online Banking Poland\n* gcash - Payments made via GCash.\n* nupay - Payments made via NuPay.\n* giropay - Payments made via giropay.\n* momo - Payments made via MoMo.\n* sofort - Payments made via Sofort.\n* amazon_payments - Amazon Payments\n* affirm_pay - Payments made via Affirm Pay.\n* kakao_pay - Kakao Pay\n* fpx - Payments made via FPX.\n* blik - Payments made via BLIK.\n* dana - Payments made via Dana.\n* south_korean_cards - Payments made via South Korean Cards\n* revolut_pay - Revolut Pay\n",
                        examples: [null],
                        deprecated: false,
                      },
                    ),
                  ),
                  reference_id: Type.Optional(
                    Type.String({
                      maxLength: 65000,
                      description:
                        'Identifier for Braintree permanent token. Applicable when you are using Braintree APIs for completing the 3DS flow.\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  additional_information: Type.Optional(
                    Type.Any({
                      description:
                        "* `checkout_com`: While adding a new payment method using [permanent token](/docs/api/payment_sources/create-using-permanent-token) or passing raw card details to Checkout.com, `document` ID and `country_of_residence` are required to support payments through [dLocal](https://www.checkout.com/docs/previous/payments/payment-methods/cards/dlocal).\n\n  * `payer`: User related information.\n    * `country_of_residence`: This is required since the billing country associated with the user's payment method may not be the same as their country of residence. Hence the user's country of residence needs to be specified. The country code should be a [two-character ISO code](https://docs.checkout.com/resources/codes/country-codes).\n    * `document`: Document ID is the user's [identification number](https://docs.dlocal.com/api-documentation/payins-api-reference/country-reference#documents) based on their country.\n* `bluesnap`: While passing raw card details to BlueSnap, if `fraud_session_id` is added, [additional validation](https://developers.bluesnap.com/docs/fraud-prevention) is performed to avoid fraudulent transactions.\n\n  * `fraud`: Fraud identification related information.\n    * `fraud_session_id`: Your [BlueSnap fraud session ID](https://developers.bluesnap.com/docs/fraud-prevention#section-implementing-device-data-collector) required to perform anti-fraud validation.\n* `braintree`: While passing raw card details to Braintree, your `fraud_merchant_id` and the user's `device_session_id` can be added to perform [additional validation](https://developers.braintreepayments.com/guides/premium-fraud-management-tools/device-data-collection/javascript/v3#collecting-device-data) and avoid fraudulent transactions.\n\n  * `fraud`: Fraud identification related information.\n    * `device_session_id`: Session ID associated with the user's device.\n    * `fraud_merchant_id`: Your [merchant ID](https://developers.braintreepayments.com/guides/premium-fraud-management-tools/device-data-collection/javascript/v3#collecting-device-data) for fraud detection.\n* `chargebee_payments`: While passing raw card details to Chargebee Payments, if `fraud_session_id` is added, additional validation is performed to avoid fraudulent transactions.\n\n  * `fraud`: Fraud identification related information.\n    * `fraud_session_id`: Your Chargebee Payments fraud session ID required to perform anti-fraud validation.\n* `bank_of_america`: While passing raw card details to Bank of America, your user's `device_session_id` can be added to perform additional validation and avoid fraudulent transactions.\n\n  * `fraud`: Fraud identification related information.\n    * `device_session_id`: Session ID associated with the user's device.\n* `ecentric`: This parameter is used to verify and process payment method details in Ecentric. If the `merchant_id` parameter is included, Chargebee will vault it / perform a lookup and verification against this `merchant_id`, overriding the one configured in Chargebee. If tokens and processing occur in the same Merchant GUID, you can just skip this part.\n\n  * `merchant_id`: Merchant GUID where the card is vaulted or need to be vaulted.\n* `ebanx`: While passing raw card details to EBANX, the user's `document` is required for some countries and `device_session_id` can be added to perform [additional validation](https://developer.ebanx.com/docs/payments/guides/features/device-fingerprint#device-fingerprint) and avoid fraudulent transactions.\n\n  * `payer`: User related information.\n    * `document`: Document is the user's identification number based on their country.\n  * `fraud`: Fraud identification related information.\n    * `device_session_id`: Session ID associated with the user's device\n",
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                },
                {
                  description: 'Parameters for payment_intent\n',
                  examples: [null],
                  deprecated: false,
                },
              ),
            ),
            purchase_items: Type.Optional(
              Type.Object(
                {
                  index: Type.Array(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    {
                      description:
                        'The index or identifier of the [group](/docs/api/purchases)\nto which the item price belongs. The item prices assigned the same index belong to the same group.\n',
                      examples: [null],
                    },
                  ),
                  item_price_id: Type.Array(
                    Type.String({ maxLength: 100, examples: [null], deprecated: false }),
                    {
                      description:
                        'The unique identifier of the [item price](/docs/api/item_prices)\nto be added to the [group](/docs/api/purchases)\n.\n',
                      examples: [null],
                    },
                  ),
                  quantity: Type.Optional(
                    Type.Array(
                      Type.Optional(
                        Codec(
                          Type.Refine(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                            (value) => Number(value) >= 1,
                            () => 'must be >= 1',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                      ),
                      {
                        description:
                          'The quantity of the item price. Applicable only when the [pricing model](/docs/api/item_prices/item_price-object#pricing_model)\nof the item price is anything other than `flat_fee`.\nYou can provide this value whether [multi-decimal pricing](/docs/api/currencies)\nis enabled or disabled.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  unit_amount: Type.Optional(
                    Type.Array(
                      Codec(
                        Type.Refine(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                          (value) => Number(value) >= 0,
                          () => 'must be >= 0',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      {
                        description:
                          'The price or per unit price of the item. You may provide this only when [price overriding](https://www.chargebee.com/docs/2.0/price-override.html)\nis enabled for the site.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  unit_amount_in_decimal: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 39, examples: [null], deprecated: false }),
                      {
                        description:
                          'The decimal representation of the price or per-unit price of the plan. The value is in major units of the currency. Always returned when [multi-decimal pricing](/docs/api/currencies)\nis enabled.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  quantity_in_decimal: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 33, examples: [null], deprecated: false }),
                      {
                        description:
                          'The decimal representation of the quantity of the item purchased. By default [multi-decimal pricing](/docs/api/currencies)\nis enabled for purchase API, it is recommended to use the `purchase_items[quantity_in_decimal][0..n]`\nfor providing quantity-based item prices when multi-decimal pricing is enabled. When multi-decimal pricing is disabled provide the value in `purchase_items[quantity][0..n]`\n.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  trial_end: Type.Optional(
                    Type.Array(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      {
                        description:
                          'The date/time when the trial period of the addon-item price ends. Set it to `0` to add the addon-item without a trial period.  \n**Prerequisites**\n\n* Trial support for purchases must be enabled for the site. Contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support) to enable it.\n* [Addon trials](https://www.chargebee.com/docs/2.0/addons-trial.html) must be enabled for the site.  \n**Constraints**\n\n* Applicable only for addon-item prices. To set the trial period for the subscription, use `subscription_info[trial_end]` instead.\n* Not applicable for plan-item prices or charge-item prices.\n* The value must be a future timestamp or `0`.\n',
                        examples: [null],
                      },
                    ),
                  ),
                },
                {
                  description: 'Parameters for purchase_items\n',
                  examples: [null],
                  deprecated: false,
                },
              ),
            ),
            item_tiers: Type.Optional(
              Type.Object(
                {
                  index: Type.Array(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    {
                      description:
                        'The index or identifier of the [group](/docs/api/purchases)\nto which this tier information belongs. This must be a value from the `purchase_items[index]`\narray.\n',
                      examples: [null],
                    },
                  ),
                  item_price_id: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 100, examples: [null], deprecated: false }),
                      {
                        description:
                          'The unique ID of the item price to which this tier information belongs. This must be a value from the `purchase_items[item_price_id]`\narray.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  starting_unit: Type.Optional(
                    Type.Array(
                      Codec(
                        Type.Refine(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                          (value) => Number(value) >= 1,
                          () => 'must be >= 1',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      {
                        description:
                          'The lowest value of quantity in this tier; this is zero for the lowest tier. For all other tiers, it is the same as `ending_unit_in_decimal`\nof the very next lower tier.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  ending_unit: Type.Optional(
                    Type.Array(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      {
                        description:
                          'The highest value of quantity in this tier. For all other tiers,it must be equal to the `starting_unit_in_decimal`\nof the very next higher tier.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  price: Type.Optional(
                    Type.Array(
                      Type.Optional(
                        Codec(
                          Type.Refine(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                            (value) => Number(value) >= 0,
                            () => 'must be >= 0',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                      ),
                      {
                        description:
                          'The per-unit price for the tier when the `pricing_model`\nis `tiered`\nor `volume`.\nWhen the `pricing_model`\nis `stairstep`\n, it is the total price of the item. The currency units in which this value is expressed [depends](/docs/api/currencies)\non the type of currency.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  starting_unit_in_decimal: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 33, examples: [null], deprecated: false }),
                      {
                        description:
                          'The decimal representation of the lowest value of quantity in this tier. This is zero for the lowest tier. For all other tiers, it is the same as `ending_unit_in_decimal`\nof the next lower tier. Returned only when the pricing_model is `tiered`\n, `volume`\nor `stairstep`\nand [multi-decimal pricing](/docs/api/currencies)\nis enabled.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  ending_unit_in_decimal: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 33, examples: [null], deprecated: false }),
                      {
                        description:
                          'The decimal representation of the highest value of quantity in this tier. This attribute is not applicable for the highest tier. For all other tiers, it must be equal to the `starting_unit_in_decimal`\nof the next higher tier. Returned only when the pricing_model is `tiered`\n, `volume`\nor `stairstep`\nand [multi-decimal pricing](/docs/api/currencies)\nis enabled.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  price_in_decimal: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 39, examples: [null], deprecated: false }),
                      {
                        description:
                          'The decimal representation of the per-unit price for the tier when the `pricing_model`\nis `tiered`\nor `volume`.\nWhen the `pricing_model`\nis `stairstep`\n, it is the decimal representation of the total price for the item. The value is in major units of the currency. Returned when the plan is quantity-based and [multi-decimal pricing](/docs/api/currencies)\nis enabled.\n',
                        examples: [null],
                      },
                    ),
                  ),
                },
                { description: 'Parameters for item_tiers\n', examples: [null], deprecated: false },
              ),
            ),
            shipping_addresses: Type.Optional(
              Type.Object(
                {
                  first_name: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 150, examples: [null], deprecated: false }),
                      {
                        description:
                          'The first name of the contact. This parameter is `mandatory`\nwhen providing shipping information.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  last_name: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 150, examples: [null], deprecated: false }),
                      {
                        description:
                          'The last name of the contact. This parameter is `mandatory`\nwhen providing shipping information.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  email: Type.Optional(
                    Type.Array(
                      Type.String({
                        format: 'email',
                        maxLength: 70,
                        examples: [null],
                        deprecated: false,
                      }),
                      { description: 'The email address.\n', examples: [null] },
                    ),
                  ),
                  company: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 250, examples: [null], deprecated: false }),
                      { description: 'The company name.\n', examples: [null] },
                    ),
                  ),
                  phone: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 50, examples: [null], deprecated: false }),
                      { description: 'The phone number.\n', examples: [null] },
                    ),
                  ),
                  line1: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 150, examples: [null], deprecated: false }),
                      {
                        description:
                          'Address line 1. This parameter is `mandatory`\nwhen providing shipping information.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  line2: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 150, examples: [null], deprecated: false }),
                      { description: 'Address line 2\n', examples: [null] },
                    ),
                  ),
                  line3: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 150, examples: [null], deprecated: false }),
                      { description: 'Address line 3\n', examples: [null] },
                    ),
                  ),
                  city: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 50, examples: [null], deprecated: false }),
                      {
                        description:
                          'The name of the city. This parameter is `mandatory`\nwhen providing shipping information.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  state: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 50, examples: [null], deprecated: false }),
                      { description: 'The state/province name.\n', examples: [null] },
                    ),
                  ),
                  state_code: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 50, examples: [null], deprecated: false }),
                      {
                        description:
                          'The [ISO 3166-2 state/province code](https://www.iso.org/obp/ui/#search)\nwithout the country prefix. Currently supported for USA, Canada and India. For instance, for Arizona (USA), set `state_code`\nas `AZ`\n(not `US-AZ`\n). For Tamil Nadu (India), set as `TN`\n(not `IN-TN`\n). For British Columbia (Canada), set as `BC`\n(not `CA-BC`\n).\n',
                        examples: [null],
                      },
                    ),
                  ),
                  country: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 50, examples: [null], deprecated: false }),
                      {
                        description:
                          'The billing address country of the customer. Must be one of [ISO 3166 alpha-2 country code](https://www.iso.org/iso-3166-country-codes.html).\nThis parameter is `mandatory`\nwhen providing shipping information.\n\n**Note**:\nIf you enter an invalid country code, the system will return an error.  \n**Brexit**\n\nIf you have enabled [EU VAT](https://www.chargebee.com/docs/eu-vat.html) in 2021 or later, or have [manually enable](https://www.chargebee.com/docs/brexit.html#what-needs-to-be-done-in-chargebee) the Brexit configuration, then `XI` (the code for **United Kingdom - Northern Ireland**) is available as an option.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  zip: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 20, examples: [null], deprecated: false }),
                      {
                        description:
                          'Zip or postal code. The number of characters is validated according to the rules [specified here](https://chromium-i18n.appspot.com/ssl-address).\nThis parameter is `mandatory`\nwhen providing shipping information.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  validation_status: Type.Optional(
                    Type.Array(
                      Type.Optional(
                        Type.Union(
                          [
                            Type.Literal('not_validated'),
                            Type.Literal('valid'),
                            Type.Literal('partially_valid'),
                            Type.Literal('invalid'),
                          ],
                          {
                            description:
                              'The address verification status.\n\n* partially_valid - The address is valid for taxability but has not been validated for shipping.\n* valid - Address was validated successfully.\n* invalid - Address is invalid.\n* not_validated - Address is not yet validated.\n',
                            examples: [null],
                            deprecated: false,
                            default: 'not_validated',
                          },
                        ),
                      ),
                      { examples: [null] },
                    ),
                  ),
                },
                {
                  description: 'Parameters for shipping_addresses\n',
                  examples: [null],
                  deprecated: false,
                },
              ),
            ),
            discounts: Type.Optional(
              Type.Object(
                {
                  index: Type.Optional(
                    Type.Array(
                      Codec(
                        Type.Refine(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                          (value) => Number(value) >= 0,
                          () => 'must be >= 0',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      {
                        description:
                          'The index or identifier of the [group](/docs/api/purchases)\nto which this discount or coupon information belongs. This must be a value from the `purchase_items[index]` array. When not provided, the coupon is applied to the first invoice only, irrespective of the values set for [coupon.duration_type](/docs/api/coupons/coupon-object#duration_type) or [coupon.max_redemptions](/docs/api/coupons/coupon-object#max_redemptions). Manual discounts are applied only to the first invoice for the purchase.  \n**See also:**\n[Applying discounts](/docs/api/purchases)\n',
                        examples: [null],
                      },
                    ),
                  ),
                  coupon_id: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 100, examples: [null], deprecated: false }),
                      {
                        description:
                          'The unique ID of a coupon to be applied to the group. Alternatively, you may provide a [coupon code](/docs/api/coupon_codes). Applicable only for [coupons](/docs/api/coupons).  \n**See also:**\n[Applying discounts](/docs/api/purchases)\n',
                        examples: [null],
                      },
                    ),
                  ),
                  percentage: Type.Optional(
                    Type.Array(
                      Codec(
                        Type.Refine(
                          Type.Refine(
                            Type.Refine(
                              Type.String({
                                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                              }),
                              (value) => Number.isFinite(Number(value)),
                              () => 'must be a finite number',
                            ),
                            (value) => Number(value) >= 0.01,
                            () => 'must be >= 0.01',
                          ),
                          (value) => Number(value) <= 100,
                          () => 'must be <= 100',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      {
                        description:
                          'The percentage of the discount. Applicable only for [manual discounts](/docs/api/discounts). For any given array index `i`, provide `discounts[percentage][i]` or `discounts[quantity][i]` or `discounts[amount][i]`  \n**See also:**\n[Applying discounts](/docs/api/purchases)\n',
                        examples: [null],
                      },
                    ),
                  ),
                  quantity: Type.Optional(
                    Type.Array(
                      Codec(
                        Type.Refine(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                          (value) => Number(value) >= 1,
                          () => 'must be >= 1',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      {
                        description:
                          'The discount quantity. Applicable only for [manual discounts](/docs/api/discounts). For any given array index `i`, provide `discounts[percentage][i]` or `discounts[quantity][i]` or `discounts[amount][i]`  \n**See also:**\n[Applying discounts](/docs/api/purchases)\n',
                        examples: [null],
                      },
                    ),
                  ),
                  amount: Type.Optional(
                    Type.Array(
                      Codec(
                        Type.Refine(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                          (value) => Number(value) >= 0,
                          () => 'must be >= 0',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      {
                        description:
                          'The absolute value of the discount. The currency units in which this value is expressed [depends](/docs/api/currencies) on the type of currency. Applicable only for [manual discounts](/docs/api/discounts).\nFor any given array index `i`, you can provide `discounts[percentage][i]` or `discounts[quantity][i]` or `discounts[amount][i]`  \n**See also:**\n[Applying discounts](/docs/api/purchases)\n',
                        examples: [null],
                      },
                    ),
                  ),
                  included_in_mrr: Type.Optional(
                    Type.Array(
                      Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                      {
                        description:
                          'For [manual discounts](/docs/api/discounts), set this to `false` if this manual discount should be excluded from monthly recurring revenue (MRR) calculations for the site. The following prerequisites must be met to allow this parameter to be passed:\n\n* The feature must be [enabled in Chargebee](https://www.chargebee.com/docs/2.0/reporting.html#dashboards_flexible-mrr-calculation).\n* The [site-level](https://www.chargebee.com/docs/2.0/reporting.html#chart_flexible-mrr-calculation) setting must be to include coupons in MRR calculations.\n\n**See also:**\n[Applying discounts](/docs/api/purchases)\n',
                        examples: [null],
                      },
                    ),
                  ),
                },
                { description: 'Parameters for discounts\n', examples: [null], deprecated: false },
              ),
            ),
            subscription_info: Type.Optional(
              Type.Object(
                {
                  index: Type.Array(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    {
                      description:
                        'The index or identifier of the [group](/docs/api/purchases)\nto which this subscription information belongs. This must be a value from the `purchase_items[index]`\narray and the group must be a [subscription group](/docs/api/purchases)\n.\n',
                      examples: [null],
                    },
                  ),
                  subscription_id: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 50, examples: [null], deprecated: false }),
                      {
                        description:
                          'When specifying a [subscription group](/docs/api/purchases)\n, this is the unique identifier of the [subscription](/docs/api/subscriptions)\nto be created. This value must be unique for each subscription group.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  billing_cycles: Type.Optional(
                    Type.Array(
                      Codec(
                        Type.Refine(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                          (value) => Number(value) >= 0,
                          () => 'must be >= 0',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      {
                        description:
                          'The number of billing cycles the subscription runs before canceling. If not provided, then the billing cycles [set for the plan-item price](/docs/api/item_prices/item_price-object#billing_cycles)\nis used.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  contract_term_billing_cycle_on_renewal: Type.Optional(
                    Type.Array(
                      Codec(
                        Type.Refine(
                          Type.Refine(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
                      {
                        description:
                          'Number of billing cycles the new contract term should run for, on contract renewal. The default value is the same as `billing_cycles`\nor a custom value depending on the [site configuration](https://www.chargebee.com/docs/contract-terms.html#configuring-contract-terms)\n.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  trial_end: Type.Optional(
                    Type.Array(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      {
                        description:
                          'End of the trial period for the subscription created for the [subscription group](/docs/api/purchases). This overrides the trial period set for the plan-item price. The value must be in the future, or set it to `0` to have no trial period.  \n**Prerequisites**\n\n* Trial support for purchases must be enabled for the site. Contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support) to enable it.  \n**Note**\n\n* No charges are raised for the group while its subscription is in trial, so a charge-item price cannot be added to the group.\n* When no group in the purchase raises charges, no invoice is created, discounts without `discounts[index]` cannot be passed.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  start_date: Type.Optional(
                    Type.Array(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      { examples: [null] },
                    ),
                  ),
                  meta_data: Type.Optional(
                    Type.Array(Type.Any({ examples: [null], deprecated: false }), {
                      description:
                        "A collection of key-value pairs that provides extra information about the purchase.  \n**Note:**\nThere's a character limit of 65,535.\n\n[Learn more](/docs/api/advanced-features)\n.\n",
                      examples: [null],
                    }),
                  ),
                },
                {
                  description: 'Parameters for subscription_info\n',
                  examples: [null],
                  deprecated: false,
                },
              ),
            ),
            contract_terms: Type.Optional(
              Type.Object(
                {
                  index: Type.Array(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    {
                      description:
                        'The index number of the subscription/one-time group to which the item price is added. Provide a unique number between `0`\nand `9`\n(inclusive) for each group that is to be created. To increase this limit, contact Chargebee Support\n',
                      examples: [null],
                    },
                  ),
                  action_at_term_end: Type.Optional(
                    Type.Array(
                      Type.Optional(
                        Type.Union(
                          [
                            Type.Literal('renew'),
                            Type.Literal('evergreen'),
                            Type.Literal('cancel'),
                            Type.Literal('renew_once'),
                          ],
                          {
                            description:
                              'Action to be taken when the contract term completes.\n\n* renew -\n  * Contract term completes and a new contract term is started for the number of billing cycles specified in [`contract_billing_cycle_on_renewal`](/docs/api/v2/pcv-1/subscriptions/create-subscription-for-customer#contract_term_billing_cycle_on_renewal).\n  * The `action_at_term_end` for the new contract term is set to `renew`.\n* renew_once -\n  Used when you want to renew the contract term just once. Does the following: - Contract term completes and a new contract term is started for the number of billing cycles specified in [`contract_billing_cycle_on_renewal`](/docs/api/v2/pcv-1/subscriptions/create-subscription-for-customer#contract_term_billing_cycle_on_renewal).\n\n  * The `action_at_term_end` for the new contract term is set to `cancel`.\n* evergreen - Contract term completes and the subscription renews.\n* cancel - Contract term completes and subscription is canceled.\n',
                            examples: [null],
                            deprecated: false,
                            default: 'renew',
                          },
                        ),
                      ),
                      { examples: [null] },
                    ),
                  ),
                  cancellation_cutoff_period: Type.Optional(
                    Type.Array(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      {
                        description:
                          'The number of days before [`contract_end`](/docs/api/contract_terms/contract_term-object#contract_end)\n, during which the customer is barred from canceling the contract term. The customer is allowed to cancel the contract term via the Self-Serve Portal only before this period. This allows you to have sufficient time for processing the contract term closure.\n',
                        examples: [null],
                      },
                    ),
                  ),
                },
                {
                  description: 'Parameters for contract_terms\n',
                  examples: [null],
                  deprecated: false,
                },
              ),
            ),
          },
          { examples: [null] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/purchases/estimate',
    describeRoute({
      tags: ['purchases'],
      summary: 'Estimates for purchase',
      description:
        'Returns an estimate for creating a `purchase` resource. The operation works exactly like [Create a purchase](/docs/api/purchases/create-a-purchase), except that only an [estimate](/docs/api/estimates) resource is returned without an actual `purchase` resource being created. The limitations of that operation apply here as well, including the error returned when [multiple business entities](https://www.chargebee.com/docs/2.0/mbe.html) are enabled for the site.\n',
      operationId: 'estimates_for_purchase',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ estimate: EstimateSchema }, { examples: [null] })),
              ),
            },
          },
        },
        '400': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_400Schema)) } },
        },
        '401': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_401Schema)) } },
        },
        '403': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_403Schema)) } },
        },
        '404': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_404Schema)) } },
        },
        '405': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_405Schema)) } },
        },
        '409': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_409Schema)) } },
        },
        '422': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_422Schema)) } },
        },
        '429': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_429Schema)) } },
        },
        '500': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_500Schema)) } },
        },
        '503': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_503Schema)) } },
        },
      },
      deprecated: false,
      security: [{ BasicAuth: [] }],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'chargebee-request-origin-device': Type.Optional(
            Type.String({
              description: 'The device from which the customer has made the request',
              examples: ['Android'],
            }),
          ),
          'chargebee-request-origin-user': Type.Optional(
            Type.String({
              format: 'email',
              description:
                'The email address of your customer/user. Use this when the email address has only ASCII characters.',
              examples: ['user@example.com'],
            }),
          ),
          'chargebee-request-origin-user-encoded': Type.Optional(
            Type.String({
              format: 'email',
              description:
                'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
              examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
            }),
          ),
          'chargebee-request-origin-ip': Type.Optional(
            Type.String({
              pattern:
                '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
              description: 'The IP address of the customer where the request originated',
              examples: ['192.168.1.2'],
            }),
          ),
          'chargebee-event-actions': Type.Optional(
            Type.Literal('all-disabled', {
              description: 'skip all actions to be done on the events',
            }),
          ),
          'chargebee-event-email': Type.Optional(
            Type.Literal('all-disabled', { description: 'skip only emails' }),
          ),
          'chargebee-event-webhook': Type.Optional(
            Type.Literal('all-disabled', { description: ' skip only webhooks' }),
          ),
          'chargebee-business-entity-id': Type.Optional(
            Type.String({
              maxLength: 50,
              description:
                'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            client_profile_id: Type.Optional(
              Type.String({
                maxLength: 50,
                description:
                  "Indicates the Client profile id for the customer. This is applicable only if you use [Chargebee's AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html)\nintegration.\n",
                examples: [null],
                deprecated: false,
              }),
            ),
            customer_id: Type.Optional(
              Type.String({
                maxLength: 50,
                description:
                  'The unique identifier of the [customer](/docs/api/customers)\nthat made this purchase.\n',
                examples: [null],
                deprecated: false,
              }),
            ),
            customer: Type.Optional(
              Type.Object(
                {
                  vat_number: Type.Optional(
                    Type.String({
                      maxLength: 20,
                      description:
                        'VAT number of this customer. If not provided then taxes are not calculated for the estimate. Applicable only when taxes are configured for the EU or UK region. VAT validation is not done for this.\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  vat_number_prefix: Type.Optional(
                    Type.String({
                      maxLength: 10,
                      description:
                        "An overridden value for the first two characters of the [full VAT number](https://en.wikipedia.org/wiki/VAT_identification_number).\nOnly applicable specifically for customers with [billing_address](/docs/api/customers/customer-object#billing_address)\n\n`country`\nas `XI`\n(which is **United Kingdom - Northern Ireland**\n).\n\nWhen you have enabled [EU VAT](https://www.chargebee.com/docs/eu-vat.html)\nin 2021 or have [manually enabled](https://www.chargebee.com/docs/brexit.html#what-needs-to-be-done-in-chargebee)\nthe Brexit configuration, you have the option of setting [billing_address](/docs/api/customers/customer-object#billing_address)\n\n`country`\nas `XI`.\nThat's the code for **United Kingdom - Northern Ireland** .\nThe first two characters of the VAT number in such a case is\n`XI`\nby default. However, if the VAT number was registered in UK, the value should be `GB`.\nSet\n`vat_number_prefix`\nto `GB`\nfor such cases.\n",
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  registered_for_gst: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  taxability: Type.Optional(
                    Type.Union(
                      [Type.Literal('taxable'), Type.Literal('exempt'), Type.Literal('zero_rated')],
                      {
                        description:
                          "Specifies if the customer is liable for tax\n\n* exempt -\n  * Customer is exempted from tax. When using Chargebee's native [Taxes](https://www.chargebee.com/docs/tax.html) feature or when using the [TaxJar integration](https://www.chargebee.com/docs/taxjar.html), no other action is needed.\n  * However, when using our [Avalara integration](https://www.chargebee.com/docs/avalara.html), optionally, specify `entity_code` or `exempt_number` attributes if you use Chargebee's [AvaTax for Sales](https://www.chargebee.com/docs/avalara.html#configuring-tax-exemption) or specify `exemption_details` attribute if you use [Chargebee's AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html) integration. Tax may still be applied by Avalara for certain values of `entity_code`/`exempt_number`/`exemption_details` based on the state/region/province of the taxable address.\n* zero_rated - This option is available only when zero-rated customer taxability is enabled for the site and the site uses [Chargebee Taxes](https://www.chargebee.com/docs/tax.html); third-party tax providers and integrations are not supported. Otherwise taxable line items for the customer are taxed at 0%. These line items have `is_taxed` set to `true`, the tax rate and tax amount set to `0`, and `tax_exempt_reason` set to `zero_rated`. Unlike `exempt`, this option follows the taxable tax path at a zero rate.\n* taxable -\n  Computes tax for the customer based on the [site configuration](https://www.chargebee.com/docs/tax.html).\n  In some cases, depending on the region, shipping_address is needed. If not provided, then billing_address is used to compute tax. If that's not available either, the tax is taken as zero.\n",
                        examples: [null],
                        deprecated: false,
                        default: 'taxable',
                      },
                    ),
                  ),
                  entity_code: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('a'),
                        Type.Literal('b'),
                        Type.Literal('c'),
                        Type.Literal('d'),
                        Type.Literal('e'),
                        Type.Literal('f'),
                        Type.Literal('g'),
                        Type.Literal('h'),
                        Type.Literal('i'),
                        Type.Literal('j'),
                        Type.Literal('k'),
                        Type.Literal('l'),
                        Type.Literal('m'),
                        Type.Literal('n'),
                        Type.Literal('p'),
                        Type.Literal('q'),
                        Type.Literal('r'),
                        Type.Literal('med1'),
                        Type.Literal('med2'),
                      ],
                      {
                        description:
                          "The exemption category of the customer, for USA and Canada. Applicable if you use Chargebee's [AvaTax for Sales integration](https://www.chargebee.com/docs/avalara.html#configuring-tax-exemption)\n.\n\n* med2 - US Medical Device Excise Tax with taxable sales tax\n* med1 - US Medical Device Excise Tax with exempt sales tax\n* b - State government\n* c - Tribe/Status Indian/Indian Band\n* a - Federal government\n* f - Religious organization\n* g - Resale\n* d - Foreign diplomat\n* e - Charitable or benevolent organization\n* j - Direct pay permit\n* k - Direct mail\n* h - Commercial agricultural production\n* i - Industrial production/manufacturer\n* n - Local government\n* l - Other or custom\n* m - Educational organization\n* r - Non-resident\n* p - Commercial aquaculture\n* q - Commercial Fishery\n",
                        examples: [null],
                        deprecated: false,
                      },
                    ),
                  ),
                  exempt_number: Type.Optional(
                    Type.String({
                      maxLength: 100,
                      description:
                        "Any string value that will cause the sale to be exempted. Use this if your finance team manually verifies and tracks exemption certificates. Applicable if you use Chargebee's [AvaTax for Sales integration](https://www.chargebee.com/docs/avalara.html#configuring-tax-exemption)\n.\n",
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  exemption_details: Type.Optional(
                    Type.Array(Type.Any({ examples: [null] }), {
                      description:
                        "Indicates the exemption information. You can customize customer exemption based on specific Location, Tax level (Federal, State, County and Local), Category of Tax or specific Tax Name. This is applicable only if you use [Chargebee's AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html)\nintegration.\nTo know more about what values you need to provide, refer to this [Avalara's API document](https://developer.avalara.com/communications/dev-guide_rest_v2/customizing-transactions/sample-transactions/exemption/)\n.\n",
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  customer_type: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('residential'),
                        Type.Literal('business'),
                        Type.Literal('senior_citizen'),
                        Type.Literal('industrial'),
                      ],
                      {
                        description:
                          "Indicates the type of the customer. This is applicable only if you use [Chargebee's AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html)\nintegration.\n\n* business - When the purchase is made at a place of business\n* residential - When the purchase is made by a customer for home use\n* industrial - When the purchase is made by an industrial business\n* senior_citizen - When the purchase is made by a customer who meets the jurisdiction requirements to be considered a senior citizen and qualifies for senior citizen tax breaks\n",
                        examples: [null],
                        deprecated: false,
                      },
                    ),
                  ),
                },
                { description: 'Parameters for customer\n', examples: [null], deprecated: false },
              ),
            ),
            billing_address: Type.Optional(
              Type.Object(
                {
                  line1: Type.Optional(
                    Type.String({
                      maxLength: 150,
                      description: 'Address line 1\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  line2: Type.Optional(
                    Type.String({
                      maxLength: 150,
                      description: 'Address line 2\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  line3: Type.Optional(
                    Type.String({
                      maxLength: 150,
                      description: 'Address line 3\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  city: Type.Optional(
                    Type.String({
                      maxLength: 50,
                      description: 'The name of the city.\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  state_code: Type.Optional(
                    Type.String({
                      maxLength: 50,
                      description:
                        'The [ISO 3166-2 state/province code](https://www.iso.org/obp/ui/#search/code)\nwithout the country prefix. Currently supported for USA, Canada and India. For instance, for Arizona (USA), set `state_code`\nas `AZ`\n(not `US-AZ`\n). For Tamil Nadu (India), set as `TN`\n(not `IN-TN`\n). For British Columbia (Canada), set as `BC`\n(not `CA-BC`\n).\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  zip: Type.Optional(
                    Type.String({
                      maxLength: 20,
                      description:
                        'Zip or postal code. The number of characters is validated according to the rules [specified here](https://chromium-i18n.appspot.com/ssl-address)\n.\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  country: Type.Optional(
                    Type.String({
                      maxLength: 50,
                      description:
                        'The billing address country of the customer. Must be one of [ISO 3166 alpha-2 country code](https://www.iso.org/iso-3166-country-codes.html)\n.\n\n**Note**:\nIf you enter an invalid country code, the system will return an error.  \n**Brexit**\n\nIf you have enabled [EU VAT](https://www.chargebee.com/docs/eu-vat.html) in 2021 or later, or have [manually enable](https://www.chargebee.com/docs/brexit.html#what-needs-to-be-done-in-chargebee) the Brexit configuration, then `XI` (the code for **United Kingdom - Northern Ireland**) is available as an option.\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  validation_status: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('not_validated'),
                        Type.Literal('valid'),
                        Type.Literal('partially_valid'),
                        Type.Literal('invalid'),
                      ],
                      {
                        description:
                          'The address verification status.\n\n* valid - Address was validated successfully.\n* partially_valid - The address is valid for taxability but has not been validated for shipping.\n* invalid - Address is invalid.\n* not_validated - Address is not yet validated.\n',
                        examples: [null],
                        deprecated: false,
                        default: 'not_validated',
                      },
                    ),
                  ),
                },
                {
                  description: 'Parameters for billing_address\n',
                  examples: [null],
                  deprecated: false,
                },
              ),
            ),
            purchase_items: Type.Optional(
              Type.Object(
                {
                  index: Type.Array(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    {
                      description:
                        'The index or identifier of the [group](/docs/api/purchases)\nto which the item price belongs. The item prices assigned the same index belong to the same group.\n',
                      examples: [null],
                    },
                  ),
                  item_price_id: Type.Array(
                    Type.String({ maxLength: 100, examples: [null], deprecated: false }),
                    {
                      description:
                        'The unique identifier of the [item price](/docs/api/item_prices)\nto be added to the [group](/docs/api/purchases)\n.\n',
                      examples: [null],
                    },
                  ),
                  quantity: Type.Optional(
                    Type.Array(
                      Type.Optional(
                        Codec(
                          Type.Refine(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                            (value) => Number(value) >= 1,
                            () => 'must be >= 1',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                      ),
                      {
                        description:
                          'The quantity of the item price. Applicable only when the [pricing model](/docs/api/item_prices/item_price-object#pricing_model)\nof the item price is anything other than `flat_fee`.\nYou can provide this value whether [multi-decimal pricing](/docs/api/currencies)\nis enabled or disabled.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  unit_amount: Type.Optional(
                    Type.Array(
                      Codec(
                        Type.Refine(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                          (value) => Number(value) >= 0,
                          () => 'must be >= 0',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      {
                        description:
                          'The price or per unit price of the item. You may provide this only when [price overriding](https://www.chargebee.com/docs/2.0/price-override.html)\nis enabled for the site.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  unit_amount_in_decimal: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 39, examples: [null], deprecated: false }),
                      {
                        description:
                          'The decimal representation of the price or per-unit price of the plan. The value is in major units of the currency. Always returned when [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  quantity_in_decimal: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 33, examples: [null], deprecated: false }),
                      {
                        description:
                          'The decimal representation of the quantity of the item purchased. By default [multi-decimal pricing](/docs/api/getting-started)\nis enabled for purchase API, it is recommended to use the `purchase_items[quantity_in_decimal][0..n]`\nfor providing quantity-based item prices when multi-decimal pricing is enabled. When multi-decimal pricing is disabled provide the value in `purchase_items[quantity][0..n]`\n.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  trial_end: Type.Optional(
                    Type.Array(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      {
                        description:
                          'The date/time when the trial period of the addon-item price ends. Set it to `0` to add the addon-item without a trial period.  \n**Prerequisites**\n\n* Trial support for purchases must be enabled for the site. Contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support) to enable it.\n* [Addon trials](https://www.chargebee.com/docs/2.0/addons-trial.html) must be enabled for the site.  \n**Constraints**\n\n* Applicable only for addon-item prices. To set the trial period for the subscription, use `subscription_info[trial_end]` instead.\n* Not applicable for plan-item prices or charge-item prices.\n* The value must be a future timestamp or `0`.\n',
                        examples: [null],
                      },
                    ),
                  ),
                },
                {
                  description: 'Parameters for purchase_items\n',
                  examples: [null],
                  deprecated: false,
                },
              ),
            ),
            item_tiers: Type.Optional(
              Type.Object(
                {
                  index: Type.Array(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    {
                      description:
                        'The index or identifier of the [group](/docs/api/purchases)\nto which this tier information belongs. This must be a value from the `purchase_items[index]`\narray.\n',
                      examples: [null],
                    },
                  ),
                  item_price_id: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 100, examples: [null], deprecated: false }),
                      {
                        description:
                          'The unique ID of the item price to which this tier information belongs. This must be a value from the `purchase_items[item_price_id]`\narray.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  starting_unit: Type.Optional(
                    Type.Array(
                      Codec(
                        Type.Refine(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                          (value) => Number(value) >= 1,
                          () => 'must be >= 1',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      {
                        description:
                          'The lowest value of quantity in this tier; this is zero for the lowest tier. For all other tiers, it is the same as `ending_unit_in_decimal`\nof the very next lower tier.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  ending_unit: Type.Optional(
                    Type.Array(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      {
                        description:
                          'The highest value of quantity in this tier. For all other tiers,it must be equal to the `starting_unit_in_decimal`\nof the very next higher tier.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  price: Type.Optional(
                    Type.Array(
                      Type.Optional(
                        Codec(
                          Type.Refine(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                            (value) => Number(value) >= 0,
                            () => 'must be >= 0',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                      ),
                      {
                        description:
                          'The per-unit price for the tier when the `pricing_model`\nis `tiered`\nor `volume`.\nWhen the `pricing_model`\nis `stairstep`\n, it is the total price of the item. The currency units in which this value is expressed [depends](/docs/api/currencies)\non the type of currency.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  starting_unit_in_decimal: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 33, examples: [null], deprecated: false }),
                      {
                        description:
                          'The decimal representation of the lowest value of quantity in this tier. This is zero for the lowest tier. For all other tiers, it is the same as `ending_unit_in_decimal`\nof the next lower tier. Returned only when the pricing_model is `tiered`\n, `volume`\nor `stairstep`\nand [multi-decimal pricing](/docs/api/currencies)\nis enabled.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  ending_unit_in_decimal: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 33, examples: [null], deprecated: false }),
                      {
                        description:
                          'The decimal representation of the highest value of quantity in this tier. This attribute is not applicable for the highest tier. For all other tiers, it must be equal to the `starting_unit_in_decimal`\nof the next higher tier. Returned only when the pricing_model is `tiered`\n, `volume`\nor `stairstep`\nand [multi-decimal pricing](/docs/api/currencies)\nis enabled.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  price_in_decimal: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 39, examples: [null], deprecated: false }),
                      {
                        description:
                          'The decimal representation of the per-unit price for the tier when the `pricing_model`\nis `tiered`\nor `volume`.\nWhen the `pricing_model`\nis `stairstep`\n, it is the decimal representation of the total price for the item. The value is in major units of the currency. Returned when the plan is quantity-based and [multi-decimal pricing](/docs/api/currencies)\nis enabled.\n',
                        examples: [null],
                      },
                    ),
                  ),
                },
                { description: 'Parameters for item_tiers\n', examples: [null], deprecated: false },
              ),
            ),
            shipping_addresses: Type.Optional(
              Type.Object(
                {
                  first_name: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 150, examples: [null], deprecated: false }),
                      {
                        description:
                          'The first name of the contact. This parameter is `mandatory`\nwhen providing shipping information.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  last_name: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 150, examples: [null], deprecated: false }),
                      {
                        description:
                          'The last name of the contact. This parameter is `mandatory`\nwhen providing shipping information.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  email: Type.Optional(
                    Type.Array(
                      Type.String({
                        format: 'email',
                        maxLength: 70,
                        examples: [null],
                        deprecated: false,
                      }),
                      { description: 'The email address.\n', examples: [null] },
                    ),
                  ),
                  company: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 250, examples: [null], deprecated: false }),
                      { description: 'The company name.\n', examples: [null] },
                    ),
                  ),
                  phone: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 50, examples: [null], deprecated: false }),
                      { description: 'The phone number.\n', examples: [null] },
                    ),
                  ),
                  line1: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 150, examples: [null], deprecated: false }),
                      {
                        description:
                          'Address line 1. This parameter is `mandatory`\nwhen providing shipping information.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  line2: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 150, examples: [null], deprecated: false }),
                      { description: 'Address line 2\n', examples: [null] },
                    ),
                  ),
                  line3: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 150, examples: [null], deprecated: false }),
                      { description: 'Address line 3\n', examples: [null] },
                    ),
                  ),
                  city: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 50, examples: [null], deprecated: false }),
                      {
                        description:
                          'The name of the city. This parameter is `mandatory`\nwhen providing shipping information.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  state: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 50, examples: [null], deprecated: false }),
                      { description: 'The state/province name.\n', examples: [null] },
                    ),
                  ),
                  state_code: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 50, examples: [null], deprecated: false }),
                      {
                        description:
                          'The [ISO 3166-2 state/province code](https://www.iso.org/obp/ui/#search)\nwithout the country prefix. Currently supported for USA, Canada and India. For instance, for Arizona (USA), set `state_code`\nas `AZ`\n(not `US-AZ`\n). For Tamil Nadu (India), set as `TN`\n(not `IN-TN`\n). For British Columbia (Canada), set as `BC`\n(not `CA-BC`\n).\n',
                        examples: [null],
                      },
                    ),
                  ),
                  country: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 50, examples: [null], deprecated: false }),
                      {
                        description:
                          'The billing address country of the customer. Must be one of [ISO 3166 alpha-2 country code](https://www.iso.org/iso-3166-country-codes.html).\nThis parameter is `mandatory`\nwhen providing shipping information.\n\n**Note**:\nIf you enter an invalid country code, the system will return an error.  \n**Brexit**\n\nIf you have enabled [EU VAT](https://www.chargebee.com/docs/eu-vat.html) in 2021 or later, or have [manually enable](https://www.chargebee.com/docs/brexit.html#what-needs-to-be-done-in-chargebee) the Brexit configuration, then `XI` (the code for **United Kingdom - Northern Ireland**) is available as an option.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  zip: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 20, examples: [null], deprecated: false }),
                      {
                        description:
                          'Zip or postal code. The number of characters is validated according to the rules [specified here](https://chromium-i18n.appspot.com/ssl-address).\nThis parameter is `mandatory`\nwhen providing shipping information.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  validation_status: Type.Optional(
                    Type.Array(
                      Type.Optional(
                        Type.Union(
                          [
                            Type.Literal('not_validated'),
                            Type.Literal('valid'),
                            Type.Literal('partially_valid'),
                            Type.Literal('invalid'),
                          ],
                          {
                            description:
                              'The address verification status.\n\n* partially_valid - The address is valid for taxability but has not been validated for shipping.\n* valid - Address was validated successfully.\n* invalid - Address is invalid.\n* not_validated - Address is not yet validated.\n',
                            examples: [null],
                            deprecated: false,
                            default: 'not_validated',
                          },
                        ),
                      ),
                      { examples: [null] },
                    ),
                  ),
                },
                {
                  description: 'Parameters for shipping_addresses\n',
                  examples: [null],
                  deprecated: false,
                },
              ),
            ),
            discounts: Type.Optional(
              Type.Object(
                {
                  index: Type.Optional(
                    Type.Array(
                      Codec(
                        Type.Refine(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                          (value) => Number(value) >= 0,
                          () => 'must be >= 0',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      {
                        description:
                          'The index or identifier of the [group](/docs/api/purchases)\nto which this discount or coupon information belongs. This must be a value from the `purchase_items[index]` array. When not provided, the coupon is applied to the first invoice only, irrespective of the values set for [coupon.duration_type](/docs/api/coupons/coupon-object#duration_type) or [coupon.max_redemptions](/docs/api/coupons/coupon-object#max_redemptions). Manual discounts are applied only to the first invoice for the purchase.  \n**See also:**\n[Applying discounts](/docs/api/purchases)\n',
                        examples: [null],
                      },
                    ),
                  ),
                  coupon_id: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 100, examples: [null], deprecated: false }),
                      {
                        description:
                          'The unique ID of a coupon to be applied to the group. Alternatively, you may provide a [coupon code](/docs/api/coupon_codes). Applicable only for [coupons](/docs/api/coupons).  \n**See also:**\n[Applying discounts](/docs/api/purchases)\n',
                        examples: [null],
                      },
                    ),
                  ),
                  percentage: Type.Optional(
                    Type.Array(
                      Codec(
                        Type.Refine(
                          Type.Refine(
                            Type.Refine(
                              Type.String({
                                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                              }),
                              (value) => Number.isFinite(Number(value)),
                              () => 'must be a finite number',
                            ),
                            (value) => Number(value) >= 0.01,
                            () => 'must be >= 0.01',
                          ),
                          (value) => Number(value) <= 100,
                          () => 'must be <= 100',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      {
                        description:
                          'The percentage of the discount. Applicable only for [manual discounts](/docs/api/discounts). For any given array index `i`, provide `discounts[percentage][i]` or `discounts[quantity][i]` or `discounts[amount][i]`  \n**See also:**\n[Applying discounts](/docs/api/purchases)\n',
                        examples: [null],
                      },
                    ),
                  ),
                  quantity: Type.Optional(
                    Type.Array(
                      Codec(
                        Type.Refine(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                          (value) => Number(value) >= 1,
                          () => 'must be >= 1',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      {
                        description:
                          'The discount quantity. Applicable only for [manual discounts](/docs/api/discounts). For any given array index `i`, provide `discounts[percentage][i]` or `discounts[quantity][i]` or `discounts[amount][i]`  \n**See also:**\n[Applying discounts](/docs/api/purchases)\n',
                        examples: [null],
                      },
                    ),
                  ),
                  amount: Type.Optional(
                    Type.Array(
                      Codec(
                        Type.Refine(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                          (value) => Number(value) >= 0,
                          () => 'must be >= 0',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      {
                        description:
                          'The absolute value of the discount. The currency units in which this value is expressed [depends](/docs/api/currencies) on the type of currency. Applicable only for [manual discounts](/docs/api/discounts).\n\nFor any given array index `i`, provide `discounts[percentage][i]` or `discounts[quantity][i]` or `discounts[amount][i]`  \n**See also:**\n[Applying discounts](/docs/api/purchases)\n',
                        examples: [null],
                      },
                    ),
                  ),
                  included_in_mrr: Type.Optional(
                    Type.Array(
                      Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                      {
                        description:
                          'For [manual discounts](/docs/api/discounts), set this to `false` if this manual discount should be excluded from monthly recurring revenue (MRR) calculations for the site. The following prerequisites must be met to allow this parameter to be passed:\n\n* The feature must be [enabled in Chargebee](https://www.chargebee.com/docs/2.0/reporting.html#dashboards_flexible-mrr-calculation).\n* The [site-level](https://www.chargebee.com/docs/2.0/reporting.html#chart_flexible-mrr-calculation) setting must be to include coupons in MRR calculations.\n\n**See also:**\n[Applying discounts](/docs/api/purchases)\n',
                        examples: [null],
                      },
                    ),
                  ),
                },
                { description: 'Parameters for discounts\n', examples: [null], deprecated: false },
              ),
            ),
            subscription_info: Type.Optional(
              Type.Object(
                {
                  index: Type.Array(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    {
                      description:
                        'The index or identifier of the [group](/docs/api/purchases)\nto which this subscription information belongs. This must be a value from the `purchase_items[index]`\narray and the group must be a [subscription group](/docs/api/purchases)\n.\n',
                      examples: [null],
                    },
                  ),
                  subscription_id: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 50, examples: [null], deprecated: false }),
                      {
                        description:
                          'When specifying a [subscription group](/docs/api/purchases)\n, this is the unique identifier of the [subscription](/docs/api/subscriptions)\nto be created. This value must be unique for each subscription group.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  billing_cycles: Type.Optional(
                    Type.Array(
                      Codec(
                        Type.Refine(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                          (value) => Number(value) >= 0,
                          () => 'must be >= 0',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      {
                        description:
                          'The number of billing cycles the subscription runs before canceling. If not provided, then the billing cycles [set for the plan-item price](/docs/api/item_prices/item_price-object#billing_cycles)\nis used.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  contract_term_billing_cycle_on_renewal: Type.Optional(
                    Type.Array(
                      Codec(
                        Type.Refine(
                          Type.Refine(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
                      {
                        description:
                          'Number of billing cycles the new contract term should run for, on contract renewal. The default value is the same as `billing_cycles`\nor a custom value depending on the [site configuration](https://www.chargebee.com/docs/contract-terms.html#configuring-contract-terms)\n.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  trial_end: Type.Optional(
                    Type.Array(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      {
                        description:
                          'End of the trial period for the subscription estimated for the [subscription group](/docs/api/purchases). This overrides the trial period set for the plan-item price. The value must be in the future, or set it to `0` to have no trial period.  \n**Prerequisites**\n\n* Trial support for purchases must be enabled for the site. Contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support) to enable it.  \n**Note**\n\n* Charges for the group are not included in the invoice estimate while its subscription is in trial, so a charge-item price cannot be added to the group.\n* When no group in the purchase raises charges, the invoice estimate is empty and discounts without `discounts[index]` cannot be passed.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  start_date: Type.Optional(
                    Type.Array(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      { examples: [null] },
                    ),
                  ),
                },
                {
                  description: 'Parameters for subscription_info\n',
                  examples: [null],
                  deprecated: false,
                },
              ),
            ),
            contract_terms: Type.Optional(
              Type.Object(
                {
                  index: Type.Array(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    {
                      description:
                        'The index number of the subscription/one-time group to which the item price is added. Provide a unique number between `0`\nand `9`\n(inclusive) for each group that is to be created. To increase this limit, contact Chargebee Support\n',
                      examples: [null],
                    },
                  ),
                  action_at_term_end: Type.Optional(
                    Type.Array(
                      Type.Optional(
                        Type.Union(
                          [
                            Type.Literal('renew'),
                            Type.Literal('evergreen'),
                            Type.Literal('cancel'),
                            Type.Literal('renew_once'),
                          ],
                          {
                            description:
                              'Action to be taken when the contract term completes.\n\n* renew -\n  * Contract term completes and a new contract term is started for the number of billing cycles specified in [`contract_billing_cycle_on_renewal`](/docs/api/v2/pcv-1/subscriptions/create-subscription-for-customer#contract_term_billing_cycle_on_renewal).\n  * The `action_at_term_end` for the new contract term is set to `renew`.\n* renew_once -\n  Used when you want to renew the contract term just once. Does the following: - Contract term completes and a new contract term is started for the number of billing cycles specified in [`contract_billing_cycle_on_renewal`](/docs/api/v2/pcv-1/subscriptions/create-subscription-for-customer#contract_term_billing_cycle_on_renewal).\n\n  * The `action_at_term_end` for the new contract term is set to `cancel`.\n* evergreen - Contract term completes and the subscription renews.\n* cancel - Contract term completes and subscription is canceled.\n',
                            examples: [null],
                            deprecated: false,
                            default: 'renew',
                          },
                        ),
                      ),
                      { examples: [null] },
                    ),
                  ),
                  cancellation_cutoff_period: Type.Optional(
                    Type.Array(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      {
                        description:
                          'The number of days before [`contract_end`](/docs/api/contract_terms/contract_term-object#contract_end)\n, during which the customer is barred from canceling the contract term. The customer is allowed to cancel the contract term via the Self-Serve Portal only before this period. This allows you to have sufficient time for processing the contract term closure.\n',
                        examples: [null],
                      },
                    ),
                  ),
                },
                {
                  description: 'Parameters for contract_terms\n',
                  examples: [null],
                  deprecated: false,
                },
              ),
            ),
          },
          { examples: [null] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
