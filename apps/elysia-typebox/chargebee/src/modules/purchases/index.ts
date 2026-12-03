import { Elysia } from 'elysia'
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
} from '../../components/schemas'
import { PurchasesModel } from './model'

export const purchases = new Elysia()
  .model({
    _400: _400Schema,
    _401: _401Schema,
    _403: _403Schema,
    _404: _404Schema,
    _405: _405Schema,
    _409: _409Schema,
    _422: _422Schema,
    _429: _429Schema,
    _500: _500Schema,
    _503: _503Schema,
    Estimate: EstimateSchema,
    Purchase: PurchaseSchema,
  })
  .post('/purchases', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PurchasesModel.create_a_purchaseHeaders,
    body: PurchasesModel.create_a_purchaseBody,
    response: {
      200: PurchasesModel.create_a_purchaseResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['purchases'],
      summary: 'Create a purchase',
      description:
        "Creates a `purchase` resource. A purchase can contain one or more of the following:\n\n* subscriptions (a [subscription](/docs/api/subscriptions) resource consists of item prices such that at least one of the item prices belongs to an [item](/docs/api/items) of `type` `plan`.)\n* group of one-time charges (aka [charge item prices](/docs/api/item_prices))\n\nWhen you call this API, the invoices for the subscription(s) and one-time charge(s) are created immediately and not left [unbilled](/docs/api/subscriptions/create-subscription-for-items#invoice_immediately)\n. The exception is a subscription group whose subscription starts in trial, which is possible when trial support for purchases is enabled for the site. No charges are raised for such a group until the trial ends. When no group in the purchase raises charges, no invoice is created and `purchase.invoice_ids` is empty.  \n**Note**\n\nProviding `shipping_addresses[]` is required when the [Orders feature](https://www.chargebee.com/docs/2.0/orders.html#configuration_step-1-configure-site-wide-settings) has been enabled.\n\n### Specifying `purchase_item` groups\n\nWhen creating a purchase, you must specify the *group* or `index` to which each item price belongs. You can do this by setting the `purchase_items[index]` for each item price. Item prices with the same `purchase_items[index]` belong to the same group.\nThe grouping of item prices allows you to specify the `discounts[]` applicable for each group and indicate which item prices should be added to any subscriptions you want to create. Groups can be one of two types:\n\n* Subscription groups\n* One-time charge groups\n\nThe following subsections describe the types of groups in detail.  \n**Note**\n\nYou can specify up to 10 groups,\n\n* with a recommended subscription group of 5. To increase this limit to a maximum of 8, contact eap@chargebee.com.\n* with a maximum of 10 one-time charge groups by default.\n\nThe total limit for group items for a single purchase is 60.\n\n#### Subscription groups\n\nTo create a subscription, specify a *subscription group* . A subscription [group](/docs/api/purchases) is a group of item prices that contains exactly one item price of `type` `plan`. Multi-plan subscriptions are not supported: a group cannot contain more than one plan item price. To create multiple subscriptions, provide multiple subscription groups. Plans in different groups can belong to different [item families](/docs/api/item_families). When item families are enabled, item prices in one group must belong to the same item family as that group's plan.  \n**Note**\n\nA subscription group can have up to 20 non-plan item prices. To increase this limit to a maximum of 60, contact eap@chargebee.com.\n\n#### Custom Fields\n\nPurchase API supports custom fields of Subscriptions, use the following format to specify custom fields in Purchase API: **`subscription_info[custom_field]`**.\n\n#### One-time charge groups\n\nA one-time charge [group](/docs/api/purchases) is a group of charge item prices (i.e. item prices belonging to items of `type` `charge`). Charge item prices can be added to subscription groups as well. The charges within and across each one-time group must be unique.  \n**Note**\n\n* A one-time charge group can have up to 20 item prices. To increase this limit to a maximum of 60, contact eap@chargebee.com.\n* A charge item price can only be added to a single one-time charge group. However, it can be part of multiple [subscription groups](/docs/api/purchases).\n\n### Applying discounts\n\nDiscounts, both [manual discounts](/docs/api/discounts) and [coupons](/docs/api/coupons), can be applied to groups by specifying the `discounts[]` array. You cannot target one item price in a group. A manual discount applies to the invoice for the group. A coupon with [apply_on](/docs/api/coupons/coupon-object#apply_on) set to `invoice_amount` applies to the invoice `sub_total`. A coupon configured for specific item prices applies only to those item prices.\n\nThe following table describes the method of application based on whether `discounts[index][i]` is provided:  \n\n|                      |                                                                                                                                                                   **`discounts[index][i]` is provided**                                                                                                                                                                    |                                                                                                                                                                                                                 **`discounts[index][i]` is not provided**                                                                                                                                                                                                                  |\n|----------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|\n| **Coupons**          | * The coupon is applied exclusively to the invoice for group `i`. * The coupon is applied exclusively to the invoice created immediately upon invoking this API. * If group `i` is a [subscription group](/docs/api/purchases), then the coupon is applied to invoices for subscription renewals based on coupon attributes such as `duration_type` and `max_redemptions`. | * The coupon must have [apply_on](/docs/api/coupons/coupon-object#apply_on) set to `invoice_amount`. A coupon configured for specific item prices is rejected unless you pass `discounts[index][i]`. * The coupon is applied to the first invoice only, irrespective of [coupon.duration_type](/docs/api/coupons/coupon-object#duration_type) or [coupon.max_redemptions](/docs/api/coupons/coupon-object#max_redemptions). * The coupon is not applied to later invoices. |\n| **Manual discounts** | * The manual discount is applied exclusively to the invoice for group `i`. * The manual discount is applied exclusively to the invoice created immediately upon invoking this API. * The manual discount is not applied to subsequent invoices, such as those generated upon subscription renewal.                                                                         | * The manual discount is applied only to the first invoice for the purchase. * The manual discount is not applied to later invoices.                                                                                                                                                                                                                                                                                                                                       |\n\n**Note**\n\nFor a subscription group whose subscription is in trial, no invoice is created for the group when this API is invoked. A discount with `discounts[index][i]` set to that group is kept on the subscription and applied when the subscription is first invoiced. A discount without `discounts[index][i]` applies only to the first invoice, so it cannot be passed when the purchase creates no invoice.\n\n### Limitations\n\nItem prices in a subscription group are validated the same way as in [Create a subscription](/docs/api/subscriptions/create-subscription-for-items). This operation also has the following limitations.\n\n#### Item prices\n\n* A subscription group contains exactly one item price of `type` `plan`. You cannot create one subscription with more than one plan item price. Multi-plan subscriptions are not supported.\n* Plans in different subscription groups can belong to different [item families](/docs/api/item_families). When item families are enabled, item prices in one group must belong to the same item family as that group's plan.\n* You cannot set a service period for a charge. This operation has no equivalent of [subscription_items[service_period_days]](/docs/api/subscriptions/create-subscription-for-items#subscription_items_service_period_days).\n\n#### Subscriptions\n\n* You cannot set [free_period](/docs/api/subscriptions/create-subscription-for-items#free_period).\n* You cannot set [start_date](/docs/api/subscriptions/create-subscription-for-items#start_date). Each subscription starts immediately. A group can start in trial only when trial support for purchases is enabled and you set `subscription_info[trial_end]`.\n* [Calendar billing](https://www.chargebee.com/docs/calendar-billing.html#alignment-of-billing-date) settings for the site apply. You cannot override them with [billing_alignment_mode](/docs/api/subscriptions/create-subscription-for-items#billing_alignment_mode).\n* Each subscription uses the customer's [auto_collection](/docs/api/customers/customer-object#auto_collection). You cannot override it for the subscription.\n* Only the current term is charged. You cannot set [terms_to_charge](/docs/api/subscriptions/create-subscription-for-items#terms_to_charge).\n* You cannot create [ramps](/docs/api/ramps) or schedule a subscription change in this request. After the subscriptions are created, use [Create a subscription ramp](/docs/api/ramps/create-a-ramp) or [Update a subscription](/docs/api/subscriptions/update-subscription-for-items).\n* The `purchase` resource cannot be changed after it is created. Update each subscription with the subscription operations.\n\n#### Multiple business entities\n\nThis operation does not accept [business_entity_id](/docs/api/subscriptions/create-subscription-for-items#business_entity_id). Calling it on a site where [multiple business entities](https://www.chargebee.com/docs/2.0/mbe.html) are enabled returns an error.\n\n#### Invoices\n\n* When the purchase raises invoiceable charges and [consolidated invoicing](https://www.chargebee.com/docs/2.0/consolidated-invoicing.html) is enabled for the customer, Chargebee consolidates those charges. Subscription differences can still produce more than one invoice. When consolidated invoicing is disabled, each subscription gets its own invoice. A trial-only purchase, where every subscription group starts in trial and no one-time charges are raised, creates no invoice and `purchase.invoice_ids` is empty.\n* Invoices for subscriptions and one-time charges are created immediately and are not left [unbilled](/docs/api/subscriptions/create-subscription-for-items#invoice_immediately). A subscription group that starts in trial is the exception: no charges are raised for that group until the trial ends.\n* This operation does not accept a net-term parameter. Net terms already set on the customer still apply. When those terms are greater than zero, the invoice is posted and payment collection waits until the due date. When the terms are zero and the customer's [auto_collection](/docs/api/customers/customer-object#auto_collection) is `on`, Chargebee attempts to collect payment while closing the invoice. The operation fails if the customer has no valid payment method, or if collection fails. When `auto_collection` is `off`, the invoice is closed with payment due.\n",
      operationId: 'create_a_purchase',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/purchases/estimate', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PurchasesModel.estimates_for_purchaseHeaders,
    body: PurchasesModel.estimates_for_purchaseBody,
    response: {
      200: PurchasesModel.estimates_for_purchaseResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['purchases'],
      summary: 'Estimates for purchase',
      description:
        'Returns an estimate for creating a `purchase` resource. The operation works exactly like [Create a purchase](/docs/api/purchases/create-a-purchase), except that only an [estimate](/docs/api/estimates) resource is returned without an actual `purchase` resource being created. The limitations of that operation apply here as well, including the error returned when [multiple business entities](https://www.chargebee.com/docs/2.0/mbe.html) are enabled for the site.\n',
      operationId: 'estimates_for_purchase',
      security: [{ BasicAuth: [] }],
    },
  })
