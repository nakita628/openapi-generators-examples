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
  CardSchema,
  ContactSchema,
  CustomerSchema,
  CustomerEntitlementSchema,
  EmailLogSchema,
  EstimateSchema,
  HierarchySchema,
  InvoiceSchema,
  PaymentSourceSchema,
  PaymentVoucherSchema,
  QuoteSchema,
  QuotedRampSchema,
  QuotedSubscriptionSchema,
  ResourceMigrationSchema,
  SubscriptionSchema,
  ThirdPartyPaymentMethodSchema,
  TransactionSchema,
  UnbilledChargeSchema,
} from '../components'

export const customersHandler = new Hono()
  .post(
    '/customers/:customer-id/import_for_items',
    describeRoute({
      tags: ['customers'],
      summary: 'Import a subscription',
      description:
        'Imports a [subscription](/docs/api/subscriptions) for an existing [customer](/docs/api/customers).\n\nUse this operation when migrating subscriptions from another billing system.  \n\n### Prerequisites \\& Constraints\n\nIf you are calling this operation on your live site, ensure you have [requested Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support) to enable it; otherwise the API may return an "API not enabled" error.  \n\n### Impacts\n\n**Subscription**  \nA subscription is created for the customer with the details provided in the request.  \n**Invoice and payment**  \nWhen `create_current_term_invoice` is `true`, an invoice is created for the current term.\n',
      operationId: 'import_subscription_for_items',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    subscription: v.pipe(
                      SubscriptionSchema,
                      v.description('Resource object representing subscription\n'),
                    ),
                    customer: v.pipe(
                      CustomerSchema,
                      v.description('Resource object representing customer\n'),
                    ),
                    card: v.optional(
                      v.pipe(CardSchema, v.description('Resource object representing card\n')),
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
    validator('param', v.object({ 'customer-id': v.string() })),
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
        v.looseObject({
          exhausted_coupon_ids: v.optional(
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
                'Specifies the IDs of [coupons](/docs/api/coupons)\nto be marked as exhausted. This parameter accepts a list of IDs, which must correspond to coupons with a [duration_type](/docs/api/coupons/coupon-object#duration_type)\nof `one_time`.\nEnsure that the IDs included in this parameter do not match any IDs provided in the [coupon_ids](/docs/api/subscriptions/import-subscription-for-items#coupon_ids)\nparameter.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          id: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description(
                'A unique and immutable identifier for the subscription. If not provided, it is autogenerated.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          trial_end: v.optional(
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
                'End of the trial period for the subscription. This overrides the trial period set for the plan-item. The value must be later than `start_date`.\nSet it to `0`\nto have no trial period.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          billing_cycles: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
              ),
              v.description(
                'The number of billing cycles the subscription runs before canceling. If not provided, then the billing cycles [set for the plan-item price](/docs/api/item_prices/item_price-object#billing_cycles)\nis used.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          net_term_days: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description(
                'Defines [Net D](https://www.chargebee.com/docs/net_d.html)\nfor the subscription. Net D is the number of days within which any invoice raised for the subscription must be paid.\n\n* If a value is provided: Net D is set explicitly for the subscription to the value provided. The value must be one among those defined in the [site configuration](https://www.chargebee.com/docs/net_d.html#enable-net-d-for-chargebee-invoices).\n* If not provided: The attribute is not set and therefore not returned by the API. In this case, when an invoice is raised - whether now or later - the `net_term_days` defined at the [customer level](/docs/api/customers/customer-object#net_term_days) is considered. .\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          start_date: v.optional(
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
                'The date/time at which the subscription is to start or has started. If not provided, the subscription starts immediately.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          auto_collection: v.optional(
            v.pipe(
              v.picklist(['on', 'off']),
              v.description(
                "Defines whether payments need to be collected automatically for this subscription. Overrides customer's auto-collection property.\n\n* on - Whenever an invoice is created for this subscription, an automatic charge will be attempted on the payment method available.\n* off - Automatic collection of charges will not be made for this subscription. Use this for offline payments.\n",
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          po_number: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(100)),
              v.description('Purchase order number for this subscription.\n'),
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
                'List of coupons to be applied to this subscription. You can provide coupon ids or [coupon codes](/docs/api/coupon_codes)\n.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          payment_source_id: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(40)),
              v.description('Id of the payment source to be attached to this subscription.\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          status: v.pipe(
            v.picklist([
              'future',
              'in_trial',
              'active',
              'non_renewing',
              'paused',
              'cancelled',
              'transferred',
            ]),
            v.description(
              'Current state of the subscription.\n\n* future - The subscription is scheduled to start at a future date.\n* active - The subscription is active and will be charged for automatically based on the items in it.\n* cancelled - The subscription has been canceled and is no longer in service.\n* transferred - The subscription has been transferred to another business entity within the organization.\n* in_trial - The subscription is in trial.\n* non_renewing - The subscription will be canceled at the end of the current term.\n* paused -\n  The subscription is [paused](https://www.chargebee.com/docs/2.0/pause-subscription.html).\n  The subscription will not renew while in this state.\n',
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
          current_term_end: v.optional(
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
                'End of the current billing term. Subscription is renewed immediately after this. If not given, this will be calculated based on plan billing cycle.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          current_term_start: v.optional(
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
                'Start of the current billing period of the subscription. This is required when the subscription `status`\nis `paused`.\nWhen the `status`\nis `active`\nor `non_renewing`\n, it defaults to the current time.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          trial_start: v.optional(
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
                'Start of the trial period for the subscription. When not passed, it is assumed to be current time. When passed for a `future`\nsubscription, it implies that the subscription goes into `in_trial`\nwhen it starts.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          cancelled_at: v.optional(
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
                'Time at which subscription was cancelled or is set to be cancelled.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          started_at: v.optional(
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
                'Time at which the subscription was started. Is `null`\nfor `future`\nsubscriptions as it is yet to be started.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          activated_at: v.optional(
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
                'The time at which the subscription was activated. A subscription is "activated" when its `status` changes from any other, to either `active` or `non_renewing`.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          pause_date: v.optional(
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
                'When a pause has been scheduled, it is the date/time of scheduled pause. When the subscription is in the `paused`\nstate, it is the date/time when the subscription was paused.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          resume_date: v.optional(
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
                'For a paused subscription, it is the date/time when the subscription is scheduled to resume. If the pause is for an indefinite period, this value is not returned.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          contract_term_billing_cycle_on_renewal: v.optional(
            v.pipe(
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
              v.description(
                'Number of billing cycles the new contract term should run for, on contract renewal. The default value is the same as `billing_cycles`\nor a custom value depending on the [site configuration](https://www.chargebee.com/docs/contract-terms.html#configuring-contract-terms)\n.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          create_current_term_invoice: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description(
              "Set as `true`\nif you want an invoice to be created for the subscription.\n\n* The invoice will be created for the subscription only if it has an `active` or `non_renewing` status.\n* The period of the invoice is from `current_term_start` to `current_term_end`.\n* The invoice will not be generated if the subscription amount is zero dollars (for that period) and 'Hide Zero Value Line Items' option is enabled in site settings.\n* You may pass `transaction` details to record an offline payment against that invoice.\n",
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
          invoice_notes: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(2000)),
              v.description(
                'A customer-facing note added to all invoices associated with this subscription. This note is one among [all the notes](/docs/api/invoices/invoice-object#notes)\ndisplayed on the invoice PDF.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          meta_data: v.optional(
            v.pipe(
              v.any(),
              v.description(
                'A set of key-value pairs stored as additional information for the subscription. [Learn more](/docs/api/subscriptions)\n.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          cancel_reason_code: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(100)),
              v.description(
                'Reason code for canceling the subscription. Must be one from a list of reason codes set in the Chargebee app in **Settings \\> Configure Chargebee \\> Reason Codes \\> Subscriptions \\> Subscription Cancellation**.\nMust be passed if set as mandatory in the app. The codes are case-sensitive.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          create_pending_invoices: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description(
                'Indicates whether the invoices for this subscription are generated with a `pending` `status`. This attribute is set to `true` automatically when the subscription has item prices that belong to `metered` items.\nYou can also set this to `true` explicitly using the [create](/docs/api/subscriptions/create-subscription-for-items#create_pending_invoices)/[update](/docs/api/subscriptions/update-subscription-for-items#create_pending_invoices) subscription operations. This is useful in the following scenarios:\n\n* When tracking usages and calculating usage-based charges on your end. You can then add them to the subscription as a [one-time charge](https://www.chargebee.com/docs/charges.html) at the end of the billing term.\n* When you need to inspect all charges before closing invoices for this subscription. Applicable only when [Metered Billing](https://www.chargebee.com/docs/metered_billing.html) is enabled for the site .\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          auto_close_invoices: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description(
                'Set to `false`\nto override for this subscription, the [site-level setting](https://www.chargebee.com/docs/billing/2.0/usage-based-billing/metered_billing#configuring-metered-billing)\nfor auto-closing invoices. Only applicable when auto-closing invoices has been enabled for the site. This attribute has a higher precedence than the same attribute at the [customer level](/docs/api/customers/customer-object#auto_close_invoices)\n.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          contract_term: v.optional(
            v.pipe(
              v.object({
                id: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(50)),
                    v.description('Id that uniquely identifies the contract term in the site.\n'),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
                created_at: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    v.description('The date when the contract term was created.\n'),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
                contract_start: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    v.description('The start date of the contract term\n'),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
                billing_cycle: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                      v.minValue(0),
                    ),
                    v.description(
                      'The number of billing cycles of the subscription that the contract term is for.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
                total_amount_raised: v.pipe(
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
                  v.description(
                    'The amount raised for the contract term till the time of importing the subscription. This amount is added to the [total_contract_value](/docs/api/contract_terms/contract_term-object#total_contract_value)\n',
                  ),
                  v.metadata({ examples: [null], deprecated: false }),
                ),
                total_amount_raised_before_tax: v.pipe(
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
                  v.description(
                    'The amount raised for the contract term till the time of importing the subscription excluding tax. This amount is added to the [total_contract_value_before_tax](/docs/api/contract_terms/contract_term-object#total_contract_value)\n',
                  ),
                  v.metadata({ examples: [null], deprecated: false }),
                ),
                action_at_term_end: v.pipe(
                  v.optional(v.picklist(['renew', 'evergreen', 'cancel', 'renew_once']), 'renew'),
                  v.description(
                    'Action to be taken when the contract term completes.\n\n* evergreen - Contract term completes and the subscription renews.\n* renew -\n  * Contract term completes and a new contract term is started for the number of billing cycles specified in [`contract_billing_cycle_on_renewal`](/docs/api/v2/pcv-1/subscriptions/create-subscription-for-customer#contract_term_billing_cycle_on_renewal).\n  * The `action_at_term_end` for the new contract term is set to `renew`.\n* renew_once -\n  Used when you want to renew the contract term just once. Does the following: - Contract term completes and a new contract term is started for the number of billing cycles specified in [`contract_billing_cycle_on_renewal`](/docs/api/v2/pcv-1/subscriptions/create-subscription-for-customer#contract_term_billing_cycle_on_renewal).\n\n  * The `action_at_term_end` for the new contract term is set to `cancel`.\n* cancel - Contract term completes and subscription is canceled.\n',
                  ),
                  v.metadata({ examples: [null], deprecated: false }),
                ),
                cancellation_cutoff_period: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    '0',
                  ),
                  v.description(
                    'The number of days before [`contract_end`](/docs/api/contract_terms/contract_term-object#contract_end)\n, during which the customer is barred from canceling the contract term. The customer is allowed to cancel the contract term via the Self-Serve Portal only before this period. This allows you to have sufficient time for processing the contract term closure.\n',
                  ),
                  v.metadata({ examples: [null], deprecated: false, default: 0 }),
                ),
              }),
              v.description('Parameters for contract_term\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          transaction: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  amount: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?\d+$/),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                      v.minValue(0n),
                    ),
                    v.description('The payment transaction amount.\n'),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  payment_method: v.pipe(
                    v.picklist(['cash', 'check', 'bank_transfer', 'other', 'custom']),
                    v.description(
                      'The payment method of this transaction. This parameter should be passed only if the invoice is created for the current term.\n\n* cash - Cash\n* custom - Custom\n* check - Check\n* bank_transfer - Bank Transfer\n* other - Payment methods other than the named types above.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  reference_number: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(100)),
                    v.description(
                      'The reference number for this transaction. For example, check number when `payment_method` is `check`.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  date: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    v.description('The date of occurrence of the transaction.\n'),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                }),
              ),
              v.description('Parameters for transaction\n'),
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
                      'The [ISO 3166-2 state/province code](https://www.iso.org/obp/ui/#search/code)\nwithout the country prefix. Currently supported for USA, Canada, India and UAE. For instance, for Arizona (USA), set `state_code`\nas `AZ`\n(not `US-AZ`\n). For Tamil Nadu (India), set as `TN`\n(not `IN-TN`\n). For British Columbia (Canada), set as `BC`\n(not `CA-BC`\n). For Dubai (UAE), set as `DU`\n(not `AE-DU`\n).\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
                state: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(50)),
                    v.description(
                      'The state/province name. Is set by Chargebee automatically for US, Canada, India and UAE, if `state_code`\nis provided.\n',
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
                    'The unique identifier of the [item price](/docs/api/item_prices) in Chargebee. At least one entry is required to import the subscription.\n',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                quantity: v.optional(
                  v.pipe(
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
                    v.description('The quantity of the item purchased\n'),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                quantity_in_decimal: v.optional(
                  v.pipe(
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
                ),
                unit_price: v.optional(
                  v.pipe(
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
                      'The price or per-unit price of the item. When not provided, [the value set](/docs/api/item_prices/item-price-object) for the item price is used.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                unit_price_in_decimal: v.optional(
                  v.pipe(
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
                      'When [price overriding](https://www.chargebee.com/docs/2.0/price-override.html)\nis enabled for the site, the price or per-unit price of the item can be set here. The [value set for the item price](/docs/api/item_prices/item_price-object#price)\nis used by default. Provide the value as a decimal string in major units of the currency. Can be provided only when [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                billing_cycles: v.optional(
                  v.pipe(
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
                            v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                            v.minValue(0),
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      'For the plan-item price:\nthe value determines the number of billing cycles the subscription runs before canceling automatically. If not provided, then [the value set](/docs/api/item_prices/item-price-object)\nfor the plan-item price is used.\n\nFor addon-item prices:\nIf [addon billing cycles](https://www.chargebee.com/docs/2.0/addons-billingcycle.html)\nare enabled then this is the number of subscription billing cycles for which the addon is included. If not provided, then [the value set under attached addons](/docs/api/attached_items/attached-item-object)\nis used. Further, if that value is not provided, then [the value set for the addon-item price](/docs/api/item_prices/item-price-object)\nis used.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                trial_end: v.optional(
                  v.pipe(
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
                            v.metadata({ type: 'integer' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      'The date/time when the trial period of the item ends. Applies to plan-items and--when [enabled](https://www.chargebee.com/docs/2.0/addons-trial.html)\n--addon-items as well.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                service_period_days: v.optional(
                  v.pipe(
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
                            v.metadata({ type: 'integer', minimum: 1, maximum: 4000 }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                            v.minValue(1),
                            v.maxValue(4000),
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      'The service period of the item in days from the day of charge.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                charge_on_event: v.optional(
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.picklist([
                            'subscription_creation',
                            'subscription_trial_start',
                            'plan_activation',
                            'subscription_activation',
                            'contract_termination',
                          ]),
                          v.description(
                            'When `charge_on_option`\noption is set to `on_event`\n, this parameter specifies the event at which the charge-item is applied to the subscription. This parameter only applies to charge-items.\n\n* contract_termination -\n  when a contract term is [terminated](/docs/api/subscriptions/cancel-subscription-for-items#contract_term_cancel_option)\n  .\n* subscription_trial_start - the time when the trial period of the subscription begins.\n* plan_activation - same as subscription activation, but also includes the case when the plan-item of the subscription is changed.\n* subscription_activation -\n  the moment a subscription enters an `active`\n  or `non-renewing`\n  state. Also includes reactivations of canceled subscriptions.\n* subscription_creation - the time of creation of the subscription.\n',
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                charge_once: v.optional(
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      'Indicates if the charge-item is to be charged only once or each time the `charge_on_event`\noccurs. This parameter only applies to charge-items.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                description: v.optional(
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(2000)),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      "**Limited availability**\n\nSubscription-level item descriptions are available only on sites where this feature is enabled. Please reach out to the Chargebee [support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support) to enable this feature.\n\nA description for this item that applies only to this subscription. When set, it is used on the customer-facing invoice instead of the description configured for the item price, and is returned as `entity_description` on the invoice [line item](/docs/api/invoices/invoice-object#invoice_line_items). When not set, the description configured for the item price is used.  \n**Constraints**\n\n* Maximum 500 characters.\n* Whether a description is shown on the invoice at all continues to be controlled by the item price's [show_description_in_invoices](/docs/api/item_prices#show_description_in_invoices) setting. This parameter determines which description is shown, not whether one is shown.\n",
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
              }),
              v.description('Parameters for subscription_items\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          discounts: v.optional(
            v.pipe(
              v.object({
                apply_on: v.optional(
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.picklist(['invoice_amount', 'specific_item_price']),
                          v.description(
                            'The amount on the invoice to which the discount is applied.\n\n* invoice_amount -\n  The discount is applied to the invoice `sub_total`\n  .\n* specific_item_price -\n  The discount is applied to the `invoice.line_item.amount`\n  that corresponds to the item price specified by `item_price_id`\n  .\n',
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                duration_type: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.optional(
                          v.picklist(['one_time', 'forever', 'limited_period']),
                          'forever',
                        ),
                        v.description(
                          'Specifies the time duration for which this discount is attached to the subscription.\n\n* forever -\n  The discount is attached to the subscription and applied on the invoices till it is [explicitly removed](/docs/api/subscriptions/update-subscription-for-items#discounts_operation_type)\n  .\n* limited_period -\n  The discount is attached to the subscription and applied on the invoices for a limited duration. This duration starts from the point it is applied to an invoice for the first time and expires after a period specified by `period`\n  and `period_unit`\n  .\n* one_time -\n  The discount stays attached to the subscription till it is applied on an invoice **once**.\n  It is removed after that from the subscription.\n',
                        ),
                        v.metadata({ examples: [null], deprecated: false }),
                      ),
                    ),
                  ),
                  v.metadata({ examples: [null] }),
                ),
                percentage: v.optional(
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                            v.metadata({ type: 'number', minimum: 0.01, maximum: 100 }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.finite(),
                            v.minValue(0.01),
                            v.maxValue(100),
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      'The percentage of the original amount that should be deducted from it.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                amount: v.optional(
                  v.pipe(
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
                      'The value of the discount. [The format of this value](/docs/api/currencies)\ndepends on the kind of currency.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                period: v.optional(
                  v.pipe(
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
                      'The duration of time for which the discount is attached to the subscription, in `period_units`.\nApplicable only when `duration_type`\nis `limited_period`.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                period_unit: v.optional(
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.picklist(['day', 'week', 'month', 'year']),
                          v.description(
                            'The unit of time for `period`.\nApplicable only when `duration_type`\nis `limited_period`.\n\n* day - A period of 24 hours.\n* week - A period of 7 days.\n* month - A period of 1 calendar month.\n* year - A period of 1 calendar year.\n',
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                included_in_mrr: v.optional(
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      'The discount is included in MRR calculations for your site. This attribute is only applicable when `duration_type`\nis `one_time`\nand when the [feature is enabled](https://www.chargebee.com/docs/reporting.html#dashboards_flexible-mrr-calculation)\nin Chargebee. Also, If the [site-level setting](https://www.chargebee.com/docs/reporting.html#chart_flexible-mrr-calculation)\nis to exclude one-time discounts from MRR calculations, this value is always returned `false`.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                item_price_id: v.optional(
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
                      'The [id of the item price](/docs/api/subscriptions/subscription-object#subscription_items_item_price_id) in the subscription to which the discount is to be applied.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                quantity: v.optional(
                  v.pipe(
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
                      'Specifies the number of free units provided for the item, without affecting the total quantity sold\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
              }),
              v.description('Parameters for discounts\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          charged_items: v.optional(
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
                      'Identifier of the [`charge` item price](/docs/api/item_prices) that was already charged for this subscription.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                  last_charged_at: v.pipe(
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
                            v.metadata({ type: 'integer' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      'Timestamp when this charge item price was last charged for this subscription in the source system.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                }),
              ),
              v.description('Parameters for charged_items\n'),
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
                    v.description('The lowest value in the quantity tier.\n'),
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
                    v.description('The highest value in the quantity tier.\n'),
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
                      'The overridden price of the tier. The value depends on the [type of currency](/docs/api/subscriptions)\n.\n',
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
                      'The decimal representation of the lowest value of quantity in this tier. This is zero for the lowest tier. For all other tiers, it is the same as `ending_unit_in_decimal`\nof the next lower tier. Returned only when the pricing_model is `tiered`\n, `volume`\nor `stairstep`\nand [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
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
                      'The decimal representation of the highest value of quantity in this tier. This attribute is not applicable for the highest tier. For all other tiers, it must be equal to the `starting_unit_in_decimal`\nof the next higher tier. Returned only when the pricing_model is `tiered`\n, `volume`\nor `stairstep`\nand [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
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
                      'The decimal representation of the per-unit price for the tier when the `pricing_model`\nis `tiered`\nor `volume`.\nWhen the `pricing_model`\nis `stairstep`\n, it is the decimal representation of the total price for the item. The value is in major units of the currency. Returned when the plan is quantity-based and [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                  pricing_type: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.picklist(['per_unit', 'flat_fee', 'package']),
                          v.description(
                            'Pricing type for the tier.\n\n* package - Indicates that the tier pricing is based on a package of units. Customers are charged for each block or package of units. For example, if the package size is 100 units and the cost per block is $20 consuming 400 units will result in a charge of $80 (4 × $20).\n* flat_fee -\n  Indicates that the tier pricing is a flat fee, applied to the entire tier regardless of the number of units consumed. For the **stairstep**\n  pricing model, `pricing_type`\n  will be set to `flat_fee`\n  by default. For example, if the flat fee for a tier is $100, the customer pays $100 whether they consume 1 unit or the maximum number of units within that tier.\n* per_unit - Indicates that the tier pricing is based on individual units. Customers are charged a fixed price per unit. For example, if the price per unit is $2 and the customer consumes 150 units, they will be charged $300 (150 × $2).\n',
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                  package_size: v.pipe(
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
                      'Package size for the tier when pricing type is `package`.\nSpecify the number of units that make up one package. For example, if 1000 API hits are grouped into a single package, set the package size to 1000.\n',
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
    '/customers/:customer-id/subscription_for_items',
    describeRoute({
      tags: ['customers'],
      summary: 'Create a subscription',
      description:
        '**Note:**\nThis endpoint optionally supports 3DS. To use it [create](/docs/api/payment_intents/create-a-payment-intent)\na `payment_intent`\nand provide it via this endpoint.\n\nCreates a new subscription for an existing customer in Chargebee. Any available [credits and excess payments](/docs/api/customers/customer-object#balances) for the customer are automatically applied on the invoice.\n',
      operationId: 'create_subscription_for_items',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    subscription: v.pipe(
                      SubscriptionSchema,
                      v.description('Resource object representing subscription\n'),
                    ),
                    customer: v.pipe(
                      CustomerSchema,
                      v.description('Resource object representing customer\n'),
                    ),
                    card: v.optional(
                      v.pipe(CardSchema, v.description('Resource object representing card\n')),
                    ),
                    invoice: v.optional(
                      v.pipe(
                        InvoiceSchema,
                        v.description('Resource object representing invoice\n'),
                      ),
                    ),
                    unbilled_charges: v.optional(
                      v.pipe(
                        v.array(
                          v.pipe(
                            UnbilledChargeSchema,
                            v.description('Resource object representing unbilled_charge'),
                          ),
                        ),
                        v.description('Resource object representing unbilled_charge\n'),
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
    validator('param', v.object({ 'customer-id': v.string() })),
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
        v.looseObject({
          id: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description(
                'A unique and immutable identifier for the subscription. If not provided, it is autogenerated.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          business_entity_id: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description(
                'The unique ID of the [business entity](/docs/api/advanced-features) this subscription should be [linked](/docs/api/advanced-features) to. Applicable only when multiple business entities have been created for the site. This must be the same as the business entity of the `{customer_id}` for the operation to be successful.  \n**Note**\n\nAn alternative way of passing this parameter is by means of a [custom HTTP header](/docs/api/advanced-features).\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          brand_id: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description(
                'The unique ID of the [brand](/docs/api/brands) this subscription should be linked to. Applicable only when multiple brands have been created for the site. Unlike `business_entity_id`, this need not match the brand of the `{customer_id}`; when the two differ, the value provided here is used for the subscription. An alternative way of passing this parameter is by means of the `chargebee-brand-id` custom HTTP header; when both are provided, they must specify the same brand.  \n**Default behavior**\n\n* When not provided, the subscription is linked to the brand of the customer it is created for.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          trial_end: v.optional(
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
                'End of the trial period for the subscription. This overrides the trial period set for the plan-item. The value must be later than `start_date`.\nSet it to `0`\nto have no trial period.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          billing_cycles: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
              ),
              v.description(
                'Specifies the number of billing cycles for the subscription. The behavior of the subscription after the billing cycles have completed depends on whether the subscription is on a [contract term](/docs/api/contract_terms) or not.\n\n* When the subscription is not on a contract term: if `billing_cycles` is not provided, then the billing cycles [set for the plan-item price](/docs/api/item_prices/item_price-object#billing_cycles) is used. Moreover, once the `billing_cycles` have completed, the subscription cancels.\n* When the subscription is on a contract term: Providing `billing_cycles` is mandatory. Moreover, once the `billing_cycles` have completed, the behavior of the subscription is determined by the `contract_term[action_at_term_end]` parameter.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          mandatory_items_to_remove: v.optional(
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
                'Item ids of [mandatorily attached addons](/docs/api/attached_items)\nthat are to be removed from the subscription.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          net_term_days: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description(
                'Defines [Net D](https://www.chargebee.com/docs/net_d.html)\nfor the subscription. Net D is the number of days from [`invoice.date`](/docs/api/invoices/invoice-object#date) until payment for the invoice is due.\n\n* If a value is provided: Net D is set explicitly for the subscription to the value provided. The value must be one among those defined in the [site configuration](https://www.chargebee.com/docs/net_d.html#enable-net-d-for-chargebee-invoices).\n* If not provided: The attribute is not set and therefore not returned by the API. In this case, when an invoice is raised - whether now or later - the `net_term_days` defined at the [customer level](/docs/api/customers/customer-object#net_term_days) is considered. .\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          start_date: v.optional(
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
                'The date/time at which the subscription is to start. If not provided, the subscription starts immediately. You can provide a value in the past as well. This is called backdating the subscription creation and is done when the subscription has already been provisioned but its billing has been delayed. Backdating is allowed only when the following prerequisites are met:\n\n* Backdating is enabled for subscription creation operations.\n* The current day of the month does not exceed the limit set in Chargebee for backdating such operations. This day is typically the day of the month by which the accounting for the previous month must be closed.\n* The date is not more than duration X into the past, where X is the billing period of the plan. For example, if the period of the plan in the subscription is 2 months and today is 14th April, `start_date` cannot be earlier than 14th February. .\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          auto_collection: v.optional(
            v.pipe(
              v.picklist(['on', 'off']),
              v.description(
                "Defines whether payments need to be collected automatically for this subscription. Overrides customer's auto-collection property.\n\n* on - Whenever an invoice is created for this subscription, an automatic charge will be attempted on the payment method available.\n* off - Automatic collection of charges will not be made for this subscription. Use this for offline payments.\n",
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          terms_to_charge: v.optional(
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
              v.description(
                'The number of subscription billing cycles (including the first one) to [invoice in advance](https://www.chargebee.com/docs/advance-invoices.html)\n.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          billing_alignment_mode: v.optional(
            v.pipe(
              v.picklist(['immediate', 'delayed']),
              v.description(
                'Override the [billing alignment mode](https://www.chargebee.com/docs/calendar-billing.html#alignment-of-billing-date)\nfor Calendar Billing. Only applicable when using Calendar Billing. The default value is that which has been configured for the site.\n\n* immediate - Subscription period will be aligned with the configured billing date immediately, with credits or charges raised accordingly..\n* delayed - Subscription period will be aligned with the configured billing date at the next renewal.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          offline_payment_method: v.optional(
            v.pipe(
              v.picklist([
                'no_preference',
                'cash',
                'check',
                'bank_transfer',
                'ach_credit',
                'sepa_credit',
                'boleto',
                'us_automated_bank_transfer',
                'eu_automated_bank_transfer',
                'uk_automated_bank_transfer',
                'jp_automated_bank_transfer',
                'mx_automated_bank_transfer',
                'custom',
              ]),
              v.description(
                'The preferred offline payment method for the subscription.\n\n* sepa_credit - SEPA Credit\n* cash - Cash\n* no_preference - No Preference\n* bank_transfer - Bank Transfer\n* check - Check\n* eu_automated_bank_transfer - EU Automated Bank Transfer\n* jp_automated_bank_transfer - JP Automated Bank Transfer\n* uk_automated_bank_transfer - UK Automated Bank Transfer\n* custom - Custom\n* boleto - Boleto\n* mx_automated_bank_transfer - MX Automated Bank Transfer\n* us_automated_bank_transfer - US Automated Bank Transfer\n* ach_credit - ACH Credit\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          po_number: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(100)),
              v.description('Purchase order number for this subscription.\n'),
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
          payment_source_id: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(40)),
              v.description('Id of the payment source to be attached to this subscription.\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          override_relationship: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description(
                'If `true`\n, ignores the [hierarchy relationship](/docs/api/customers/customer-object#relationship)\nand uses customer as payment and invoice owner.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          invoice_notes: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(2000)),
              v.description(
                'A customer-facing note added to all invoices associated with this subscription. This note is one among [all the notes](/docs/api/invoices/invoice-object#notes)\ndisplayed on the invoice PDF.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          invoice_date: v.optional(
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
                'The document date displayed on the invoice PDF. The default value is the current date. Provide this value to backdate the invoice. Backdating an invoice is done for reasons such as booking revenue for a previous date or when the subscription is effective as of a past date. Moreover, if `create_pending_invoices`\nis set to `true`\n, and if the site is configured to set invoice dates to the date of closing, then upon invoice closure, this date is changed to the invoice closing date. `taxes`\nand `line_item_taxes`\nare computed based on the tax configuration as of `invoice_date`.\nWhen passing this parameter, the following prerequisites must be met:\n\n* `invoice_date` must be in the past.\n* It is not earlier than `start_date`.\n* It is not more than one calendar month into the past. Eg. If today is 13th January, then you cannot pass a value that is earlier than 13th December.\n* `invoice_immediately` is true. .\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          meta_data: v.optional(
            v.pipe(
              v.any(),
              v.description(
                "A collection of key-value pairs that provides extra information about the subscription.  \n**Note:**\nThere's a character limit of 65,535.\n\n[Learn more](/docs/api/advanced-features)\n.\n",
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          invoice_immediately: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description(
                'If there are charges raised immediately for the subscription, this parameter specifies whether those charges are to be invoiced immediately or added to [unbilled charges](https://www.chargebee.com/docs/unbilled-charges.html).\nThe default value is as per the [site settings](https://www.chargebee.com/docs/unbilled-charges.html#configuration)\n.  \n**Note:**\n`invoice_immediately`\nonly affects charges that are raised at the time of execution of this API call. Any charges scheduled to be raised in the future are not affected by this parameter.\n\n.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          replace_primary_payment_source: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'true',
            ),
            v.description(
              'Indicates whether the primary payment source should be replaced with this payment source.\nIn case of Create Subscription for Customer endpoint, the default value is True. Otherwise, the default value is False.\n',
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
          free_period: v.optional(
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
              v.description(
                'The period of time by which the first term of the subscription is extended free of charge. The value is expressed in the time unit specified by `free_period_unit`. For example, `3` with `free_period_unit` = `month` adds 3 free months to the first term of the subscription.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          free_period_unit: v.optional(
            v.pipe(
              v.picklist(['day', 'week', 'month', 'year']),
              v.description(
                'The time unit for `free_period`.  \n\n**Constraints**\nMust be equal to or lower than the [`period_unit`](/docs/api/item_prices#period_unit) of the plan [item price](/docs/api/subscriptions/create-subscription-for-items#subscription_items_item_price_id) of the subscription.\n\n* week - Charge based on week(s)\n* month - Charge based on month(s)\n* day - Charge based on day(s)\n* year - Charge based on year(s)\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          contract_term_billing_cycle_on_renewal: v.optional(
            v.pipe(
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
              v.description(
                'Number of billing cycles the new contract term should run for, on contract renewal. The default value is the same as `billing_cycles`\nor a custom value depending on the [site configuration](https://www.chargebee.com/docs/contract-terms.html#configuring-contract-terms)\n.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          create_pending_invoices: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description(
                'Indicates whether the invoices for this subscription are generated with a `pending` `status`. This attribute is set to `true` automatically when the subscription has item prices that belong to `metered` items.\nYou can also set this to `true` explicitly using the [create](/docs/api/subscriptions/create-subscription-for-items#create_pending_invoices)/[update](/docs/api/subscriptions/update-subscription-for-items#create_pending_invoices) subscription operations. This is useful in the following scenarios:\n\n* When tracking usages and calculating usage-based charges on your end. You can then add them to the subscription as a [one-time charge](https://www.chargebee.com/docs/charges.html) at the end of the billing term.\n* When you need to inspect all charges before closing invoices for this subscription. Applicable only when [Metered Billing](https://www.chargebee.com/docs/metered_billing.html) is enabled for the site .\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          auto_close_invoices: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description(
                'Set to `false`\nto override for this subscription, the [site-level setting](https://www.chargebee.com/docs/billing/2.0/usage-based-billing/metered_billing#configuring-metered-billing)\nfor auto-closing invoices. Only applicable when auto-closing invoices has been enabled for the site. This attribute has a higher precedence than the same attribute at the [customer level](/docs/api/customers/customer-object#auto_close_invoices)\n.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          first_invoice_pending: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description(
              "If you want to bill the usages from the previous billing cycle, set this parameter to `true`. This is useful if the subscription has moved from another system into Chargebee and you haven't closed the previous cycle's invoice yet. This creates a `pending` invoice immediately on subscription creation, to which you can [add usages](/docs/api/usages/create-a-usage) for the previous cycle.\nIf any non-`metered` items are present for the current term, they're also added to this `pending` invoice. As with all `pending` invoices, this invoice is also [closed automatically](https://www.chargebee.com/docs/metered_billing.html#configuring-metered-billing) or via an [API call](/docs/api/invoices/close-a-pending-invoice). This parameter can be passed only when the `create_pending_invoices` is `true`\n.\n",
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
          trial_end_action: v.optional(
            v.pipe(
              v.picklist([
                'site_default',
                'plan_default',
                'activate_subscription',
                'cancel_subscription',
              ]),
              v.description(
                'Applicable only when [End-of-trial Action](https://www.chargebee.com/docs/2.0/trial_periods_hidden.html#how-to-define-the-end-of-trial-actions-for-subscriptions)\nhas been enabled for the site. Whenever the subscription has a trial period, this attribute (parameter) is returned (required) and specifies the operation to be carried out for the subscription once the trial ends.\n\n* activate_subscription - The subscription activates and charges are raised for non-metered items.\n* cancel_subscription - The subscription cancels.\n* plan_default -\n  The action [configured for the site](https://www.chargebee.com/docs/2.0/trial_periods_hidden.html#how-to-define-the-end-of-trial-actions-for-subscriptions)\n  at the time when the trial ends, takes effect.\n* site_default -\n  This is the default value. The action [configured for the site](https://www.chargebee.com/docs/2.0/trial_periods_hidden.html#how-to-define-the-end-of-trial-actions-for-subscriptions)\n  at the time when the trial ends, takes effect.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          payment_initiator: v.optional(
            v.pipe(
              v.picklist(['customer', 'merchant']),
              v.description(
                'The type of initiator to be used for the payment request triggered by this operation.\n\n* customer - Pass this value to indicate that the request is initiated by the customer\n* merchant - Pass this value to indicate that the request is initiated by the merchant\n',
              ),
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
                      'The [ISO 3166-2 state/province code](https://www.iso.org/obp/ui/#search/code)\nwithout the country prefix. Currently supported for USA, Canada, India and UAE. For instance, for Arizona (USA), set `state_code`\nas `AZ`\n(not `US-AZ`\n). For Tamil Nadu (India), set as `TN`\n(not `IN-TN`\n). For British Columbia (Canada), set as `BC`\n(not `CA-BC`\n). For Dubai (UAE), set as `DU`\n(not `AE-DU`\n).\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
                state: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(50)),
                    v.description(
                      'The state/province name. Is set by Chargebee automatically for US, Canada, India and UAE, if `state_code`\nis provided.\n',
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
                    'The address verification status.\n\n* not_validated - Address is not yet validated.\n* valid - Address was validated successfully.\n* partially_valid - The address is valid for taxability but has not been validated for shipping.\n* invalid - Address is invalid.\n',
                  ),
                  v.metadata({ examples: [null], deprecated: false }),
                ),
              }),
              v.description('Parameters for shipping_address\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          statement_descriptor: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  descriptor: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(65000)),
                    v.description(
                      'Payment transaction descriptor text to help your customer easily recognize the transaction. When this value is passed this will override the [transaction descriptor](https://www.chargebee.com/docs/2.0/transaction_descriptors.html)\ntext configured in the Chargebee site for all the subscription renewal transactions.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                }),
              ),
              v.description('Parameters for statement_descriptor\n'),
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
                      "The list of payment method types (For example, card, ideal, sofort, bancontact, etc.) this Payment Intent is allowed to use. If payment method type is empty, Card is taken as the default type for all gateways except Razorpay.\n\n* card - card\n* twint - Payments made via Twint\n* dotpay - dotpay\n* faster_payments - Faster Payments\n* upi - upi\n* kbc_payment_button - KBC Payment Button\n* klarna - Payments made via Klarna.\n* payme - Payments made via PayMe\n* google_pay - google_pay\n* paypal_express_checkout - paypal_express_checkout\n* pix - Pix\n* klarna_pay_now - Klarna Pay Now\n* ideal - ideal\n* picpay - Payments made via PicPay.\n* ovo - Payments made via OVO.\n* boleto - boleto\n* wechat_pay - Payments made via WeChat Pay.\n* after_pay - Payments made via Afterpay\n* grab_pay - Payments made via GrabPay\n* mercado_pago - Payments made via Mercado Pago.\n* direct_debit - direct_debit\n* sepa_instant_transfer - Sepa Instant Transfer\n* bancontact - bancontact\n* touch_n_go - Payments made via Touch 'n Go.\n* qpay - Payments made via Qpay.\n* momo - Payments made via MoMo.\n* affirm_pay - Payments made via Affirm Pay.\n* kakao_pay - Payments made via Kakao Pay.\n* blik - Payments made via BLIK.\n* dana - Payments made via Dana.\n* south_korean_cards - Payments made via South Korean Cards\n* swish - Payments made via Swish\n* thai_qr - Payments made via Thai QR.\n* go_pay - Payments made via GoPay\n* trustly - Trustly\n* naver_pay - Payments made via Naver Pay.\n* stablecoin - Payments made via Stablecoin.\n* venmo - Venmo\n* alipay - Payments made via Alipay.\n* tamara - Payments made via Tamara.\n* pay_to - PayTo\n* pay_co - Payments made via PayCo\n* cash_app_pay - Payments made via Cash App Pay.\n* rakuten_pay - Payments made via Rakuten Pay.\n* alipay_hk - Payments made via Alipay HK.\n* netbanking_emandates - netbanking_emandates\n* nequi - Payments made via Nequi.\n* paypay - PayPay\n* payconiq_by_bancontact - Payments made via Payconiq by Bancontact.\n* p24 - Payments made via Przelewy24 (P24).\n* electronic_payment_standard - Electronic Payment Standard\n* wero - Payments made via Wero.\n* pay_by_bank - Pay By Bank\n* apple_pay - apple_pay\n* online_banking_poland - Online Banking Poland\n* gcash - Payments made via GCash.\n* nupay - Payments made via NuPay.\n* giropay - giropay\n* sofort - sofort\n* amazon_payments - Amazon Payments\n* fpx - Payments made via FPX.\n* revolut_pay - Payments made via Revolut Pay.\n",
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
          contract_term: v.optional(
            v.pipe(
              v.object({
                action_at_term_end: v.optional(
                  v.pipe(
                    v.picklist(['renew', 'evergreen', 'cancel']),
                    v.description(
                      'Action to be taken when the contract term completes.\n\n* cancel - Contract term completes and subscription is canceled.\n* evergreen - Contract term completes and the subscription renews.\n* renew -\n  * Contract term completes and a new contract term is started for the number of billing cycles specified in [`contract_billing_cycle_on_renewal`](/docs/api/v2/pcv-1/subscriptions/create-subscription-for-customer#contract_term_billing_cycle_on_renewal).\n  * The `action_at_term_end` for the new contract term is set to `renew`.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
                cancellation_cutoff_period: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    '0',
                  ),
                  v.description(
                    'The number of days before [`contract_end`](/docs/api/contract_terms/contract_term-object#contract_end)\n, during which the customer is barred from canceling the contract term. The customer is allowed to cancel the contract term via the Self-Serve Portal only before this period. This allows you to have sufficient time for processing the contract term closure.\n',
                  ),
                  v.metadata({ examples: [null], deprecated: false, default: 0 }),
                ),
              }),
              v.description('Parameters for contract_term\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          billing_override: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  max_excess_payment_usage: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?\d+$/),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                      v.minValue(-1n),
                    ),
                    v.description(
                      'Maximum amount of [excess payments](/docs/api/customers/customer-object#excess_payments) that can be automatically applied to a single invoice associated with this subscription.\n\n**Supported values:**\n\n* `-1`: Set to `-1` to reset the subscription-level limit. In this case, the site-level configuration will apply, whether it is configured to Auto Apply or Do Not Auto Apply excess payments.\n* `0`: Disable auto-application for the subscription. No excess payments will be automatically applied to invoices.\n* Any positive value: Specifies the maximum amount of excess payments that can be automatically applied to a single invoice for this subscription.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  max_refundable_credits_usage: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?\d+$/),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                      v.minValue(-1n),
                    ),
                    v.description(
                      'Maximum amount of [refundable credits](/docs/api/customers/customer-object#refundable_credits) that can be automatically applied to a single invoice associated with this subscription.\n\n**Supported values:**\n\n* `-1`: Set to `-1` to reset the subscription-level limit. In this case, the site-level configuration will apply, whether it is configured to Auto Apply or Do Not Auto Apply refundable credits.\n* `0`: Disable auto-application for the subscription. No refundable credits will be automatically applied to invoices.\n* Any positive value: Specifies the maximum amount of refundable credits that can be automatically applied to a single invoice for this subscription.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                }),
              ),
              v.description(
                'Specify limits on how credits and payments are applied to individual invoices for the subscription. Contact [Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support)\nto enable this feature. Note: These limits do not apply to [consolidated invoices](https://www.chargebee.com/docs/2.0/consolidated-invoicing.html)\n.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          subscription_items: v.optional(
            v.pipe(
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
                quantity: v.optional(
                  v.pipe(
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
                    v.description('The quantity of the item purchased\n'),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                quantity_in_decimal: v.optional(
                  v.pipe(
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
                ),
                unit_price: v.optional(
                  v.pipe(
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
                    v.description('Sub Item Plan Unit Amount for create subscription\n'),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                unit_price_in_decimal: v.optional(
                  v.pipe(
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
                    v.description('Sub Item Plan Unit Amount in Decimal for create subscription\n'),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                billing_cycles: v.optional(
                  v.pipe(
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
                            v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                            v.minValue(0),
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      'For the plan-item price:\nthe value determines the number of billing cycles the subscription runs before canceling automatically. If not provided, then [the value set](/docs/api/item_prices/item-price-object)\nfor the plan-item price is used.\n\nFor addon-item prices:\nIf [addon billing cycles](https://www.chargebee.com/docs/2.0/addons-billingcycle.html)\nare enabled then this is the number of subscription billing cycles for which the addon is included. If not provided, then [the value set under attached addons](/docs/api/attached_items/attached-item-object)\nis used. Further, if that value is not provided, then [the value set for the addon-item price](/docs/api/item_prices/item-price-object)\nis used.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                trial_end: v.optional(
                  v.pipe(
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
                            v.metadata({ type: 'integer' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      'The date/time when the trial period of the item ends. Applies to plan-items and--when [enabled](https://www.chargebee.com/docs/2.0/addons-trial.html)\n--addon-items as well.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                service_period_days: v.optional(
                  v.pipe(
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
                            v.metadata({ type: 'integer', minimum: 1, maximum: 4000 }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                            v.minValue(1),
                            v.maxValue(4000),
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      'The service period of the item in days from the day of charge.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                charge_on_event: v.optional(
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.picklist([
                            'subscription_creation',
                            'subscription_trial_start',
                            'plan_activation',
                            'subscription_activation',
                            'contract_termination',
                          ]),
                          v.description(
                            'When `charge_on_option`\noption is set to `on_event`\n, this parameter specifies the event at which the charge-item is applied to the subscription. This parameter only applies to charge-items.\n\n* contract_termination -\n  when a contract term is [terminated](/docs/api/subscriptions/cancel-subscription-for-items#contract_term_cancel_option)\n  .\n* subscription_trial_start - the time when the trial period of the subscription begins.\n* subscription_activation -\n  the moment a subscription enters an `active`\n  or `non-renewing`\n  state. Also includes reactivations of canceled subscriptions.\n* plan_activation - same as subscription activation, but also includes the case when the plan-item of the subscription is changed.\n* subscription_creation - the time of creation of the subscription.\n',
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                charge_once: v.optional(
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      'Indicates if the charge-item is to be charged only once or each time the `charge_on_event`\noccurs. This parameter only applies to charge-items.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                description: v.optional(
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(2000)),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      "**Limited availability**\n\nSubscription-level item descriptions are available only on sites where this feature is enabled. Please reach out to the Chargebee [support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support) to enable this feature.\n\nA description for this item that applies only to this subscription. When set, it is used on the customer-facing invoice instead of the description configured for the item price, and is returned as `entity_description` on the invoice [line item](/docs/api/invoices/invoice-object#invoice_line_items). When not set, the description configured for the item price is used.  \n**Constraints**\n\n* Maximum 500 characters.\n* Whether a description is shown on the invoice at all continues to be controlled by the item price's [show_description_in_invoices](/docs/api/item_prices#show_description_in_invoices) setting. This parameter determines which description is shown, not whether one is shown.\n",
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                charge_on_option: v.optional(
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.picklist(['immediately', 'on_event']),
                          v.description(
                            'Indicates when the charge-item is to be charged. This parameter only applies to charge-items.\n\n* immediately - The item is charged immediately on being added to the subscription.\n* on_event -\n  The item is charged at the occurrence of the event specified as `charge_on_event`\n  .\n',
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                usage_accumulation_reset_frequency: v.optional(
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.picklist(['never', 'subscription_billing_frequency']),
                          v.description(
                            "Specifies the frequency at which the usage counter needs to be reset.\n\n* subscription_billing_frequency - Accumulates usage until the subscription's billing frequency ends.\n* never - Accumulates usage without ever resetting it.\n",
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
              }),
              v.description('Parameters for subscription_items\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          discounts: v.optional(
            v.pipe(
              v.object({
                apply_on: v.optional(
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.picklist(['invoice_amount', 'specific_item_price']),
                          v.description(
                            'The amount on the invoice to which the discount is applied.\n\n* invoice_amount -\n  The discount is applied to the invoice `sub_total`\n  .\n* specific_item_price -\n  The discount is applied to the `invoice.line_item.amount`\n  that corresponds to the item price specified by `item_price_id`\n  .\n',
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                duration_type: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.optional(
                          v.picklist(['one_time', 'forever', 'limited_period']),
                          'forever',
                        ),
                        v.description(
                          'Specifies the time duration for which this discount is attached to the subscription.\n\n* limited_period -\n  The discount is attached to the subscription and applied on the invoices for a limited duration. This duration starts from the point it is applied to an invoice for the first time and expires after a period specified by `period`\n  and `period_unit`\n  .\n* forever -\n  The discount is attached to the subscription and applied on the invoices till it is [explicitly removed](/docs/api/subscriptions/update-subscription-for-items#discounts_operation_type)\n  .\n* one_time -\n  The discount stays attached to the subscription till it is applied on an invoice **once**.\n  It is removed after that from the subscription.\n',
                        ),
                        v.metadata({ examples: [null], deprecated: false }),
                      ),
                    ),
                  ),
                  v.metadata({ examples: [null] }),
                ),
                percentage: v.optional(
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                            v.metadata({ type: 'number', minimum: 0.01, maximum: 100 }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.finite(),
                            v.minValue(0.01),
                            v.maxValue(100),
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      'The percentage of the original amount that should be deducted from it.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                amount: v.optional(
                  v.pipe(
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
                      'The value of the discount. [The format of this value](/docs/api/currencies)\ndepends on the kind of currency.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                period: v.optional(
                  v.pipe(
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
                      'The duration of time for which the discount is attached to the subscription, in `period_units`.\nApplicable only when `duration_type`\nis `limited_period`.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                period_unit: v.optional(
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.picklist(['day', 'week', 'month', 'year']),
                          v.description(
                            'The unit of time for `period`.\nApplicable only when `duration_type`\nis `limited_period`.\n\n* week - A period of 7 days.\n* year - A period of 1 calendar year.\n* day - A period of 24 hours.\n* month - A period of 1 calendar month.\n',
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                included_in_mrr: v.optional(
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      'The discount is included in MRR calculations for your site. This attribute is only applicable when `duration_type`\nis `one_time`\nand when the [feature is enabled](https://www.chargebee.com/docs/reporting.html#dashboards_flexible-mrr-calculation)\nin Chargebee. Also, If the [site-level setting](https://www.chargebee.com/docs/reporting.html#chart_flexible-mrr-calculation)\nis to exclude one-time discounts from MRR calculations, this value is always returned `false`.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                item_price_id: v.optional(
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
                      'The [id of the item price](/docs/api/subscriptions/subscription-object#subscription_items_item_price_id)\nin the subscription to which the discount is to be applied. Relevant only when `apply_on`\n= `specific_item_price`.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                quantity: v.optional(
                  v.pipe(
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
                      'Specifies the number of free units provided for the item, without affecting the total quantity sold\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                description: v.optional(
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
                    v.metadata({ examples: [null] }),
                  ),
                ),
              }),
              v.description('Parameters for discounts\n'),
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
                    v.description('The lowest value in the quantity tier.\n'),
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
                    v.description('The highest value in the quantity tier.\n'),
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
                      'The overridden price of the tier. The value depends on the [type of currency](/docs/api/subscriptions)\n.\n',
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
                      'The decimal representation of the lowest value of quantity in this tier. This is zero for the lowest tier. For all other tiers, it is the same as `ending_unit_in_decimal`\nof the next lower tier. Returned only when the pricing_model is `tiered`\n, `volume`\nor `stairstep`\nand [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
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
                      'The decimal representation of the highest value of quantity in this tier. This attribute is not applicable for the highest tier. For all other tiers, it must be equal to the `starting_unit_in_decimal`\nof the next higher tier. Returned only when the pricing_model is `tiered`\n, `volume`\nor `stairstep`\nand [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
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
                      'The decimal representation of the per-unit price for the tier when the `pricing_model`\nis `tiered`\nor `volume`.\nWhen the `pricing_model`\nis `stairstep`\n, it is the decimal representation of the total price for the item. The value is in major units of the currency. Returned when the plan is quantity-based and [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                  pricing_type: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.picklist(['per_unit', 'flat_fee', 'package']),
                          v.description(
                            'Pricing type for the tier.\n\n* package - Indicates that the tier pricing is based on a package of units. Customers are charged for each block or package of units. For example, if the package size is 100 units and the cost per block is $20 consuming 400 units will result in a charge of $80 (4 × $20).\n* flat_fee -\n  Indicates that the tier pricing is a flat fee, applied to the entire tier regardless of the number of units consumed. For the **stairstep**\n  pricing model, `pricing_type`\n  will be set to `flat_fee`\n  by default. For example, if the flat fee for a tier is $100, the customer pays $100 whether they consume 1 unit or the maximum number of units within that tier.\n* per_unit - Indicates that the tier pricing is based on individual units. Customers are charged a fixed price per unit. For example, if the price per unit is $2 and the customer consumes 150 units, they will be charged $300 (150 × $2).\n',
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                  package_size: v.pipe(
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
                      'Package size for the tier when pricing type is `package`.\nSpecify the number of units that make up one package. For example, if 1000 API hits are grouped into a single package, set the package size to 1000.\n',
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
    '/customers/:customer-id/relationships',
    describeRoute({
      tags: ['customers'],
      summary: 'Link a customer to an account hierarchy',
      description:
        'Creates a [hierarchical relationship](https://www.chargebee.com/docs/account-hierarchy.html) between two customers. The path parameter `customer_id` identifies the child in this relationship, and `parent_id` identifies the parent.  \n**Note**\n\nFor the `use_default_hierarchy_settings`, `parent_account_access`, and `child_account_access` parameters in this operation, the term "parent" usually refers to [`payment_owner_id`](/docs/api/customers/link-a-customer#payment_owner_id). If `payment_owner_id` is the same as `customer_id`, then "parent" refers to [`parent_id`](/docs/api/customers/link-a-customer#parent_id).  \n\n### Prerequisites \\& Constraints\n\n* `customer_id` and `parent_id` must belong to the same [business entity](/docs/api/advanced-features).\n* The [Account Hierarchy limits](https://www.chargebee.com/docs/billing/2.0/customers/account-hierarchy#limits) must not be exceeded due to this operation.  \n\n### Impacts\n\n**Customer**  \n* Sets the following attributes on the `customer` resource:\n  * [`relationship`](/docs/api/customers)\n  * [`use_default_hierarchy_settings`](/docs/api/customers)\n  * [`child_account_access`](/docs/api/customers)\n* [`parent_account_access`](/docs/api/customers)  \n**Invoices**  \n* For all invoices generated for `customer_id` after you link the customer, Chargebee sets `invoice.customer_id` to `invoice_owner_id`.  \n**Transactions**  \n* When Chargebee generates invoices for `customer_id`, if `auto_collection` is `on` for `invoice_owner_id`, Chargebee uses the `payment_source` of the `payment_owner_id` to pay the invoices and creates transactions for the payment under `payment_owner_id`.  \n**RevenueStory**  \n* The [Customer Insights](https://www.chargebee.com/docs/billing/2.0/reports-and-analytics/chargebee-analytics#customer-insights) report in RevenueStory shows parent-level views for customers with hierarchy relationships.\n',
      operationId: 'link_a_customer',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    customer: v.pipe(
                      CustomerSchema,
                      v.description('Resource object representing customer\n'),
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
    validator('param', v.object({ 'customer-id': v.string() })),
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
          parent_id: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description(
                'ID of the customer intended to be set as the immediate parent of the customer identified by `customer_id`\n.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          payment_owner_id: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description(
                'The `id` of the customer responsible for paying the invoices for the customer identified by `customer_id`.  \n**Constraints**\n\n* If the `invoice_owner_id` is the same as the `customer_id`, then the `payment_owner_id` can be the `customer_id` or an ancestor of the `customer_id`.\n* If the `invoice_owner_id` is not the same as the `customer_id`, then the `payment_owner_id` must be the `invoice_owner_id`.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          invoice_owner_id: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description(
                'The `id` of the customer who receives the invoice for charges incurred by the customer identified by `customer_id`.  \n**Constraint**\n\n* This ID must match either `customer_id` or one of its ancestors.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          use_default_hierarchy_settings: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'true',
            ),
            v.description(
              'Decides if Chargebee should apply settings from the [Chargebee Billing UI](https://www.chargebee.com/docs/2.0/account-hierarchy.html#advanced-mode) or from this API request.\n\n* If set to `true`: Chargebee uses settings configured in the Chargebee Billing UI.\n* If set to `false`: Settings provided in the `parent_account_access` and `child_account_access` parameters are applied.\n',
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
          parent_account_access: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  portal_edit_child_subscriptions: v.pipe(
                    v.picklist(['yes', 'view_only', 'no']),
                    v.description(
                      "Determines the parent's access to the child's subscriptions in the Self-Serve Portal.\n\n* yes - The parent can view and edit the child's subscriptions.\n* no - The parent can't view or edit the child's subscriptions.\n* view_only - The parent can only view the child's subscriptions.\n",
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  portal_download_child_invoices: v.pipe(
                    v.picklist(['yes', 'view_only', 'no']),
                    v.description(
                      "Determines the parent's access to the child's invoices in the Self-Serve Portal.\n\n* no - The parent can't view or download the child's invoices.\n* view_only - The parent can view but not download the child's invoices.\n* yes - The parent can both view and download the child's invoices.\n",
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  send_subscription_emails: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      "If set to `true`\n, the parent receives email notifications for the child's subscriptions.\n",
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  send_payment_emails: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      "If set to `true`\n, the parent receives email notifications for payment-related activities on the child's invoices.\n",
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  send_invoice_emails: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      "If set to `true`\n, the parent receives email notifications for the child's invoices.\n",
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                }),
              ),
              v.description("Settings for the parent account's access.\n"),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          child_account_access: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  portal_edit_subscriptions: v.pipe(
                    v.picklist(['yes', 'view_only']),
                    v.description(
                      "Determines the child's access to its own subscriptions in the Self-Serve Portal.\n\n* view_only - The child account can only view its subscriptions.\n* yes - The child account can view and edit its subscriptions.\n",
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  portal_download_invoices: v.pipe(
                    v.picklist(['yes', 'view_only', 'no']),
                    v.description(
                      "Determines the child's access to its own invoices in the Self-Serve Portal.\n\n* yes - The child account can both view and download its invoices.\n* view_only - The child account can view but not download its invoices.\n* no - The child account cannot view or download its own invoices.\n",
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  send_subscription_emails: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'If set to `true`\n, the child account receives email notifications for its subscriptions.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  send_payment_emails: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'If set to `true`\n, the child account receives email notifications for payment-related activities for its invoices.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  send_invoice_emails: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'If set to `true`\n, the child account receives email notifications for its invoices.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                }),
              ),
              v.description("Settings for the child account's access.\n"),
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
    '/customers/:customer-id/delete_relationship',
    describeRoute({
      tags: ['customers'],
      summary: 'Unlink a customer from its parent account',
      description:
        'When a customer belongs to an [account hierarchy](https://www.chargebee.com/docs/2.0/account-hierarchy.html)\n, this operation detaches the customer from its parent. The hierarchy, if any, beneath the customer remains unchanged.\n',
      operationId: 'delink_a_customer',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    customer: v.pipe(
                      CustomerSchema,
                      v.description('Resource object representing customer\n'),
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
    validator('param', v.object({ 'customer-id': v.string() })),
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
    '/customers/:customer-id/delete_contact',
    describeRoute({
      tags: ['customers'],
      summary: 'Delete contacts for a customer',
      description:
        'Deletes a particular contact for a customer. You can delete a contact by giving the Contact ID as the input parameter.\n',
      operationId: 'delete_contacts_for_a_customer',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    customer: v.pipe(
                      CustomerSchema,
                      v.description('Resource object representing customer\n'),
                    ),
                    card: v.optional(
                      v.pipe(CardSchema, v.description('Resource object representing card\n')),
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
    validator('param', v.object({ 'customer-id': v.string() })),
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
            contact: v.pipe(
              v.object({
                id: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(150)),
                  v.description('Unique reference ID provided for the contact.\n'),
                  v.metadata({ examples: [null], deprecated: false }),
                ),
              }),
              v.description('Parameters for contact\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          }),
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customers/:customer-id/assign_payment_role',
    describeRoute({
      tags: ['customers'],
      summary: 'Assign payment role',
      description:
        "Assign or unassign the [primary](/docs/api/customers/customer-object#primary_payment_source_id) or [backup](/docs/api/customers/customer-object#backup_payment_source_id) payment role for a payment source.\n\n##### Set role when creating a payment source\n\nYou can also assign a payment source as primary when you create it using APIs such as:\n\n* [Create a payment source using payment intent](/docs/api/payment_sources/create-using-payment-intent)\n* [Create a payment source using temporary token](/docs/api/payment_sources/create-using-gateway-temporary-token)\n* [Create a payment source using permanent token](/docs/api/payment_sources/create-using-chargebee-token)\n\n##### Payment collection precedence\n\nChargebee uses the following precedence to determine which payment source to use when it collects payments for a [subscription](/docs/api/subscriptions/list-subscriptions):\n\n* The [payment source](/docs/api/subscriptions/subscription-object#payment_source_id) attached to the subscription, if available.\n* The primary payment source of the customer.\n* The backup payment source of the customer, if available.  \n\n### Prerequisites \\& Constraints\n\n* The payment source must belong to the customer and must not be [`deleted`](/docs/api/payment_sources/payment_source-object#deleted).\n* The payment source must not be the current primary payment source of the customer.\n* This operation doesn't validate the `status` of the payment source. Check the `status` of the payment source before you assign it to the primary or backup role.  \n\n### Impacts\n\n**#### Payment collection**  \nThe roles that you set using this API apply to all payments collected for the customer, except for subscriptions that have a payment source attached to them. Chargebee continues to collect such payments using the payment source attached to the subscription.  \n**#### Customer**  \n* When you assign a payment source as primary, Chargebee unassigns the existing primary payment source and doesn't affect the backup payment source.\n* When you assign a payment source as backup, Chargebee unassigns the existing backup payment source and doesn't affect the primary payment source.\n* You can set the role of a `backup` payment source to `primary` or `none`.\n* You cannot set the role of a `primary` payment source to either `backup` or `none`.  \n\n### Implementation Notes\n\nBefore you call this API, ensure the following:\n\n* The [`payment_source.customer_id`](/docs/api/payment_sources/payment_source-object#customer_id) matches the `id` of the customer.\n* The `payment_source_id` isn't the same as the [`customer.primary_payment_source_id`](/docs/api/customers/customer-object#primary_payment_source_id).\n* Since this API doesn't validate the [`status`](/docs/api/payment_sources/payment_source-object#status) of the payment source, check the `payment_source.status` to ensure it isn't `expired`, `invalid`, or `pending_verification`.\n",
      operationId: 'assign_payment_role',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    customer: v.pipe(
                      CustomerSchema,
                      v.description('Resource object representing customer\n'),
                    ),
                    payment_source: v.pipe(
                      PaymentSourceSchema,
                      v.description('Resource object representing payment_source\n'),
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
    validator('param', v.object({ 'customer-id': v.string() })),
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
          payment_source_id: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(40)),
            v.description('Payment source id this role will be assigned to.\n'),
            v.metadata({ examples: [null], deprecated: false }),
          ),
          role: v.pipe(
            v.picklist(['primary', 'backup', 'none']),
            v.description(
              'Indicates whether the payment source is Primary, Backup, or neither.\n\n* backup - Backup\n* none - None\n* primary - Primary\n',
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customers/move',
    describeRoute({
      tags: ['customers'],
      summary: 'Move a customer',
      description:
        "This API copies a customer object from one site to another. The destination site (the site to which the customer is copied) is specified by the path parameter `{site}`; whereas, the source site (the site from which the customer is copied) is specified by the query parameter `from_site`.  \n**Prerequisites**\n\n* This endpoint is disabled by default. For the operation to work, the endpoint must be enabled for both the source and destination sites. Contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support) to have it enabled.\n* The customer's `preferred_currency_code` must be enabled in the destination site.\n",
      operationId: 'move_a_customer',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    resource_migration: v.pipe(
                      ResourceMigrationSchema,
                      v.description('Resource object representing resource_migration\n'),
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
          id_at_from_site: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description('Id of the customer to be copied.\n'),
            v.metadata({ examples: [null], deprecated: false }),
          ),
          from_site: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description('Name of the site from which this customer need to be copied.\n'),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customers/:customer-id/update_payment_method',
    describeRoute({
      tags: ['customers'],
      summary: 'Update payment method for a customer',
      description:
        "[Payment Sources](/docs/api/payment_sources)\ncomes with additional options and improvements to the [Card APIs](/docs/api/cards)\n. For this operation, use the [Create using temporary token](/docs/api/payment_sources/create-using-gateway-temporary-token)\nAPI or [Create using permanent token](/docs/api/payment_sources/create-using-permanent-token)\nAPI under Payment Sources to update payment method for the customer.\n\nUpdates payment method details for a customer.  \n**Note:**\nIf you wish to pass the card number, CVV, or the single-use card tokens provided by gateways like Stripe, then use the [Update card for a customer](/docs/api/cards/update-card-for-a-customer)\nAPI under Cards resource. This API is not supported for Chargebee Test Gateway, it is provided to help you understand the billing workflow in Chargebee.\n\n**PayPal Express Checkout**\n\nYou can use this API if you are directly integrating PayPal Express Checkout in your website instead of using Chargebee's hosted pages. When your customer updates his payment method using PayPal Express Checkout, you will be provided with the *Billing Agreement ID* by PayPal. You can update the payment method for that customer in Chargebee by passing `type` as `paypal_express_checkout` and `reference_id` with the *Billing Agreement ID*.\n\n**Login and Pay with Amazon**\n\nYou can use this API if you are directly integrating *Login and Pay with Amazon* in your website instead of using Chargebee's hosted pages. When your customer updates Amazon as a payment method, you will be provided with the *Billing Agreement ID* by Amazon. You can update the payment method for that customer in Chargebee by passing `type` as `amazon_payments` and `reference_id` with the *Billing Agreement ID*.\n\n**Card Payments**\n\nWhen the card details of your customer are stored in the vault of gateways such as Stripe or Braintree, you can use this API to update the *reference id* provided by them in Chargebee. To use this API, pass\n\n* `type` as `card`.\n* `gateway` with the gateway associated with the card. If the gateway is not specified, the default gateway will be used.\n* `reference_id` with the identifier provided by the gateway/Spreedly to reference that specific card.\n\n**Reference id format for Card Payments**\n\nThe format of reference_id will differ based on where the card is stored.\n\n**Stripe:** In case of Stripe, the reference_id consists of combination of Stripe Customer ID and Stripe Card ID separated by forward slash (e.g. *cus_63MnDn0t6kfDW7/card_6WjCF20vT9WN1G*). If you are passing Stripe Customer ID alone, then Chargebee will store the card marked as active for that customer in Stripe.\n\n**Braintree:** In case of Braintree, the reference_id consists of combination of Braintree Customer ID and Braintree Payment Method Token separated by forward slash\n\n(e.g. *cus_63MnDn0t6kfDW7/card_6WjCF20vT9WN1G* ). If you are passing Braintree Customer ID alone, then Chargebee will store the card marked as default for that customer in Braintree.\n\n**Spreedly Card vault:** If the card details are stored in Spreedly vault, then you need to provide the Spreedly token as `reference_id`.\n\n**Direct Debit Payments**\n\nWhen the bank account details of your customer are stored in the gateway vault, you can use this API to update the reference id provided by them in Chargebee. To use this API, pass\n\n* `type` as `direct_debit`.\n* `gateway` with the gateway where the bank account details are stored (e.g. *authorize_net*). If the gateway is not specified, the gateway supporting the direct debit will be used.\n* `reference_id` with the identifier provided by the gateway to reference the customer's bank account details.\n* `tmp_token` with the single use token provided by the gateway ( Should be passed only if reference_id is not passed ).\n\n**Reference id format for Direct Debit Payments**\n\nThe format of reference_id will differ based on where the bank account is stored.\n\n**Stripe:** In case of Stripe, the reference_id consists of combination of Stripe Customer ID and Stripe Bank Account ID separated by forward slash\n\n(e.g. *cus_8suoHaLQH4G5AW/ba_18b8z2KmcbENlhgU03RznRYW*). If you are passing Stripe Customer ID alone, then Chargebee will store the first bank account details present in payment profile list of that customer in Stripe.\n\n**Authorize.Net:** The reference_id consists of combination of Authorize.Net's Customer Profile ID and Payment Profile ID separated by forward slash (e.g. *2384383/34834382*). If you are passing Authorize.Net's Customer Profile ID alone, then Chargebee will store the first bank account details present in payment profile list of that customer in Authorize.Net.\n\n**GoCardless:** The reference_id is the GoCardless Customer Mandate ID (e.g. *MD0077Z99TTQXK*).\n\n**Note:** While using this API to update payment method details, [Card Verification](https://www.chargebee.com/docs/cards.html#card-verification) will not happen even if it is enabled for that particular gateway.\n",
      operationId: 'update_payment_method_for_a_customer',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    customer: v.pipe(
                      CustomerSchema,
                      v.description('Resource object representing customer\n'),
                    ),
                    card: v.optional(
                      v.pipe(CardSchema, v.description('Resource object representing card\n')),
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
    validator('param', v.object({ 'customer-id': v.string() })),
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
            payment_method: v.pipe(
              v.object({
                type: v.pipe(
                  v.picklist([
                    'card',
                    'paypal_express_checkout',
                    'amazon_payments',
                    'direct_debit',
                    'generic',
                    'alipay',
                    'unionpay',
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
                  ]),
                  v.description(
                    "The type of payment method. For more details refer [Update payment method for a customer](/docs/api/customers/update-payment-method-for-a-customer)\nAPI under Customer resource.\n\n* grab_pay - Payments made via GrabPay\n* sepa_instant_transfer - Payments made via Sepa Instant Transfer\n* touch_n_go - Payments made via Touch 'n Go.\n* direct_debit - Represents bank account for which the direct debit or ACH agreement/mandate is created.\n* rakuten_pay - Payments made via Rakuten Pay.\n* ovo - Payments made via OVO.\n* momo - Payments made via MoMo.\n* mercado_pago - Payments made via Mercado Pago.\n* paypay - Payments made via PayPay\n* south_korean_cards - Payments made via South Korean Cards\n* blik - Payments made via BLIK.\n* go_pay - Payments made via GoPay\n* dana - Payments made via Dana.\n* bancontact - Payments made via Bancontact Card.\n* dotpay - Payments made via Dotpay.\n* p24 - Payments made via Przelewy24 (P24).\n* automated_bank_transfer - Represents virtual bank account using which the payment will be done.\n* nequi - Payments made via Nequi.\n* upi - UPI Payments.\n* google_pay - Payments made via Google Pay.\n* revolut_pay - Payments made via Revolut Pay.\n* amazon_payments - Payments made via Amazon Payments.\n* klarna - Payments made via Klarna.\n* gcash - Payments made via GCash.\n* paypal_express_checkout - Payments made via PayPal Express Checkout.\n* after_pay - Payments made via Afterpay\n* qpay - Payments made via Qpay.\n* card - Card based payment including credit cards and debit cards. Details about the card can be obtained from the card resource.\n* ideal - Payments made via iDEAL.\n* pix - Payments made via Pix\n* pay_by_bank - Pay By Bank\n* stablecoin - Payments made via Stablecoin.\n* sofort - Payments made via Sofort.\n* alipay -\n  Payments made via Alipay.  \n  This payment source is deprecated.\n* twint - Payments made via Twint\n* affirm_pay - Payments made via Affirm Pay.\n* electronic_payment_standard - Electronic Payment Standard\n* generic - Payments made via Generic Payment Method.\n* tamara - Payments made via Tamara.\n* klarna_pay_now - Payments made via Klarna Pay Now\n* netbanking_emandates - Netbanking (eMandates) Payments.\n* payme - Payments made via PayMe\n* online_banking_poland - Payments made via Online Banking Poland\n* pay_to - Payments made via PayTo\n* unionpay - Payments made via UnionPay.\n* faster_payments - Payments made via Faster Payments\n* nupay - Payments made via NuPay.\n* pay_co - Payments made via PayCo\n* thai_qr - Payments made via Thai QR.\n* swish - Payments made via Swish\n* picpay - Payments made via PicPay.\n* trustly - Trustly\n* venmo - Payments made via Venmo\n* kbc_payment_button - KBC Payment Button\n* giropay - Payments made via giropay.\n* kakao_pay - Payments made via Kakao Pay.\n* alipay_hk - Payments made via Alipay HK.\n* fpx - Payments made via FPX.\n* wechat_pay -\n  Payments made via WeChat Pay.  \n  This payment source is deprecated.\n* payconiq_by_bancontact - Payments made via Payconiq by Bancontact.\n* naver_pay - Payments made via Naver Pay.\n* wero - Payments made via Wero.\n* cash_app_pay - Payments made via Cash App Pay.\n",
                  ),
                  v.metadata({ examples: [null], deprecated: false }),
                ),
                gateway_account_id: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(50)),
                    v.description('The gateway account in which this payment source is stored.\n'),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
                reference_id: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(200)),
                    v.description(
                      "The reference id. In the case of Amazon and PayPal this will be the *billing agreement id* .\nFor GoCardless direct debit this will be 'mandate id'. In the case of card this will be the identifier provided by the gateway/card vault for the specific payment method resource. **Note:**\nThis is not the one-time temporary token provided by gateways like Stripe.\n\nFor more details refer [Update payment method for a customer](/docs/api/customers/update-payment-method-for-a-customer)\nAPI under Customer resource.\n",
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
                tmp_token: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(65000)),
                    v.description(
                      'Single-use toke created by payment gateways. In Stripe, a single-use token is created for direct debit. In Braintree, a nonce is created for PayPal.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
                issuing_country: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(50)),
                    v.description(
                      '[ISO 3166 alpha-2 country code](https://www.iso.org/iso-3166-country-codes.html)\n.\n\n**Note**:\nIf you enter an invalid country code, the system will return an error.\n\nIf you have enabled [EU VAT](https://www.chargebee.com/docs/eu-vat.html)\nin 2021 or have [manually enabled](https://www.chargebee.com/docs/brexit.html#what-needs-to-be-done-in-chargebee)\nthe Brexit configuration, then `XI`\n(the code for **United Kingdom - Northern Ireland**\n) is available as an option.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
                additional_information: v.optional(
                  v.pipe(
                    v.any(),
                    v.description(
                      "* `checkout_com`: While adding a new payment method using [permanent token](/docs/api/payment_sources/create-using-permanent-token) or passing raw card details to Checkout.com, `document` ID and `country_of_residence` are required to support payments through [dLocal](https://www.checkout.com/docs/previous/payments/payment-methods/cards/dlocal).\n\n  * `payer`: User related information.\n    * `country_of_residence`: This is required since the billing country associated with the user's payment method may not be the same as their country of residence. Hence the user's country of residence needs to be specified. The country code should be a [two-character ISO code](https://docs.checkout.com/resources/codes/country-codes).\n    * `document`: Document ID is the user's [identification number](https://docs.dlocal.com/api-documentation/payins-api-reference/country-reference#documents) based on their country.\n* `bluesnap`: While passing raw card details to BlueSnap, if `fraud_session_id` is added, [additional validation](https://developers.bluesnap.com/docs/fraud-prevention) is performed to avoid fraudulent transactions.\n\n  * `fraud`: Fraud identification related information.\n    * `fraud_session_id`: Your [BlueSnap fraud session ID](https://developers.bluesnap.com/docs/fraud-prevention#section-implementing-device-data-collector) required to perform anti-fraud validation.\n* `braintree`: While passing raw card details to Braintree, your `fraud_merchant_id` and the user's `device_session_id` can be added to perform [additional validation](https://developers.braintreepayments.com/guides/premium-fraud-management-tools/device-data-collection/javascript/v3#collecting-device-data) and avoid fraudulent transactions.\n\n  * `fraud`: Fraud identification related information.\n    * `device_session_id`: Session ID associated with the user's device.\n    * `fraud_merchant_id`: Your [merchant ID](https://developers.braintreepayments.com/guides/premium-fraud-management-tools/device-data-collection/javascript/v3#collecting-device-data) for fraud detection.\n* `chargebee_payments`: While passing raw card details to Chargebee Payments, if `fraud_session_id` is added, additional validation is performed to avoid fraudulent transactions.\n\n  * `fraud`: Fraud identification related information.\n    * `fraud_session_id`: Your Chargebee Payments fraud session ID required to perform anti-fraud validation.\n* `bank_of_america`: While passing raw card details to Bank of America, your user's `device_session_id` can be added to perform additional validation and avoid fraudulent transactions.\n\n  * `fraud`: Fraud identification related information.\n    * `device_session_id`: Session ID associated with the user's device.\n* `ecentric`: This parameter is used to verify and process payment method details in Ecentric. If the `merchant_id` parameter is included, Chargebee will vault it / perform a lookup and verification against this `merchant_id`, overriding the one configured in Chargebee. If tokens and processing occur in the same Merchant GUID, you can just skip this part.\n\n  * `merchant_id`: Merchant GUID where the card is vaulted or need to be vaulted.\n* `ebanx`: While passing raw card details to EBANX, the user's `document` is required for some countries and `device_session_id` can be added to perform [additional validation](https://developer.ebanx.com/docs/payments/guides/features/device-fingerprint#device-fingerprint) and avoid fraudulent transactions.\n\n  * `payer`: User related information.\n    * `document`: Document is the user's identification number based on their country.\n  * `fraud`: Fraud identification related information.\n    * `device_session_id`: Session ID associated with the user's device\n",
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
              }),
              v.description('Parameters for payment_method\n'),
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
    '/customers',
    describeRoute({
      tags: ['customers'],
      summary: 'List customers',
      description:
        'Retrieves a list of customers added to your Chargebee site. The list contains the necessary customer details such as First Name, Last Name and the Customer ID.\n',
      operationId: 'list_customers',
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
                            customer: v.pipe(
                              CustomerSchema,
                              v.description('Resource object representing customer'),
                            ),
                            card: v.optional(
                              v.pipe(
                                CardSchema,
                                v.description('Resource object representing card'),
                              ),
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
        include_deleted: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({ examples: [null] }),
        ),
        id: v.optional(
          v.pipe(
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
                in: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                  v.metadata({ examples: [null] }),
                ),
                not_in: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['9bsvnHgsvmsI'], deprecated: false }),
          ),
        ),
        first_name: v.optional(
          v.pipe(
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
                is_present: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: [null] })),
              }),
            ),
            v.metadata({ examples: ['John'], deprecated: false }),
          ),
        ),
        last_name: v.optional(
          v.pipe(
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
                is_present: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: [null] })),
              }),
            ),
            v.metadata({ examples: ['Clint'], deprecated: false }),
          ),
        ),
        email: v.optional(
          v.pipe(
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
                is_present: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: [null] })),
              }),
            ),
            v.metadata({ examples: ['john@test.com'], deprecated: false }),
          ),
        ),
        company: v.optional(
          v.pipe(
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
                is_present: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: [null] })),
              }),
            ),
            v.metadata({ examples: ['Globex Corp'], deprecated: false }),
          ),
        ),
        phone: v.optional(
          v.pipe(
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
                is_present: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: [null] })),
              }),
            ),
            v.metadata({ examples: ['(541) 754-3010'], deprecated: false }),
          ),
        ),
        auto_collection: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.picklist(['on', 'off']),
                  v.description(
                    "* `on` - Whenever an invoice is created, an automatic attempt to charge the customer's payment method is made.\n* `off` - Automatic collection of charges will not be made. All payments must be recorded offline.",
                  ),
                  v.metadata({ examples: [null] }),
                ),
                is_not: v.pipe(
                  v.picklist(['on', 'off']),
                  v.description(
                    "* `on` - Whenever an invoice is created, an automatic attempt to charge the customer's payment method is made.\n* `off` - Automatic collection of charges will not be made. All payments must be recorded offline.",
                  ),
                  v.metadata({ examples: [null] }),
                ),
                in: v.pipe(
                  v.picklist(['on', 'off']),
                  v.description(
                    "* `on` - Whenever an invoice is created, an automatic attempt to charge the customer's payment method is made.\n* `off` - Automatic collection of charges will not be made. All payments must be recorded offline.",
                  ),
                  v.metadata({ examples: [null] }),
                ),
                not_in: v.pipe(
                  v.picklist(['on', 'off']),
                  v.description(
                    "* `on` - Whenever an invoice is created, an automatic attempt to charge the customer's payment method is made.\n* `off` - Automatic collection of charges will not be made. All payments must be recorded offline.",
                  ),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['on'], deprecated: false }),
          ),
        ),
        taxability: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.picklist(['taxable', 'exempt', 'zero_rated']),
                  v.description(
                    "* `taxable` - Computes tax for the customer based on the [site configuration](https://www.chargebee.com/docs/tax.html). In some cases, depending on the region, shipping_address is needed. If not provided, then billing_address is used to compute tax. If that's not available either, the tax is taken as zero.\n* `exempt` -\n  * Customer is exempted from tax. When using Chargebee's native [Taxes](https://www.chargebee.com/docs/tax.html) feature or when using the [TaxJar integration](https://www.chargebee.com/docs/taxjar.html), no other action is needed.\n  * However, when using our [Avalara integration](https://www.chargebee.com/docs/avalara.html), optionally, specify `entity_code` or `exempt_number` attributes if you use Chargebee's [AvaTax for Sales](https://www.chargebee.com/docs/avalara.html#configuring-tax-exemption) or specify `exemption_details` attribute if you use [Chargebee's AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html) integration. Tax may still be applied by Avalara for certain values of `entity_code`/`exempt_number`/`exemption_details` based on the state/region/province of the taxable address.\n* `zero_rated` - With [Chargebee Taxes](https://www.chargebee.com/docs/tax.html), otherwise taxable line items for the customer are taxed at 0%. These line items have `is_taxed` set to `true`, the tax rate and tax amount set to `0`, and `tax_exempt_reason` set to `zero_rated`. Unlike `exempt`, this option follows the taxable tax path at a zero rate.\n",
                  ),
                  v.metadata({ examples: [null] }),
                ),
                is_not: v.pipe(
                  v.picklist(['taxable', 'exempt', 'zero_rated']),
                  v.description(
                    "* `taxable` - Computes tax for the customer based on the [site configuration](https://www.chargebee.com/docs/tax.html). In some cases, depending on the region, shipping_address is needed. If not provided, then billing_address is used to compute tax. If that's not available either, the tax is taken as zero.\n* `exempt` -\n  * Customer is exempted from tax. When using Chargebee's native [Taxes](https://www.chargebee.com/docs/tax.html) feature or when using the [TaxJar integration](https://www.chargebee.com/docs/taxjar.html), no other action is needed.\n  * However, when using our [Avalara integration](https://www.chargebee.com/docs/avalara.html), optionally, specify `entity_code` or `exempt_number` attributes if you use Chargebee's [AvaTax for Sales](https://www.chargebee.com/docs/avalara.html#configuring-tax-exemption) or specify `exemption_details` attribute if you use [Chargebee's AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html) integration. Tax may still be applied by Avalara for certain values of `entity_code`/`exempt_number`/`exemption_details` based on the state/region/province of the taxable address.\n* `zero_rated` - With [Chargebee Taxes](https://www.chargebee.com/docs/tax.html), otherwise taxable line items for the customer are taxed at 0%. These line items have `is_taxed` set to `true`, the tax rate and tax amount set to `0`, and `tax_exempt_reason` set to `zero_rated`. Unlike `exempt`, this option follows the taxable tax path at a zero rate.\n",
                  ),
                  v.metadata({ examples: [null] }),
                ),
                in: v.pipe(
                  v.picklist(['taxable', 'exempt', 'zero_rated']),
                  v.description(
                    "* `taxable` - Computes tax for the customer based on the [site configuration](https://www.chargebee.com/docs/tax.html). In some cases, depending on the region, shipping_address is needed. If not provided, then billing_address is used to compute tax. If that's not available either, the tax is taken as zero.\n* `exempt` -\n  * Customer is exempted from tax. When using Chargebee's native [Taxes](https://www.chargebee.com/docs/tax.html) feature or when using the [TaxJar integration](https://www.chargebee.com/docs/taxjar.html), no other action is needed.\n  * However, when using our [Avalara integration](https://www.chargebee.com/docs/avalara.html), optionally, specify `entity_code` or `exempt_number` attributes if you use Chargebee's [AvaTax for Sales](https://www.chargebee.com/docs/avalara.html#configuring-tax-exemption) or specify `exemption_details` attribute if you use [Chargebee's AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html) integration. Tax may still be applied by Avalara for certain values of `entity_code`/`exempt_number`/`exemption_details` based on the state/region/province of the taxable address.\n* `zero_rated` - With [Chargebee Taxes](https://www.chargebee.com/docs/tax.html), otherwise taxable line items for the customer are taxed at 0%. These line items have `is_taxed` set to `true`, the tax rate and tax amount set to `0`, and `tax_exempt_reason` set to `zero_rated`. Unlike `exempt`, this option follows the taxable tax path at a zero rate.\n",
                  ),
                  v.metadata({ examples: [null] }),
                ),
                not_in: v.pipe(
                  v.picklist(['taxable', 'exempt', 'zero_rated']),
                  v.description(
                    "* `taxable` - Computes tax for the customer based on the [site configuration](https://www.chargebee.com/docs/tax.html). In some cases, depending on the region, shipping_address is needed. If not provided, then billing_address is used to compute tax. If that's not available either, the tax is taken as zero.\n* `exempt` -\n  * Customer is exempted from tax. When using Chargebee's native [Taxes](https://www.chargebee.com/docs/tax.html) feature or when using the [TaxJar integration](https://www.chargebee.com/docs/taxjar.html), no other action is needed.\n  * However, when using our [Avalara integration](https://www.chargebee.com/docs/avalara.html), optionally, specify `entity_code` or `exempt_number` attributes if you use Chargebee's [AvaTax for Sales](https://www.chargebee.com/docs/avalara.html#configuring-tax-exemption) or specify `exemption_details` attribute if you use [Chargebee's AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html) integration. Tax may still be applied by Avalara for certain values of `entity_code`/`exempt_number`/`exemption_details` based on the state/region/province of the taxable address.\n* `zero_rated` - With [Chargebee Taxes](https://www.chargebee.com/docs/tax.html), otherwise taxable line items for the customer are taxed at 0%. These line items have `is_taxed` set to `true`, the tax rate and tax amount set to `0`, and `tax_exempt_reason` set to `zero_rated`. Unlike `exempt`, this option follows the taxable tax path at a zero rate.\n",
                  ),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['taxable'], deprecated: false }),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.partial(
              v.object({
                after: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
                before: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
                on: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
                between: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[\d{10},\d{10}\]$/)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['1435054328'], deprecated: false }),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.partial(
              v.object({
                after: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
                before: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
                on: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
                between: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[\d{10},\d{10}\]$/)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['1243545465'], deprecated: false }),
          ),
        ),
        offline_payment_method: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.picklist([
                    'no_preference',
                    'cash',
                    'check',
                    'bank_transfer',
                    'ach_credit',
                    'sepa_credit',
                    'boleto',
                    'us_automated_bank_transfer',
                    'eu_automated_bank_transfer',
                    'uk_automated_bank_transfer',
                    'jp_automated_bank_transfer',
                    'mx_automated_bank_transfer',
                    'custom',
                  ]),
                  v.description(
                    '* `no_preference` - No Preference\n* `cash` - Cash\n* `check` - Check\n* `bank_transfer` - Bank Transfer\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `boleto` - Boleto\n* `us_automated_bank_transfer` - US Automated Bank Transfer\n* `eu_automated_bank_transfer` - EU Automated Bank Transfer\n* `uk_automated_bank_transfer` - UK Automated Bank Transfer\n* `jp_automated_bank_transfer` - JP Automated Bank Transfer\n* `mx_automated_bank_transfer` - MX Automated Bank Transfer\n* `custom` - Custom',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                is_not: v.pipe(
                  v.picklist([
                    'no_preference',
                    'cash',
                    'check',
                    'bank_transfer',
                    'ach_credit',
                    'sepa_credit',
                    'boleto',
                    'us_automated_bank_transfer',
                    'eu_automated_bank_transfer',
                    'uk_automated_bank_transfer',
                    'jp_automated_bank_transfer',
                    'mx_automated_bank_transfer',
                    'custom',
                  ]),
                  v.description(
                    '* `no_preference` - No Preference\n* `cash` - Cash\n* `check` - Check\n* `bank_transfer` - Bank Transfer\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `boleto` - Boleto\n* `us_automated_bank_transfer` - US Automated Bank Transfer\n* `eu_automated_bank_transfer` - EU Automated Bank Transfer\n* `uk_automated_bank_transfer` - UK Automated Bank Transfer\n* `jp_automated_bank_transfer` - JP Automated Bank Transfer\n* `mx_automated_bank_transfer` - MX Automated Bank Transfer\n* `custom` - Custom',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                in: v.pipe(
                  v.picklist([
                    'no_preference',
                    'cash',
                    'check',
                    'bank_transfer',
                    'ach_credit',
                    'sepa_credit',
                    'boleto',
                    'us_automated_bank_transfer',
                    'eu_automated_bank_transfer',
                    'uk_automated_bank_transfer',
                    'jp_automated_bank_transfer',
                    'mx_automated_bank_transfer',
                    'custom',
                  ]),
                  v.description(
                    '* `no_preference` - No Preference\n* `cash` - Cash\n* `check` - Check\n* `bank_transfer` - Bank Transfer\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `boleto` - Boleto\n* `us_automated_bank_transfer` - US Automated Bank Transfer\n* `eu_automated_bank_transfer` - EU Automated Bank Transfer\n* `uk_automated_bank_transfer` - UK Automated Bank Transfer\n* `jp_automated_bank_transfer` - JP Automated Bank Transfer\n* `mx_automated_bank_transfer` - MX Automated Bank Transfer\n* `custom` - Custom',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                not_in: v.pipe(
                  v.picklist([
                    'no_preference',
                    'cash',
                    'check',
                    'bank_transfer',
                    'ach_credit',
                    'sepa_credit',
                    'boleto',
                    'us_automated_bank_transfer',
                    'eu_automated_bank_transfer',
                    'uk_automated_bank_transfer',
                    'jp_automated_bank_transfer',
                    'mx_automated_bank_transfer',
                    'custom',
                  ]),
                  v.description(
                    '* `no_preference` - No Preference\n* `cash` - Cash\n* `check` - Check\n* `bank_transfer` - Bank Transfer\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `boleto` - Boleto\n* `us_automated_bank_transfer` - US Automated Bank Transfer\n* `eu_automated_bank_transfer` - EU Automated Bank Transfer\n* `uk_automated_bank_transfer` - UK Automated Bank Transfer\n* `jp_automated_bank_transfer` - JP Automated Bank Transfer\n* `mx_automated_bank_transfer` - MX Automated Bank Transfer\n* `custom` - Custom',
                  ),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['cash'], deprecated: false }),
          ),
        ),
        auto_close_invoices: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: [null] })),
              }),
            ),
            v.metadata({ examples: ['true'], deprecated: false }),
          ),
        ),
        channel: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.picklist(['web', 'app_store', 'play_store']),
                  v.description(
                    '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                is_not: v.pipe(
                  v.picklist(['web', 'app_store', 'play_store']),
                  v.description(
                    '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                in: v.pipe(
                  v.picklist(['web', 'app_store', 'play_store']),
                  v.description(
                    '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                not_in: v.pipe(
                  v.picklist(['web', 'app_store', 'play_store']),
                  v.description(
                    '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                  ),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['APP STORE'], deprecated: false }),
          ),
        ),
        business_entity_id: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['business_entity_id'], deprecated: false }),
          ),
        ),
        sort_by: v.optional(
          v.pipe(
            v.partial(
              v.looseObject({
                asc: v.pipe(
                  v.picklist(['created_at', 'updated_at']),
                  v.metadata({ examples: [null] }),
                ),
                desc: v.pipe(
                  v.picklist(['created_at', 'updated_at']),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        relationship: v.optional(
          v.pipe(
            v.partial(
              v.object({
                parent_id: v.pipe(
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
                    'Immediate parent with whom we will link our new customer(child)\n',
                  ),
                  v.metadata({ examples: ['future_billing'], deprecated: false }),
                ),
                payment_owner_id: v.pipe(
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
                  v.description('Parent who is going to pay\n'),
                  v.metadata({ examples: ['active1'], deprecated: false }),
                ),
                invoice_owner_id: v.pipe(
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
                  v.description('Parent who is going to handle invoices\n'),
                  v.metadata({ examples: ['future_billing'], deprecated: false }),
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
  .post(
    '/customers',
    describeRoute({
      tags: ['customers'],
      summary: 'Create a customer',
      description:
        "Creates a customer resource. Optionally, creates a payment source for the customer.  \n**Creating payment source**\n\nAlthough this operation supports creation of a customer with a [payment source](/docs/api/payment_sources), it is recommended to use one of the [Payment Source APIs](/docs/api/payment_sources) to capture payment source details instead of using this operation. This way, even if payment source creation fails due to errors at the payment gateway, the customer resource can still be created successfully.  \n\n### Impacts\n\n**#### Customer**  \n* If the multi-business entity feature is enabled, the customer is linked to the business entity specified; otherwise, the customer record is linked to the [default business entity](/docs/api/advanced-features) defined for the site.  \n**#### Invoices**  \n* Chargebee uses the `billing_address` object from the customer to set the values in the [`billing_address`](/docs/api/invoices/invoice-object#billing_address) of the invoices generated for the customer.\n* If the `billing_address` object does not include the `first_name`, `last_name`, or `company` fields, Chargebee automatically uses the values from [`customer.first_name`](/docs/api/customers/customer-object#first_name), [`customer.last_name`](/docs/api/customers/customer-object#last_name), and [`customer.company`](/docs/api/customers/customer-object#company) (if available) when generating invoices.  \n**#### Payment source**  \n* If `payment_intent` or `payment_method` parameter is passed, a `payment_source` resource of the appropriate type is created for the customer.\n* If `bank_account` parameter is passed, a `payment_source` resource of `type` `direct_debit` is created for the customer.\n* If `card` parameter is passed, a `payment_source` resource of `type` `card` is created for the customer.  \n**##### Integrations**  \n* If CRM systems are connected to Chargebee, a corresponding record is created in the connected CRM (such as Salesforce, and HubSpot).  \n\n### Use Cases\n\n#### Create payment source using `payment_intent`\n\nUse the `payment_intent` parameter to create a payment source for the customer. Using payment intents is the recommended way to create a payment source in Chargebee for both [Strong Customer Authentication](https://www.chargebee.com/docs/payments/2.0/others/psd2-sca) (SCA) (i.e. 3D-Secure) and non-SCA flows.\n\n1. Create a `payment_intent` resource by calling the [Create a payment intent API](/docs/api/payment_intents/create-a-payment-intent).\n2. Pass the `payment_intent` object to your frontend and use Chargebee.js to capture the payment source details from the customer. Use [Payment Components](https://www.chargebee.com/docs/payments/2.0/payment-components/overview) to show payment method UIs and collect payment method details from the customer.\n3. Listen to the [`payment_intent_updated`](/docs/api/events#payment_intent_updated) event. Once the `payment_intent.status` is `authorized`, pass the `payment_intent.id` using the `payment_intent[id]` parameter in this API call.  \n\n#### Create payment source using `payment_method`\n\nIf you prefer to use the payment gateway's SDKs to capture the payment method details, you can then use the `payment_method` parameter in this API to pass the payment method token and other details.\n\n1. Use the JavaScript library of your payment gateway to capture the payment method details. Examples include:\n\n* [Stripe.js](https://stripe.com/docs/js)\n* [Braintree.js](https://developer.paypal.com/braintree/docs/guides/client-sdk/setup/javascript/v2)\n* [Accept.js](https://developer.authorize.net/api/reference/features/acceptjs.html) (if you use [Authorize.Net](https://developer.authorize.net/api/reference/features/acceptjs.html))\n* Adyen's [Client-Side Encryption](https://docs.adyen.com/online-payments/classic-integrations/api-integration-ecommerce/cse-integration-ecommerce) (if you use Adyen)\n\n1. Pass the payment method token using the `payment_method[reference_id]` or `payment_method[tmp_token]` parameter along with any additional parameters required by the payment gateway to create the payment source.  \n\n#### Create payment source using `bank_account`\n\nYou can pass raw bank account details via this API. Use the `bank_account` parameter to pass the bank account details.  \n\n#### Create payment source using `card`\n\nIf you are PCI compliant, you can pass raw card details via this API. Use the `card` parameter to pass the card details.  \n\n#### Related APIs\n\n[Update a customer](/docs/api/customers?prod_cat_ver=2#update_a_customer)[Update billing info for a customer](/docs/api/customers?prod_cat_ver=2#update_billing_info_for_a_customer)\n",
      operationId: 'create_a_customer',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    customer: v.pipe(
                      CustomerSchema,
                      v.description('Resource object representing customer\n'),
                    ),
                    card: v.optional(
                      v.pipe(CardSchema, v.description('Resource object representing card\n')),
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
        v.looseObject({
          id: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description(
                'Id for the new customer. If not given, this will be auto-generated.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          first_name: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(150)),
              v.description('First name of the customer.\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          last_name: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(150)),
              v.description('Last name of the customer.\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          email: v.optional(
            v.pipe(
              v.pipe(v.string(), v.email(), v.maxCodePoints(70)),
              v.description(
                'Email address of the customer. Configured email notifications are sent to this email address. Invalid email address will result in an error.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          preferred_currency_code: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(3)),
              v.description(
                'The currency code (in [ISO 4217 format](https://www.iso.org/iso-4217-currency-codes.html)) of the customer.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          phone: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description('Phone number of the customer.\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          company: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(250)),
              v.description('Company name of the customer.\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          auto_collection: v.pipe(
            v.optional(v.picklist(['on', 'off']), 'on'),
            v.description(
              "Whether payments needs to be collected automatically for this customer.\n\n* on - Whenever an invoice is created, an automatic attempt to charge the customer's payment method is made.\n* off - Automatic collection of charges will not be made. All payments must be recorded offline.\n",
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
          net_term_days: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.description(
              'The number of days from [`invoice.date`](/docs/api/invoices/invoice-object#date) until payment for the invoice is due.\n',
            ),
            v.metadata({ examples: [null], deprecated: false, default: 0 }),
          ),
          allow_direct_debit: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Whether the customer can pay via Direct Debit.\n'),
            v.metadata({ examples: [null], deprecated: false }),
          ),
          vat_number: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(20)),
              v.description(
                'The VAT/tax registration number for the customer. For customers with [billing_address](/docs/api/customers/customer-object#billing_address)\n\n`country`\nas\n`XI`\n(which is **United Kingdom - Northern Ireland**\n), the first two characters of the [full VAT number](https://en.wikipedia.org/wiki/VAT_identification_number)\ncan be overridden by setting\n[vat_number_prefix](/docs/api/customers/customer-object#vat_number_prefix)\n.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          vat_number_prefix: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(10)),
              v.description(
                "An overridden value for the first two characters of the [full VAT number](https://en.wikipedia.org/wiki/VAT_identification_number).\nOnly applicable specifically for customers with [billing_address](/docs/api/customers/customer-object#billing_address)\n\n`country`\nas `XI`\n(which is **United Kingdom - Northern Ireland**\n).\n\nWhen you have enabled [EU VAT](https://www.chargebee.com/docs/eu-vat.html)\nin 2021 or have [manually enabled](https://www.chargebee.com/docs/brexit.html#what-needs-to-be-done-in-chargebee)\nthe Brexit configuration, you have the option of setting [billing_address](/docs/api/customers/customer-object#billing_address)\n\n`country`\nas `XI`.\nThat's the code for **United Kingdom - Northern Ireland** .\nThe first two characters of the VAT number in such a case is\n`XI`\nby default. However, if the VAT number was registered in UK, the value should be `GB`.\nSet\n`vat_number_prefix`\nto `GB`\nfor such cases.\n",
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          entity_identifier_scheme: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description(
                'The Peppol BIS scheme associated with the [vat_number](/docs/api/customers/customer-object#vat_number)\nof the customer. This helps identify the specific type of customer entity. For example, `DE:VAT`\nis used for a German business entity while `DE:LWID45`\nis used for a German government entity. The value must be from the list of possible values and must correspond to the country provided under `billing_address.country`.\nSee [list of possible values](https://www.chargebee.com/docs/e-invoicing.html#supported-countries)\n.  \n**Tip:**\n\nIf there are additional entity identifiers for the customer not associated with the `vat_number`, they can be provided as the `entity_identifiers[]` array.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          entity_identifier_standard: v.pipe(
            v.optional(v.pipe(v.string(), v.maxCodePoints(50)), 'iso6523-actorid-upis'),
            v.description(
              'The standard used for specifying the `entity_identifier_scheme`.\nCurrently only `iso6523-actorid-upis`\nis supported and is used by default when not provided.  \n**Tip:**\n\nIf there are additional entity identifiers for the customer not associated with the `vat_number`, they can be provided as the `entity_identifiers[]` array.\n',
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
          registered_for_gst: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description(
                'Confirms that a customer is registered under GST. If set to `true`\nthen the [Reverse Charge Mechanism](https://www.chargebee.com/docs/australian-gst.html#reverse-charge-mechanism)\nis applicable. This field is applicable only when Australian GST is configured for your site.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          is_einvoice_enabled: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description(
                'Determines whether the customer is e-invoiced. When set to `true`\nor not set to any value, the customer is e-invoiced so long as e-invoicing is enabled for their country (`billing_address.country`\n). When set to `false`\n, the customer is not e-invoiced even if e-invoicing is enabled for their country.  \n**Tip:**\n\nIt is possible to set a value for this flag even when E-Invoicing is disabled. However, it comes into effect only when E-Invoicing is enabled.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          einvoicing_method: v.optional(
            v.pipe(
              v.picklist(['automatic', 'manual', 'site_default']),
              v.description(
                'Determines whether to send an e-invoice manually or automatic.\n\n* automatic - Use this value to send e-invoice every time an invoice or credit note is created.\n* manual - When manual is selected the automatic e-invoice sending is disabled. Use this value to send e-invoice manually through UI or API.\n* site_default - The default value of the site which can be overridden at the customer level.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          taxability: v.pipe(
            v.optional(v.picklist(['taxable', 'exempt', 'zero_rated']), 'taxable'),
            v.description(
              "Specifies if the customer is liable for tax.\n\n* zero_rated - This option is available only when zero-rated customer taxability is enabled for the site and the site uses [Chargebee Taxes](https://www.chargebee.com/docs/tax.html). Third-party tax providers and integrations are not supported. Line items that would otherwise be taxable are taxed at 0%. For these line items, `is_taxed` is `true`, the tax rate and tax amount are `0`, and `tax_exempt_reason` is `zero_rated`. Unlike `exempt`, `zero_rated` follows the taxable tax path at a zero rate.\n* taxable -\n  Computes tax for the customer based on the [site configuration](https://www.chargebee.com/docs/tax.html).\n  In some cases, depending on the region, shipping_address is needed. If not provided, then billing_address is used to compute tax. If that's not available either, the tax is taken as zero.\n* exempt -\n  * Customer is exempted from tax. When using Chargebee's native [Taxes](https://www.chargebee.com/docs/tax.html) feature or when using the [TaxJar integration](https://www.chargebee.com/docs/taxjar.html), no other action is needed.\n  * However, when using our [Avalara integration](https://www.chargebee.com/docs/avalara.html), optionally, specify `entity_code` or `exempt_number` attributes if you use Chargebee's [AvaTax for Sales](https://www.chargebee.com/docs/avalara.html#configuring-tax-exemption) or specify `exemption_details` attribute if you use [Chargebee's AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html) integration. Tax may still be applied by Avalara for certain values of `entity_code`/`exempt_number`/`exemption_details` based on the state/region/province of the taxable address.\n",
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
          exemption_details: v.optional(
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.any(), v.metadata({ examples: [null] }))),
              ),
              v.description(
                "Indicates the exemption information. You can customize customer exemption based on specific Location, Tax level (Federal, State, County and Local), Category of Tax or specific Tax Name. This is applicable only if you use [Chargebee's AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html)\nintegration.\nTo know more about what values you need to provide, refer to this [Avalara's API document](https://developer.avalara.com/communications/dev-guide_rest_v2/customizing-transactions/sample-transactions/exemption/)\n.\n",
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          customer_type: v.optional(
            v.pipe(
              v.picklist(['residential', 'business', 'senior_citizen', 'industrial']),
              v.description(
                "Indicates the type of the customer. This is applicable only if you use [Chargebee's AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html)\nintegration.\n\n* industrial - When the purchase is made by an industrial business\n* residential - When the purchase is made by a customer for home use\n* senior_citizen - When the purchase is made by a customer who meets the jurisdiction requirements to be considered a senior citizen and qualifies for senior citizen tax breaks\n* business - When the purchase is made at a place of business\n",
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          client_profile_id: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description(
                "Indicates the Client profile id for the customer. This is applicable only if you use [Chargebee's AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html)\nintegration.\n",
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          taxjar_exemption_category: v.optional(
            v.pipe(
              v.picklist(['wholesale', 'government', 'other']),
              v.description(
                "Indicates the exemption type of the customer. This is applicable only if you use Chargebee's TaxJar integration.\n\n* other - Other\n* government - Government\n* wholesale - Whole-sale\n",
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          business_customer_without_vat_number: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description(
                'Confirms that a customer is a valid business without an EU/UK VAT number.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          locale: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description(
                "Determines which region-specific language Chargebee uses to communicate with the customer. Use the [language pack](https://www.chargebee.com/docs/billing/2.0/customers/configure-multiple-languages#step-2-download-the-language-pack-and-provide-the-translations) to customize the translations for each locale.  \n**Default behavior**\n\n* If you don't pass `locale`, or if you pass it but it is not added and activated in Chargebee, then the [primary language](https://www.chargebee.com/docs/billing/2.0/customers/configure-multiple-languages#primary-language-of-your-chargebee-site) for customers would be used.\n",
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          entity_code: v.optional(
            v.pipe(
              v.picklist([
                'a',
                'b',
                'c',
                'd',
                'e',
                'f',
                'g',
                'h',
                'i',
                'j',
                'k',
                'l',
                'm',
                'n',
                'p',
                'q',
                'r',
                'med1',
                'med2',
              ]),
              v.description(
                "The exemption category of the customer, for USA and Canada. Applicable if you use Chargebee's [AvaTax for Sales integration](https://www.chargebee.com/docs/avalara.html#configuring-tax-exemption)\n.\n\n* l - Other or custom\n* m - Educational organization\n* n - Local government\n* h - Commercial agricultural production\n* i - Industrial production/manufacturer\n* j - Direct pay permit\n* k - Direct mail\n* p - Commercial aquaculture\n* q - Commercial Fishery\n* r - Non-resident\n* d - Foreign diplomat\n* e - Charitable or benevolent organization\n* f - Religious organization\n* g - Resale\n* a - Federal government\n* b - State government\n* c - Tribe/Status Indian/Indian Band\n* med2 - US Medical Device Excise Tax with taxable sales tax\n* med1 - US Medical Device Excise Tax with exempt sales tax\n",
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          exempt_number: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(100)),
              v.description(
                "Any string value that will cause the sale to be exempted. Use this if your finance team manually verifies and tracks exemption certificates. Applicable if you use Chargebee's [AvaTax for Sales integration](https://www.chargebee.com/docs/avalara.html#configuring-tax-exemption)\n.\n",
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          meta_data: v.optional(
            v.pipe(
              v.any(),
              v.description(
                "A collection of key-value pairs that provides extra information about the customer.  \n**Note:**\nThere's a character limit of 65,535.\n\n[Learn more](/docs/api/advanced-features)\n.\n",
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          offline_payment_method: v.optional(
            v.pipe(
              v.picklist([
                'no_preference',
                'cash',
                'check',
                'bank_transfer',
                'ach_credit',
                'sepa_credit',
                'boleto',
                'us_automated_bank_transfer',
                'eu_automated_bank_transfer',
                'uk_automated_bank_transfer',
                'jp_automated_bank_transfer',
                'mx_automated_bank_transfer',
                'custom',
              ]),
              v.description(
                'The preferred offline payment method for the customer.\n\n* sepa_credit - SEPA Credit\n* cash - Cash\n* no_preference - No Preference\n* bank_transfer - Bank Transfer\n* check - Check\n* eu_automated_bank_transfer - EU Automated Bank Transfer\n* jp_automated_bank_transfer - JP Automated Bank Transfer\n* uk_automated_bank_transfer - UK Automated Bank Transfer\n* custom - Custom\n* boleto - Boleto\n* mx_automated_bank_transfer - MX Automated Bank Transfer\n* us_automated_bank_transfer - US Automated Bank Transfer\n* ach_credit - ACH Credit\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          auto_close_invoices: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description(
                'Override for this customer, the [site-level setting](https://www.chargebee.com/docs/billing/2.0/usage-based-billing/metered_billing#configuring-metered-billing)\nfor auto-closing invoices. Only applicable when auto-closing invoices has been enabled for the site. This attribute is also available at the [subscription level](/docs/api/subscriptions/subscription-object#auto_close_invoices)\nwhich takes precedence.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          consolidated_invoicing: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description(
                'Indicates whether invoices raised on the same day for the `customer` are consolidated. When provided, this overrides the default configuration at the [site-level](https://www.chargebee.com/docs/consolidated-invoicing.html#configuring-consolidated-invoicing). This parameter can be provided only when [Consolidated Invoicing](https://www.chargebee.com/docs/consolidated-invoicing.html) is enabled.  \n**Note:**\n\nAny invoices raised when a subscription activates from `in_trial` or `future` `status`, are not consolidated by default. [Contact Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support) to enable consolidation for such invoices.\n\n.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          token_id: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(40)),
              v.description(
                'The Chargebee payment token generated by [Chargebee.js](https://www.chargebee.com/docs/payments/2.0/card-components-and-helpers/3ds-helper#using-the-gateways-hosted-fields).  \n**Note** :\nThe payment token created via Chargebee.js uses the gateway selected through [Smart Routing](https://www.chargebee.com/docs/payments/2.0/payment-gateways-and-configuration/gateway_settings#smart-routing).\nExplicitly passing a `gateway_id`\nin this API call will not override the gateway associated with the token.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          business_entity_id: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description(
                'The unique ID of the [business entity](/docs/api/advanced-features) this customer should be [linked](/docs/api/advanced-features) to. An alternative way of passing this parameter is by means of a [custom HTTP header](/docs/api/advanced-features).  \n**Default behavior**\n\n* When not provided, the customer is linked to the [default business entity](/docs/api/advanced-features) defined for the site.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          brand_id: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description(
                'The unique ID of the [brand](/docs/api/brands) this customer should be linked to. Applicable only when multiple brands have been created for the site. An alternative way of passing this parameter is by means of the `chargebee-brand-id` custom HTTP header; when both are provided, they must specify the same brand.  \n**Default behavior**\n\n* When not provided, the customer is linked to the default brand defined for the site.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          invoice_notes: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(2000)),
              v.description(
                'A customer-facing note added to all invoices associated with this API resource. This note becomes one among [all the notes](/docs/api/invoices/invoice-object#notes)\ndisplayed on the invoice PDF.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          card: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  gateway_account_id: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(50)),
                    v.description(
                      'The gateway account in which these card details are stored.  \n**Required when**\n\n* All of the following conditions are met together:\n* Passing `card` parameter.\n* There are multiple [payment gateway](https://www.chargebee.com/docs/payments/2.0/payment-gateways-and-configuration/gateway_settings) accounts configured for the site.\n* [Smart Routing](https://www.chargebee.com/docs/payments/2.0/payment-gateways-and-configuration/gateway_settings#smart-routing) is not configured for card payments.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  first_name: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(50)),
                    v.description("Cardholder's first name\n"),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  last_name: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(50)),
                    v.description("Cardholder's last name\n"),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  number: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(1500)),
                    v.description(
                      'The 16 digit credit card number.  \nIf you are using [Braintree.js](https://developer.paypal.com/braintree/docs/guides/client-sdk/setup/javascript/v2#getting-braintree.js), you can specify the Braintree encrypted card number here.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  expiry_month: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1, maximum: 12 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                      v.minValue(1),
                      v.maxValue(12),
                    ),
                    v.description('Card expiry month.\n'),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  expiry_year: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    v.description('Card expiry year.\n'),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  cvv: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(520)),
                    v.description(
                      'The card verification value (CVV). If you are using [Braintree.js](https://developer.paypal.com/braintree/docs/guides/client-sdk/setup/javascript/v2#getting-braintree.js)\n, you can specify the Braintree encrypted CVV here.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  preferred_scheme: v.pipe(
                    v.picklist(['cartes_bancaires', 'mastercard', 'visa', 'dankort']),
                    v.description(
                      "The customer's preferred card scheme for co-branded cards.  \n**Note**:\nCurrently, this parameter is supported only for Stripe, Adyen, and Chargebee Payments.\n\n* cartes_bancaires - A Cartes Bancaires card scheme.\n* mastercard - A MasterCard scheme.\n* dankort - A Dankort card scheme. Supported only for Adyen and Chargebee Payments.\n* visa - A Visa card scheme.\n",
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  billing_addr1: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(150)),
                    v.description('Address line 1, as available in card billing address.\n'),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  billing_addr2: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(150)),
                    v.description('Address line 2, as available in card billing address.\n'),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  billing_city: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(50)),
                    v.description('City, as available in card billing address.\n'),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  billing_state_code: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(50)),
                    v.description(
                      'The [ISO 3166-2 state/province code](https://www.iso.org/obp/ui/#search/code)\nwithout the country prefix. Currently supported for USA, Canada, India and UAE. For instance, for Arizona (USA), set `billing_state_code`\nas `AZ`\n(not `US-AZ`\n). For Tamil Nadu (India), set as `TN`\n(not `IN-TN`\n). For British Columbia (Canada), set as `BC`\n(not `CA-BC`\n). For Dubai (UAE), set as `DU`\n(not `AE-DU`\n).\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  billing_state: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(50)),
                    v.description(
                      'The state/province name. Is set by Chargebee automatically for US, Canada, India and UAE, if `billing_state_code`\nis provided.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  billing_zip: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(20)),
                    v.description('Postal or Zip code, as available in card billing address.\n'),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  billing_country: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(50)),
                    v.description(
                      'The billing address country of the customer. Must be one of [ISO 3166 alpha-2 country code](https://www.iso.org/iso-3166-country-codes.html)\n.\n\n**Note**:\nIf you enter an invalid country code, the system will return an error.  \n**Brexit**\n\nIf you have enabled [EU VAT](https://www.chargebee.com/docs/eu-vat.html) in 2021 or later, or have [manually enable](https://www.chargebee.com/docs/brexit.html#what-needs-to-be-done-in-chargebee) the Brexit configuration, then `XI` (the code for **United Kingdom - Northern Ireland**) is available as an option.\n',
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
              v.description(
                'Parameters for card. Use this parameter to pass raw card details.  \nPassing raw card data via API involves PCI liability at your end due to the sensitivity of the data.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          bank_account: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  gateway_account_id: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(50)),
                    v.description(
                      'The gateway account in which this payment source is stored.  \n**Required when**\n\n* All of the following conditions are met together:\n* Passing `bank_account` parameter.\n* There are multiple [payment gateway](https://www.chargebee.com/docs/payments/2.0/payment-gateways-and-configuration/gateway_settings) accounts configured for the site.\n* [Smart Routing](https://www.chargebee.com/docs/payments/2.0/payment-gateways-and-configuration/gateway_settings#smart-routing) is not configured for bank account payments.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  iban: v.pipe(
                    v.pipe(v.string(), v.minCodePoints(10), v.maxCodePoints(50)),
                    v.description(
                      "Account holder's International Bank Account Number. For the [GoCardless](https://www.chargebee.com/docs/gocardless.html)\nplatform, this can be the [local bank details](https://developer.gocardless.com/api-reference/#appendix-local-bank-details)\n",
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  first_name: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(150)),
                    v.description(
                      "Account holder's first name as per bank account. If not passed, details from customer details will be considered.\n",
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  last_name: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(150)),
                    v.description(
                      "Account holder's last name as per bank account. If not passed, details from customer details will be considered.\n",
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  company: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(250)),
                    v.description(
                      "Account holder's company name as per bank account. If not passed, details from customer details will be considered.\n",
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  email: v.pipe(
                    v.pipe(v.string(), v.email(), v.maxCodePoints(70)),
                    v.description(
                      "Account holder's email address. If not passed, details from customer details will be considered. All Direct Debit compliant emails will be sent to this email address.\n",
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  phone: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(50)),
                    v.description(
                      'Phone number of the account holder that is linked to the bank account.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  bank_name: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(100)),
                    v.description("Name of account holder's bank.\n"),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  account_number: v.pipe(
                    v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(17)),
                    v.description("Account holder's bank account number.\n"),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  routing_number: v.pipe(
                    v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(9)),
                    v.description('Bank account routing number.\n'),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  bank_code: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(20)),
                    v.description('Indicates the bank code.\n'),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  account_type: v.pipe(
                    v.picklist(['checking', 'savings', 'business_checking', 'current']),
                    v.description(
                      'Represents the account type used to create a payment source. Available for [Authorize.net](https://www.authorize.net/)\nACH and Razorpay NetBanking users only. If not passed, account type is taken as null.\n\n* checking - Checking Account\n* business_checking - Business Checking Account\n* savings - Savings Account\n* current - Current Account\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  account_holder_type: v.pipe(
                    v.picklist(['individual', 'company']),
                    v.description(
                      'For Stripe ACH users only. Indicates the account holder type.\n\n* individual - Individual Account.\n* company - Company Account.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  echeck_type: v.pipe(
                    v.picklist(['web', 'ppd', 'ccd']),
                    v.description(
                      'For Authorize.net ACH users only. Indicates the type of eCheck.\n\n* ppd - Payment Authorization is prearranged between the customer and the merchant.\n* ccd - Payment Authorization agreement from the corporate customer is required. Applicable for business_checking account_type.\n* web - Payment Authorization obtained from the customer via the internet.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  issuing_country: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(50)),
                    v.description(
                      '[two-letter(alpha2)](https://www.iso.org/iso-3166-country-codes.html)\nISO country code. Required when local bank details are provided, and not IBAN.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  swedish_identity_number: v.pipe(
                    v.pipe(v.string(), v.minCodePoints(10), v.maxCodePoints(12)),
                    v.description(
                      "For GoCardless Autogiro users only. The civic/company number (personnummer, samordningsnummer, or organisationsnummer) of the customer. Must be supplied if the customer's bank account is denominated in Swedish krona (SEK). This field cannot be changed once it has been set.\n",
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  billing_address: v.pipe(
                    v.any(),
                    v.description(
                      'The billing address associated with the bank account. The value is a JSON object with the following keys and their values:- `first_name`:(string, max chars=150) The first name of the contact.\n\n* `last_name`:(string, max chars=150) The last name of the contact.\n* `company_name`:(string, max chars=250) The company name for the address.\n* `line1`:(string, max chars=180) The first line of the address.\n* `line2`:(string, max chars=180) The second line of the address.\n* `country`:(string) The name of the country for the address.\n* `country_code`:(string, max chars=50) The two-letter, [ISO 3166 alpha-2](https://www.iso.org/iso-3166-country-codes.html) country code for the address.\n* `state`:(string, max chars=50) The name of the state or province for the address. When not provided, this is set automatically for US, Canada, India, and UAE.\n* `state_code`:(string, max chars=50) The [ISO 3166-2 state/province code](https://www.iso.org/obp/ui/#search/code/) without the country prefix. This is supported for USA, Canada, India, and UAE. For instance, for Arizona (USA), set state_code as `AZ` (not `US-AZ`). For Tamil Nadu (India), set as `TN` (not `IN-TN`). For British Columbia (Canada), set as `BC` (not `CA-BC`). For Dubai (UAE), set as `DU` (not `AE-DU`).\n* `city`:(string, max chars=50) The city name for the address.\n* `postal_code`:(string, max chars=20) The postal or ZIP code for the address.\n* `phone`:(string, max chars=50) The contact phone number for the address.\n* `email`:(string, max chars=70) The contact email address for the address.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                }),
              ),
              v.description('Parameters for bank_account\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          payment_method: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  type: v.pipe(
                    v.picklist([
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
                    ]),
                    v.description(
                      "The type of payment method. For more details refer [Update payment method for a customer](/docs/api/customers/update-payment-method-for-a-customer)\nAPI under Customer resource.\n\n* grab_pay - Payments made via GrabPay\n* go_pay - Payments made via GoPay\n* nequi - Payments made via Nequi.\n* google_pay - Payments made via Google Pay.\n* after_pay - Payments made via Afterpay\n* qpay - Payments made via Qpay.\n* pix - Payments made via Pix\n* pay_by_bank - Pay By Bank\n* sofort - Payments made via Sofort.\n* twint - Payments made via Twint\n* netbanking_emandates - Netbanking (eMandates) Payments.\n* apple_pay - Payments made via Apple Pay.\n* unionpay - Payments made via UnionPay.\n* giropay - Payments made via giropay.\n* direct_debit - Represents bank account for which the direct debit or ACH agreement/mandate is created.\n* rakuten_pay - Payments made via Rakuten Pay.\n* ovo - Payments made via OVO.\n* mercado_pago - Payments made via Mercado Pago.\n* paypay - Payments made via PayPay\n* south_korean_cards - Payments made via South Korean Cards\n* bancontact - Payments made via Bancontact Card.\n* upi - UPI Payments.\n* revolut_pay - Payments made via Revolut Pay.\n* stablecoin - Payments made via Stablecoin.\n* alipay -\n  Payments made via Alipay.  \n  This payment source is deprecated.\n* tamara - Payments made via Tamara.\n* payme - Payments made via PayMe\n* pay_to - Payments made via PayTo\n* pay_co - Payments made via PayCo\n* picpay - Payments made via PicPay.\n* kakao_pay - Payments made via Kakao Pay.\n* fpx - Payments made via FPX.\n* wechat_pay -\n  Payments made via WeChat Pay.  \n  This payment source is deprecated.\n* sepa_instant_transfer - Payments made via Sepa Instant Transfer\n* dotpay - Payments made via Dotpay.\n* p24 - Payments made via Przelewy24 (P24).\n* klarna - Payments made via Klarna.\n* paypal_express_checkout - Payments made via PayPal Express Checkout.\n* ideal - Payments made via iDEAL.\n* affirm_pay - Payments made via Affirm Pay.\n* electronic_payment_standard - Electronic Payment Standard\n* generic - Payments made via Generic Payment Method.\n* klarna_pay_now - Payments made via Klarna Pay Now\n* faster_payments - Payments made via Faster Payments\n* thai_qr - Payments made via Thai QR.\n* swish - Payments made via Swish\n* venmo - Payments made via Venmo\n* payconiq_by_bancontact - Payments made via Payconiq by Bancontact.\n* naver_pay - Payments made via Naver Pay.\n* wero - Payments made via Wero.\n* touch_n_go - Payments made via Touch 'n Go.\n* momo - Payments made via MoMo.\n* blik - Payments made via BLIK.\n* dana - Payments made via Dana.\n* automated_bank_transfer - Represents virtual bank account using which the payment will be done.\n* amazon_payments - Payments made via Amazon Payments.\n* gcash - Payments made via GCash.\n* card - Card based payment including credit cards and debit cards. Details about the card can be obtained from the card resource.\n* online_banking_poland - Payments made via Online Banking Poland\n* nupay - Payments made via NuPay.\n* trustly - Trustly\n* kbc_payment_button - KBC Payment Button\n* alipay_hk - Payments made via Alipay HK.\n* cash_app_pay - Payments made via Cash App Pay.\n",
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  gateway_account_id: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(50)),
                    v.description('The gateway account in which this payment source is stored.\n'),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  reference_id: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(200)),
                    v.description(
                      "The reference id. In the case of Amazon and PayPal this will be the *billing agreement id* .\nFor GoCardless direct debit this will be 'mandate id'. In the case of card this will be the identifier provided by the gateway/card vault for the specific payment method resource. **Note:**\nThis is not the one-time temporary token provided by gateways like Stripe.\n\nFor more details refer [Update payment method for a customer](/docs/api/customers/update-payment-method-for-a-customer)\nAPI under Customer resource.\n",
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  tmp_token: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(65000)),
                    v.description(
                      'Single-use tokens created by payment gateways. In Stripe, a single-use token is created for Apple Pay Wallet, card details or direct debit. In Braintree, a nonce is created for Apple Pay Wallet, PayPal, or card details. In Authorize.Net, a nonce is created for card details. In Adyen, an encrypted data is created from the card details.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  issuing_country: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(50)),
                    v.description(
                      '[ISO 3166 alpha-2 country code](https://www.iso.org/iso-3166-country-codes.html)\n.\n\n**Note**:\nIf you enter an invalid country code, the system will return an error.\n\nIf you have enabled [EU VAT](https://www.chargebee.com/docs/eu-vat.html)\nin 2021 or have [manually enabled](https://www.chargebee.com/docs/brexit.html#what-needs-to-be-done-in-chargebee)\nthe Brexit configuration, then `XI`\n(the code for **United Kingdom - Northern Ireland**\n) is available as an option.\n',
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
              v.description('Parameters for payment_method\n'),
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
                      'Identifier for the [`payment_intent`](/docs/api/payment_intents) resource. If you provide this parameter, you do not need to pass other `payment_intent` parameters.\n',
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
                      "The payment method type.  \n**Default value**\n\n* `card`\n\n* card - card\n* twint - Payments made via Twint\n* dotpay - dotpay\n* faster_payments - Faster Payments\n* upi - upi\n* kbc_payment_button - KBC Payment Button\n* klarna - Payments made via Klarna.\n* payme - Payments made via PayMe\n* google_pay - google_pay\n* paypal_express_checkout - paypal_express_checkout\n* pix - Pix\n* klarna_pay_now - Klarna Pay Now\n* ideal - ideal\n* picpay - Payments made via PicPay.\n* ovo - Payments made via OVO.\n* boleto - boleto\n* wechat_pay - Payments made via WeChat Pay.\n* after_pay - Payments made via Afterpay\n* grab_pay - Payments made via GrabPay\n* mercado_pago - Payments made via Mercado Pago.\n* direct_debit - direct_debit\n* sepa_instant_transfer - Sepa Instant Transfer\n* bancontact - bancontact\n* touch_n_go - Payments made via Touch 'n Go.\n* qpay - Payments made via Qpay.\n* momo - Payments made via MoMo.\n* affirm_pay - Payments made via Affirm Pay.\n* kakao_pay - Payments made via Kakao Pay.\n* blik - Payments made via BLIK.\n* dana - Payments made via Dana.\n* south_korean_cards - Payments made via South Korean Cards\n* swish - Payments made via Swish\n* thai_qr - Payments made via Thai QR.\n* go_pay - Payments made via GoPay\n* trustly - Trustly\n* naver_pay - Payments made via Naver Pay.\n* stablecoin - Payments made via Stablecoin.\n* venmo - Venmo\n* alipay - Payments made via Alipay.\n* tamara - Payments made via Tamara.\n* pay_to - PayTo\n* pay_co - Payments made via PayCo\n* cash_app_pay - Payments made via Cash App Pay.\n* rakuten_pay - Payments made via Rakuten Pay.\n* alipay_hk - Payments made via Alipay HK.\n* netbanking_emandates - netbanking_emandates\n* nequi - Payments made via Nequi.\n* paypay - PayPay\n* payconiq_by_bancontact - Payments made via Payconiq by Bancontact.\n* p24 - Payments made via Przelewy24 (P24).\n* electronic_payment_standard - Electronic Payment Standard\n* wero - Payments made via Wero.\n* pay_by_bank - Pay By Bank\n* apple_pay - apple_pay\n* online_banking_poland - Online Banking Poland\n* gcash - Payments made via GCash.\n* nupay - Payments made via NuPay.\n* giropay - giropay\n* sofort - sofort\n* amazon_payments - Amazon Payments\n* fpx - Payments made via FPX.\n* revolut_pay - Payments made via Revolut Pay.\n",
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
          billing_address: v.optional(
            v.pipe(
              v.object({
                first_name: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(150)),
                    v.description('The first name of the billing contact.\n'),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
                last_name: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(150)),
                    v.description('The last name of the billing contact.\n'),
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
                      'The [ISO 3166-2 state/province code](https://www.iso.org/obp/ui/#search/code)\nwithout the country prefix. Currently supported for USA, Canada, India and UAE. For instance, for Arizona (USA), set `state_code`\nas `AZ`\n(not `US-AZ`\n). For Tamil Nadu (India), set as `TN`\n(not `IN-TN`\n). For British Columbia (Canada), set as `BC`\n(not `CA-BC`\n). For Dubai (UAE), set as `DU`\n(not `AE-DU`\n).\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
                state: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(50)),
                    v.description(
                      'The state/province name. Is set by Chargebee automatically for US, Canada, India and UAE, if `state_code`\nis provided.\n',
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
                      'The billing address country of the customer. Must be one of [ISO 3166 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2#Officially_assigned_code_elements)\n.  \n**Brexit**\n\nIf you have enabled [EU VAT](https://www.chargebee.com/docs/eu-vat.html) in 2021 or later, or have [manually enable](https://www.chargebee.com/docs/brexit.html#what-needs-to-be-done-in-chargebee) the Brexit configuration, then `XI` (the code for **United Kingdom - Northern Ireland**) is available as an option.\n',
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
                    'The address verification status.\n\n* valid - Address was validated successfully.\n* partially_valid - The address is valid for taxability but has not been validated for shipping.\n* invalid - Address is invalid.\n* not_validated - Address is not yet validated.\n',
                  ),
                  v.metadata({ examples: [null], deprecated: false }),
                ),
              }),
              v.description('Parameters for billing_address\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          entity_identifiers: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(40)),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      'The unique id for the `entity_identifier`\nin Chargebee. When not provided, it is autogenerated.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                  scheme: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(50)),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      'The Peppol BIS scheme associated with the [vat_number](/docs/api/customers/customer-object#vat_number)\nof the customer. This helps identify the specific type of customer entity. For example, `DE:VAT`\nis used for a German business entity while `DE:LWID45`\nis used for a German government entity. The value must be from the list of possible values and must correspond to the country provided under `billing_address.country`.\nSee [list of possible values](https://www.chargebee.com/docs/e-invoicing.html#supported-countries)\n.  \n**Tip:**\n\nIf there is only one entity identifier for the customer and the value is the same as `vat_number`, then there is no need to provide the `entity_identifiers[]` array. See [description for `entity_identifiers[]`](/docs/api/customers/customer-object#entity_identifiers).\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                  value: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(50)),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      'The value of the `entity_identifier`.\nThis identifies the customer entity on the Peppol network. For example: `10101010-STO-10`\n.  \n**Tip:**\n\nIf there is only one entity identifier for the customer and the value is the same as `vat_number`, then there is no need to provide the `entity_identifiers[]` array. See [description for `entity_identifiers[]`](/docs/api/customers/customer-object#entity_identifiers).\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                  standard: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.optional(
                            v.pipe(v.string(), v.maxCodePoints(50)),
                            'iso6523-actorid-upis',
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      'The standard used for specifying the `entity_identifier`\n`scheme`.\nCurrently, only `iso6523-actorid-upis`\nis supported and is used by default when not provided.  \n**Tip:**\n\nIf there is only one entity identifier for the customer and the value is the same as `vat_number`, then there is no need to provide the `entity_identifiers[]` array. See [description for `entity_identifiers[]`](/docs/api/customers/customer-object#entity_identifiers).\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                }),
              ),
              v.description('Parameters for entity_identifiers\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          tax_providers_fields: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  provider_name: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(50)),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description('Name of the tax provider.\n'),
                    v.metadata({ examples: [null] }),
                  ),
                  field_id: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(50)),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      'Field id of the attribute which tax vendor has provided while getting onboarded with Chargebee.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                  field_value: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(50)),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description('The value of the related tax field\n'),
                    v.metadata({ examples: [null] }),
                  ),
                }),
              ),
              v.description('Parameters for tax_providers_fields\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customer-id/contacts',
    describeRoute({
      tags: ['customers'],
      summary: 'List of contacts for a customer',
      description: 'This API retrieves all the contacts for a customer.\n',
      operationId: 'list_of_contacts_for_a_customer',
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
                            contact: v.pipe(
                              ContactSchema,
                              v.description('Resource object representing contact'),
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
    validator('param', v.object({ 'customer-id': v.string() })),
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
  .post(
    '/customers/:customer-id/clear_personal_data',
    describeRoute({
      tags: ['customers'],
      summary: 'Clear personal data of a customer',
      description: 'Clear personal details of a customer using this API.\n',
      operationId: 'clear_personal_data_of_a_customer',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    customer: v.pipe(
                      CustomerSchema,
                      v.description('Resource object representing customer\n'),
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
    validator('param', v.object({ 'customer-id': v.string() })),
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
    '/customers/:customer-id/record_excess_payment',
    describeRoute({
      tags: ['customers'],
      summary: 'Record an excess payment for a customer',
      description:
        "Records an offline payment for a customer and adds it to the customer's [excess payments balance](/docs/api/customers#balances).  \n\n### Impacts\n\n**Invoices**  \n* Chargebee automatically applies excess payments to future invoices, subject to [limits set at the site level](https://www.chargebee.com/docs/billing/2.0/invoices-credit-notes-and-quotes/credit-notes#credits-flexibility) or overridden for subscriptions via [`subscription.billing_override`](/docs/api/subscriptions#billing_override).\n* Use the [Apply payments to an invoice API](/docs/api/invoices/apply-payments-for-an-invoice) to apply excess payments to an invoice on an ad-hoc basis.  \n\n#### Related APIs\n\n[Apply payments for an invoice](/docs/api/invoices?prod_cat_ver=2#apply_payments_for_an_invoice)\n",
      operationId: 'record_an_excess_payment_for_a_customer',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    customer: v.pipe(
                      CustomerSchema,
                      v.description('Resource object representing customer\n'),
                    ),
                    transaction: v.pipe(
                      TransactionSchema,
                      v.description('Resource object representing transaction\n'),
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
    validator('param', v.object({ 'customer-id': v.string() })),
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
            comment: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(300)),
              v.description('Remarks, if any, on the payment.\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
            transaction: v.pipe(
              v.object({
                id: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(40)),
                    v.description(
                      'The unique ID of the transaction.  \n**Constraints**\n\n* The value must be unique within the site; it should not collide with any existing transaction ID.\n',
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
                  v.description('The payment transaction amount.\n'),
                  v.metadata({ examples: [null], deprecated: false }),
                ),
                currency_code: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(3)),
                    v.description('The currency code (ISO 4217 format) for the transaction.\n'),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
                date: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.description('Indicates when this transaction occurred.\n'),
                  v.metadata({ examples: [null], deprecated: false }),
                ),
                payment_method: v.pipe(
                  v.picklist(['cash', 'check', 'bank_transfer', 'other', 'custom']),
                  v.description(
                    'The payment method of this transaction\n\n* cash - Cash\n* other - Payment Methods other than the above types\n* custom -\n  Custom payment method.  \n  **Prerequisite**\n\n  * [Custom payment methods](https://app.chargebee.com/login?forward=https://app.chargebee.com/request_access/custom-payment-methods&ref=feature) must be enabled in Chargebee Billing.\n* check - Check\n* bank_transfer - Bank Transfer\n',
                  ),
                  v.metadata({ examples: [null], deprecated: false }),
                ),
                reference_number: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(100)),
                    v.description(
                      "The reference number for this transaction. e.g check number in case of 'check' payments.\n",
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
                custom_payment_method_id: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(50)),
                    v.description(
                      'Identifier of the custom payment method of this transaction.  \n**Prerequisite**\n\n* The `transaction[payment_method]` is `custom`.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
              }),
              v.description('Parameters for transaction\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          }),
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customers/:customer-id/send_payment_request',
    describeRoute({
      tags: ['customers'],
      summary: 'Send Payment Request Email',
      description:
        "Sends a request payment email to the customer using the site's published **Collect Payment Email** Engage notification template.\n\nUse this operation to manually trigger a payment request email when you want the customer to pay outstanding invoices.  \n**Async-only**\nThis operation is [asynchronous only](/docs/api/async_response). You must send `Prefer: respond-async`, a unique `chargebee-request-id`, and a `chargebee-async-callback-url`. The HTTP response is `202 Accepted` with an empty body. When processing completes, Chargebee delivers the outcome to your [async callback URL](/docs/api/async_response) --- a successful `result` contains [`email_logs`](/docs/api/email_logs).  \n\n### Prerequisites \\& Constraints\n\n* Email Engage V2 must be enabled for the site.\n* The **Collect Payment Email** notification template must be published and enabled.\n* The from address configured for the notification template must be verified.\n* The customer must have a valid email address.\n* The customer must have at least one unpaid invoice.  \n\n#### Related APIs\n\n[List email logs for a customer](/docs/api/email_logs?prod_cat_ver=2#list_email_logs_for_a_customer)\n",
      operationId: 'send_payment_request_email',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    email_logs: v.pipe(
                      v.array(
                        v.pipe(
                          EmailLogSchema,
                          v.description('Resource object representing email_log'),
                        ),
                      ),
                      v.description(
                        'List of [email log](/docs/api/email_logs) objects for the send request. Each entry describes one email that was sent or attempted.\n',
                      ),
                      v.metadata({ examples: [null] }),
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
    validator('param', v.object({ 'customer-id': v.string() })),
    validator(
      'header',
      v.object({
        'chargebee-request-origin-device': v.optional(
          v.pipe(
            v.string(),
            v.description('The device from which the customer has made the request'),
            v.metadata({ examples: ['Android'] }),
          ),
        ),
        'chargebee-request-origin-user': v.optional(
          v.pipe(
            v.pipe(v.string(), v.email()),
            v.description(
              'The email address of your customer/user. Use this when the email address has only ASCII characters.',
            ),
            v.metadata({ examples: ['user@example.com'] }),
          ),
        ),
        'chargebee-request-origin-user-encoded': v.optional(
          v.pipe(
            v.pipe(v.string(), v.email()),
            v.description(
              'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
            ),
            v.metadata({ examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'] }),
          ),
        ),
        'chargebee-request-origin-ip': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\-]*[a-fA-F0-9])\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$/,
              ),
            ),
            v.description('The IP address of the customer where the request originated'),
            v.metadata({ examples: ['192.168.1.2'] }),
          ),
        ),
        'chargebee-event-actions': v.optional(
          v.pipe(
            v.literal('all-disabled'),
            v.description('skip all actions to be done on the events'),
          ),
        ),
        'chargebee-event-email': v.optional(
          v.pipe(v.literal('all-disabled'), v.description('skip only emails')),
        ),
        'chargebee-event-webhook': v.optional(
          v.pipe(v.literal('all-disabled'), v.description(' skip only webhooks')),
        ),
        'chargebee-business-entity-id': v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description(
              'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
            ),
          ),
        ),
        prefer: v.pipe(
          v.string(),
          v.description(
            'Must be set to `respond-async`. Instructs Chargebee to process the request asynchronously and return `202 Accepted` immediately.',
          ),
          v.metadata({ examples: ['respond-async'] }),
        ),
        'chargebee-request-id': v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description(
            'A client-generated unique identifier (UUID recommended) for this request. Echoed back as `request.id` in the async callback payload, allowing you to correlate each callback to its originating request.',
          ),
          v.metadata({ examples: ['7c9e2f4a-8b1d-4e6f-9a0c-3d5e7f9b1c2d'] }),
        ),
        'chargebee-async-callback-url': v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'The callback URL where Chargebee will `POST` the async result. Must be an `https://` URL and may embed basic-auth credentials, e.g. `https://username:password@example.com`.',
          ),
          v.metadata({ examples: ['https://username:password@example.com'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customers/:customer-id/update_hierarchy_settings',
    describeRoute({
      tags: ['customers'],
      summary: 'Update account hierarchy access settings for a customer',
      description:
        'When the customer is part of an [account hierarchy](https://www.chargebee.com/docs/account-hierarchy.html), this operation updates the access privileges that both the customer and its parent have to the customer\'s data.  \n**Terminology**\nThe term "parent" usually refers to the customer with the ID [payment_owner_id](/docs/api/customers/customer-object#relationship_payment_owner_id). However, if the `payment_owner_id` is the same as the child\'s ID (given by the path parameter), the "parent" is identified by [parent_id](/docs/api/customers/customer-object#relationship_parent_id).  \n**Tip**\nYou cannot use this endpoint to change the `parent_id`, `invoice_owner_id` or `payment_owner_id` for the customer. To change them, [unlink the customer](/docs/api/customers/delink-a-customer) and then call [Link a customer](/docs/api/customers/link-a-customer) with the updated values.\n',
      operationId: 'update_hierarchy_access_settings_for_a_customer',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    customer: v.pipe(
                      CustomerSchema,
                      v.description('Resource object representing customer\n'),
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
    validator('param', v.object({ 'customer-id': v.string() })),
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
          use_default_hierarchy_settings: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'true',
            ),
            v.description(
              'Decides if Chargebee should apply settings from the [Chargebee Billing UI](https://www.chargebee.com/docs/2.0/account-hierarchy.html#advanced-mode) or from this API request.\n\n* If set to `true`: Chargebee removes existing settings stored in the `parent_account_access` and `child_account_access` attributes of the customer. The settings configured in the Chargebee Billing UI apply for the customer.\n* If set to `false`: Chargebee replaces existing settings stored in the `parent_account_access` and `child_account_access` parameters with those passed in this API call. If any of those parameters are not passed, they remain unchanged for the customer.\n',
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
          parent_account_access: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  portal_edit_child_subscriptions: v.pipe(
                    v.picklist(['yes', 'view_only', 'no']),
                    v.description(
                      "Sets parent's level of access to child subscriptions on the Self-Serve Portal.\n\n* yes - The parent account can view and edit the subscriptions of the child account.\n* no - The parent account cannot view or edit the subscriptions of the child account.\n* view_only - The parent account can only view the subscriptions of the child account.\n",
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  portal_download_child_invoices: v.pipe(
                    v.picklist(['yes', 'view_only', 'no']),
                    v.description(
                      "Sets parent's level of access to child invoices on the Self-Serve Portal.\n\n* yes - The parent account can view and download the invoices of the child account.\n* no - The parent account can neither view nor download the invoices of the child account.\n* view_only - The parent account can only view the invoices of the child account.\n",
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  send_subscription_emails: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'If `true`\n, the parent account will receive subscription-related emails sent to the child account.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  send_payment_emails: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'If `true`\n, the parent account will receive payment-related emails sent to the child account.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  send_invoice_emails: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'If `true`\n, the parent account will receive invoice-related emails sent to the child account.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                }),
              ),
              v.description('Parameters for parent_account_access\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          child_account_access: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  portal_edit_subscriptions: v.pipe(
                    v.picklist(['yes', 'view_only']),
                    v.description(
                      "Determines the child's access to its own subscriptions in the Self-Serve Portal.\n\n* view_only - The child account can only view its subscriptions.\n* yes - The child account can view and edit its subscriptions.\n",
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  portal_download_invoices: v.pipe(
                    v.picklist(['yes', 'view_only', 'no']),
                    v.description(
                      "Determines the child's access to its own invoices in the Self-Serve Portal.\n\n* view_only - The child account can view but not download its invoices.\n* no - The child account cannot view or download its own invoices.\n* yes - The child account can both view and download its invoices.\n",
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  send_subscription_emails: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'If `true`\n, the child account receives email notifications for its subscriptions.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  send_payment_emails: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'If `true`\n, the child account receives email notifications for payment-related activities for its invoices.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  send_invoice_emails: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'If `true`\n, the child account receives email notifications for its invoices.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                }),
              ),
              v.description(
                'When the customer is part of an [account hierarchy](https://www.chargebee.com/docs/account-hierarchy.html)\n, this attribute defines the level of access that the customer has to its own information.\n',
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
    '/customers/:customer-id/update_billing_info',
    describeRoute({
      tags: ['customers'],
      summary: 'Update billing info for a customer',
      description:
        "Updates a customer's billing information, including billing address and tax-related details such as VAT number.  \n**Note**\n\nSee **Related APIs** for other customer attributes that can be updated.  \n\n### Prerequisites \\& Constraints\n\nIn some cases, passing the following parameters can cause the request to fail: `vat_number`, `business_customer_without_vat_number`, `tax_providers_fields`, and `registered_for_gst`. See **Implementation Notes** for more details.  \n\n### Impacts\n\n**Customer**  \nFor certain parameters, if you do not include a parameter in the request, Chargebee removes the corresponding attribute from the customer object. To retain an existing attribute, you must explicitly include its parameter in your request.\n\n##### Parameters that are affected by this behavior\n\n* `billing_address.first_name`\n* `billing_address.last_name`\n* `billing_address.phone`\n* `billing_address.email`\n* `billing_address.line1`\n* `billing_address.line2`\n* `billing_address.line3`\n* `billing_address.city`\n* `billing_address.state`\n* `billing_address.country`\n* `billing_address.zip`\n* `vat_number`\n* `vat_number_prefix`\n* `business_customer_without_vat_number`\n* `registered_for_gst`\n\n##### Example\n\nAssume the customer object has these attributes set:\n\n**Current attributes:**\n\n* `billing_address.first_name`\n* `billing_address.last_name`\n* `billing_address.phone`\n* `billing_address.email`\n* `vat_number`\n\nYou make an API call with only the following parameters:\n\n**Request parameters:**\n\n* `billing_address.first_name`\n* `billing_address.last_name`\n* `billing_address.phone`\n\n**Result:** The `billing_address.email` and `vat_number` attributes are removed from the customer object because they weren't included in the request. To preserve these attributes, include them in the request.  \n**Invoices**  \n* Chargebee uses the `billing_address` object from the customer to set the values in the [`billing_address`](/docs/api/invoices/invoice-object#billing_address) of the invoices generated for the customer.\n* If the `billing_address` object does not include the `first_name`, `last_name`, or `company` fields, Chargebee automatically uses the values from [`customer.first_name`](/docs/api/customers/customer-object#first_name), [`customer.last_name`](/docs/api/customers/customer-object#last_name), and [`customer.company`](/docs/api/customers/customer-object#company) (if available) when generating invoices.  \n\n### Implementation Notes\n\n* Ensure that `vat_number` and `business_customer_without_vat_number` = `true` are not passed together in the same request.\n* Ensure that `tax_providers_fields` is not passed if [Indian GST](https://www.chargebee.com/docs/billing/2.0/taxes/indian-gst) is not configured for your site.\n* Ensure that `registered_for_gst` = `true` is not passed if [Australian GST](https://www.chargebee.com/docs/australian-gst.html) is not configured for your site.  \n\n### Use Cases\n\nPrevent tax provider errors due to missing billing information  \nAfter integrating [tax providers](https://www.chargebee.com/docs/billing/2.0/integrations/tax-integration-index), you might encounter unintended tax calculation failures during renewals. The error message typically states:\n> Unable to calculate the tax rate as the shipping/billing address is either invalid or incomplete. Please verify and try again.\n\nThis error can occur even if the [`is_taxable`](/docs/api/item_prices/update-an-item-price#is_taxable) value of item prices is changed from `true` to `false` before subscription renewal and reactivation.\n\n##### Solution\n\nUse this operation to update the billing address attributes to ensure they are accurate and complete.  \n\n### Troubleshooting\n\nHere are some commonly encountered errors when using this API, along with their resolutions  \nError: `400`: \"Operation failed as the country entered in the billing address by the customer cannot be verified against IP address or card BIN number.\"  \nThis error occurs when location validation is enabled in the tax settings and there's a mismatch between the customer's billing country and their IP address or the card issuing country.\n\n##### Resolution\n\nChoose one of the following solutions:\n\n**Option A: Fix IP address mismatch**\n\nUse the [Update a card payment source API](/docs/api/payment_sources/update-a-card-payment-source) and include the correct IP address in the [request header](/docs/api/advanced-features).\n\n**Option B: Fix BIN mismatch**\n\nAsk the customer to update their payment method with one whose BIN matches their country. You can do this using the [Request Payment Method](https://www.chargebee.com/docs/billing/2.0/hosted-capabilities/manage-payment-sources) option or the [Self-Serve Portal](/docs/api/customers/update-billing-info-for-a-customer).\n\n**Option C: Disable location validation**\n\n1. In [Chargebee Billing](https://app.chargebee.com), navigate to **Settings \\> Configure Chargebee \\> Taxes**.\n2. Select the country.\n3. In the right pane, clear the **Enable location validation** checkbox.  \n\n#### Related APIs\n\n[Update a customer](/docs/api/customers?prod_cat_ver=2#update_a_customer)[Link a customer to an account](/docs/api/customers?prod_cat_ver=2#link_a_customer)[Unlink a customer from its parent account](/docs/api/customers?prod_cat_ver=2#delink_a_customer)\n",
      operationId: 'update_billing_info_for_a_customer',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    customer: v.pipe(
                      CustomerSchema,
                      v.description('Resource object representing customer\n'),
                    ),
                    card: v.optional(
                      v.pipe(CardSchema, v.description('Resource object representing card\n')),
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
    validator('param', v.object({ 'customer-id': v.string() })),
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
          vat_number: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(20)),
              v.description(
                "The VAT/tax registration number for the customer.\nFor customers with [`billing_address`](/docs/api/customers/customer-object#billing_address) as `XI` (United Kingdom - Northern Ireland), the first two characters of the [full VAT number](https://en.wikipedia.org/wiki/VAT_identification_number) can be overridden by setting [`vat_number_prefix`](/docs/api/customers/customer-object#vat_number_prefix).  \n**Warning**\n\n* If you don't pass this parameter, the value will be **deleted** from the customer object.\n* If you pass this parameter and also pass `business_customer_without_vat_number` = `true`, the request will fail.\n",
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          vat_number_prefix: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(10)),
              v.description(
                "An overridden value for the first two characters of the [full VAT number](https://en.wikipedia.org/wiki/VAT_identification_number).\nOnly applicable specifically for customers with [`billing_address`](/docs/api/customers/customer-object#billing_address) as `XI` (United Kingdom - Northern Ireland).  \n**Warning**\nIf you don't pass this parameter, the value will be **deleted** from the customer object.\n",
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          entity_identifier_scheme: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description(
                'The Peppol BIS scheme associated with the [vat_number](/docs/api/customers/customer-object#vat_number)\nof the customer. This helps identify the specific type of customer entity. For example, `DE:VAT`\nis used for a German business entity while `DE:LWID45`\nis used for a German government entity. The value must be from the list of possible values and must correspond to the country provided under `billing_address.country`.\nSee [list of possible values](https://www.chargebee.com/docs/e-invoicing.html#supported-countries)\n.  \n**Tip:**\n\nIf there are additional entity identifiers for the customer not associated with the `vat_number`, they can be provided as the `entity_identifiers[]` array.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          entity_identifier_standard: v.pipe(
            v.optional(v.pipe(v.string(), v.maxCodePoints(50)), 'iso6523-actorid-upis'),
            v.description(
              'The standard used for specifying the `entity_identifier_scheme`.\nCurrently only `iso6523-actorid-upis`\nis supported and is used by default when not provided.  \n**Tip:**\n\nIf there are additional entity identifiers for the customer not associated with the `vat_number`, they can be provided as the `entity_identifiers[]` array.\n',
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
          registered_for_gst: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description(
                "Confirms that a customer is registered under GST. If set to `true` then the [Reverse Charge Mechanism](https://www.chargebee.com/docs/australian-gst.html#reverse-charge-mechanism) is applicable. This field is applicable only when Australian GST is configured for your site.  \n**Warning**\n\n* If you don't pass this parameter, the value will be **deleted** from the customer object.\n* If you pass this parameter as `true` and Australian GST is not configured for your site, the request will fail.\n",
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          business_customer_without_vat_number: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description(
                "Confirms that a customer is a valid business without an EU/UK VAT number.  \n**Warning**\n\n* If you don't pass this parameter, the value will be **deleted** from the customer object.\n* If you pass this parameter as `true` and also pass `vat_number`, the request will fail.\n",
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          is_einvoice_enabled: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description(
                'Determines whether the customer is e-invoiced. When set to `true`\nor not set to any value, the customer is e-invoiced so long as e-invoicing is enabled for their country (`billing_address.country`\n). When set to `false`\n, the customer is not e-invoiced even if e-invoicing is enabled for their country.  \n**Tip:**\n\nIt is possible to set a value for this flag even when E-Invoicing is disabled. However, it comes into effect only when E-Invoicing is enabled.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          einvoicing_method: v.optional(
            v.pipe(
              v.picklist(['automatic', 'manual', 'site_default']),
              v.description(
                'Determines whether to send einvoice manually or automatic.\n\n* automatic - Use this value to send e-invoice every time an invoice or credit note is created.\n* manual - When manual is selected the automatic e-invoice sending is disabled. Use this value to send e-invoice manually through UI or API.\n* site_default - The default value of the site which can be overridden at the customer level.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          billing_address: v.optional(
            v.pipe(
              v.object({
                first_name: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(150)),
                    v.description(
                      "The first name of the billing contact.  \n**Warning**\nIf you don't pass this parameter, the value will be **deleted** from the customer object.\n",
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
                last_name: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(150)),
                    v.description(
                      "The last name of the billing contact.  \n**Warning**\nIf you don't pass this parameter, the value will be **deleted** from the customer object.\n",
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
                email: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.email(), v.maxCodePoints(70)),
                    v.description(
                      "The email address.  \n**Warning**\nIf you don't pass this parameter, the value will be **deleted** from the customer object.\n",
                    ),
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
                    v.description(
                      "The phone number.  \n**Warning**\nIf you don't pass this parameter, the value will be **deleted** from the customer object.\n",
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
                line1: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(150)),
                    v.description(
                      "Address line 1.  \n**Warning**\nIf you don't pass this parameter, the value will be **deleted** from the customer object.\n",
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
                line2: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(150)),
                    v.description(
                      "Address line 2.  \n**Warning**\nIf you don't pass this parameter, the value will be **deleted** from the customer object.\n",
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
                line3: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(150)),
                    v.description(
                      "Address line 3.  \n**Warning**\nIf you don't pass this parameter, the value will be **deleted** from the customer object.\n",
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
                city: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(50)),
                    v.description(
                      "The name of the city.  \n**Warning**\nIf you don't pass this parameter, the value will be **deleted** from the customer object.\n",
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
                state_code: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(50)),
                    v.description(
                      'The [ISO 3166-2 state/province code](https://www.iso.org/obp/ui/#search/code) without the country prefix. Currently supported for USA, Canada, India and UAE.\nFor example:\n\n* For Arizona (USA), set `state_code` as `AZ` (not `US-AZ`).\n* For Tamil Nadu (India), set as `TN` (not `IN-TN`).\n* For British Columbia (Canada), set as `BC` (not `CA-BC`).\n* For Dubai (UAE), set as `DU` (not `AE-DU`).\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
                state: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(50)),
                    v.description(
                      "The state/province name.  \n**Warning**\nIf you don't pass this parameter, the value will be **deleted** from the customer object.  \n**Note**\nIf you don't pass this parameter, the value will be set by Chargebee automatically for US, Canada, India and UAE, if `state_code`\nis provided.\n",
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
                zip: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(20)),
                    v.description(
                      "Zip or postal code. The number of characters is validated according to the rules [specified here](https://chromium-i18n.appspot.com/ssl-address).  \n**Warning**\nIf you don't pass this parameter, the value will be **deleted** from the customer object.\n",
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
                country: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(50)),
                    v.description(
                      "The billing address country of the customer. Must be one of [ISO 3166 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2#Officially_assigned_code_elements).  \n**Warning**\nIf you don't pass this parameter, the value will be **deleted** from the customer object.  \n**Brexit**\nIf you have enabled [EU VAT](https://www.chargebee.com/docs/eu-vat.html) in 2021 or later, or have [manually enable](https://www.chargebee.com/docs/brexit.html#what-needs-to-be-done-in-chargebee) the Brexit configuration, then `XI` (the code for **United Kingdom - Northern Ireland**) is available as an option.  \n**E-Invoicing**\nIf `country` is provided as different from the existing value and if `entity_identifier_scheme`, `entity_identifier_standard`, and `entity_identifier` already exist and are not provided for this operation, they're cleared.\n",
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
                    'The address verification status.\n\n* invalid - Address is invalid.\n* valid - Address was validated successfully.\n* partially_valid - The address is valid for taxability but has not been validated for shipping.\n* not_validated - Address is not yet validated.\n',
                  ),
                  v.metadata({ examples: [null], deprecated: false }),
                ),
              }),
              v.description('Parameters for billing_address.\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          entity_identifiers: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(40)),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      'The unique id for the `entity_identifier[i]` in Chargebee. This is required when `entity_identifier[operation][i]` is `update` or `delete`.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                  scheme: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(50)),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      'The Peppol BIS scheme associated with the [`vat_number`](/docs/api/customers/customer-object#vat_number) of the customer. This helps identify the specific type of customer entity. For example, `DE:VAT` is used for a German business entity while `DE:LWID45` is used for a German government entity. The value must be from the list of possible values and must correspond to the country provided under `billing_address.country`. See [list of possible values](https://www.chargebee.com/docs/e-invoicing.html#supported-countries).  \n**Tip**\nIf there is only one entity identifier for the customer and the value is the same as `vat_number`, then there is no need to provide the `entity_identifiers[]` array. See [`entity_identifiers[]`](customers#customer_entity_identifiers) description.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                  value: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(50)),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      'The value of the `entity_identifier`.\nThis identifies the customer entity on the Peppol network. For example: `10101010-STO-10`\n.  \n**Tip:**\n\nIf there is only one entity identifier for the customer and the value is the same as `vat_number`, then there is no need to provide the `entity_identifiers[]` array. See [description for `entity_identifiers[]`](/docs/api/customers/customer-object#entity_identifiers).\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                  operation: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.picklist(['create', 'update', 'delete']),
                          v.description(
                            'The operation to be performed for the `entity_identifier`.\n\n* update - Updates an existing `entity_identifier` for the customer. `entity_identifier[id]` must be provided in this case.\n* delete - Deletes an existing `entity_identifier` for the customer. `entity_identifier[id]` must be provided in this case.\n* create - Creates a new `entity_identifier` for the customer.\n',
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                  standard: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.optional(
                            v.pipe(v.string(), v.maxCodePoints(50)),
                            'iso6523-actorid-upis',
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      'The standard used for specifying the `entity_identifier`\n`scheme`.\nCurrently, only `iso6523-actorid-upis`\nis supported and is used by default when not provided.  \n**Tip:**\n\nIf there is only one entity identifier for the customer and the value is the same as `vat_number`, then there is no need to provide the `entity_identifiers[]` array. See [description for `entity_identifiers[]`](/docs/api/customers/customer-object#entity_identifiers).\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                }),
              ),
              v.description('Parameters for entity_identifiers.\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          tax_providers_fields: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  provider_name: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(50)),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      "Name of the tax provider.  \n**Note**\nThis parameter is supported only when selling to [India-SEZ](https://www.chargebee.com/docs/billing/2.0/taxes/indian-gst#configuring-taxes-for-special-economic-zones-sezs) customers or when you're an [Indian business that sells to customers outside India](https://www.chargebee.com/docs/billing/2.0/taxes/indian-gst#configuring-taxes-for-exports).\n",
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                  field_id: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(50)),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      "Field id of the attribute which tax vendor has provided while getting onboarded with Chargebee.  \n**Note**\nThis parameter is supported only when selling to [India-SEZ](https://www.chargebee.com/docs/billing/2.0/taxes/indian-gst#configuring-taxes-for-special-economic-zones-sezs) customers or when you're an [Indian business that sells to customers outside India](https://www.chargebee.com/docs/billing/2.0/taxes/indian-gst#configuring-taxes-for-exports).\n",
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                  field_value: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(50)),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      "The value of the related tax field.  \n**Note**\nThis parameter is supported only when selling to [India-SEZ](https://www.chargebee.com/docs/billing/2.0/taxes/indian-gst#configuring-taxes-for-special-economic-zones-sezs) customers or when you're an [Indian business that sells to customers outside India](https://www.chargebee.com/docs/billing/2.0/taxes/indian-gst#configuring-taxes-for-exports).\n",
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                }),
              ),
              v.description(
                "Parameters for tax_providers_fields.  \n**Note**\nThis parameter is supported only when selling to [India-SEZ](https://www.chargebee.com/docs/billing/2.0/taxes/indian-gst#configuring-taxes-for-special-economic-zones-sezs) customers or when you're an [Indian business that sells to customers outside India](https://www.chargebee.com/docs/billing/2.0/taxes/indian-gst#configuring-taxes-for-exports).\n",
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
    '/customers/:customer-id/delete',
    describeRoute({
      tags: ['customers'],
      summary: 'Delete a customer',
      description:
        "Deletes a specified customer.\n\nThis operation schedules the customer resource for deletion, and it is **permanently** deleted after a few minutes.\n\nIf you wish to retain the customer data but stop further subscription renewals, consider [canceling](/docs/api/subscriptions/cancel-subscription-for-items) or [pausing](/docs/api/subscriptions/pause-a-subscription) the subscriptions instead.  \n\n### Prerequisites \\& Constraints\n\n* The customer must not be part of an [account hierarchy](/docs/api/hierarchies) (neither a parent nor a child).\n* The customer record must not have any linked [gift subscriptions](/docs/api/gifts) (neither gifter nor recipient).\n* None of the customer's [invoices](/docs/api/invoices) may be paid by a different customer.\n* None of the customer's [credit notes](/docs/api/credit_notes) may be allocated to an [invoice](/docs/api/invoices) that belongs to a different customer.  \n\n### Impacts\n\n**Subscriptions**  \n* All the subscriptions belonging to the customer are deleted.\n* See [Delete a subscription API](/docs/api/subscriptions/delete-a-subscription) for more details on the impacts of deleting a subscription.  \n**Invoices**  \n* All the invoices belonging to the customer are deleted.\n* See [Delete an invoice API](/docs/api/invoices/delete-an-invoice) for more details on the impacts of deleting an invoice.  \n**Credit notes**  \n* All the credit notes belonging to the customer are deleted.  \n**Payment sources**  \nThe [payment sources](/docs/api/payment_sources) linked to the customer are deleted and also removed from the [payment gateway](https://www.chargebee.com/docs/payments/2.0/payment-gateways-and-configuration/gateway_settings). To retain payment gateway records, pass `delete_payment_method` = `false`.  \n**Reports**  \n* The numbers in the following [reports](https://www.chargebee.com/docs/billing/2.0/reports-and-analytics/metric_description) are modified when a customer is deleted: Payments, New Revenue, Signups, Activations, Cancellations, and Refunds.  \n\n### Implementation Notes\n\nBefore deleting a customer, ensure the following:\n\n* Check and remove account hierarchy linkage:\n  1. Use the [Get hierarchy API](/docs/api/customers/get-hierarchy) to check if the customer is part of an account hierarchy.\n  2. If the customer is part of an account hierarchy, use the [Unlink a customer from its parent account API](/docs/api/customers/delink-a-customer) to remove the customer from the hierarchy.\n* Remove any payments by other customers:\n  1. Use the [List invoices API](/docs/api/invoices/list-invoices) to retrieve all the invoices for this customer.\n  2. For each invoice, look up all the linked payments (`invoice.linked_payments[]`).\n  3. For each linked payment, check if the payer (`transaction.customer_id`) is this customer.\n  4. If not, use the [Remove payment from an invoice API](/docs/api/invoices/remove-payment-from-an-invoice) to remove the payment from the invoice.\n* Remove credit note allocations to other customers:\n  1. Use the [List credit notes API](/docs/api/credit_notes/list-credit-notes) to retrieve all the credit notes for this customer.\n  2. For each credit note, look up all the invoice allocations (`credit_note.allocations.invoice_id`).\n  3. For all such invoices, check if the associated customer (`invoice.customer_id`) is this customer.\n  4. If not, use the [Remove credit note from an invoice API](/docs/api/invoices/remove-credit-note-from-an-invoice) to remove the allocation.\n* Remove credit note allocations from other customers:\n  1. Use the [List invoices API](/docs/api/invoices/list-invoices) to retrieve all the invoices for this customer.\n  2. For each invoice, look up all the applied credit notes (`credit_note.applied_credits.cn_id`).\n  3. For all such credit notes, check if the associated customer (`credit_note.customer_id`) is this customer.\n4. If not, use the [Remove credit note from an invoice API](/docs/api/invoices/remove-credit-note-from-an-invoice) to remove the credit note allocation.  \n\n#### Related APIs\n\n[Pause a subscription](/docs/api/subscriptions?prod_cat_ver=2#pause_a_subscription)[Cancel a subscription](/docs/api/subscriptions?prod_cat_ver=2#cancel_subscription_for_items)[Unlink a customer from its parent account](/docs/api/customers?prod_cat_ver=2#delink_a_customer)\n",
      operationId: 'delete_a_customer',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    customer: v.pipe(
                      CustomerSchema,
                      v.description('Resource object representing customer\n'),
                    ),
                    card: v.optional(
                      v.pipe(CardSchema, v.description('Resource object representing card\n')),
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
    validator('param', v.object({ 'customer-id': v.string() })),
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
          delete_payment_method: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'true',
            ),
            v.description('Deletes the Payment Method from the gateway/vault.\n'),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customer-id/hierarchy',
    describeRoute({
      tags: ['customers'],
      summary: 'Get account hierarchy for a customer',
      description:
        'Retrieves the full or partial [account hierarchy](/docs/api/hierarchies)\nfor a customer.\n',
      operationId: 'get_hierarchy',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    hierarchies: v.pipe(
                      v.array(
                        v.pipe(
                          HierarchySchema,
                          v.description('Resource object representing hierarchy'),
                        ),
                      ),
                      v.description('Resource object representing hierarchy\n'),
                      v.metadata({ examples: [null] }),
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
    validator('param', v.object({ 'customer-id': v.string() })),
    validator(
      'query',
      v.object({
        hierarchy_operation_type: v.pipe(
          v.picklist(['complete_hierarchy', 'subordinates', 'path_to_root']),
          v.metadata({ examples: [null], deprecated: false }),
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
    '/customers/:customer-id',
    describeRoute({
      tags: ['customers'],
      summary: 'Retrieve a customer',
      description:
        'Retrieves the details of the desired customer. You can use the unique identifier for a particular customer to retrieve the desired details.\n',
      operationId: 'retrieve_a_customer',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    customer: v.pipe(
                      CustomerSchema,
                      v.description('Resource object representing customer\n'),
                    ),
                    card: v.optional(
                      v.pipe(CardSchema, v.description('Resource object representing card\n')),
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
    validator('param', v.object({ 'customer-id': v.string() })),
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
    '/customers/:customer-id',
    describeRoute({
      tags: ['customers'],
      summary: 'Update a customer',
      description:
        'Updates the details of the specified [customer](/docs/api/customers).\n\nUse this API to modify customer information, including standard attributes and any configured [custom attributes](/docs/api/advanced-features).\n\n* To update the billing address or VAT number, use the [Update billing info for a customer](/docs/api/customers/update-billing-info-for-a-customer) API instead.\n* The Account Hierarchy (Parent-Child Relationship) cannot be updated using this API.\n  * To add a child to a Parent Account, use the [Link a customer to an account](/docs/api/customers/link-a-customer) API.\n* To remove a child from a Parent Account, use the [Unlink a customer from its parent account](/docs/api/customers/delink-a-customer) API.  \n\n### Impacts\n\n**Invoices**  \n* See [`auto_collection`](/docs/api/customers/update-a-customer#auto_collection) parameter to understand the impact on invoices.\n* See [`taxability`](/docs/api/customers/update-a-customer#taxability) parameter to understand how taxes on invoices are impacted.  \n**CRM integrations**  \nWhen you update customer details in Chargebee using this API, the corresponding records are synced with integrated CRM systems, such as [HubSpot](https://www.chargebee.com/docs/billing/2.0/integrations/hubspot) or [Salesforce](https://www.chargebee.com/docs/billing/2.0/integrations/chargebee-salesforce), depending on your integration configuration.  \n\n#### Related APIs\n\n[Update billing info for a customer](/docs/api/customers?prod_cat_ver=2#update_billing_info_for_a_customer)[Link a customer to an account](/docs/api/customers?prod_cat_ver=2#link_a_customer)[Unlink a customer from its parent account](/docs/api/customers?prod_cat_ver=2#delink_a_customer)\n',
      operationId: 'update_a_customer',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    customer: v.pipe(
                      CustomerSchema,
                      v.description('Resource object representing customer\n'),
                    ),
                    card: v.optional(
                      v.pipe(CardSchema, v.description('Resource object representing card\n')),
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
    validator('param', v.object({ 'customer-id': v.string() })),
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
        v.looseObject({
          first_name: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(150)),
              v.description('First name of the customer.\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          last_name: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(150)),
              v.description('Last name of the customer.\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          email: v.optional(
            v.pipe(
              v.pipe(v.string(), v.email(), v.maxCodePoints(70)),
              v.description(
                'Email of the customer. Configured email notifications will be sent to this email.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          preferred_currency_code: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(3)),
              v.description(
                'The currency code (ISO 4217 format) of the customer. Applicable if Multicurrency is enabled.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          phone: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description('Phone number of the customer.\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          company: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(250)),
              v.description('Company name of the customer.\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          auto_collection: v.pipe(
            v.optional(v.picklist(['on', 'off']), 'on'),
            v.description(
              'Determines whether payments should be collected automatically for this customer.  \n**Note**\nThis setting can be overridden at the [subscription level](/docs/api/subscriptions/update-subscription-for-items#auto_collection).\n\n* on - Payments are automatically collected for new invoices. For existing invoices, Chargebee attempts collections through [dunning](https://www.chargebee.com/docs/payments/2.0/dunning/dunning-v2) as per the configured schedule.\n* off - Payments are not automatically collected for this customer.\n',
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
          allow_direct_debit: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Whether the customer can pay via Direct Debit.\n'),
            v.metadata({ examples: [null], deprecated: false }),
          ),
          net_term_days: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.description(
              'The number of days from [`invoice.date`](/docs/api/invoices/invoice-object#date) until payment for the invoice is due.\n',
            ),
            v.metadata({ examples: [null], deprecated: false, default: 0 }),
          ),
          taxability: v.pipe(
            v.optional(v.picklist(['taxable', 'exempt', 'zero_rated']), 'taxable'),
            v.description(
              "Specifies whether taxes are applicable to invoices generated for this customer.\n\n* taxable -\n  Taxes are calculated for this customer based on the [site's tax configuration](https://www.chargebee.com/docs/tax.html).\n  In some regions, [shipping_address](/docs/api/customers) is required for tax computation.\n  If a shipping address is not provided, the [billing_address](/docs/api/customers) is used. If neither address is available, no tax is applied.\n* zero_rated - This option is available only when zero-rated customer taxability is enabled for the site and the site uses [Chargebee Taxes](https://www.chargebee.com/docs/tax.html); third-party tax providers and integrations are not supported. Otherwise taxable line items for the customer are taxed at 0%. These line items have `is_taxed` set to `true`, the tax rate and tax amount set to `0`, and `tax_exempt_reason` set to `zero_rated`. Unlike `exempt`, this option follows the taxable tax path at a zero rate.\n* exempt -\n  The customer is exempt from tax.\n\n  * If you use Chargebee [Taxes](https://www.chargebee.com/docs/tax.html) or the [TaxJar integration](https://www.chargebee.com/docs/taxjar.html), no additional action is required.\n  * If you use the [Avalara integration](https://www.chargebee.com/docs/avalara.html), optionally specify the `entity_code` or `exempt_number` attributes with [AvaTax for Sales](https://www.chargebee.com/docs/avalara.html#configuring-tax-exemption), or the `exemption_details` attribute with [AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html). Avalara may still apply tax depending on the values of `entity_code`, `exempt_number`, or `exemption_details`, and the jurisdiction (state, region, or province) of the taxable address.\n",
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
          exemption_details: v.optional(
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.any(), v.metadata({ examples: [null] }))),
              ),
              v.description(
                "Indicates the exemption information. You can customize customer exemption based on specific Location, Tax level (Federal, State, County and Local), Category of Tax or specific Tax Name. This is applicable only if you use [Chargebee's AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html)\nintegration.\nTo know more about what values you need to provide, refer to this [Avalara's API document](https://developer.avalara.com/communications/dev-guide_rest_v2/customizing-transactions/sample-transactions/exemption/)\n.\n",
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          customer_type: v.optional(
            v.pipe(
              v.picklist(['residential', 'business', 'senior_citizen', 'industrial']),
              v.description(
                "Indicates the type of the customer. This is applicable only if you use [Chargebee's AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html)\nintegration.\n\n* senior_citizen - When the purchase is made by a customer who meets the jurisdiction requirements to be considered a senior citizen and qualifies for senior citizen tax breaks\n* industrial - When the purchase is made by an industrial business\n* business - When the purchase is made at a place of business\n* residential - When the purchase is made by a customer for home use\n",
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          client_profile_id: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description(
                "Indicates the Client profile id for the customer. This is applicable only if you use [Chargebee's AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html)\nintegration.\n",
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          taxjar_exemption_category: v.optional(
            v.pipe(
              v.picklist(['wholesale', 'government', 'other']),
              v.description(
                "Indicates the exemption type of the customer. This is applicable only if you use Chargebee's TaxJar integration.\n\n* government - Government\n* other - Other\n* wholesale - Whole-sale\n",
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          locale: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description(
                "Determines which region-specific language Chargebee uses to communicate with the customer. In the absence of the locale attribute, Chargebee will use your site's default language for customer communication.\n",
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          entity_code: v.optional(
            v.pipe(
              v.picklist([
                'a',
                'b',
                'c',
                'd',
                'e',
                'f',
                'g',
                'h',
                'i',
                'j',
                'k',
                'l',
                'm',
                'n',
                'p',
                'q',
                'r',
                'med1',
                'med2',
              ]),
              v.description(
                "The exemption category of the customer, for USA and Canada. Applicable if you use Chargebee's [AvaTax for Sales integration](https://www.chargebee.com/docs/avalara.html#configuring-tax-exemption)\n.\n\n* med2 - US Medical Device Excise Tax with taxable sales tax\n* med1 - US Medical Device Excise Tax with exempt sales tax\n* d - Foreign diplomat\n* e - Charitable or benevolent organization\n* f - Religious organization\n* g - Resale\n* a - Federal government\n* b - State government\n* c - Tribe/Status Indian/Indian Band\n* l - Other or custom\n* m - Educational organization\n* n - Local government\n* h - Commercial agricultural production\n* i - Industrial production/manufacturer\n* j - Direct pay permit\n* k - Direct mail\n* p - Commercial aquaculture\n* q - Commercial Fishery\n* r - Non-resident\n",
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          exempt_number: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(100)),
              v.description(
                "Any string value that will cause the sale to be exempted. Use this if your finance team manually verifies and tracks exemption certificates. Applicable if you use Chargebee's [AvaTax for Sales integration](https://www.chargebee.com/docs/avalara.html#configuring-tax-exemption)\n.\n",
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          offline_payment_method: v.optional(
            v.pipe(
              v.picklist([
                'no_preference',
                'cash',
                'check',
                'bank_transfer',
                'ach_credit',
                'sepa_credit',
                'boleto',
                'us_automated_bank_transfer',
                'eu_automated_bank_transfer',
                'uk_automated_bank_transfer',
                'jp_automated_bank_transfer',
                'mx_automated_bank_transfer',
                'custom',
              ]),
              v.description(
                'The preferred offline payment method for the customer.\n\n* custom - Custom\n* bank_transfer - Bank Transfer\n* boleto - Boleto\n* jp_automated_bank_transfer - JP Automated Bank Transfer\n* sepa_credit - SEPA Credit\n* cash - Cash\n* check - Check\n* mx_automated_bank_transfer - MX Automated Bank Transfer\n* no_preference - No Preference\n* us_automated_bank_transfer - US Automated Bank Transfer\n* eu_automated_bank_transfer - EU Automated Bank Transfer\n* ach_credit - ACH Credit\n* uk_automated_bank_transfer - UK Automated Bank Transfer\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          invoice_notes: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(2000)),
              v.description(
                'A customer-facing note added to all invoices associated with this API resource. This note becomes one among [all the notes](/docs/api/invoices/invoice-object#notes)\ndisplayed on the invoice PDF.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          auto_close_invoices: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description(
                'Override for this customer, the [site-level setting](https://www.chargebee.com/docs/billing/2.0/usage-based-billing/metered_billing#configuring-metered-billing)\nfor auto-closing invoices. Only applicable when auto-closing invoices has been enabled for the site. This attribute is also available at the [subscription level](/docs/api/subscriptions/subscription-object#auto_close_invoices)\nwhich takes precedence.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          meta_data: v.optional(
            v.pipe(
              v.any(),
              v.description(
                "A collection of key-value pairs that provides extra information about the customer.  \n**Note:**\nThere's a character limit of 65,535.\n\n[Learn more](/docs/api/advanced-features)\n.\n",
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          fraud_flag: v.optional(
            v.pipe(
              v.picklist(['safe', 'fraudulent']),
              v.description(
                'Indicates whether or not the customer has been identified as fraudulent.\n\n* fraudulent - The customer has been marked as fraudulent\n* safe - The customer has been marked as safe\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          consolidated_invoicing: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description(
                'Indicates whether invoices raised on the same day for the `customer` are consolidated. When provided, this overrides the default configuration at the [site-level](https://www.chargebee.com/docs/consolidated-invoicing.html#configuring-consolidated-invoicing). This parameter can be provided only when [Consolidated Invoicing](https://www.chargebee.com/docs/consolidated-invoicing.html) is enabled.  \n**Note:**\n\nAny invoices raised when a subscription activates from `in_trial` or `future` `status`, are not consolidated by default. [Contact Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support) to enable consolidation for such invoices.\n\n.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          tax_providers_fields: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  provider_name: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(50)),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description('Name of the tax provider.\n'),
                    v.metadata({ examples: [null] }),
                  ),
                  field_id: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(50)),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      'Field id of the attribute which tax vendor has provided while getting onboarded with Chargebee.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                  field_value: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(50)),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description('The value of the related tax field\n'),
                    v.metadata({ examples: [null] }),
                  ),
                }),
              ),
              v.description('Parameters for tax_providers_fields\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customer-id/hierarchy_detail',
    describeRoute({
      tags: ['customers'],
      summary: 'Get paginated account hierarchy for a customer',
      description:
        'Retrieves the [account hierarchy tree](/docs/api/hierarchies)\nfor the customer.\n',
      operationId: 'list_hierarchy_details',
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
                            hierarchy: v.pipe(
                              HierarchySchema,
                              v.description('Resource object representing hierarchy'),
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
    validator('param', v.object({ 'customer-id': v.string() })),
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
        hierarchy_operation_type: v.pipe(
          v.picklist(['complete_hierarchy', 'subordinates', 'path_to_root']),
          v.metadata({ examples: [null], deprecated: false }),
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
  .post(
    '/customers/:customer-id/change_billing_date',
    describeRoute({
      tags: ['customers'],
      summary: 'Change billing date',
      description:
        "Applicable when *calendar billing* (with customer specific billing date support) is enabled. Changes the customer's *billing_date* and/or *billing_day_of_week*.  \nDuring this operation the upcoming renewal dates are **not** updated to align immediately with the new date. The alignment will happen during subsequent renewals.\nFor example, a customer's upcoming renewal is scheduled for *January 10th* , when the customer's billing date is changed to the *15th* , the next renewal date is still *January 10th* . The new billing date does not take effect until the subsequent renewal, which in this case is *February 15th* .\nIf you want to align with the new date immediately (in this example: you want the next renewal to be on *January 15th* and not *January 10th* ) you need to manually [change the subscription's term end](/docs/api/subscriptions/change-term-end).\n",
      operationId: 'change_billing_date',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    customer: v.pipe(
                      CustomerSchema,
                      v.description('Resource object representing customer\n'),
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
    validator('param', v.object({ 'customer-id': v.string() })),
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
            billing_date: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 31 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(31),
              ),
              v.description(
                'Applicable when *calendar billing*\n(with customer specific billing date support) is enabled. When set, renewals of all the monthly and yearly subscriptions of this customer will be aligned to this date.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
            billing_month: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 12 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(12),
              ),
              v.description(
                '`billing_month`, together with `billing_date`, specify, for this customer, the day of the year when the renewals of all the year-based subscriptions take place.\n\nFor example, the renewals happen on 15th July when `billing_month` is `7` and `billing_date` is `15`.  \n**Note**\nApplicable when [Calendar Billing](https://www.chargebee.com/docs/calendar-billing.html) (with customer-specific billing date support) is enabled and `billing_date_mode` is `manually_set`.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
            billing_date_mode: v.pipe(
              v.picklist(['using_defaults', 'manually_set']),
              v.description(
                "Indicates whether this customer's *billing_date*\nvalue is derived as per configurations or its specifically set (overriden). When specifically set, the *billing_date*\nwill not be reset even when all of the monthly/yearly subscriptions are cancelled.\n\n* manually_set - Billing date is specifically set (default configuration is overridden)\n* using_defaults - Billing date is set based on defaults configured.\n",
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
            billing_day_of_week: v.pipe(
              v.picklist([
                'sunday',
                'monday',
                'tuesday',
                'wednesday',
                'thursday',
                'friday',
                'saturday',
              ]),
              v.description(
                'Applicable when *calendar billing*\n(with customer specific billing date support) is enabled. When set, renewals of all the weekly subscriptions of this customer will be aligned to this week day.\n\n* sunday - Sunday\n* wednesday - Wednesday\n* tuesday - Tuesday\n* monday - Monday\n* saturday - Saturday\n* friday - Friday\n* thursday - Thursday\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
            billing_day_of_week_mode: v.pipe(
              v.picklist(['using_defaults', 'manually_set']),
              v.description(
                "Indicates whether this customer's *billing_day_of_week*\nvalue is derived as per configurations or its specifically set (overriden). When specifically set, the *billing_day_of_week*\nwill not be reset even when all of the weekly subscriptions are cancelled.\n\n* manually_set - Billing date is specifically set (default configuration is overridden)\n* using_defaults - Billing date is set based on defaults configured.\n",
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          }),
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customers/:customer-id/add_contact',
    describeRoute({
      tags: ['customers'],
      summary: 'Add contacts to a customer',
      description:
        "Add a [contact](/docs/api/contacts) to a [customer](/docs/api/customers) resource.  \n\n### Prerequisites \\& Constraints\n\n* The customer must have fewer than 10 contacts already added.  \n\n### Impacts\n\n**Email notifications**  \n* If you set `contact[send_billing_email]` to `true`, the contact receives [billing emails](https://www.chargebee.com/docs/billing/2.0/customers/customers#billing-emails).\n* If you set `contact[send_account_email]` to `true`, the contact receives [account emails](https://www.chargebee.com/docs/billing/2.0/customers/customers#account-emails).  \n\n### Implementation Notes\n\nCheck the customer's [`contacts[]`](/docs/api/customers/customer-object#contacts) array and ensure it contains fewer than 10 contacts before calling this API.\n",
      operationId: 'add_contacts_to_a_customer',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    customer: v.pipe(
                      CustomerSchema,
                      v.description('Resource object representing customer\n'),
                    ),
                    card: v.optional(
                      v.pipe(CardSchema, v.description('Resource object representing card\n')),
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
    validator('param', v.object({ 'customer-id': v.string() })),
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
            contact: v.pipe(
              v.object({
                id: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(150)),
                    v.description('Unique reference ID provided for the contact.\n'),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
                first_name: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(150)),
                    v.description('First name of the contact.\n'),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
                last_name: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(150)),
                    v.description('Last name of the contact.\n'),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
                email: v.pipe(
                  v.pipe(v.string(), v.email(), v.maxCodePoints(70)),
                  v.description('Email of the contact.\n'),
                  v.metadata({ examples: [null], deprecated: false }),
                ),
                phone: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(50)),
                    v.description('Phone number of the contact.\n'),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
                label: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(50)),
                    v.description('Label/Tag provided for contact.\n'),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
                enabled: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  v.description('Contact enabled / disabled\n'),
                  v.metadata({ examples: [null], deprecated: false }),
                ),
                send_billing_email: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  v.description('Whether Billing Emails option is enabled for the contact.\n'),
                  v.metadata({ examples: [null], deprecated: false }),
                ),
                send_account_email: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  v.description('Whether Account Emails option is enabled for the contact.\n'),
                  v.metadata({ examples: [null], deprecated: false }),
                ),
              }),
              v.description('Parameters for contact\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          }),
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customers/merge',
    describeRoute({
      tags: ['customers'],
      summary: 'Merge customers',
      description:
        "This API moves a customer's payment methods, subscriptions, invoices, credit notes, transactions, unbilled charges, and orders to another customer. Events and email logs will not be moved. The API execution is asynchronous.  \n**Note**\n\n* Moving virtual bank accounts from one customer to another is not supported in this API.\n* Merging customers from different [business entities](/docs/api/getting-started) is not permitted.\n",
      operationId: 'merge_customers',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    customer: v.pipe(
                      CustomerSchema,
                      v.description('Resource object representing customer\n'),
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
          from_customer_id: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description('From customer id.\n'),
            v.metadata({ examples: [null], deprecated: false }),
          ),
          to_customer_id: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description('To customer id.\n'),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customers/:customer-id/collect_payment',
    describeRoute({
      tags: ['customers'],
      summary: 'Collect payment for customer',
      description:
        "**Note:**\nThis operation optionally supports 3DS verification flow. To achieve the same, create the [Payment Intent](/docs/api/getting-started)\nand pass it as input parameter to this API.\n\nThis API can be used to collect the payments for customer's **payment_due** and **not_paid** invoices. You can either choose to collect the payment from an existing payment source or a new payment source. You can choose to either retain or discard the new payment source, which is being used for payment. If the amount collected exceeds the invoice amount, the surplus will be counted in as excess payments.\n",
      operationId: 'collect_payment_for_customer',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    customer: v.pipe(
                      CustomerSchema,
                      v.description('Resource object representing customer\n'),
                    ),
                    transaction: v.pipe(
                      TransactionSchema,
                      v.description('Resource object representing transaction\n'),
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
    validator('param', v.object({ 'customer-id': v.string() })),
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
              v.description(
                'Amount to be collected. If this parameter is not passed then the invoice(s) amount to collect will be collected.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          payment_source_id: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(40)),
              v.description('Payment source used for the payment.\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          token_id: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(40)),
              v.description(
                'Token generated by Chargebee.js representing payment method details.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          replace_primary_payment_source: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description(
              'Indicates whether the primary payment source should be replaced with this payment source.\nIn case of Create Subscription for Customer endpoint, the default value is True. Otherwise, the default value is False.\n',
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
          retain_payment_source: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description(
              'Indicates whether the payment source should be retained for the customer.\n',
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
          payment_initiator: v.optional(
            v.pipe(
              v.picklist(['customer', 'merchant']),
              v.description(
                'The type of initiator to be used for the payment request triggered by this operation.\n\n* customer - Pass this value to indicate that the request is initiated by the customer\n* merchant - Pass this value to indicate that the request is initiated by the merchant\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          payment_method: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  type: v.pipe(
                    v.picklist([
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
                    ]),
                    v.description(
                      "The type of payment method. For more details refer [Update payment method for a customer](/docs/api/customers/update-payment-method-for-a-customer)\nAPI under Customer resource.\n\n* grab_pay - Payments made via GrabPay\n* sepa_instant_transfer - Payments made via Sepa Instant Transfer\n* go_pay - Payments made via GoPay\n* dotpay - Payments made via Dotpay.\n* p24 - Payments made via Przelewy24 (P24).\n* nequi - Payments made via Nequi.\n* google_pay - Payments made via Google Pay.\n* klarna - Payments made via Klarna.\n* paypal_express_checkout - Payments made via PayPal Express Checkout.\n* after_pay - Payments made via Afterpay\n* qpay - Payments made via Qpay.\n* ideal - Payments made via iDEAL.\n* pix - Payments made via Pix\n* pay_by_bank - Pay By Bank\n* sofort - Payments made via Sofort.\n* twint - Payments made via Twint\n* affirm_pay - Payments made via Affirm Pay.\n* electronic_payment_standard - Electronic Payment Standard\n* generic - Payments made via Generic Payment Method.\n* klarna_pay_now - Payments made via Klarna Pay Now\n* netbanking_emandates - Netbanking (eMandates) Payments.\n* apple_pay - Payments made via Apple Pay.\n* unionpay - Payments made via UnionPay.\n* faster_payments - Payments made via Faster Payments\n* thai_qr - Payments made via Thai QR.\n* swish - Payments made via Swish\n* venmo - Payments made via Venmo\n* giropay - Payments made via giropay.\n* payconiq_by_bancontact - Payments made via Payconiq by Bancontact.\n* naver_pay - Payments made via Naver Pay.\n* wero - Payments made via Wero.\n* touch_n_go - Payments made via Touch 'n Go.\n* direct_debit - Represents bank account for which the direct debit or ACH agreement/mandate is created.\n* rakuten_pay - Payments made via Rakuten Pay.\n* ovo - Payments made via OVO.\n* momo - Payments made via MoMo.\n* mercado_pago - Payments made via Mercado Pago.\n* paypay - Payments made via PayPay\n* south_korean_cards - Payments made via South Korean Cards\n* blik - Payments made via BLIK.\n* dana - Payments made via Dana.\n* bancontact - Payments made via Bancontact Card.\n* automated_bank_transfer - Represents virtual bank account using which the payment will be done.\n* upi - UPI Payments.\n* revolut_pay - Payments made via Revolut Pay.\n* amazon_payments - Payments made via Amazon Payments.\n* gcash - Payments made via GCash.\n* card - Card based payment including credit cards and debit cards. Details about the card can be obtained from the card resource.\n* stablecoin - Payments made via Stablecoin.\n* alipay -\n  Payments made via Alipay.  \n  This payment source is deprecated.\n* tamara - Payments made via Tamara.\n* payme - Payments made via PayMe\n* online_banking_poland - Payments made via Online Banking Poland\n* pay_to - Payments made via PayTo\n* nupay - Payments made via NuPay.\n* pay_co - Payments made via PayCo\n* picpay - Payments made via PicPay.\n* trustly - Trustly\n* kbc_payment_button - KBC Payment Button\n* kakao_pay - Payments made via Kakao Pay.\n* alipay_hk - Payments made via Alipay HK.\n* fpx - Payments made via FPX.\n* wechat_pay -\n  Payments made via WeChat Pay.  \n  This payment source is deprecated.\n* cash_app_pay - Payments made via Cash App Pay.\n",
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  gateway_account_id: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(50)),
                    v.description('The gateway account in which this payment source is stored.\n'),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  reference_id: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(200)),
                    v.description(
                      "The reference id. In the case of Amazon and PayPal this will be the *billing agreement id* .\nFor GoCardless direct debit this will be 'mandate id'. In the case of card this will be the identifier provided by the gateway/card vault for the specific payment method resource. **Note:**\nThis is not the one-time temporary token provided by gateways like Stripe.\n\nFor more details refer [Update payment method for a customer](/docs/api/customers/update-payment-method-for-a-customer)\nAPI under Customer resource.\n",
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  tmp_token: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(65000)),
                    v.description(
                      'Single-use token created by payment gateways. In Stripe, a single-use token is created for Apple Pay Wallet or card details. In Braintree, a nonce is created for Apple Pay Wallet, PayPal, or card details. In Authorize.Net, a nonce is created for card details. In Adyen, an encrypted data is created from the card details.\n',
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
              v.description('Parameters for payment_method\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          card: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  gateway_account_id: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(50)),
                    v.description('The gateway account in which this payment source is stored.\n'),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  first_name: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(50)),
                    v.description("Cardholder's first name\n"),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  last_name: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(50)),
                    v.description("Cardholder's last name\n"),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  number: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(1500)),
                    v.description(
                      'The credit card number without any format. If you are using [Braintree.js](https://developer.paypal.com/braintree/docs/guides/client-sdk/setup/javascript/v2#getting-braintree.js)\n, you can specify the Braintree encrypted card number here.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  expiry_month: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1, maximum: 12 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                      v.minValue(1),
                      v.maxValue(12),
                    ),
                    v.description('Card expiry month.\n'),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  expiry_year: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    v.description('Card expiry year.\n'),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  cvv: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(520)),
                    v.description(
                      'The card verification value (CVV). If you are using [Braintree.js](https://developer.paypal.com/braintree/docs/guides/client-sdk/setup/javascript/v2#getting-braintree.js)\n, you can specify the Braintree encrypted CVV here.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  preferred_scheme: v.pipe(
                    v.picklist(['cartes_bancaires', 'mastercard', 'visa', 'dankort']),
                    v.description(
                      "The customer's preferred card scheme for co-branded cards.  \n**Note**:\nCurrently, this parameter is supported only for Stripe, Adyen, and Chargebee Payments.\n\n* cartes_bancaires - A Cartes Bancaires card scheme.\n* mastercard - A MasterCard scheme.\n* dankort - A Dankort card scheme. Supported only for Adyen and Chargebee Payments.\n* visa - A Visa card scheme.\n",
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  billing_addr1: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(150)),
                    v.description('Address line 1, as available in card billing address.\n'),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  billing_addr2: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(150)),
                    v.description('Address line 2, as available in card billing address.\n'),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  billing_city: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(50)),
                    v.description('City, as available in card billing address.\n'),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  billing_state_code: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(50)),
                    v.description(
                      'The [ISO 3166-2 state/province code](https://www.iso.org/obp/ui/#search/code)\nwithout the country prefix. Currently supported for USA, Canada, India and UAE. For instance, for Arizona (USA), set `billing_state_code`\nas `AZ`\n(not `US-AZ`\n). For Tamil Nadu (India), set as `TN`\n(not `IN-TN`\n). For British Columbia (Canada), set as `BC`\n(not `CA-BC`\n). For Dubai (UAE), set as `DU`\n(not `AE-DU`\n).\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  billing_state: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(50)),
                    v.description(
                      'The state/province name. Is set by Chargebee automatically for US, Canada, India and UAE, if `billing_state_code`\nis provided.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  billing_zip: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(20)),
                    v.description('Postal or Zip code, as available in card billing address.\n'),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  billing_country: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(50)),
                    v.description(
                      'The billing address country of the customer. Must be one of [ISO 3166 alpha-2 country code](https://www.iso.org/iso-3166-country-codes.html)\n.\n\n**Note**:\nIf you enter an invalid country code, the system will return an error.  \n**Brexit**\n\nIf you have enabled [EU VAT](https://www.chargebee.com/docs/eu-vat.html) in 2021 or later, or have [manually enable](https://www.chargebee.com/docs/brexit.html#what-needs-to-be-done-in-chargebee) the Brexit configuration, then `XI` (the code for **United Kingdom - Northern Ireland**) is available as an option.\n',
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
              v.description('Parameters for card\n'),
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
          invoice_allocations: v.optional(
            v.pipe(
              v.object({
                invoice_id: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.pipe(v.string(), v.maxCodePoints(50)),
                        v.metadata({ examples: [null], deprecated: false }),
                      ),
                    ),
                  ),
                  v.description('Identifier for the invoice. Multiple invoices can be passed.\n'),
                  v.metadata({ examples: [null] }),
                ),
                allocation_amount: v.optional(
                  v.pipe(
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
                      'Amount that will override the Invoice amount to be collected. If not specified Invoice amount to collect will be taken as default. The unit depends on the [type of currency](/docs/api/getting-started)\n.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
              }),
              v.description('Parameters for invoice_allocations\n'),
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
    '/customers/:customer-id/update_contact',
    describeRoute({
      tags: ['customers'],
      summary: 'Update contacts for a customer',
      description:
        'Updates the details of a contact for a customer. You can give the field data to be updated as input parameters along with the Contact ID to update it.\n',
      operationId: 'update_contacts_for_a_customer',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    customer: v.pipe(
                      CustomerSchema,
                      v.description('Resource object representing customer\n'),
                    ),
                    card: v.optional(
                      v.pipe(CardSchema, v.description('Resource object representing card\n')),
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
    validator('param', v.object({ 'customer-id': v.string() })),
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
            contact: v.pipe(
              v.object({
                id: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(150)),
                  v.description('Unique reference ID provided for the contact.\n'),
                  v.metadata({ examples: [null], deprecated: false }),
                ),
                first_name: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(150)),
                    v.description('First name of the contact.\n'),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
                last_name: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(150)),
                    v.description('Last name of the contact.\n'),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
                email: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.email(), v.maxCodePoints(70)),
                    v.description('Email of the contact.\n'),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
                phone: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(50)),
                    v.description('Phone number of the contact.\n'),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
                label: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(50)),
                    v.description('Label/Tag provided for contact.\n'),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
                enabled: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  v.description('Contact enabled / disabled\n'),
                  v.metadata({ examples: [null], deprecated: false }),
                ),
                send_billing_email: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  v.description('Whether Billing Emails option is enabled for the contact.\n'),
                  v.metadata({ examples: [null], deprecated: false }),
                ),
                send_account_email: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  v.description('Whether Account Emails option is enabled for the contact.\n'),
                  v.metadata({ examples: [null], deprecated: false }),
                ),
              }),
              v.description('Parameters for contact\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          }),
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customers/:customer-id/copy_card',
    describeRoute({
      tags: ['customers'],
      summary: 'Copy card',
      description:
        "#### deprecated\n\nThe [Payment Sources API](/docs/api/payment_sources)\n, with its additional options and improvements, obsoletes the Cards APIs. This request is obsoleted by the [Export payment source API](/docs/api/payment_sources/export-payment-source)\n.\n\nCopies the customer's card information to another payment gateway. This is useful if you want to port your customer's card details to another gateway.  \n**Limitation**\n\nThis request does not support copying of cards between Braintree and Stripe payment gateways. Contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support)\nto perform those actions.\n",
      operationId: 'copy_card',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    third_party_payment_method: v.pipe(
                      ThirdPartyPaymentMethodSchema,
                      v.description('Resource object representing third_party_payment_method\n'),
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
    validator('param', v.object({ 'customer-id': v.string() })),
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
          gateway_account_id: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description('The gateway account you want to copy the card.\n'),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customers/:customer-id/switch_gateway',
    describeRoute({
      tags: ['customers'],
      summary: 'Switch gateway',
      description:
        "#### Deprecated\n\nThis request is obsoleted by the [Switch gateway account API](/docs/api/payment_sources/switch-gateway-account)\nfor Payment Sources.\n\nSwitches the gateway in which customer's card information is stored. This is applicable only if the payment method is `card`.  \n**Limitation**\n\nThis request does not support switching between Braintree and Stripe payment gateways. Contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support)\nto perform those actions.\n",
      operationId: 'switch_gateway',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    customer: v.pipe(
                      CustomerSchema,
                      v.description('Resource object representing customer\n'),
                    ),
                    card: v.pipe(CardSchema, v.description('Resource object representing card\n')),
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
    validator('param', v.object({ 'customer-id': v.string() })),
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
          gateway_account_id: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description('The gateway account you want to switch to.\n'),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customers/:customer-id/delete_card',
    describeRoute({
      tags: ['customers'],
      summary: 'Delete card for a customer',
      description:
        '#### deprecated\n\nThe [Payment Sources API](/docs/api/payment_sources)\n, with its additional options and improvements, obsoletes the Cards APIs. This request is obsoleted by the [Delete a payment source API](/docs/api/payment_sources/delete-a-payment-source)\n.\n\nDeletes the card for a customer. Upon successful deletion the `auto_collection` attribute for the customer is set to `off` and a `card_deleted` event is triggered. If there is no card found at the gateway for the customer, this API returns without errors.\n',
      operationId: 'delete_card_for_a_customer',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    customer: v.pipe(
                      CustomerSchema,
                      v.description('Resource object representing customer\n'),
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
    validator('param', v.object({ 'customer-id': v.string() })),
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
    '/customers/:customer-id/credit_card',
    describeRoute({
      tags: ['customers'],
      summary: 'Update card for a customer',
      description:
        "#### Deprecated\n\nThe [Payment Sources API](/docs/api/payment_sources)\n, with its additional options and improvements, obsoletes the [Cards APIs](/docs/api/cards)\n. This operation is obsoleted by the following:\n\n* [Create using temporary token](/docs/api/payment_sources/create-using-gateway-temporary-token)\n* [Create using permanent token](/docs/api/payment_sources/create-using-permanent-token)\n* [Create a card payment source](/docs/api/payment_sources/create-a-card-payment-source)\n\nAdds or replaces card details of a customer. Updating card details replaces the present payment method.\n\nPassing credit card details to this API involves PCI liability at your end as sensitive card info passes through your servers. If you wish to avoid that, you can use one of the following integration methodologies if applicable\n\n* If you are using Stripe gateway, you can use [Stripe.js](https://stripe.com/docs/stripe.js) with your card update form.\n* If you are using Braintree gateway, you can use [Braintree.js](https://www.braintreepayments.com/docs/javascript) with your card update form.\n* If you are using Authorize.Net gateway, you use [Accept.js](https://developer.authorize.net/api/reference/features/acceptjs.html) with your card update form.\n* In case you are using the Adyen gateway, you will have to use the Adyen's [Client Side Encryption](https://docs.adyen.com/online-payments/classic-integrations/api-integration-ecommerce/cse-integration-ecommerce) to encrypt sensitive cardholder data. Once the cardholder data is encrypted, pass the value in adyen.encrypted.data as temp token in this API.\n* You can also use our [Hosted Pages](https://www.chargebee.com/docs/billing/2.0/hosted-capabilities/hosted-capabilities) based integration. Use our [Hosted Page - Update Card](/docs/api/hosted_pages) API to generate a 'Update Card' Hosted Page link.\n\n**Legacy behavior:**\n\n* **For [sites](https://www.chargebee.com/docs/sites-intro.html) created before March 1st, 2014:** On making this request, the `billing_address` and `vat_number` of the customer are **deleted** and replaced by the values passed with this request. Ensure that you pass the [billing address parameters](/docs/api/v2/pcv-1/subscriptions/create-a-subscription#card_billing_addr1) and the `vat_number` parameters each time you make this request, to avoid losing the same information at the customer-level.\n* **For [sites](https://www.chargebee.com/docs/sites-intro.html) created on or after March 1st, 2014:** This request does not alter the `billing_address` and `vat_number` of the customer.\n",
      operationId: 'update_card_for_a_customer',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    customer: v.pipe(
                      CustomerSchema,
                      v.description('Resource object representing customer\n'),
                    ),
                    card: v.pipe(CardSchema, v.description('Resource object representing card\n')),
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
    validator('param', v.object({ 'customer-id': v.string() })),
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
          gateway_account_id: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description('The gateway account in which this payment source is stored.\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          tmp_token: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(300)),
              v.description(
                'The single-use card token returned by vaults like Stripe/Braintree which act as a substitute for your card details. Before calling this API, you should have submitted your card details to the gateway and gotten this token in return.\n**Note:**\nSupported only for Stripe, Braintree and Authorize.Net. If this value is specified, there is no need to specify other card details (like number, cvv, etc).\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          first_name: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description("Cardholder's first name.\n"),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          last_name: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description("Cardholder's last name.\n"),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          number: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1500)),
            v.description(
              'The credit card number without any format. If you are using [Braintree.js](https://developer.paypal.com/braintree/docs/guides/client-sdk/setup/javascript/v2#getting-braintree.js)\n, you can specify the Braintree encrypted card number here.\n',
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
          expiry_month: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 12 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(12),
            ),
            v.description('Card expiry month.\n'),
            v.metadata({ examples: [null], deprecated: false }),
          ),
          expiry_year: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Card expiry year.\n'),
            v.metadata({ examples: [null], deprecated: false }),
          ),
          cvv: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(520)),
              v.description(
                'The card verification value (CVV). If you are using [Braintree.js](https://developer.paypal.com/braintree/docs/guides/client-sdk/setup/javascript/v2#getting-braintree.js)\n, you can specify the Braintree encrypted CVV here.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          preferred_scheme: v.optional(
            v.pipe(
              v.picklist(['cartes_bancaires', 'mastercard', 'visa', 'dankort']),
              v.description(
                "The customer's preferred card scheme for co-branded cards.  \n**Note**:\nCurrently, this parameter is supported only for Stripe, Adyen, and Chargebee Payments.\n\n* dankort - A Dankort card scheme. Supported only for Adyen and Chargebee Payments.\n* mastercard - A MasterCard scheme.\n* cartes_bancaires - A Cartes Bancaires card scheme.\n* visa - A Visa card scheme.\n",
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          billing_addr1: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(150)),
              v.description('Address line 1, as available in card billing address.\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          billing_addr2: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(150)),
              v.description('Address line 2, as available in card billing address.\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          billing_city: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description('City, as available in card billing address.\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          billing_state_code: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description(
                'The [ISO 3166-2 state/province code](https://www.iso.org/obp/ui/#search/code)\nwithout the country prefix. Currently supported for USA, Canada, India and UAE. For instance, for Arizona (USA), set `billing_state_code`\nas `AZ`\n(not `US-AZ`\n). For Tamil Nadu (India), set as `TN`\n(not `IN-TN`\n). For British Columbia (Canada), set as `BC`\n(not `CA-BC`\n). For Dubai (UAE), set as `DU`\n(not `AE-DU`\n).\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          billing_state: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description(
                'The state/province name. Is set by Chargebee automatically for US, Canada, India and UAE, if `billing_state_code`\nis provided.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          billing_zip: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(20)),
              v.description('Postal or Zip code, as available in card billing address.\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          billing_country: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description(
                'The billing address country of the customer. Must be one of [ISO 3166 alpha-2 country code](https://www.iso.org/iso-3166-country-codes.html)\n.\n\n**Note**:\nIf you enter an invalid country code, the system will return an error.  \n**Brexit**\n\nIf you have enabled [EU VAT](https://www.chargebee.com/docs/eu-vat.html) in 2021 or later, or have [manually enable](https://www.chargebee.com/docs/brexit.html#what-needs-to-be-done-in-chargebee) the Brexit configuration, then `XI` (the code for **United Kingdom - Northern Ireland**) is available as an option.\n\n.\n',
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
  .get(
    '/customers/:customer-id/email_logs',
    describeRoute({
      tags: ['customers'],
      summary: 'List email logs for a customer',
      description:
        'Retrieves the emails sent for a [customer](/docs/api/customers), newest first.\n\nUse this operation to inspect delivery status, recipient, and template for emails Chargebee sent to a customer, including those triggered by [send invoice email](/docs/api/invoices#send_invoice_email), [send credit note email](/docs/api/credit_notes#send_credit_note_email), and [send payment request email](/docs/api/customers#send_payment_request_email).  \n\n### Prerequisites \\& Constraints\n\n* Email Engage V2 must be enabled for the site.  \n\n### Implementation Notes\n\n* Results are sorted by `sent_on` descending, so the most recent emails appear first.\n* If you omit `sent_on`, the response includes emails from the last 24 hours.\n* Any `sent_on` filter must fall within the last 7 days.\n* `sent_on[between]` and combined `sent_on[after]` / `sent_on[before]` can span at most 24 hours.\n* `sent_on[after]` alone returns the following 24 hours from that timestamp.\n* `sent_on[before]` alone returns the preceding 24 hours from that timestamp.\n* Pass `business_entity_id` only when Multi Business Entity is enabled. Pass `brand_id` only when Multi Brand is enabled. Otherwise the API returns an `invalid_request` error.\n',
      operationId: 'list_email_logs_for_a_customer',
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
                            email_log: v.pipe(
                              EmailLogSchema,
                              v.description('Resource object representing email_log'),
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
    validator('param', v.object({ 'customer-id': v.string() })),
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
        sent_on: v.optional(
          v.pipe(
            v.partial(
              v.object({
                after: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
                before: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
                on: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
                between: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[\d{10},\d{10}\]$/)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['1435054328'], deprecated: false }),
          ),
        ),
        business_entity_id: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['business_entity_id'], deprecated: false }),
          ),
        ),
        brand_id: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['brand_id'], deprecated: false }),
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
    '/customers/:customer-id/upcoming_invoices_estimate',
    describeRoute({
      tags: ['customers'],
      summary: 'Upcoming invoices estimate',
      description:
        'Estimate of the upcoming scheduled invoices (subscription activations, renewals etc) of a customer. For now preview of the invoices generated on the immediate upcoming date is supported. Say a customer has couple of subscription renewals scheduled on *Jan,10th* and another subscription renewal scheduled on *Jan,15th* . This API gives the preview of all the invoices scheduled to be generated on *Jan,10th* (immediate upcoming date).\n\nIn the response:\n\n* **estimate.invoice_estimates\\[\\]** has details of the invoices scheduled to be generated.\n\n**Note:** If *consolidated invoicing* is enabled you may use this API to test whether upcoming renewals are consolidated.\n',
      operationId: 'upcoming_invoices_estimate',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    estimate: v.pipe(
                      EstimateSchema,
                      v.description('Resource object representing estimate\n'),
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
    validator('param', v.object({ 'customer-id': v.string() })),
    validator(
      'query',
      v.object({
        include_usage_charges: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({ examples: [null], deprecated: false }),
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
  .post(
    '/customers/:customer-id/create_subscription_for_items_estimate',
    describeRoute({
      tags: ['customers'],
      summary: 'Estimate for creating a subscription',
      description:
        'Generates an estimate without creating a subscription. This endpoint can be called when you want to preview details of a new subscription before actually creating one.  \nThe following conditions must be met or **tax calculation** is ignored:\n\n* The `taxability` [attribute](/docs/api/customers/customer-object#taxability) for the customer is `true`.\n* `shipping_address` is passed when needed for tax calculation.\n',
      operationId: 'estimate_for_creating_a_subscription',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    estimate: v.pipe(
                      EstimateSchema,
                      v.description('Resource object representing estimate\n'),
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
    validator('param', v.object({ 'customer-id': v.string() })),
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
          use_existing_balances: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'true',
            ),
            v.description(
              "The generated invoice_estimate/next_invoice_estimate will include all the balances - Promotional Credits, Refundable Credits, and Excess Payments - if any. If you don't want these balances to be included you can specify 'false' for the parameter *use_existing_balances*\n.\n",
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
          invoice_immediately: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description(
                'If there are charges raised immediately for the subscription, this parameter specifies whether those charges are to be invoiced immediately or added to [unbilled charges](https://www.chargebee.com/docs/unbilled-charges.html).\nThe default value is as per the [site settings](https://www.chargebee.com/docs/unbilled-charges.html#configuration)\n.  \n**Note:**\n`invoice_immediately`\nonly affects charges that are raised at the time of execution of this API call. Any charges scheduled to be raised in the future are not affected by this parameter.\n\n.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          billing_cycles: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
              ),
              v.description(
                'The number of billing cycles the subscription runs before canceling. If not provided, then the billing cycles [set for the plan-item price](/docs/api/item_prices/item_price-object#billing_cycles)\nis used.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          mandatory_items_to_remove: v.optional(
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
                'Item ids of [mandatorily attached addons](/docs/api/attached_items)\nthat are to be removed from the subscription.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          terms_to_charge: v.optional(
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
              v.description(
                'The number of subscription billing cycles (including the first one) to [invoice in advance](https://www.chargebee.com/docs/advance-invoices.html)\n.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          billing_alignment_mode: v.optional(
            v.pipe(
              v.picklist(['immediate', 'delayed']),
              v.description(
                'Override the [billing alignment mode](https://www.chargebee.com/docs/calendar-billing.html#alignment-of-billing-date)\nfor Calendar Billing. Only applicable when using Calendar Billing. The default value is that which has been configured for the site.\n\n* immediate - Subscription period will be aligned with the configured billing date immediately, with credits or charges raised accordingly..\n* delayed - Subscription period will be aligned with the configured billing date at the next renewal.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          invoice_date: v.optional(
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
                'The document date displayed on the invoice PDF. By default, it is the date of creation of the invoice or, when Metered Billing is enabled, it can be the date of closing the invoice. Provide this value to backdate the invoice (set the invoice date to a value in the past). Backdating an invoice is done for reasons such as booking revenue for a previous date or when the non-recurring charge is effective as of a past date.\n`taxes`\nand\n`line_item_taxes`\nare computed based on the tax configuration as of this date. The date should not be more than one calendar month into the past. For example, if today is 13th January, then you cannot pass a value that is earlier than 13th December.\n',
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
          subscription: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(50)),
                    v.description(
                      'A unique and immutable identifier for the subscription. If not provided, it is autogenerated.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  trial_end: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    v.description(
                      'End of the trial period for the subscription. This overrides the trial period set for the plan-item. The value must be later than `start_date`.\nSet it to `0`\nto have no trial period.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  start_date: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    v.description(
                      'The date/time at which the subscription is to start. If not provided, the subscription starts immediately. You can provide a value in the past as well. This is called backdating the subscription creation and is done when the subscription has already been provisioned but its billing has been delayed. Backdating is allowed only when the following prerequisites are met:\n\n* Backdating is enabled for subscription creation operations.\n* The current day of the month does not exceed the limit set in Chargebee for backdating such operations. This day is typically the day of the month by which the accounting for the previous month must be closed.\n* The date is not more than duration X into the past, where X is the billing period of the plan. For example, if the period of the plan in the subscription is 2 months and today is 14th April, `start_date` cannot be earlier than 14th February.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  offline_payment_method: v.pipe(
                    v.picklist([
                      'no_preference',
                      'cash',
                      'check',
                      'bank_transfer',
                      'ach_credit',
                      'sepa_credit',
                      'boleto',
                      'us_automated_bank_transfer',
                      'eu_automated_bank_transfer',
                      'uk_automated_bank_transfer',
                      'jp_automated_bank_transfer',
                      'mx_automated_bank_transfer',
                      'custom',
                    ]),
                    v.description(
                      'The preferred offline payment method for the subscription.\n\n* uk_automated_bank_transfer - UK Automated Bank Transfer\n* jp_automated_bank_transfer - JP Automated Bank Transfer\n* bank_transfer - Bank Transfer\n* us_automated_bank_transfer - US Automated Bank Transfer\n* boleto - Boleto\n* no_preference - No Preference\n* sepa_credit - SEPA Credit\n* mx_automated_bank_transfer - MX Automated Bank Transfer\n* ach_credit - ACH Credit\n* custom - Custom\n* eu_automated_bank_transfer - EU Automated Bank Transfer\n* cash - Cash\n* check - Check\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  free_period: v.pipe(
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
                    v.description(
                      'The period of time by which the first term of the subscription is to be extended free-of-charge. The value must be in multiples of free_period_unit.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  free_period_unit: v.pipe(
                    v.picklist(['day', 'week', 'month', 'year']),
                    v.description(
                      'The unit of time in multiples of which the free_period parameter is expressed. The value must be equal to or lower than the [period_unit](/docs/api/v2/pcv-1/plans/create-a-plan#period_unit)\nattribute of the [plan](/docs/api/v2/pcv-1/subscriptions/create-a-subscription#plan_id)\nchosen.\n\n* year - Charge based on year(s)\n* day - Charge based on day(s)\n* month - Charge based on month(s)\n* week - Charge based on week(s)\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  contract_term_billing_cycle_on_renewal: v.pipe(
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
                    v.description(
                      'Number of billing cycles the new contract term should run for, on contract renewal. The default value is the same as `billing_cycles`\nor a custom value depending on the [site configuration](https://www.chargebee.com/docs/contract-terms.html#configuring-contract-terms)\n.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  trial_end_action: v.pipe(
                    v.picklist([
                      'site_default',
                      'plan_default',
                      'activate_subscription',
                      'cancel_subscription',
                    ]),
                    v.description(
                      'Applicable only when [End-of-trial Action](https://www.chargebee.com/docs/2.0/trial_periods_hidden.html#how-to-define-the-end-of-trial-actions-for-subscriptions)\nhas been enabled for the site. Whenever the subscription has a trial period, this attribute (parameter) is returned (required) and specifies the operation to be carried out for the subscription once the trial ends.\n\n* activate_subscription - The subscription activates and charges are raised for non-metered items.\n* cancel_subscription - The subscription cancels.\n* plan_default -\n  The action [configured for the site](https://www.chargebee.com/docs/2.0/trial_periods_hidden.html#how-to-define-the-end-of-trial-actions-for-subscriptions)\n  at the time when the trial ends, takes effect.\n* site_default -\n  This is the default value. The action [configured for the site](https://www.chargebee.com/docs/2.0/trial_periods_hidden.html#how-to-define-the-end-of-trial-actions-for-subscriptions)\n  at the time when the trial ends, takes effect.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                }),
              ),
              v.description('Parameters for subscription\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          shipping_address: v.optional(
            v.pipe(
              v.object({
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
          billing_address: v.optional(
            v.pipe(
              v.object({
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
                zip: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(20)),
                    v.description(
                      'Zip or postal code. The number of characters is validated according to the rules [specified here](https://i18napis.appspot.com/address)\n.\n',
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
                    'The address verification status.\n\n* valid - Address was validated successfully.\n* partially_valid - The address is valid for taxability but has not been validated for shipping.\n* invalid - Address is invalid.\n* not_validated - Address is not yet validated.\n',
                  ),
                  v.metadata({ examples: [null], deprecated: false }),
                ),
              }),
              v.description('Parameters for billing_address\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          contract_term: v.optional(
            v.pipe(
              v.object({
                action_at_term_end: v.optional(
                  v.pipe(
                    v.picklist(['renew', 'evergreen', 'cancel']),
                    v.description(
                      'Action to be taken when the contract term completes.\n\n* evergreen - Contract term completes and the subscription renews.\n* renew -\n  * Contract term completes and a new contract term is started for the number of billing cycles specified in [`contract_billing_cycle_on_renewal`](/docs/api/v2/pcv-1/subscriptions/create-subscription-for-customer#contract_term_billing_cycle_on_renewal).\n  * The `action_at_term_end` for the new contract term is set to `renew`.\n* cancel - Contract term completes and subscription is canceled.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
                cancellation_cutoff_period: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    '0',
                  ),
                  v.description(
                    'The number of days before [`contract_end`](/docs/api/contract_terms/contract_term-object#contract_end)\n, during which the customer is barred from canceling the contract term. The customer is allowed to cancel the contract term via the Self-Serve Portal only before this period. This allows you to have sufficient time for processing the contract term closure.\n',
                  ),
                  v.metadata({ examples: [null], deprecated: false, default: 0 }),
                ),
              }),
              v.description('Parameters for contract_term\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          billing_override: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  max_excess_payment_usage: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?\d+$/),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                      v.minValue(-1n),
                    ),
                    v.description(
                      'Maximum amount of [excess payments](/docs/api/customers/customer-object#excess_payments) that can be automatically applied to a single invoice associated with this subscription.\n\n**Supported values:**\n\n* `-1`: Set to `-1` to reset the subscription-level limit. In this case, the site-level configuration will apply, whether it is configured to Auto Apply or Do Not Auto Apply excess payments.\n* `0`: Disable auto-application for the subscription. No excess payments will be automatically applied to invoices.\n* Any positive value: Specifies the maximum amount of excess payments that can be automatically applied to a single invoice for this subscription.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  max_refundable_credits_usage: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?\d+$/),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                      v.minValue(-1n),
                    ),
                    v.description(
                      'Maximum amount of [refundable credits](/docs/api/customers/customer-object#refundable_credits) that can be automatically applied to a single invoice associated with this subscription.\n\n**Supported values:**\n\n* `-1`: Set to `-1` to reset the subscription-level limit. In this case, the site-level configuration will apply, whether it is configured to Auto Apply or Do Not Auto Apply refundable credits.\n* `0`: Disable auto-application for the subscription. No refundable credits will be automatically applied to invoices.\n* Any positive value: Specifies the maximum amount of refundable credits that can be automatically applied to a single invoice for this subscription.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                }),
              ),
              v.description('Parameters for billing_override\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          subscription_items: v.optional(
            v.pipe(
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
                quantity: v.optional(
                  v.pipe(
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
                    v.description('The quantity of the item purchased\n'),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                quantity_in_decimal: v.optional(
                  v.pipe(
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
                ),
                unit_price: v.optional(
                  v.pipe(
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
                      "The price/per unit price of the item. When not provided, [the value set](/docs/api/item_prices/item-price-object)\nfor the item price is used. This is only applicable when the `pricing_model`\nof the item price is `flat_fee`\nor `per_unit`.\nAlso, it is only allowed when [price overriding](https://www.chargebee.com/docs/price-override.html)\nis enabled for the site. The value depends on the type of currency. If `changes_scheduled_at`\nis in the past and a `unit_price`\nis not passed, then the item price's current unit price is considered even if the item price did not exist on the date as of when the change is scheduled.\n",
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                unit_price_in_decimal: v.optional(
                  v.pipe(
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
                      'When [price overriding](https://www.chargebee.com/docs/2.0/price-override.html)\nis enabled for the site, the price or per-unit price of the item can be set here. The [value set for the item price](/docs/api/item_prices/item_price-object#price)\nis used by default. Provide the value as a decimal string in major units of the currency. Can be provided only when [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                billing_cycles: v.optional(
                  v.pipe(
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
                            v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                            v.minValue(0),
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      'For the plan-item price:\nthe value determines the number of billing cycles the subscription runs before canceling automatically. If not provided, then [the value set](/docs/api/item_prices/item-price-object)\nfor the plan-item price is used.\n\nFor addon-item prices:\nIf [addon billing cycles](https://www.chargebee.com/docs/2.0/addons-billingcycle.html)\nare enabled then this is the number of subscription billing cycles for which the addon is included. If not provided, then [the value set under attached addons](/docs/api/attached_items/attached-item-object)\nis used. Further, if that value is not provided, then [the value set for the addon-item price](/docs/api/item_prices/item-price-object)\nis used.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                trial_end: v.optional(
                  v.pipe(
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
                            v.metadata({ type: 'integer' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      'The date/time when the trial period of the item ends. Applies to plan-items and--when [enabled](https://www.chargebee.com/docs/2.0/addons-trial.html)\n--addon-items as well.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                service_period_days: v.optional(
                  v.pipe(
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
                            v.metadata({ type: 'integer', minimum: 1, maximum: 4000 }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                            v.minValue(1),
                            v.maxValue(4000),
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      'The service period of the item in days from the day of charge.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                charge_on_event: v.optional(
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.picklist([
                            'subscription_creation',
                            'subscription_trial_start',
                            'plan_activation',
                            'subscription_activation',
                            'contract_termination',
                          ]),
                          v.description(
                            'When `charge_on_option`\noption is set to `on_event`\n, this parameter specifies the event at which the charge-item is applied to the subscription. This parameter only applies to charge-items.\n\n* contract_termination -\n  when a contract term is [terminated](/docs/api/subscriptions/cancel-subscription-for-items#contract_term_cancel_option)\n  .\n* subscription_trial_start - the time when the trial period of the subscription begins.\n* plan_activation - same as subscription activation, but also includes the case when the plan-item of the subscription is changed.\n* subscription_activation -\n  the moment a subscription enters an `active`\n  or `non-renewing`\n  state. Also includes reactivations of canceled subscriptions.\n* subscription_creation - the time of creation of the subscription.\n',
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                charge_once: v.optional(
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      'Indicates if the charge-item is to be charged only once or each time the `charge_on_event`\noccurs. This parameter only applies to charge-items.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                description: v.optional(
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(2000)),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      "**Limited availability**\n\nSubscription-level item descriptions are available only on sites where this feature is enabled. Please reach out to the Chargebee [support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support) to enable this feature.\n\nA description for this item that applies only to this subscription. When set, it is used on the customer-facing invoice instead of the description configured for the item price, and is returned as `entity_description` on the invoice [line item](/docs/api/invoices/invoice-object#invoice_line_items). When not set, the description configured for the item price is used.  \n**Constraints**\n\n* Maximum 500 characters.\n* Whether a description is shown on the invoice at all continues to be controlled by the item price's [show_description_in_invoices](/docs/api/item_prices#show_description_in_invoices) setting. This parameter determines which description is shown, not whether one is shown.\n",
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                charge_on_option: v.optional(
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.picklist(['immediately', 'on_event']),
                          v.description(
                            'Indicates when the charge-item is to be charged. This parameter only applies to charge-items.\n\n* on_event -\n  The item is charged at the occurrence of the event specified as `charge_on_event`\n  .\n* immediately - The item is charged immediately on being added to the subscription.\n',
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
              }),
              v.description('Parameters for subscription_items\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          discounts: v.optional(
            v.pipe(
              v.object({
                apply_on: v.optional(
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.picklist(['invoice_amount', 'specific_item_price']),
                          v.description(
                            'The amount on the invoice to which the discount is applied.\n\n* invoice_amount -\n  The discount is applied to the invoice `sub_total`\n  .\n* specific_item_price -\n  The discount is applied to the `invoice.line_item.amount`\n  that corresponds to the item price specified by `item_price_id`\n  .\n',
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                duration_type: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.optional(
                          v.picklist(['one_time', 'forever', 'limited_period']),
                          'forever',
                        ),
                        v.description(
                          'Specifies the time duration for which this discount is attached to the subscription.\n\n* forever -\n  The discount is attached to the subscription and applied on the invoices till it is [explicitly removed](/docs/api/subscriptions/update-subscription-for-items#discounts_operation_type)\n  .\n* limited_period -\n  The discount is attached to the subscription and applied on the invoices for a limited duration. This duration starts from the point it is applied to an invoice for the first time and expires after a period specified by `period`\n  and `period_unit`\n  .\n* one_time -\n  The discount stays attached to the subscription till it is applied on an invoice **once**.\n  It is removed after that from the subscription.\n',
                        ),
                        v.metadata({ examples: [null], deprecated: false }),
                      ),
                    ),
                  ),
                  v.metadata({ examples: [null] }),
                ),
                percentage: v.optional(
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                            v.metadata({ type: 'number', minimum: 0.01, maximum: 100 }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.finite(),
                            v.minValue(0.01),
                            v.maxValue(100),
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      'The percentage of the original amount that should be deducted from it.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                amount: v.optional(
                  v.pipe(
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
                      'The value of the discount. [The format of this value](/docs/api/currencies)\ndepends on the kind of currency.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                period: v.optional(
                  v.pipe(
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
                      'The duration of time for which the discount is attached to the subscription, in `period_units`.\nApplicable only when `duration_type`\nis `limited_period`.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                period_unit: v.optional(
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.picklist(['day', 'week', 'month', 'year']),
                          v.description(
                            'The unit of time for `period`.\nApplicable only when `duration_type`\nis `limited_period`.\n\n* day - A period of 24 hours.\n* week - A period of 7 days.\n* month - A period of 1 calendar month.\n* year - A period of 1 calendar year.\n',
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                included_in_mrr: v.optional(
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      'The discount is included in MRR calculations for your site. This attribute is only applicable when `duration_type`\nis `one_time`\nand when the [feature is enabled](https://www.chargebee.com/docs/reporting.html#dashboards_flexible-mrr-calculation)\nin Chargebee. Also, If the [site-level setting](https://www.chargebee.com/docs/reporting.html#chart_flexible-mrr-calculation)\nis to exclude one-time discounts from MRR calculations, this value is always returned `false`.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                item_price_id: v.optional(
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
                      'The [id of the item price](/docs/api/subscriptions/subscription-object#subscription_items_item_price_id)\nin the subscription to which the discount is to be applied. Relevant only when `apply_on`\n= `specific_item_price`.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                quantity: v.optional(
                  v.pipe(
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
                      'Specifies the number of free units provided for the item, without affecting the total quantity sold\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                description: v.optional(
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
                    v.metadata({ examples: [null] }),
                  ),
                ),
              }),
              v.description('Parameters for discounts\n'),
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
                    v.description('The lowest value in the quantity tier.\n'),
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
                    v.description('The highest value in the quantity tier.\n'),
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
                      'The overridden price of the tier. The value depends on the [type of currency](/docs/api/estimates)\n.\n',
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
                      'The decimal representation of the lowest value of quantity in this tier. This is zero for the lowest tier. For all other tiers, it is the same as `ending_unit_in_decimal`\nof the next lower tier. Returned only when the pricing_model is `tiered`\n, `volume`\nor `stairstep`\nand [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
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
                      'The decimal representation of the highest value of quantity in this tier. This attribute is not applicable for the highest tier. For all other tiers, it must be equal to the `starting_unit_in_decimal`\nof the next higher tier. Returned only when the pricing_model is `tiered`\n, `volume`\nor `stairstep`\nand [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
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
                      'The decimal representation of the per-unit price for the tier when the `pricing_model`\nis `tiered`\nor `volume`.\nWhen the `pricing_model`\nis `stairstep`\n, it is the decimal representation of the total price for the item. The value is in major units of the currency. Returned when the plan is quantity-based and [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                  pricing_type: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.picklist(['per_unit', 'flat_fee', 'package']),
                          v.description(
                            'Pricing type for the tier.\n\n* package - Indicates that the tier pricing is based on a package of units. Customers are charged for each block or package of units. For example, if the package size is 100 units and the cost per block is $20 consuming 400 units will result in a charge of $80 (4 × $20).\n* flat_fee -\n  Indicates that the tier pricing is a flat fee, applied to the entire tier regardless of the number of units consumed. For the **stairstep**\n  pricing model, `pricing_type`\n  will be set to `flat_fee`\n  by default. For example, if the flat fee for a tier is $100, the customer pays $100 whether they consume 1 unit or the maximum number of units within that tier.\n* per_unit - Indicates that the tier pricing is based on individual units. Customers are charged a fixed price per unit. For example, if the price per unit is $2 and the customer consumes 150 units, they will be charged $300 (150 × $2).\n',
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                  package_size: v.pipe(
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
                      'Package size for the tier when pricing type is `package`.\nSpecify the number of units that make up one package. For example, if 1000 API hits are grouped into a single package, set the package size to 1000.\n',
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
    '/customers/:customer-id/create_subscription_quote_for_items',
    describeRoute({
      tags: ['customers'],
      summary: 'Create a quote for subscription creation',
      description: 'Create a quote for new subscription line items of a customer.\n',
      operationId: 'create_a_quote_for_a_new_subscription_items',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    quote: v.pipe(
                      QuoteSchema,
                      v.description('Resource object representing quote\n'),
                    ),
                    quoted_subscription: v.optional(
                      v.pipe(
                        QuotedSubscriptionSchema,
                        v.description('Resource object representing quoted_subscription\n'),
                      ),
                    ),
                    quoted_ramp: v.optional(
                      v.pipe(
                        QuotedRampSchema,
                        v.description('Resource object representing quoted_ramp\n'),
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
    validator('param', v.object({ 'customer-id': v.string() })),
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
        v.looseObject({
          name: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(100)),
              v.description('The quote name will be used as the pdf name of the quote.\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          notes: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(10000)),
              v.description(
                'Notes specific to this quote that you want customers to see on the quote PDF.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          expires_at: v.optional(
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
                'Quotes will be valid till this date. After this quote will be marked as closed.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          billing_cycles: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
              ),
              v.description(
                'The number of billing cycles the subscription runs before canceling. If not provided, then the billing cycles [set for the plan-item price](/docs/api/item_prices/item_price-object#billing_cycles)\nis used.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          mandatory_items_to_remove: v.optional(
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
                'Item ids of [mandatorily attached addons](/docs/api/attached_items)\nthat are to be removed from the subscription.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          terms_to_charge: v.optional(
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
              v.description(
                'The number of subscription billing cycles (including the first one) to [invoice in advance](https://www.chargebee.com/docs/advance-invoices.html)\n.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          billing_alignment_mode: v.optional(
            v.pipe(
              v.picklist(['immediate', 'delayed']),
              v.description(
                'Override the [billing alignment mode](https://www.chargebee.com/docs/calendar-billing.html#alignment-of-billing-date)\nfor Calendar Billing. Only applicable when using Calendar Billing. The default value is that which has been configured for the site.\n\n* immediate - Subscription period will be aligned with the configured billing date immediately, with credits or charges raised accordingly..\n* delayed - Subscription period will be aligned with the configured billing date at the next renewal.\n',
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
                'The list of [IDs](/docs/api/coupons/coupon-object#id) of the coupons to be applied. [Coupon codes](/docs/api/coupon_codes) are also supported.  \n**Note**\n\nNot applicable when Chargebee CPQ is enabled. Use `coupons[]` array instead.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          billing_start_option: v.pipe(
            v.optional(v.picklist(['immediately', 'on_specific_date']), 'on_specific_date'),
            v.description(
              'When the quote is converted, this attribute determines the date/time as of when the subscription start is to be carried out.  \n**Note**\n\nThe parameter applies only when Chargebee CPQ is enabled. To request access, contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support).\n\n* on_specific_date - Upon quote conversion, the subscription is scheduled to start on the specified date.\n* immediately - The subscription starts immediately upon conversion of the quote to a subscription.\n',
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
          net_term_days: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description(
                'The number of days from [`invoice.date`](/docs/api/invoices/invoice-object#date) until payment for the invoice is due.  \n**Note**\n\nThe parameter applies only when Chargebee CPQ is enabled. To request access, contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support).\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          subscription: v.optional(
            v.pipe(
              v.partial(
                v.looseObject({
                  id: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(50)),
                    v.description(
                      'A unique and immutable identifier for the subscription. If not provided, it is autogenerated.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  po_number: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(100)),
                    v.description('Purchase order number for this subscription.\n'),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  trial_end: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    v.description(
                      'End of the trial period for the subscription. This overrides the trial period set for the plan-item. The value must be later than `start_date`.\nSet it to `0`\nto have no trial period.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  start_date: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    v.description(
                      'The date/time at which the subscription is to start or has started. If not provided, the subscription starts immediately on quote conversion. The quote can be converted on a date/time after this date. This is called backdating the subscription creation and is done when the subscription has already been provisioned but the conversion action has been delayed. Backdating is allowed only when the following prerequisites are met:\n\n* Backdating is enabled for subscription creation operations.\n* The current day of the month does not exceed the limit set in Chargebee for backdating such operations. This day is typically the day of the month by which the accounting for the previous month must be closed.\n* The date is not more than duration X into the past where X is the billing period of the plan. For example, if the period of the plan in the subscription is 2 months and today is 14th April, `subscription[start_date]` cannot be earlier than 14th February.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  offline_payment_method: v.pipe(
                    v.picklist([
                      'no_preference',
                      'cash',
                      'check',
                      'bank_transfer',
                      'ach_credit',
                      'sepa_credit',
                      'boleto',
                      'us_automated_bank_transfer',
                      'eu_automated_bank_transfer',
                      'uk_automated_bank_transfer',
                      'jp_automated_bank_transfer',
                      'mx_automated_bank_transfer',
                      'custom',
                    ]),
                    v.description(
                      'The preferred offline payment method for the subscription.\n\n* uk_automated_bank_transfer - UK Automated Bank Transfer\n* jp_automated_bank_transfer - JP Automated Bank Transfer\n* bank_transfer - Bank Transfer\n* us_automated_bank_transfer - US Automated Bank Transfer\n* boleto - Boleto\n* no_preference - No Preference\n* sepa_credit - SEPA Credit\n* mx_automated_bank_transfer - MX Automated Bank Transfer\n* ach_credit - ACH Credit\n* custom - Custom\n* eu_automated_bank_transfer - EU Automated Bank Transfer\n* cash - Cash\n* check - Check\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  contract_term_billing_cycle_on_renewal: v.pipe(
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
                    v.description(
                      'Number of billing cycles the new contract term should run for, on contract renewal. The default value is the same as `billing_cycles`\nor a custom value depending on the [site configuration](https://www.chargebee.com/docs/contract-terms.html#configuring-contract-terms)\n.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  free_period: v.pipe(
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
                    v.description(
                      'The period of time by which the first term of the subscription is extended free of charge. The value is expressed in the time unit specified by `free_period_unit`. For example, `3` with `free_period_unit` = `month` adds 3 free months to the first term of the subscription.  \n\n**Prerequisite**\nCan be used only when Chargebee CPQ is enabled. To request access, [contact Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support).\n\n\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  free_period_unit: v.pipe(
                    v.picklist(['day', 'week', 'month', 'year']),
                    v.description(
                      'The time unit for `free_period`.  \n\n**Prerequisite**\nCan be used only when Chargebee CPQ is enabled. To request access, [contact Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support).\n\n**Constraint**\nMust be equal to or lower than the [`period_unit`](/docs/api/item_prices#period_unit) of the plan [item price](/docs/api/quotes/create-a-quote-for-a-new-subscription-items#subscription_items_item_price_id) of the subscription.\n\n* year - Charge based on year(s)\n* day - Charge based on day(s)\n* month - Charge based on month(s)\n* week - Charge based on week(s)\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                }),
              ),
              v.description('Parameters for subscription\n'),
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
                      'The [ISO 3166-2 state/province code](https://www.iso.org/obp/ui/#search/code)\nwithout the country prefix. Currently supported for USA, Canada, India and UAE. For instance, for Arizona (USA), set `state_code`\nas `AZ`\n(not `US-AZ`\n). For Tamil Nadu (India), set as `TN`\n(not `IN-TN`\n). For British Columbia (Canada), set as `BC`\n(not `CA-BC`\n). For Dubai (UAE), set as `DU`\n(not `AE-DU`\n).\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
                state: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(50)),
                    v.description(
                      'The state/province name. Is set by Chargebee automatically for US, Canada, India and UAE, if `state_code`\nis provided.\n',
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
          contract_term: v.optional(
            v.pipe(
              v.object({
                action_at_term_end: v.optional(
                  v.pipe(
                    v.picklist(['renew', 'evergreen', 'cancel']),
                    v.description(
                      'Action to be taken when the contract term completes.\n\n* evergreen - Contract term completes and the subscription renews.\n* renew -\n  * Contract term completes and a new contract term is started for the number of billing cycles specified in [`contract_billing_cycle_on_renewal`](/docs/api/v2/pcv-1/subscriptions/create-subscription-for-customer#contract_term_billing_cycle_on_renewal).\n  * The `action_at_term_end` for the new contract term is set to `renew`.\n* cancel - Contract term completes and subscription is canceled.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
                cancellation_cutoff_period: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    '0',
                  ),
                  v.description(
                    'The number of days before [`contract_end`](/docs/api/contract_terms/contract_term-object#contract_end)\n, during which the customer is barred from canceling the contract term. The customer is allowed to cancel the contract term via the Self-Serve Portal only before this period. This allows you to have sufficient time for processing the contract term closure.\n',
                  ),
                  v.metadata({ examples: [null], deprecated: false, default: 0 }),
                ),
              }),
              v.description('Parameters for contract_term\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          billing_address: v.optional(
            v.pipe(
              v.object({
                first_name: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(150)),
                    v.description(
                      'The first name of the billing contact.  \n**Note**\n\nThe parameter `billing_address` and all its sub-parameters apply only when Chargebee CPQ is enabled. To request access, contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support).\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
                last_name: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(150)),
                    v.description('The last name of the billing contact.\n'),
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
                      'The [ISO 3166-2 state/province code](https://www.iso.org/obp/ui/#search/code)\nwithout the country prefix. Currently supported for USA, Canada, India and UAE. For instance, for Arizona (USA), set `state_code`\nas `AZ`\n(not `US-AZ`\n). For Tamil Nadu (India), set as `TN`\n(not `IN-TN`\n). For British Columbia (Canada), set as `BC`\n(not `CA-BC`\n). For Dubai (UAE), set as `DU`\n(not `AE-DU`\n).\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
                state: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(50)),
                    v.description(
                      'The state/province name. Is set by Chargebee automatically for US, Canada, India and UAE, if `state_code`\nis provided.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
                zip: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(20)),
                    v.description(
                      'Zip or postal code. The number of characters is validated according to the rules [specified here](https://i18napis.appspot.com/address)\n.\n',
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
                    'The address verification status.\n\n* valid - Address was validated successfully.\n* partially_valid - The address is valid for taxability but has not been validated for shipping.\n* invalid - Address is invalid.\n* not_validated - Address is not yet validated.\n',
                  ),
                  v.metadata({ examples: [null], deprecated: false }),
                ),
              }),
              v.description('Parameters for billing_address.\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          subscription_items: v.optional(
            v.pipe(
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
                quantity: v.optional(
                  v.pipe(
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
                    v.description('The quantity of the item purchased\n'),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                quantity_in_decimal: v.optional(
                  v.pipe(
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
                ),
                unit_price: v.optional(
                  v.pipe(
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
                      "The price/per unit price of the item. When not provided, [the value set](/docs/api/item_prices/item-price-object)\nfor the item price is used. This is only applicable when the `pricing_model`\nof the item price is `flat_fee`\nor `per_unit`.\nAlso, it is only allowed when [price overriding](https://www.chargebee.com/docs/price-override.html)\nis enabled for the site. The value depends on the type of currency. If `changes_scheduled_at`\nis in the past and a `unit_price`\nis not passed, then the item price's current unit price is considered even if the item price did not exist on the date as of when the change is scheduled.\n",
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                unit_price_in_decimal: v.optional(
                  v.pipe(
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
                      'When [price overriding](https://www.chargebee.com/docs/2.0/price-override.html)\nis enabled for the site, the price or per-unit price of the item can be set here. The [value set for the item price](/docs/api/item_prices/item_price-object#price)\nis used by default. Provide the value as a decimal string in major units of the currency. Can be provided only when [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                billing_cycles: v.optional(
                  v.pipe(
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
                            v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                            v.minValue(0),
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      'For the plan-item price:\nthe value determines the number of billing cycles the subscription runs before canceling automatically. If not provided, then [the value set](/docs/api/item_prices/item-price-object)\nfor the plan-item price is used.\n\nFor addon-item prices:\nIf [addon billing cycles](https://www.chargebee.com/docs/2.0/addons-billingcycle.html)\nare enabled then this is the number of subscription billing cycles for which the addon is included. If not provided, then [the value set under attached addons](/docs/api/attached_items/attached-item-object)\nis used. Further, if that value is not provided, then [the value set for the addon-item price](/docs/api/item_prices/item-price-object)\nis used.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                trial_end: v.optional(
                  v.pipe(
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
                            v.metadata({ type: 'integer' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      'The date/time when the trial period of the item ends. Applies to plan-items and--when [enabled](https://www.chargebee.com/docs/2.0/addons-trial.html)\n--addon-items as well.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                service_period_days: v.optional(
                  v.pipe(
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
                            v.metadata({ type: 'integer', minimum: 1, maximum: 4000 }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                            v.minValue(1),
                            v.maxValue(4000),
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      'The service period of the item in days from the day of charge.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                charge_on_event: v.optional(
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.picklist([
                            'subscription_creation',
                            'subscription_trial_start',
                            'plan_activation',
                            'subscription_activation',
                            'contract_termination',
                          ]),
                          v.description(
                            'When `charge_on_option`\noption is set to `on_event`\n, this parameter specifies the event at which the charge-item is applied to the subscription. This parameter only applies to charge-items.\n\n* contract_termination -\n  when a contract term is [terminated](/docs/api/subscriptions/cancel-subscription-for-items#contract_term_cancel_option)\n  .\n* subscription_trial_start - the time when the trial period of the subscription begins.\n* plan_activation - same as subscription activation, but also includes the case when the plan-item of the subscription is changed.\n* subscription_activation -\n  the moment a subscription enters an `active`\n  or `non-renewing`\n  state. Also includes reactivations of canceled subscriptions.\n* subscription_creation - the time of creation of the subscription.\n',
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                charge_once: v.optional(
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      'Indicates if the charge-item is to be charged only once or each time the `charge_on_event`\noccurs. This parameter only applies to charge-items.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                charge_on_option: v.optional(
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.picklist(['immediately', 'on_event']),
                          v.description(
                            'Indicates when the charge-item is to be charged. This parameter only applies to charge-items.\n\n* on_event -\n  The item is charged at the occurrence of the event specified as `charge_on_event`\n  .\n* immediately - The item is charged immediately on being added to the subscription.\n',
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                start_date: v.optional(
                  v.pipe(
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
                            v.metadata({ type: 'integer' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      'Specifies the start date for the item price in the subscription. The period of the item price, determined by the `start_date` and `end_date`, specifies the [ramp](/docs/api/quoted_ramps) it belongs to.  \n**Note**\n\nThe parameter applies only when Chargebee CPQ is enabled. To request access, contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support).\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                end_date: v.optional(
                  v.pipe(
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
                            v.metadata({ type: 'integer' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      'Specifies the end date for the item price in the subscription. The period of the item price, determined by the `start_date` and `end_date`, specifies the [ramp](/docs/api/quoted_ramps) it belongs to.  \n**Note**\n\nThe parameter applies only when Chargebee CPQ is enabled. To request access, contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support).\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                description: v.optional(
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(2000)),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(''),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                ramp_tier_id: v.optional(
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(105)),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      'The index or identifier of the [ramp](/docs/api/quoted_ramps) to which the item price belongs. Use this index to map `item_tier` values to the correct ramp, as the target `item_price` of an `item_tier` may be part of multiple ramps.\n\nThis parameter is optional, except when you pass `item_tiers` for this item price. In that case it is required for Chargebee CPQ, and you must set the same value in the `ramp_tier_id` of each matching `item_tiers` row. The value is a string you choose, for example `period1`. Use it even if your quote has only one period.  \n**Note**\n\nThe parameter applies only when Chargebee CPQ is enabled. To request access, contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support).\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
              }),
              v.description('Parameters for subscription_items\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          discounts: v.optional(
            v.pipe(
              v.object({
                apply_on: v.optional(
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.picklist(['invoice_amount', 'specific_item_price']),
                          v.description(
                            'The amount on the quote to which the discount is applied.\n\n* invoice_amount -\n  The discount is applied to the invoice `sub_total`\n  .\n* specific_item_price -\n  The discount is applied to the `invoice.line_item.amount`\n  that corresponds to the item price specified by `item_price_id`\n  .\n',
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                duration_type: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.optional(
                          v.picklist(['one_time', 'forever', 'limited_period']),
                          'forever',
                        ),
                        v.description(
                          'Specifies the time duration for which this discount is attached to the subscription.\n\n* forever -\n  The discount is attached to the subscription and applied on the invoices till it is [explicitly removed](/docs/api/subscriptions/update-subscription-for-items#discounts_operation_type)\n  .\n* limited_period -\n  The discount is attached to the subscription and applied on the invoices for a limited duration. This duration starts from the point it is applied to an invoice for the first time and expires after a period specified by `period`\n  and `period_unit`\n  .\n* one_time -\n  The discount stays attached to the subscription till it is applied on an invoice **once**.\n  It is removed after that from the subscription.\n',
                        ),
                        v.metadata({ examples: [null], deprecated: false }),
                      ),
                    ),
                  ),
                  v.metadata({ examples: [null] }),
                ),
                percentage: v.optional(
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                            v.metadata({ type: 'number', minimum: 0.01, maximum: 100 }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.finite(),
                            v.minValue(0.01),
                            v.maxValue(100),
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      'The percentage of the original amount that should be deducted from it.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                amount: v.optional(
                  v.pipe(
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
                      'The value of the discount. [The format of this value](/docs/api/currencies)\ndepends on the kind of currency.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                period: v.optional(
                  v.pipe(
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
                      'The duration of time for which the discount is attached to the subscription, in `period_units`.\nApplicable only when `duration_type`\nis `limited_period`.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                period_unit: v.optional(
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.picklist(['day', 'week', 'month', 'year']),
                          v.description(
                            'The unit of time for `period`.\nApplicable only when `duration_type`\nis `limited_period`.\n\n* day - A period of 24 hours.\n* week - A period of 7 days.\n* month - A period of 1 calendar month.\n* year - A period of 1 calendar year.\n',
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                included_in_mrr: v.optional(
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      'The discount is included in MRR calculations for your site. This attribute is only applicable when `duration_type`\nis `one_time`\nand when the [feature is enabled](https://www.chargebee.com/docs/reporting.html#dashboards_flexible-mrr-calculation)\nin Chargebee. Also, If the [site-level setting](https://www.chargebee.com/docs/reporting.html#chart_flexible-mrr-calculation)\nis to exclude one-time discounts from MRR calculations, this value is always returned `false`.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                item_price_id: v.optional(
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
                      'The [id of the item price](/docs/api/subscriptions/subscription-object#subscription_items_item_price_id)\nin the subscription to which the discount is to be applied. Relevant only when `apply_on`\n= `specific_item_price`.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                quantity: v.optional(
                  v.pipe(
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
                      'Specifies the number of free units provided for the item, without affecting the total quantity sold\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                start_date: v.optional(
                  v.pipe(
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
                            v.metadata({ type: 'integer' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      'Specifies the start date for the discount. The period of the discount, as specified by the `start_date` and `end_date` determines the [ramp(s)](/docs/api/quoted_ramps) it will be part of.  \n**Note**\n\nThe parameter applies only when Chargebee CPQ is enabled. To request access, contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support).\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                end_date: v.optional(
                  v.pipe(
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
                            v.metadata({ type: 'integer' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      'Specifies the end date for the discount. The period of the discount, as specified by the `start_date` and `end_date` determines the [ramp(s)](/docs/api/quoted_ramps) it will be part of.  \n**Note**\n\nThe parameter applies only when Chargebee CPQ is enabled. To request access, contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support).\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
              }),
              v.description('Parameters for discounts\n'),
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
                    v.description('The lowest value in the quantity tier.\n'),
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
                    v.description('The highest value in the quantity tier.\n'),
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
                      'The overridden price of the tier. The value depends on the [type of currency](/docs/api/quotes)\n.\n',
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
                      'The decimal representation of the lowest value of quantity in this tier. This is zero for the lowest tier. For all other tiers, it is the same as `ending_unit_in_decimal`\nof the next lower tier. Returned only when the pricing_model is `tiered`\n, `volume`\nor `stairstep`\nand [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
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
                      'The decimal representation of the highest value of quantity in this tier. This attribute is not applicable for the highest tier. For all other tiers, it must be equal to the `starting_unit_in_decimal`\nof the next higher tier. Returned only when the pricing_model is `tiered`\n, `volume`\nor `stairstep`\nand [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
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
                      'The decimal representation of the per-unit price for the tier when the `pricing_model`\nis `tiered`\nor `volume`.\nWhen the `pricing_model`\nis `stairstep`\n, it is the decimal representation of the total price for the item. The value is in major units of the currency. Returned when the plan is quantity-based and [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                  pricing_type: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.picklist(['per_unit', 'flat_fee', 'package']),
                          v.description(
                            'Pricing type for the tier.\n\n* package - Indicates that the tier pricing is based on a package of units. Customers are charged for each block or package of units. For example, if the package size is 100 units and the cost per block is $20 consuming 400 units will result in a charge of $80 (4 × $20).\n* flat_fee -\n  Indicates that the tier pricing is a flat fee, applied to the entire tier regardless of the number of units consumed. For the **stairstep**\n  pricing model, `pricing_type`\n  will be set to `flat_fee`\n  by default. For example, if the flat fee for a tier is $100, the customer pays $100 whether they consume 1 unit or the maximum number of units within that tier.\n* per_unit - Indicates that the tier pricing is based on individual units. Customers are charged a fixed price per unit. For example, if the price per unit is $2 and the customer consumes 150 units, they will be charged $300 (150 × $2).\n',
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                  package_size: v.pipe(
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
                      'Package size for the tier when pricing type is `package`.\nSpecify the number of units that make up one package. For example, if 1000 API hits are grouped into a single package, set the package size to 1000.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                  ramp_tier_id: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(105)),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      'The index or identifier of the [ramp](/docs/api/quoted_ramps) to which this tier information belongs. This must be a value from the `subscription_items[ramp_tier_id][i]`. Since an item price can be part of multiple subscriptions ramps, this group ID specifies the ramp to which this tier information belongs.\n\nRequired whenever `item_tiers` is passed for Chargebee CPQ, even if the subscription has no ramps. Tier rows with the same `item_price_id` and `ramp_tier_id` form one set of tier prices.  \n**Note**\n\nThe parameter applies only when Chargebee CPQ is enabled. To request access, contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support).\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                }),
              ),
              v.description('Parameters for item_tiers\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          coupons: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(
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
                      'The [ID](/docs/api/coupons/coupon-object#id) of the coupon to be applied. [Coupon codes](/docs/api/coupon_codes) are not supported.  \n**Note**\n\nThe parameter applies only when Chargebee CPQ is enabled. To request access, contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support).\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                  start_date: v.pipe(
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
                            v.metadata({ type: 'integer' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      'Specifies the start date for the coupon. The period of the coupon, as specified by the `start_date` and `end_date` determines the [ramp(s)](/docs/api/quoted_ramps) it will be part of.  \n**Note**\n\nThe parameter applies only when Chargebee CPQ is enabled. To request access, contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support).\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                  end_date: v.pipe(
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
                            v.metadata({ type: 'integer' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      'Specifies the end date for the coupon. The period of the coupon, as specified by the `start_date` and `end_date` determines the [ramp(s)](/docs/api/quoted_ramps) it will be part of.  \n**Note**\n\nThe parameter applies only when Chargebee CPQ is enabled. To request access, contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support).\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                }),
              ),
              v.description(''),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          entitlement_overrides: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  feature_id: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(50)),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      'The `id` of the `feature` for which the entitlement override is being set.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                  entity_id: v.pipe(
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
                      'The `id` of the entity on the quote (for example, a `plan_price`, `addon_price`, or `charge_price` handle from the quote context) whose entitlement is being overridden.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                  entity_type: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.picklist(['plan_price', 'addon_price', 'charge_price']),
                          v.description(
                            'The type of the entity on the quote for which the entitlement override is being set.\n\n* plan_price - Indicates that the entity is an `item_price` with [`item_type`](/docs/api/item_prices/item-price-object#item_type) set to `plan`.\n* charge_price - Indicates that the entity is an `item_price` with [`item_type`](/docs/api/item_prices/item-price-object#item_type) set to `charge`.\n* addon_price - Indicates that the entity is an `item_price` with [`item_type`](/docs/api/item_prices/item-price-object#item_type) set to `addon`.\n',
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                  value: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(50)),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      'The level of entitlement that the item has towards the feature. The possible values depend on the value of `feature.type`\n:\n\n* When `feature.type` is `custom`: The value can be any one of `levels[].value`.\n\n* When `feature.type` is `switch`: This value is `true` when the feature is available; it is `false` when the feature is unavailable.\n\n* When `feature.type` is `quantity`:\n\n* When `levels[].is_unlimited` is not `true`: The value can be any one of `levels[].value`.\n\n* When `levels[].is_unlimited` is `true`: The value can also be any one of `levels[].value` or it can be `unlimited` (case-insensitive), indicating unlimited entitlement.\n\n* When `feature.type` is `range`:\n\n* When `levels[].is_unlimited` is not `true`: The value can be any whole number between `levels[0].value` and `levels[1].value` (inclusive).\n\n* When `levels[].is_unlimited` is `true`: The value can be any whole number equal to or greater than `levels[0].value` or it can be `unlimited` (case-insensitive), indicating unlimited entitlement.\n\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                  is_enabled: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      'Specifies whether the entitlement for the feature is enabled (`true`) or disabled (`false`) for the entity on the quote.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                  start_date: v.pipe(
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
                            v.metadata({ type: 'integer' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      'Start date (UTC timestamp) of the entitlement override for the item on the quote. Used with `end_date` for ramp-scoped entitlements.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                  end_date: v.pipe(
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
                            v.metadata({ type: 'integer' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                          ),
                          v.metadata({ examples: [null], deprecated: false }),
                        ),
                      ),
                    ),
                    v.description(
                      'End date (UTC timestamp) of the entitlement override for the item on the quote. Used with `start_date` for ramp-scoped entitlements.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                }),
              ),
              v.description(
                'The set of entitlement overrides to apply on this quote. Each entry targets a feature for an entity on the quote. Overrides are always upserted.\n',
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
  .get(
    '/customers/:customer-id/customer_entitlements',
    describeRoute({
      tags: ['customers'],
      summary: 'List customer entitlements',
      description:
        '**Tip**\n\nTo retrieve subscription entitlements for a specific subscription, use the [List subscription entitlements API](/docs/api/subscription_entitlements/list-subscription-entitlements).\n\nReturns a list of `customer_entitlement` objects for the specified customer. The entitlements returned are for *active* subscriptions only. Specifically, these are subscriptions with a [status](/docs/api/subscriptions/subscription-object#status) of `active` or `non_renewing`.  \nPagination  \n[Pagination](/docs/api/list-ops#pagination) works differently for this endpoint than other List endpoints in the Billing API. In other list endpoints, the `limit` parameter sets the limit on the total number of objects returned in the response. However, in this endpoint, the `limit` parameter defines the number of features for which the `customer_entitlement` objects are returned. For example, if `limit` = n, then all `customer_entitlement` objects for up to n features are returned.\n\nLet\'s look at an example:\n\n#### Features {#pagination-content}\n\nConsider the following three features defined in Chargebee for a project management software:\n\n* User Licenses\n* Support Level\n* Xero Integration\n\nThe `feature` objects are listed below:\n\n##### Feature 1\n\n```js\n\n{\n    "feature": {\n        "id": "user-licenses",\n        "name": "User Licenses",\n        "description": "Maximum number of user licenses allowed.",\n        "status": "active",\n        "type": "quantity",\n        "unit": "licence",\n        "levels": [\n            {\n                "name": "3 licences",\n                "value": "3",\n                "is_unlimited": false,\n                "level": 1\n            },\n            {\n                "name": "10 licences",\n                "value": "10",\n                "is_unlimited": false,\n                "level": 2\n            },\n            {\n                "name": "25 licences",\n                "value": "25",\n                "is_unlimited": false,\n                "level": 3\n            },\n            {\n                "name": "Unlimited licence",\n                "value": "Unlimited",\n                "is_unlimited": true,\n                "level": 4\n            }\n        ],\n        "object": "feature"\n    }\n}\n\n```\n\n##### Feature 2\n\n```js\n\n{\n    "feature": {\n        "id": "support-level",\n        "name": "Support Level",\n        "description": "Level of support offered.",\n        "status": "active",\n        "type": "custom",\n        "levels": [\n            {\n                "name": "Email",\n                "value": "Email",\n                "is_unlimited": false,\n                "level": 1\n            },\n            {\n                "name": "Chat",\n                "value": "Chat",\n                "is_unlimited": false,\n                "level": 2\n            },\n            {\n                "name": "Calls",\n                "value": "Calls",\n                "is_unlimited": false,\n                "level": 3\n            }\n        ],\n        "object": "feature"\n    }\n}\n\n```\n\n##### Feature 3\n\n```js\n\n{\n    "feature": {\n        "id": "xero-integration",\n        "name": "Xero Integration",\n        "description": "Integrate your Chargebee site with Xero",\n        "status": "active",\n        "type": "switch",\n        "object": "feature"\n    }\n}\n\n```\n\n##### Subscriptions\n\nNow consider that a customer `c1` has two subscriptions: `s1` and `s2`.\n\n##### Subscription entitlements\n\nConsider the following subscription entitlements for `s1` and `s2`:  \n\n| Subscription id |    Feature Name    | Entitlement Value |\n|-----------------|--------------------|-------------------|\n| `s1`            | `User Licenses`    | `3`               |\n| `s1`            | `Support Level`    | `Email`           |\n| `s2`            | `User Licenses`    | `10`              |\n| `s2`            | `Support Level`    | `Chat`            |\n| `s2`            | `Xero Integration` | `true`            |\n\n##### API responses\n\nAPI calls to this endpoint work as follows:\n\n###### First call\n\nConsider the first call with `limit` set to `2`.\n\n```js\n\nGET /api/v2/customers/c1/customer_entitlements?limit=2\n\n```\n\n###### Response\n\n```js\n\n{\n    "list": [\n        {\n            "customer_entitlement": {\n                "customer_id": "c1",\n                "subscription_id": "s1",\n                "feature_id": "user-licenses",\n                "value": "3",\n                "name": "3 licences",\n                "is_enabled": true,\n                "object": "customer_entitlement"\n            }\n        },\n        {\n            "customer_entitlement": {\n                "customer_id": "c1",\n                "subscription_id": "s2",\n                "feature_id": "xero-integration",\n                "value": "true",\n                "name": "Available",\n                "is_enabled": true,\n                "object": "customer_entitlement"\n            }\n        },\n        {\n            "customer_entitlement": {\n                "customer_id": "c1",\n                "subscription_id": "s2",\n                "feature_id": "user-licenses",\n                "value": "10",\n                "name": "10 licences",\n                "is_enabled": true,\n                "object": "customer_entitlement"\n            }\n        }\n    ],\n    "next_offset": "2"\n}\n\n```\n\nSince `limit` = `2`, the API returns the `customer_entitlement` for two features: **User Licenses** and **Xero Integration**. Three objects are returned, corresponding to rows 1, 3, and 5 in the table above.\n\n###### Second call\n\nWe now retrieve the next page of the list in the second call by setting `offset` to the value of `next_offset` obtained from the previous response.\n\n```js\n\n    GET /api/v2/customers/c1/customer_entitlements?limit=2&offset=2\n\n```\n\n###### Response\n\n```js\n\n{\n    "list": [\n        {\n            "customer_entitlement": {\n                "customer_id": "c1",\n                "subscription_id": "s1",\n                "feature_id": "support-level",\n                "value": "Email",\n                "name": "Email",\n                "is_enabled": true,\n                "object": "customer_entitlement"\n            }\n        },\n        {\n            "customer_entitlement": {\n                "customer_id": "c1",\n                "subscription_id": "s2",\n                "feature_id": "support-level",\n                "value": "Chat",\n                "name": "Chat",\n                "is_enabled": true,\n                "object": "customer_entitlement"\n            }\n        }\n    ]\n}\n\n```\n\nAlthough `limit` = `2`, the `customer_entitlement` objects for only one more feature, namely, Support Level are returned because the remaining were covered in the previous page. No more `customer_entitlement` objects remain for the customer, as indicated by the absence of the `next_offset` attribute in the response. The returned objects in this last call correspond to rows 2 and 4 in the table above.\n',
      operationId: 'list_customer_entitlements',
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
                            customer_entitlement: v.pipe(
                              CustomerEntitlementSchema,
                              v.description('Resource object representing customer_entitlement'),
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
    validator('param', v.object({ 'customer-id': v.string() })),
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
        consolidate_entitlements: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({ examples: [null], deprecated: false }),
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
    '/customers/:customer-id/payment_vouchers',
    describeRoute({
      tags: ['customers'],
      summary: 'List vouchers for a customer',
      description: 'Retrieves vouchers for a customer in reverse chronological order.\n',
      operationId: 'list_vouchers_for_a_customer',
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
                            payment_voucher: v.pipe(
                              PaymentVoucherSchema,
                              v.description('Resource object representing payment_voucher'),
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
    validator('param', v.object({ 'customer-id': v.string() })),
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
                  v.picklist(['active', 'consumed', 'expired', 'failure']),
                  v.description(
                    '* `active` - Active and ready to be consumed\n* `consumed` - Consumed for a transaction and cannot be used again\n* `expired` - Expired before consumed and cannot be used again\n* `failure` - Failed to create the voucher due to gateway rejection',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                is_not: v.pipe(
                  v.picklist(['active', 'consumed', 'expired', 'failure']),
                  v.description(
                    '* `active` - Active and ready to be consumed\n* `consumed` - Consumed for a transaction and cannot be used again\n* `expired` - Expired before consumed and cannot be used again\n* `failure` - Failed to create the voucher due to gateway rejection',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                in: v.pipe(
                  v.picklist(['active', 'consumed', 'expired', 'failure']),
                  v.description(
                    '* `active` - Active and ready to be consumed\n* `consumed` - Consumed for a transaction and cannot be used again\n* `expired` - Expired before consumed and cannot be used again\n* `failure` - Failed to create the voucher due to gateway rejection',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                not_in: v.pipe(
                  v.picklist(['active', 'consumed', 'expired', 'failure']),
                  v.description(
                    '* `active` - Active and ready to be consumed\n* `consumed` - Consumed for a transaction and cannot be used again\n* `expired` - Expired before consumed and cannot be used again\n* `failure` - Failed to create the voucher due to gateway rejection',
                  ),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['active, consumed, expired'], deprecated: false }),
          ),
        ),
        sort_by: v.optional(
          v.pipe(
            v.partial(
              v.looseObject({
                asc: v.pipe(v.picklist(['date', 'updated_at']), v.metadata({ examples: [null] })),
                desc: v.pipe(v.picklist(['date', 'updated_at']), v.metadata({ examples: [null] })),
              }),
            ),
            v.metadata({ examples: [null] }),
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
