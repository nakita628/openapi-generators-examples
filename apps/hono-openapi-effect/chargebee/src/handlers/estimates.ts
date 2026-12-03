import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
} from '../components'

export const estimatesHandler = new Hono()
  .post(
    '/estimates/create_subscription_for_items',
    describeRoute({
      tags: ['estimates'],
      summary: 'Estimate for creating a customer and subscription',
      description:
        'Generates an estimate for creating a subscription when the customer does not exist in Chargebee. This estimate API can be called when the customer has not yet signed up and you want to preview how a new subscription would look like for them.  \n**Note:**\nEstimate operations do not make any changes in Chargebee; hence this API does not create an actual `customer`\nor `subscription`\nrecord.\n\nThe response contains one or more of the following objects:\n\n* `subscription_estimate`: The subscription details like the status of the subscription (such as `in_trial` or `active`), next billing date, and so on.\n* `invoice_estimate`:The details of the immediate invoice, if there is one. If the subscription is created in `trial`/`future` states, `invoice_estimate` is unavailable as no immediate invoice is generated.\n* `next_invoice_estimate`:This is returned when an immediate invoice is not generated. It contains the details of the invoice that will be generated on the next billing date of the subscription.\n* `unbilled_charge_estimates`: This contains the details of charges that have not been invoiced. This is returned only if the `invoice_immediately` parameter is set to `false`.\n',
      operationId: 'estimate_for_creating_a_customer_and_subscription',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    estimate: EstimateSchema.annotate({
                      description: 'Resource object representing estimate\n',
                    }),
                  }).annotate({ jsonSchemaExamples: [null] }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_400Schema)) },
          },
        },
        '401': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_401Schema)) },
          },
        },
        '403': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_403Schema)) },
          },
        },
        '404': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_404Schema)) },
          },
        },
        '405': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_405Schema)) },
          },
        },
        '409': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_409Schema)) },
          },
        },
        '422': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_422Schema)) },
          },
        },
        '429': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_429Schema)) },
          },
        },
        '500': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_500Schema)) },
          },
        },
        '503': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_503Schema)) },
          },
        },
      },
      deprecated: false,
      security: [{ BasicAuth: [] }],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chargebee-request-origin-device': Schema.optionalKey(
            Schema.String.annotate({
              description: 'The device from which the customer has made the request',
              jsonSchemaExamples: ['Android'],
            }),
          ),
          'chargebee-request-origin-user': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description:
                'The email address of your customer/user. Use this when the email address has only ASCII characters.',
              jsonSchemaExamples: ['user@example.com'],
            }),
          ),
          'chargebee-request-origin-user-encoded': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description:
                'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
              jsonSchemaExamples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
            }),
          ),
          'chargebee-request-origin-ip': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\-]*[a-fA-F0-9])\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$/,
              ),
            ).annotate({
              description: 'The IP address of the customer where the request originated',
              jsonSchemaExamples: ['192.168.1.2'],
            }),
          ),
          'chargebee-event-actions': Schema.optionalKey(
            Schema.Literal('all-disabled').annotate({
              description: 'skip all actions to be done on the events',
            }),
          ),
          'chargebee-event-email': Schema.optionalKey(
            Schema.Literal('all-disabled').annotate({ description: 'skip only emails' }),
          ),
          'chargebee-event-webhook': Schema.optionalKey(
            Schema.Literal('all-disabled').annotate({ description: ' skip only webhooks' }),
          ),
          'chargebee-business-entity-id': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          billing_cycles: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
              .annotate({
                description:
                  'The number of billing cycles the subscription runs before canceling. If not provided, then the billing cycles [set for the plan-item price](/docs/api/item_prices/item_price-object#billing_cycles)\nis used.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
          ),
          mandatory_items_to_remove: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 100, {
                      expected: 'a string of at most 100 characters',
                    }),
                  ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                ),
              ),
            ).annotate({
              description:
                'Item ids of [mandatorily attached addons](/docs/api/attached_items)\nthat are to be removed from the subscription.\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          terms_to_charge: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
              .annotate({
                description:
                  'The number of subscription billing cycles (including the first one) to [invoice in advance](https://www.chargebee.com/docs/advance-invoices.html)\n.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
          ),
          billing_alignment_mode: Schema.optionalKey(
            Schema.Literals(['immediate', 'delayed']).annotate({
              description:
                'Override the [billing alignment mode](https://www.chargebee.com/docs/calendar-billing.html#alignment-of-billing-date)\nfor Calendar Billing. Only applicable when using Calendar Billing. The default value is that which has been configured for the site.\n\n* immediate - Subscription period will be aligned with the configured billing date immediately, with credits or charges raised accordingly..\n* delayed - Subscription period will be aligned with the configured billing date at the next renewal.\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          coupon_ids: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 100, {
                      expected: 'a string of at most 100 characters',
                    }),
                  ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                ),
              ),
            ).annotate({
              description:
                'List of coupons to be applied to this subscription. You can provide coupon ids or coupon codes.\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          invoice_immediately: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  'If there are charges raised immediately for the subscription, this parameter specifies whether those charges are to be invoiced immediately or added to [unbilled charges](https://www.chargebee.com/docs/unbilled-charges.html).\nThe default value is as per the [site settings](https://www.chargebee.com/docs/unbilled-charges.html#configuration)\n.  \n**Note:**\n`invoice_immediately`\nonly affects charges that are raised at the time of execution of this API call. Any charges scheduled to be raised in the future are not affected by this parameter.\n\n.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
          ),
          invoice_date: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({
                description:
                  'The document date displayed on the invoice PDF. By default, it is the date of creation of the invoice or, when Metered Billing is enabled, it can be the date of closing the invoice. Provide this value to backdate the invoice (set the invoice date to a value in the past). Backdating an invoice is done for reasons such as booking revenue for a previous date or when the non-recurring charge is effective as of a past date.\n`taxes`\nand\n`line_item_taxes`\nare computed based on the tax configuration as of this date. The date should not be more than one calendar month into the past. For example, if today is 13th January, then you cannot pass a value that is earlier than 13th December.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
          ),
          client_profile_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                "Indicates the Client profile id for the customer. This is applicable only if you use [Chargebee's AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html)\nintegration.\n",
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          subscription: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 50, {
                    expected: 'a string of at most 50 characters',
                  }),
                ).annotate({
                  description:
                    'A unique and immutable identifier for the subscription. If not provided, it is autogenerated.\n',
                  jsonSchemaExamples: [null],
                  jsonSchemaDeprecated: false,
                }),
              ),
              trial_end: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt())
                  .annotate({
                    description:
                      'End of the trial period for the subscription. This overrides the trial period set for the plan-item. The value must be later than `start_date`.\nSet it to `0`\nto have no trial period.\n',
                    jsonSchemaExamples: [null],
                    jsonSchemaDeprecated: false,
                  }),
              ),
              start_date: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt())
                  .annotate({
                    description:
                      'The date/time at which the subscription is to start. If not provided, the subscription starts immediately. You can provide a value in the past as well. This is called backdating the subscription creation and is done when the subscription has already been provisioned but its billing has been delayed. Backdating is allowed only when the following prerequisites are met:\n\n* Backdating is enabled for subscription creation operations.\n* The current day of the month does not exceed the limit set in Chargebee for backdating such operations. This day is typically the day of the month by which the accounting for the previous month must be closed.\n* The date is not more than duration X into the past, where X is the billing period of the plan. For example, if the period of the plan in the subscription is 2 months and today is 14th April, `start_date` cannot be earlier than 14th February.\n',
                    jsonSchemaExamples: [null],
                    jsonSchemaDeprecated: false,
                  }),
              ),
              offline_payment_method: Schema.optionalKey(
                Schema.Literals([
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
                ]).annotate({
                  description:
                    'The preferred offline payment method for the subscription.\n\n* uk_automated_bank_transfer - UK Automated Bank Transfer\n* jp_automated_bank_transfer - JP Automated Bank Transfer\n* bank_transfer - Bank Transfer\n* us_automated_bank_transfer - US Automated Bank Transfer\n* boleto - Boleto\n* no_preference - No Preference\n* sepa_credit - SEPA Credit\n* mx_automated_bank_transfer - MX Automated Bank Transfer\n* ach_credit - ACH Credit\n* custom - Custom\n* eu_automated_bank_transfer - EU Automated Bank Transfer\n* cash - Cash\n* check - Check\n',
                  jsonSchemaExamples: [null],
                  jsonSchemaDeprecated: false,
                }),
              ),
              free_period: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
                  .annotate({
                    description:
                      'The period of time by which the first term of the subscription is to be extended free-of-charge. The value must be in multiples of free_period_unit.\n',
                    jsonSchemaExamples: [null],
                    jsonSchemaDeprecated: false,
                  }),
              ),
              free_period_unit: Schema.optionalKey(
                Schema.Literals(['day', 'week', 'month', 'year']).annotate({
                  description:
                    'The unit of time in multiples of which the free_period parameter is expressed. The value must be equal to or lower than the [period_unit](/docs/api/v2/pcv-1/plans/create-a-plan#period_unit)\nattribute of the [plan](/docs/api/v2/pcv-1/subscriptions/create-a-subscription#plan_id)\nchosen.\n\n* year - Charge based on year(s)\n* day - Charge based on day(s)\n* month - Charge based on month(s)\n* week - Charge based on week(s)\n',
                  jsonSchemaExamples: [null],
                  jsonSchemaDeprecated: false,
                }),
              ),
              contract_term_billing_cycle_on_renewal: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(
                    Schema.isInt32(),
                    Schema.isGreaterThanOrEqualTo(1),
                    Schema.isLessThanOrEqualTo(100),
                  )
                  .annotate({
                    description:
                      'Number of billing cycles the new contract term should run for, on contract renewal. The default value is the same as `billing_cycles`\nor a custom value depending on the [site configuration](https://www.chargebee.com/docs/contract-terms.html#configuring-contract-terms)\n.\n',
                    jsonSchemaExamples: [null],
                    jsonSchemaDeprecated: false,
                  }),
              ),
              trial_end_action: Schema.optionalKey(
                Schema.Literals([
                  'site_default',
                  'plan_default',
                  'activate_subscription',
                  'cancel_subscription',
                ]).annotate({
                  description:
                    'Applicable only when [End-of-trial Action](https://www.chargebee.com/docs/2.0/trial_periods_hidden.html#how-to-define-the-end-of-trial-actions-for-subscriptions)\nhas been enabled for the site. Whenever the subscription has a trial period, this attribute (parameter) is returned (required) and specifies the operation to be carried out for the subscription once the trial ends.\n\n* activate_subscription - The subscription activates and charges are raised for non-metered items.\n* cancel_subscription - The subscription cancels.\n* plan_default -\n  The action [configured for the site](https://www.chargebee.com/docs/2.0/trial_periods_hidden.html#how-to-define-the-end-of-trial-actions-for-subscriptions)\n  at the time when the trial ends, takes effect.\n* site_default -\n  This is the default value. The action [configured for the site](https://www.chargebee.com/docs/2.0/trial_periods_hidden.html#how-to-define-the-end-of-trial-actions-for-subscriptions)\n  at the time when the trial ends, takes effect.\n',
                  jsonSchemaExamples: [null],
                  jsonSchemaDeprecated: false,
                }),
              ),
            }).annotate({
              description: 'Parameters for subscription\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          billing_address: Schema.Struct({
            line1: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 150, {
                  expected: 'a string of at most 150 characters',
                }),
              ).annotate({
                description: 'Address line 1\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            line2: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 150, {
                  expected: 'a string of at most 150 characters',
                }),
              ).annotate({
                description: 'Address line 2\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            line3: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 150, {
                  expected: 'a string of at most 150 characters',
                }),
              ).annotate({
                description: 'Address line 3\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            city: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description: 'The name of the city.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            state_code: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description:
                  'The [ISO 3166-2 state/province code](https://www.iso.org/obp/ui/#search/code)\nwithout the country prefix. Currently supported for USA, Canada and India. For instance, for Arizona (USA), set `state_code`\nas `AZ`\n(not `US-AZ`\n). For Tamil Nadu (India), set as `TN`\n(not `IN-TN`\n). For British Columbia (Canada), set as `BC`\n(not `CA-BC`\n).\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            zip: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 20, {
                  expected: 'a string of at most 20 characters',
                }),
              ).annotate({
                description:
                  'Zip or postal code. The number of characters is validated according to the rules [specified here](https://chromium-i18n.appspot.com/ssl-address)\n.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            country: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description:
                  'The billing address country of the customer. Must be one of [ISO 3166 alpha-2 country code](https://www.iso.org/iso-3166-country-codes.html)\n.\n\n**Note**:\nIf you enter an invalid country code, the system will return an error.  \n**Brexit**\n\nIf you have enabled [EU VAT](https://www.chargebee.com/docs/eu-vat.html) in 2021 or later, or have [manually enable](https://www.chargebee.com/docs/brexit.html#what-needs-to-be-done-in-chargebee) the Brexit configuration, then `XI` (the code for **United Kingdom - Northern Ireland**) is available as an option.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            validation_status: Schema.Literals([
              'not_validated',
              'valid',
              'partially_valid',
              'invalid',
            ])
              .pipe(Schema.withDecodingDefaultType(Effect.succeed('not_validated')))
              .annotate({
                description:
                  'The address verification status.\n\n* valid - Address was validated successfully.\n* partially_valid - The address is valid for taxability but has not been validated for shipping.\n* invalid - Address is invalid.\n* not_validated - Address is not yet validated.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
          }).annotate({
            description: 'Parameters for billing_address\n',
            jsonSchemaExamples: [null],
            jsonSchemaDeprecated: false,
          }),
          shipping_address: Schema.Struct({
            line1: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 150, {
                  expected: 'a string of at most 150 characters',
                }),
              ).annotate({
                description: 'Address line 1\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            line2: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 150, {
                  expected: 'a string of at most 150 characters',
                }),
              ).annotate({
                description: 'Address line 2\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            line3: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 150, {
                  expected: 'a string of at most 150 characters',
                }),
              ).annotate({
                description: 'Address line 3\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            city: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description: 'The name of the city.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            state_code: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description:
                  'The [ISO 3166-2 state/province code](https://www.iso.org/obp/ui/#search/code)\nwithout the country prefix. Currently supported for USA, Canada and India. For instance, for Arizona (USA), set `state_code`\nas `AZ`\n(not `US-AZ`\n). For Tamil Nadu (India), set as `TN`\n(not `IN-TN`\n). For British Columbia (Canada), set as `BC`\n(not `CA-BC`\n).\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            zip: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 20, {
                  expected: 'a string of at most 20 characters',
                }),
              ).annotate({
                description:
                  'Zip or postal code. The number of characters is validated according to the rules [specified here](https://chromium-i18n.appspot.com/ssl-address)\n.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            country: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description:
                  'The billing address country of the customer. Must be one of [ISO 3166 alpha-2 country code](https://www.iso.org/iso-3166-country-codes.html)\n.\n\n**Note**:\nIf you enter an invalid country code, the system will return an error.  \n**Brexit**\n\nIf you have enabled [EU VAT](https://www.chargebee.com/docs/eu-vat.html) in 2021 or later, or have [manually enable](https://www.chargebee.com/docs/brexit.html#what-needs-to-be-done-in-chargebee) the Brexit configuration, then `XI` (the code for **United Kingdom - Northern Ireland**) is available as an option.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            validation_status: Schema.Literals([
              'not_validated',
              'valid',
              'partially_valid',
              'invalid',
            ])
              .pipe(Schema.withDecodingDefaultType(Effect.succeed('not_validated')))
              .annotate({
                description:
                  'The address verification status.\n\n* partially_valid - The address is valid for taxability but has not been validated for shipping.\n* invalid - Address is invalid.\n* not_validated - Address is not yet validated.\n* valid - Address was validated successfully.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
          }).annotate({
            description: 'Parameters for shipping_address\n',
            jsonSchemaExamples: [null],
            jsonSchemaDeprecated: false,
          }),
          customer: Schema.Struct({
            vat_number: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 20, {
                  expected: 'a string of at most 20 characters',
                }),
              ).annotate({
                description:
                  'VAT number of this customer. If not provided then taxes are not calculated for the estimate. Applicable only when taxes are configured for the EU or UK region. VAT validation is not done for this.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            vat_number_prefix: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 10, {
                  expected: 'a string of at most 10 characters',
                }),
              ).annotate({
                description:
                  "An overridden value for the first two characters of the [full VAT number](https://en.wikipedia.org/wiki/VAT_identification_number).\nOnly applicable specifically for customers with [billing_address](/docs/api/customers/customer-object#billing_address)\n\n`country`\nas `XI`\n(which is **United Kingdom - Northern Ireland**\n).\n\nWhen you have enabled [EU VAT](https://www.chargebee.com/docs/eu-vat.html)\nin 2021 or have [manually enabled](https://www.chargebee.com/docs/brexit.html#what-needs-to-be-done-in-chargebee)\nthe Brexit configuration, you have the option of setting [billing_address](/docs/api/customers/customer-object#billing_address)\n\n`country`\nas `XI`.\nThat's the code for **United Kingdom - Northern Ireland** .\nThe first two characters of the VAT number in such a case is\n`XI`\nby default. However, if the VAT number was registered in UK, the value should be `GB`.\nSet\n`vat_number_prefix`\nto `GB`\nfor such cases.\n",
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            registered_for_gst: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              )
                .pipe(
                  Schema.decodeTo(
                    Schema.Boolean,
                    SchemaTransformation.transform({
                      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                      encode: (output) => (output ? 'true' : 'false'),
                    }),
                  ),
                )
                .annotate({
                  description:
                    'Confirms that a customer is registered under GST. If set to `true`\nthen the [Reverse Charge Mechanism](https://www.chargebee.com/docs/australian-gst.html#reverse-charge-mechanism)\nis applicable. This field is applicable only when Australian GST is configured for your site.\n',
                  jsonSchemaExamples: [null],
                  jsonSchemaDeprecated: false,
                }),
            ),
            taxability: Schema.Literals(['taxable', 'exempt', 'zero_rated'])
              .pipe(Schema.withDecodingDefaultType(Effect.succeed('taxable')))
              .annotate({
                description:
                  "Specifies if the customer is liable for tax\n\n* exempt -\n  * Customer is exempted from tax. When using Chargebee's native [Taxes](https://www.chargebee.com/docs/tax.html) feature or when using the [TaxJar integration](https://www.chargebee.com/docs/taxjar.html), no other action is needed.\n  * However, when using our [Avalara integration](https://www.chargebee.com/docs/avalara.html), optionally, specify `entity_code` or `exempt_number` attributes if you use Chargebee's [AvaTax for Sales](https://www.chargebee.com/docs/avalara.html#configuring-tax-exemption) or specify `exemption_details` attribute if you use [Chargebee's AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html) integration. Tax may still be applied by Avalara for certain values of `entity_code`/`exempt_number`/`exemption_details` based on the state/region/province of the taxable address.\n* zero_rated - This option is available only when zero-rated customer taxability is enabled for the site and the site uses [Chargebee Taxes](https://www.chargebee.com/docs/tax.html); third-party tax providers and integrations are not supported. Otherwise taxable line items for the customer are taxed at 0%. These line items have `is_taxed` set to `true`, the tax rate and tax amount set to `0`, and `tax_exempt_reason` set to `zero_rated`. Unlike `exempt`, this option follows the taxable tax path at a zero rate.\n* taxable -\n  Computes tax for the customer based on the [site configuration](https://www.chargebee.com/docs/tax.html).\n  In some cases, depending on the region, shipping_address is needed. If not provided, then billing_address is used to compute tax. If that's not available either, the tax is taken as zero.\n",
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            entity_code: Schema.optionalKey(
              Schema.Literals([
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
              ]).annotate({
                description:
                  "The exemption category of the customer, for USA and Canada. Applicable if you use Chargebee's [AvaTax for Sales integration](https://www.chargebee.com/docs/avalara.html#configuring-tax-exemption)\n.\n\n* med2 - US Medical Device Excise Tax with taxable sales tax\n* med1 - US Medical Device Excise Tax with exempt sales tax\n* b - State government\n* c - Tribe/Status Indian/Indian Band\n* a - Federal government\n* f - Religious organization\n* g - Resale\n* d - Foreign diplomat\n* e - Charitable or benevolent organization\n* j - Direct pay permit\n* k - Direct mail\n* h - Commercial agricultural production\n* i - Industrial production/manufacturer\n* n - Local government\n* l - Other or custom\n* m - Educational organization\n* r - Non-resident\n* p - Commercial aquaculture\n* q - Commercial Fishery\n",
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            exempt_number: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ).annotate({
                description:
                  "Any string value that will cause the sale to be exempted. Use this if your finance team manually verifies and tracks exemption certificates. Applicable if you use Chargebee's [AvaTax for Sales integration](https://www.chargebee.com/docs/avalara.html#configuring-tax-exemption)\n.\n",
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            exemption_details: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.Unknown.annotate({ jsonSchemaExamples: [null] })),
                ),
              ).annotate({
                description:
                  "Indicates the exemption information. You can customize customer exemption based on specific Location, Tax level (Federal, State, County and Local), Category of Tax or specific Tax Name. This is applicable only if you use [Chargebee's AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html)\nintegration.\nTo know more about what values you need to provide, refer to this [Avalara's API document](https://developer.avalara.com/communications/dev-guide_rest_v2/customizing-transactions/sample-transactions/exemption/)\n.\n",
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            customer_type: Schema.optionalKey(
              Schema.Literals(['residential', 'business', 'senior_citizen', 'industrial']).annotate(
                {
                  description:
                    "Indicates the type of the customer. This is applicable only if you use [Chargebee's AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html)\nintegration.\n\n* business - When the purchase is made at a place of business\n* residential - When the purchase is made by a customer for home use\n* industrial - When the purchase is made by an industrial business\n* senior_citizen - When the purchase is made by a customer who meets the jurisdiction requirements to be considered a senior citizen and qualifies for senior citizen tax breaks\n",
                  jsonSchemaExamples: [null],
                  jsonSchemaDeprecated: false,
                },
              ),
            ),
          }).annotate({
            description: 'Parameters for customer\n',
            jsonSchemaExamples: [null],
            jsonSchemaDeprecated: false,
          }),
          contract_term: Schema.Struct({
            action_at_term_end: Schema.optionalKey(
              Schema.Literals(['renew', 'evergreen', 'cancel']).annotate({
                description:
                  'Action to be taken when the contract term completes.\n\n* evergreen - Contract term completes and the subscription renews.\n* renew -\n  * Contract term completes and a new contract term is started for the number of billing cycles specified in [`contract_billing_cycle_on_renewal`](/docs/api/v2/pcv-1/subscriptions/create-subscription-for-customer#contract_term_billing_cycle_on_renewal).\n  * The `action_at_term_end` for the new contract term is set to `renew`.\n* cancel - Contract term completes and subscription is canceled.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            cancellation_cutoff_period: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
              .annotate({
                description:
                  'The number of days before [`contract_end`](/docs/api/contract_terms/contract_term-object#contract_end)\n, during which the customer is barred from canceling the contract term. The customer is allowed to cancel the contract term via the Self-Serve Portal only before this period. This allows you to have sufficient time for processing the contract term closure.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
          }).annotate({
            description: 'Parameters for contract_term\n',
            jsonSchemaExamples: [null],
            jsonSchemaDeprecated: false,
          }),
          subscription_items: Schema.optionalKey(
            Schema.Struct({
              item_price_id: Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 100, {
                        expected: 'a string of at most 100 characters',
                      }),
                    ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description: 'The unique identifier of the item price.\n',
                jsonSchemaExamples: [null],
              }),
              quantity: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
                        .annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                    ),
                  ),
                ).annotate({
                  description: 'The quantity of the item purchased\n',
                  jsonSchemaExamples: [null],
                }),
              ),
              quantity_in_decimal: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 33, {
                          expected: 'a string of at most 33 characters',
                        }),
                      ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                    ),
                  ),
                ).annotate({
                  description:
                    'The decimal representation of the quantity of the item purchased. Can be provided for quantity-based item prices and only when [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
                  jsonSchemaExamples: [null],
                }),
              ),
              unit_price: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.BigIntFromString.check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                        Schema.isGreaterThanOrEqualToBigInt(0n),
                      ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                    ),
                  ),
                ).annotate({
                  description:
                    "The price/per unit price of the item. When not provided, [the value set](/docs/api/item_prices/item-price-object)\nfor the item price is used. This is only applicable when the `pricing_model`\nof the item price is `flat_fee`\nor `per_unit`.\nAlso, it is only allowed when [price overriding](https://www.chargebee.com/docs/price-override.html)\nis enabled for the site. The value depends on the type of currency. If `changes_scheduled_at`\nis in the past and a `unit_price`\nis not passed, then the item price's current unit price is considered even if the item price did not exist on the date as of when the change is scheduled.\n",
                  jsonSchemaExamples: [null],
                }),
              ),
              unit_price_in_decimal: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 39, {
                          expected: 'a string of at most 39 characters',
                        }),
                      ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                    ),
                  ),
                ).annotate({
                  description:
                    'When [price overriding](https://www.chargebee.com/docs/2.0/price-override.html)\nis enabled for the site, the price or per-unit price of the item can be set here. The [value set for the item price](/docs/api/item_prices/item_price-object#price)\nis used by default. Provide the value as a decimal string in major units of the currency. Can be provided only when [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
                  jsonSchemaExamples: [null],
                }),
              ),
              billing_cycles: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
                        .annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                    ),
                  ),
                ).annotate({
                  description:
                    'For the plan-item price:\nthe value determines the number of billing cycles the subscription runs before canceling automatically. If not provided, then [the value set](/docs/api/item_prices/item-price-object)\nfor the plan-item price is used.\n\nFor addon-item prices:\nIf [addon billing cycles](https://www.chargebee.com/docs/2.0/addons-billingcycle.html)\nare enabled then this is the number of subscription billing cycles for which the addon is included. If not provided, then [the value set under attached addons](/docs/api/attached_items/attached-item-object)\nis used. Further, if that value is not provided, then [the value set for the addon-item price](/docs/api/item_prices/item-price-object)\nis used.\n',
                  jsonSchemaExamples: [null],
                }),
              ),
              trial_end: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt())
                        .annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                    ),
                  ),
                ).annotate({
                  description:
                    'The date/time when the trial period of the item ends. Applies to plan-items and--when [enabled](https://www.chargebee.com/docs/2.0/addons-trial.html)\n--addon-items as well.\n',
                  jsonSchemaExamples: [null],
                }),
              ),
              service_period_days: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(
                          Schema.isInt32(),
                          Schema.isGreaterThanOrEqualTo(1),
                          Schema.isLessThanOrEqualTo(4000),
                        )
                        .annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                    ),
                  ),
                ).annotate({
                  description: 'The service period of the item in days from the day of charge.\n',
                  jsonSchemaExamples: [null],
                }),
              ),
              charge_on_event: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.Literals([
                        'subscription_creation',
                        'subscription_trial_start',
                        'plan_activation',
                        'subscription_activation',
                        'contract_termination',
                      ]).annotate({
                        description:
                          'When `charge_on_option`\noption is set to `on_event`\n, this parameter specifies the event at which the charge-item is applied to the subscription. This parameter only applies to charge-items.\n\n* contract_termination -\n  when a contract term is [terminated](/docs/api/subscriptions/cancel-subscription-for-items#contract_term_cancel_option)\n  .\n* subscription_trial_start - the time when the trial period of the subscription begins.\n* plan_activation - same as subscription activation, but also includes the case when the plan-item of the subscription is changed.\n* subscription_activation -\n  the moment a subscription enters an `active`\n  or `non-renewing`\n  state. Also includes reactivations of canceled subscriptions.\n* subscription_creation - the time of creation of the subscription.\n',
                        jsonSchemaExamples: [null],
                        jsonSchemaDeprecated: false,
                      }),
                    ),
                  ),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              charge_once: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                    ),
                  ),
                ).annotate({
                  description:
                    'Indicates if the charge-item is to be charged only once or each time the `charge_on_event`\noccurs. This parameter only applies to charge-items.\n',
                  jsonSchemaExamples: [null],
                }),
              ),
              description: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 2000, {
                          expected: 'a string of at most 2000 characters',
                        }),
                      ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                    ),
                  ),
                ).annotate({
                  description:
                    "**Limited availability**\n\nSubscription-level item descriptions are available only on sites where this feature is enabled. Please reach out to the Chargebee [support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support) to enable this feature.\n\nA description for this item that applies only to this subscription. When set, it is used on the customer-facing invoice instead of the description configured for the item price, and is returned as `entity_description` on the invoice [line item](/docs/api/invoices/invoice-object#invoice_line_items). When not set, the description configured for the item price is used.  \n**Constraints**\n\n* Maximum 500 characters.\n* Whether a description is shown on the invoice at all continues to be controlled by the item price's [show_description_in_invoices](/docs/api/item_prices#show_description_in_invoices) setting. This parameter determines which description is shown, not whether one is shown.\n",
                  jsonSchemaExamples: [null],
                }),
              ),
              charge_on_option: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.Literals(['immediately', 'on_event']).annotate({
                        description:
                          'Indicates when the charge-item is to be charged. This parameter only applies to charge-items.\n\n* on_event -\n  The item is charged at the occurrence of the event specified as `charge_on_event`\n  .\n* immediately - The item is charged immediately on being added to the subscription.\n',
                        jsonSchemaExamples: [null],
                        jsonSchemaDeprecated: false,
                      }),
                    ),
                  ),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
            }).annotate({
              description: 'Parameters for subscription_items\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          discounts: Schema.Struct({
            apply_on: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.Literals(['invoice_amount', 'specific_item_price']).annotate({
                      description:
                        'The amount on the invoice to which the discount is applied.\n\n* invoice_amount -\n  The discount is applied to the invoice `sub_total`\n  .\n* specific_item_price -\n  The discount is applied to the `invoice.line_item.amount`\n  that corresponds to the item price specified by `item_price_id`\n  .\n',
                      jsonSchemaExamples: [null],
                      jsonSchemaDeprecated: false,
                    }),
                  ),
                ),
              ).annotate({ jsonSchemaExamples: [null] }),
            ),
            duration_type: Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['one_time', 'forever', 'limited_period'])
                    .pipe(Schema.withDecodingDefaultType(Effect.succeed('forever')))
                    .annotate({
                      description:
                        'Specifies the time duration for which this discount is attached to the subscription.\n\n* forever -\n  The discount is attached to the subscription and applied on the invoices till it is [explicitly removed](/docs/api/subscriptions/update-subscription-for-items#discounts_operation_type)\n  .\n* limited_period -\n  The discount is attached to the subscription and applied on the invoices for a limited duration. This duration starts from the point it is applied to an invoice for the first time and expires after a period specified by `period`\n  and `period_unit`\n  .\n* one_time -\n  The discount stays attached to the subscription till it is applied on an invoice **once**.\n  It is removed after that from the subscription.\n',
                      jsonSchemaExamples: [null],
                      jsonSchemaDeprecated: false,
                    }),
                ),
              ),
            ).annotate({ jsonSchemaExamples: [null] }),
            percentage: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(
                      Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    )
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isGreaterThanOrEqualTo(0.01), Schema.isLessThanOrEqualTo(100))
                      .annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description:
                  'The percentage of the original amount that should be deducted from it.\n',
                jsonSchemaExamples: [null],
              }),
            ),
            amount: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.BigIntFromString.check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                      Schema.isGreaterThanOrEqualToBigInt(0n),
                    ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description:
                  'The value of the discount. [The format of this value](/docs/api/currencies)\ndepends on the kind of currency.\n',
                jsonSchemaExamples: [null],
              }),
            ),
            period: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
                      .annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description:
                  'The duration of time for which the discount is attached to the subscription, in `period_units`.\nApplicable only when `duration_type`\nis `limited_period`.\n',
                jsonSchemaExamples: [null],
              }),
            ),
            period_unit: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.Literals(['day', 'week', 'month', 'year']).annotate({
                      description:
                        'The unit of time for `period`.\nApplicable only when `duration_type`\nis `limited_period`.\n\n* day - A period of 24 hours.\n* week - A period of 7 days.\n* month - A period of 1 calendar month.\n* year - A period of 1 calendar year.\n',
                      jsonSchemaExamples: [null],
                      jsonSchemaDeprecated: false,
                    }),
                  ),
                ),
              ).annotate({ jsonSchemaExamples: [null] }),
            ),
            included_in_mrr: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    )
                      .pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      )
                      .annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description:
                  'The discount is included in MRR calculations for your site. This attribute is only applicable when `duration_type`\nis `one_time`\nand when the [feature is enabled](https://www.chargebee.com/docs/reporting.html#dashboards_flexible-mrr-calculation)\nin Chargebee. Also, If the [site-level setting](https://www.chargebee.com/docs/reporting.html#chart_flexible-mrr-calculation)\nis to exclude one-time discounts from MRR calculations, this value is always returned `false`.\n',
                jsonSchemaExamples: [null],
              }),
            ),
            item_price_id: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 100, {
                        expected: 'a string of at most 100 characters',
                      }),
                    ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description:
                  'The [id of the item price](/docs/api/subscriptions/subscription-object#subscription_items_item_price_id)\nin the subscription to which the discount is to be applied. Relevant only when `apply_on`\n= `specific_item_price`.\n',
                jsonSchemaExamples: [null],
              }),
            ),
            quantity: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
                      .annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description:
                  'Specifies the number of free units provided for the item, without affecting the total quantity sold\n',
                jsonSchemaExamples: [null],
              }),
            ),
            description: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 100, {
                        expected: 'a string of at most 100 characters',
                      }),
                    ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({ jsonSchemaExamples: [null] }),
            ),
          }).annotate({
            description: 'Parameters for discounts\n',
            jsonSchemaExamples: [null],
            jsonSchemaDeprecated: false,
          }),
          item_tiers: Schema.Struct({
            item_price_id: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 100, {
                        expected: 'a string of at most 100 characters',
                      }),
                    ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description:
                  'The id of the item price for which the tier price is being overridden.\n',
                jsonSchemaExamples: [null],
              }),
            ),
            starting_unit: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
                      .annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description: 'The lowest value in the quantity tier.\n',
                jsonSchemaExamples: [null],
              }),
            ),
            ending_unit: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32())
                      .annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description: 'The highest value in the quantity tier.\n',
                jsonSchemaExamples: [null],
              }),
            ),
            price: Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                    Schema.isGreaterThanOrEqualToBigInt(0n),
                  )
                    .pipe(Schema.withDecodingDefaultType(Effect.succeed(0n)))
                    .annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                ),
              ),
            ).annotate({
              description:
                'The overridden price of the tier. The value depends on the [type of currency](/docs/api/estimates)\n.\n',
              jsonSchemaExamples: [null],
            }),
            starting_unit_in_decimal: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 33, {
                        expected: 'a string of at most 33 characters',
                      }),
                    ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description:
                  'The decimal representation of the lowest value of quantity in this tier. This is zero for the lowest tier. For all other tiers, it is the same as `ending_unit_in_decimal`\nof the next lower tier. Returned only when the pricing_model is `tiered`\n, `volume`\nor `stairstep`\nand [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
                jsonSchemaExamples: [null],
              }),
            ),
            ending_unit_in_decimal: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 33, {
                        expected: 'a string of at most 33 characters',
                      }),
                    ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description:
                  'The decimal representation of the highest value of quantity in this tier. This attribute is not applicable for the highest tier. For all other tiers, it must be equal to the `starting_unit_in_decimal`\nof the next higher tier. Returned only when the pricing_model is `tiered`\n, `volume`\nor `stairstep`\nand [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
                jsonSchemaExamples: [null],
              }),
            ),
            price_in_decimal: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 39, {
                        expected: 'a string of at most 39 characters',
                      }),
                    ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description:
                  'The decimal representation of the per-unit price for the tier when the `pricing_model`\nis `tiered`\nor `volume`.\nWhen the `pricing_model`\nis `stairstep`\n, it is the decimal representation of the total price for the item. The value is in major units of the currency. Returned when the plan is quantity-based and [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
                jsonSchemaExamples: [null],
              }),
            ),
            pricing_type: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.Literals(['per_unit', 'flat_fee', 'package']).annotate({
                      description:
                        'Pricing type for the tier.\n\n* package - Indicates that the tier pricing is based on a package of units. Customers are charged for each block or package of units. For example, if the package size is 100 units and the cost per block is $20 consuming 400 units will result in a charge of $80 (4 × $20).\n* flat_fee -\n  Indicates that the tier pricing is a flat fee, applied to the entire tier regardless of the number of units consumed. For the **stairstep**\n  pricing model, `pricing_type`\n  will be set to `flat_fee`\n  by default. For example, if the flat fee for a tier is $100, the customer pays $100 whether they consume 1 unit or the maximum number of units within that tier.\n* per_unit - Indicates that the tier pricing is based on individual units. Customers are charged a fixed price per unit. For example, if the price per unit is $2 and the customer consumes 150 units, they will be charged $300 (150 × $2).\n',
                      jsonSchemaExamples: [null],
                      jsonSchemaDeprecated: false,
                    }),
                  ),
                ),
              ).annotate({ jsonSchemaExamples: [null] }),
            ),
            package_size: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
                      .annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description:
                  'Package size for the tier when pricing type is `package`.\nSpecify the number of units that make up one package. For example, if 1000 API hits are grouped into a single package, set the package size to 1000.\n',
                jsonSchemaExamples: [null],
              }),
            ),
          }).annotate({
            description: 'Parameters for item_tiers\n',
            jsonSchemaExamples: [null],
            jsonSchemaDeprecated: false,
          }),
          tax_providers_fields: Schema.optionalKey(
            Schema.Struct({
              provider_name: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 50, {
                          expected: 'a string of at most 50 characters',
                        }),
                      ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                    ),
                  ),
                ).annotate({
                  description: 'Name of the tax provider.\n',
                  jsonSchemaExamples: [null],
                }),
              ),
              field_id: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 50, {
                          expected: 'a string of at most 50 characters',
                        }),
                      ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                    ),
                  ),
                ).annotate({
                  description:
                    'Field id of the attribute which tax vendor has provided while getting onboarded with Chargebee.\n',
                  jsonSchemaExamples: [null],
                }),
              ),
              field_value: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 50, {
                          expected: 'a string of at most 50 characters',
                        }),
                      ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                    ),
                  ),
                ).annotate({
                  description: 'The value of the related tax field\n',
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({
              description: 'Parameters for tax_providers_fields\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/estimates/payment_schedules',
    describeRoute({
      tags: ['estimates'],
      summary: 'Create a payment schedule estimate',
      description:
        'Generates an estimate without creating a payment schedule. This endpoint can be called when you want to preview details of a new payment schedule before actually creating one.\n',
      operationId: 'estimates_for_payment_schedules',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    estimate: EstimateSchema.annotate({
                      description: 'Resource object representing estimate\n',
                    }),
                  }).annotate({ jsonSchemaExamples: [null] }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_400Schema)) },
          },
        },
        '401': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_401Schema)) },
          },
        },
        '403': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_403Schema)) },
          },
        },
        '404': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_404Schema)) },
          },
        },
        '405': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_405Schema)) },
          },
        },
        '409': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_409Schema)) },
          },
        },
        '422': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_422Schema)) },
          },
        },
        '429': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_429Schema)) },
          },
        },
        '500': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_500Schema)) },
          },
        },
        '503': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_503Schema)) },
          },
        },
      },
      deprecated: false,
      security: [{ BasicAuth: [] }],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chargebee-request-origin-device': Schema.optionalKey(
            Schema.String.annotate({
              description: 'The device from which the customer has made the request',
              jsonSchemaExamples: ['Android'],
            }),
          ),
          'chargebee-request-origin-user': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description:
                'The email address of your customer/user. Use this when the email address has only ASCII characters.',
              jsonSchemaExamples: ['user@example.com'],
            }),
          ),
          'chargebee-request-origin-user-encoded': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description:
                'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
              jsonSchemaExamples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
            }),
          ),
          'chargebee-request-origin-ip': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\-]*[a-fA-F0-9])\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$/,
              ),
            ).annotate({
              description: 'The IP address of the customer where the request originated',
              jsonSchemaExamples: ['192.168.1.2'],
            }),
          ),
          'chargebee-event-actions': Schema.optionalKey(
            Schema.Literal('all-disabled').annotate({
              description: 'skip all actions to be done on the events',
            }),
          ),
          'chargebee-event-email': Schema.optionalKey(
            Schema.Literal('all-disabled').annotate({ description: 'skip only emails' }),
          ),
          'chargebee-event-webhook': Schema.optionalKey(
            Schema.Literal('all-disabled').annotate({ description: ' skip only webhooks' }),
          ),
          'chargebee-business-entity-id': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scheme_id: Schema.String.annotate({
            description:
              'The unique identifier for the `payment_schedule_scheme`.\nThis identifier is used to retrieve the payment schedule scheme, which is then applied to calculate the amount and date for the specified number of payment schedules.\n',
            jsonSchemaExamples: [null],
            jsonSchemaDeprecated: false,
          }),
          amount: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            ).annotate({
              description:
                'Defines the payment schedule amount set for an invoice. If this is not provided, the total `invoice.amount_due`\nis used. This value is mandatory in case `invoice_id`\nis not provided.\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          invoice_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Unique identifier of the invoice.\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          payment_schedule_start_date: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({
                description:
                  'The date from which the payment schedule will start. This is applicable only when invoice_id is not provided. If `invoice_id`\nis provided, we will consider `invoice.due_date`\n.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/estimates/create_invoice_for_items',
    describeRoute({
      tags: ['estimates'],
      summary: 'Create invoice for items estimate',
      description:
        'This endpoint creates an invoice estimate for non-recurring items.\n\nYou can optionally override the line item name and description displayed on the invoice for charge-item prices and one-time charges. These overrides are reflected in the returned invoice estimate.\n',
      operationId: 'create_invoice_for_items_estimate',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    estimate: EstimateSchema.annotate({
                      description: 'Resource object representing estimate\n',
                    }),
                  }).annotate({ jsonSchemaExamples: [null] }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_400Schema)) },
          },
        },
        '401': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_401Schema)) },
          },
        },
        '403': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_403Schema)) },
          },
        },
        '404': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_404Schema)) },
          },
        },
        '405': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_405Schema)) },
          },
        },
        '409': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_409Schema)) },
          },
        },
        '422': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_422Schema)) },
          },
        },
        '429': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_429Schema)) },
          },
        },
        '500': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_500Schema)) },
          },
        },
        '503': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_503Schema)) },
          },
        },
      },
      deprecated: false,
      security: [{ BasicAuth: [] }],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chargebee-request-origin-device': Schema.optionalKey(
            Schema.String.annotate({
              description: 'The device from which the customer has made the request',
              jsonSchemaExamples: ['Android'],
            }),
          ),
          'chargebee-request-origin-user': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description:
                'The email address of your customer/user. Use this when the email address has only ASCII characters.',
              jsonSchemaExamples: ['user@example.com'],
            }),
          ),
          'chargebee-request-origin-user-encoded': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description:
                'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
              jsonSchemaExamples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
            }),
          ),
          'chargebee-request-origin-ip': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\-]*[a-fA-F0-9])\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$/,
              ),
            ).annotate({
              description: 'The IP address of the customer where the request originated',
              jsonSchemaExamples: ['192.168.1.2'],
            }),
          ),
          'chargebee-event-actions': Schema.optionalKey(
            Schema.Literal('all-disabled').annotate({
              description: 'skip all actions to be done on the events',
            }),
          ),
          'chargebee-event-email': Schema.optionalKey(
            Schema.Literal('all-disabled').annotate({ description: 'skip only emails' }),
          ),
          'chargebee-event-webhook': Schema.optionalKey(
            Schema.Literal('all-disabled').annotate({ description: ' skip only webhooks' }),
          ),
          'chargebee-business-entity-id': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          currency_code: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 3, {
                expected: 'a string of at most 3 characters',
              }),
            ).annotate({
              description: 'The currency code (ISO 4217 format) of the invoice amount.\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          invoice_note: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2000, {
                expected: 'a string of at most 2000 characters',
              }),
            ).annotate({
              description:
                'A note for this particular invoice. This, and [all other notes](/docs/api/invoices/invoice-object#notes)\nfor the invoice are displayed on the PDF invoice sent to the customer.\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          remove_general_note: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description:
                'Set as `true`\nto remove the [**general note**](https://www.chargebee.com/docs/invoice_notes.html#adding-general-notes)\nfrom this invoice.\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          coupon_ids: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 100, {
                      expected: 'a string of at most 100 characters',
                    }),
                  ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                ),
              ),
            ).annotate({
              description: 'List of Coupons to be added.\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          authorization_transaction_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 40, {
                expected: 'a string of at most 40 characters',
              }),
            ).annotate({
              description: 'Authorization transaction to be captured.\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          payment_source_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 40, {
                expected: 'a string of at most 40 characters',
              }),
            ).annotate({
              description: 'Payment source to be used for this payment.\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          auto_collection: Schema.optionalKey(
            Schema.Literals(['on', 'off']).annotate({
              description:
                'The customer level auto collection will be override if specified.\n\n* on - Whenever an invoice is created, an automatic attempt will be made to charge.\n* off - Whenever an invoice is created as payment due.\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          invoice_date: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({
                description:
                  'The document date displayed on the invoice PDF. By default, it is the date of creation of the invoice or, when Metered Billing is enabled, it can be the date of closing the invoice. Provide this value to backdate the invoice (set the invoice date to a value in the past). Backdating an invoice is done for reasons such as booking revenue for a previous date or when the non-recurring charge is effective as of a past date.\n`taxes`\nand\n`line_item_taxes`\nare computed based on the tax configuration as of this date. The date should not be more than one calendar month into the past. For example, if today is 13th January, then you cannot pass a value that is earlier than 13th December.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
          ),
          invoice: Schema.optionalKey(
            Schema.Struct({
              customer_id: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 50, {
                    expected: 'a string of at most 50 characters',
                  }),
                ).annotate({
                  description:
                    'Identifier of the customer for which this invoice needs to be created.\n',
                  jsonSchemaExamples: [null],
                  jsonSchemaDeprecated: false,
                }),
              ),
              subscription_id: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 50, {
                    expected: 'a string of at most 50 characters',
                  }),
                ).annotate({
                  description:
                    "Identifier of the subscription for which this invoice needs to be created. Should be specified if 'customer_id' is not specified.(not applicable for consolidated invoice)\n",
                  jsonSchemaExamples: [null],
                  jsonSchemaDeprecated: false,
                }),
              ),
              po_number: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 100, {
                    expected: 'a string of at most 100 characters',
                  }),
                ).annotate({
                  description: 'Purchase Order Number for this invoice.\n',
                  jsonSchemaExamples: [null],
                  jsonSchemaDeprecated: false,
                }),
              ),
            }).annotate({
              description: 'Parameters for invoice\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          shipping_address: Schema.Struct({
            first_name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 150, {
                  expected: 'a string of at most 150 characters',
                }),
              ).annotate({
                description: 'The first name of the contact.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            last_name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 150, {
                  expected: 'a string of at most 150 characters',
                }),
              ).annotate({
                description: 'The last name of the contact.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            email: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                Schema.makeFilter((input) => [...input].length <= 70, {
                  expected: 'a string of at most 70 characters',
                }),
              ).annotate({
                description: 'The email address.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            company: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 250, {
                  expected: 'a string of at most 250 characters',
                }),
              ).annotate({
                description: 'The company name.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            phone: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description: 'The phone number.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            line1: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 150, {
                  expected: 'a string of at most 150 characters',
                }),
              ).annotate({
                description: 'Address line 1\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            line2: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 150, {
                  expected: 'a string of at most 150 characters',
                }),
              ).annotate({
                description: 'Address line 2\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            line3: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 150, {
                  expected: 'a string of at most 150 characters',
                }),
              ).annotate({
                description: 'Address line 3\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            city: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description: 'The name of the city.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            state_code: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description:
                  'The [ISO 3166-2 state/province code](https://www.iso.org/obp/ui/#search/code)\nwithout the country prefix. Currently supported for USA, Canada and India. For instance, for Arizona (USA), set `state_code`\nas `AZ`\n(not `US-AZ`\n). For Tamil Nadu (India), set as `TN`\n(not `IN-TN`\n). For British Columbia (Canada), set as `BC`\n(not `CA-BC`\n).\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            state: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description:
                  'The state/province name. Is set by Chargebee automatically for US, Canada and India If `state_code`\nis provided.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            zip: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 20, {
                  expected: 'a string of at most 20 characters',
                }),
              ).annotate({
                description:
                  'Zip or postal code. The number of characters is validated according to the rules [specified here](https://chromium-i18n.appspot.com/ssl-address)\n.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            country: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description:
                  'The billing address country of the customer. Must be one of [ISO 3166 alpha-2 country code](https://www.iso.org/iso-3166-country-codes.html)\n.\n\n**Note**:\nIf you enter an invalid country code, the system will return an error.  \n**Brexit**\n\nIf you have enabled [EU VAT](https://www.chargebee.com/docs/eu-vat.html) in 2021 or later, or have [manually enable](https://www.chargebee.com/docs/brexit.html#what-needs-to-be-done-in-chargebee) the Brexit configuration, then `XI` (the code for **United Kingdom - Northern Ireland**) is available as an option.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            validation_status: Schema.Literals([
              'not_validated',
              'valid',
              'partially_valid',
              'invalid',
            ])
              .pipe(Schema.withDecodingDefaultType(Effect.succeed('not_validated')))
              .annotate({
                description:
                  'The address verification status.\n\n* partially_valid - The address is valid for taxability but has not been validated for shipping.\n* invalid - Address is invalid.\n* not_validated - Address is not yet validated.\n* valid - Address was validated successfully.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
          }).annotate({
            description: 'Parameters for shipping_address\n',
            jsonSchemaExamples: [null],
            jsonSchemaDeprecated: false,
          }),
          billing_address: Schema.Struct({
            line1: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 150, {
                  expected: 'a string of at most 150 characters',
                }),
              ).annotate({
                description: 'Address line 1\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            line2: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 150, {
                  expected: 'a string of at most 150 characters',
                }),
              ).annotate({
                description: 'Address line 2\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            line3: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 150, {
                  expected: 'a string of at most 150 characters',
                }),
              ).annotate({
                description: 'Address line 3\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            city: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description: 'The name of the city.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            state_code: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description:
                  'The [ISO 3166-2 state/province code](https://www.iso.org/obp/ui/#search/code)\nwithout the country prefix. Currently supported for USA, Canada and India. For instance, for Arizona (USA), set `state_code`\nas `AZ`\n(not `US-AZ`\n). For Tamil Nadu (India), set as `TN`\n(not `IN-TN`\n). For British Columbia (Canada), set as `BC`\n(not `CA-BC`\n).\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            zip: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 20, {
                  expected: 'a string of at most 20 characters',
                }),
              ).annotate({
                description:
                  'Zip or postal code. The number of characters is validated according to the rules [specified here](https://i18napis.appspot.com/address)\n.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            country: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description:
                  'The billing address country of the customer. Must be one of [ISO 3166 alpha-2 country code](https://www.iso.org/iso-3166-country-codes.html)\n.\n\n**Note**:\nIf you enter an invalid country code, the system will return an error.  \n**Brexit**\n\nIf you have enabled [EU VAT](https://www.chargebee.com/docs/eu-vat.html) in 2021 or later, or have [manually enable](https://www.chargebee.com/docs/brexit.html#what-needs-to-be-done-in-chargebee) the Brexit configuration, then `XI` (the code for **United Kingdom - Northern Ireland**) is available as an option.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            validation_status: Schema.Literals([
              'not_validated',
              'valid',
              'partially_valid',
              'invalid',
            ])
              .pipe(Schema.withDecodingDefaultType(Effect.succeed('not_validated')))
              .annotate({
                description:
                  'The address verification status.\n\n* valid - Address was validated successfully.\n* partially_valid - The address is valid for taxability but has not been validated for shipping.\n* invalid - Address is invalid.\n* not_validated - Address is not yet validated.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
          }).annotate({
            description: 'Parameters for billing_address\n',
            jsonSchemaExamples: [null],
            jsonSchemaDeprecated: false,
          }),
          item_prices: Schema.optionalKey(
            Schema.Struct({
              item_price_id: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 100, {
                          expected: 'a string of at most 100 characters',
                        }),
                      ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                    ),
                  ),
                ).annotate({
                  description: 'A unique ID for your system to identify the item price.\n',
                  jsonSchemaExamples: [null],
                }),
              ),
              quantity: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
                        .annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                    ),
                  ),
                ).annotate({ description: 'Item price quantity\n', jsonSchemaExamples: [null] }),
              ),
              quantity_in_decimal: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 33, {
                          expected: 'a string of at most 33 characters',
                        }),
                      ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                    ),
                  ),
                ).annotate({
                  description:
                    'The decimal representation of the quantity of the item purchased. Can be provided for quantity-based item prices and only when [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
                  jsonSchemaExamples: [null],
                }),
              ),
              unit_price: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.BigIntFromString.check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                        Schema.isGreaterThanOrEqualToBigInt(0n),
                      ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                    ),
                  ),
                ).annotate({
                  description:
                    'The price or per-unit-price of the item price. By default, it is the [value set](/docs/api/item_prices/item_price-object#price)\nfor the `item_price`.\nThis is only applicable when the `pricing_model`\nof the `item_price`\nis `flat_fee`\nor `per_unit`.\nThe value depends on the [type of currency](/docs/api/getting-started)\n.\n',
                  jsonSchemaExamples: [null],
                }),
              ),
              unit_price_in_decimal: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 39, {
                          expected: 'a string of at most 39 characters',
                        }),
                      ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                    ),
                  ),
                ).annotate({
                  description:
                    'The decimal representation of the price or per-unit price of the plan. The value is in major units of the currency. Always returned when [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
                  jsonSchemaExamples: [null],
                }),
              ),
              date_from: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt())
                        .annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                    ),
                  ),
                ).annotate({
                  description: 'The time when the service period for the item starts.\n',
                  jsonSchemaExamples: [null],
                }),
              ),
              date_to: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt())
                        .annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                    ),
                  ),
                ).annotate({
                  description: 'The time when the service period for the item ends.\n',
                  jsonSchemaExamples: [null],
                }),
              ),
              description: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 250, {
                          expected: 'a string of at most 250 characters',
                        }),
                      ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                    ),
                  ),
                ).annotate({
                  description:
                    'The line item name to display on the invoice for this charge item.  \n**Default value**\n\n* The invoice name defined for the item in the product catalog.\n',
                  jsonSchemaExamples: [null],
                }),
              ),
              entity_description: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 2000, {
                          expected: 'a string of at most 2000 characters',
                        }),
                      ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                    ),
                  ),
                ).annotate({
                  description:
                    'Descriptive text displayed below the line item name on the invoice for this charge item.  \n**Default value**\n\n* The [item price description](/docs/api/item_prices/item_price-object#description) from the product catalog.\n',
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({
              description: 'Parameters for item_prices\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          item_tiers: Schema.Struct({
            item_price_id: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 100, {
                        expected: 'a string of at most 100 characters',
                      }),
                    ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description: 'The id of the item price to which this tier belongs.\n',
                jsonSchemaExamples: [null],
              }),
            ),
            starting_unit: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
                      .annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description: 'The lowest value in the quantity tier.\n',
                jsonSchemaExamples: [null],
              }),
            ),
            ending_unit: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32())
                      .annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description: 'The highest value in the quantity tier.\n',
                jsonSchemaExamples: [null],
              }),
            ),
            price: Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                    Schema.isGreaterThanOrEqualToBigInt(0n),
                  )
                    .pipe(Schema.withDecodingDefaultType(Effect.succeed(0n)))
                    .annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                ),
              ),
            ).annotate({
              description:
                'The per-unit price for the tier when the `pricing_model`\nis `tiered`\nor `volume`.\nThe total cost for the item price when the `pricing_model`\nis `stairstep`.\nThe value is in the minor unit of the currency.\n',
              jsonSchemaExamples: [null],
            }),
            starting_unit_in_decimal: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 33, {
                        expected: 'a string of at most 33 characters',
                      }),
                    ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description:
                  'The decimal representation of the lowest value of quantity in this tier. This is zero for the lowest tier. For all other tiers, it is the same as `ending_unit_in_decimal`\nof the next lower tier. Returned only when the pricing_model is `tiered`\n, `volume`\nor `stairstep`\nand [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
                jsonSchemaExamples: [null],
              }),
            ),
            ending_unit_in_decimal: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 33, {
                        expected: 'a string of at most 33 characters',
                      }),
                    ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description:
                  'The decimal representation of the highest value of quantity in this tier. This attribute is not applicable for the highest tier. For all other tiers, it must be equal to the `starting_unit_in_decimal`\nof the next higher tier. Returned only when the pricing_model is `tiered`\n, `volume`\nor `stairstep`\nand [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
                jsonSchemaExamples: [null],
              }),
            ),
            price_in_decimal: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 39, {
                        expected: 'a string of at most 39 characters',
                      }),
                    ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description:
                  'The decimal representation of the per-unit price for the tier when the `pricing_model`\nis `tiered`\nor `volume`.\nWhen the `pricing_model`\nis `stairstep`\n, it is the decimal representation of the total price for the item. The value is in major units of the currency. Returned when the plan is quantity-based and [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
                jsonSchemaExamples: [null],
              }),
            ),
            pricing_type: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.Literals(['per_unit', 'flat_fee', 'package']).annotate({
                      description:
                        'Pricing type for the tier.\n\n* package - Indicates that the tier pricing is based on a package of units. Customers are charged for each block or package of units. For example, if the package size is 100 units and the cost per block is $20 consuming 400 units will result in a charge of $80 (4 × $20).\n* flat_fee -\n  Indicates that the tier pricing is a flat fee, applied to the entire tier regardless of the number of units consumed. For the **stairstep**\n  pricing model, `pricing_type`\n  will be set to `flat_fee`\n  by default. For example, if the flat fee for a tier is $100, the customer pays $100 whether they consume 1 unit or the maximum number of units within that tier.\n* per_unit - Indicates that the tier pricing is based on individual units. Customers are charged a fixed price per unit. For example, if the price per unit is $2 and the customer consumes 150 units, they will be charged $300 (150 × $2).\n',
                      jsonSchemaExamples: [null],
                      jsonSchemaDeprecated: false,
                    }),
                  ),
                ),
              ).annotate({ jsonSchemaExamples: [null] }),
            ),
            package_size: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
                      .annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description:
                  'Package size for the tier when pricing type is `package`.\nSpecify the number of units that make up one package. For example, if 1000 API hits are grouped into a single package, set the package size to 1000.\n',
                jsonSchemaExamples: [null],
              }),
            ),
          }).annotate({
            description: 'Parameters for item_tiers\n',
            jsonSchemaExamples: [null],
            jsonSchemaDeprecated: false,
          }),
          charges: Schema.Struct({
            amount: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.BigIntFromString.check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                      Schema.isGreaterThanOrEqualToBigInt(1n),
                    ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description:
                  'The amount to be charged. The unit depends on the [type of currency](/docs/api/getting-started)\n.\n',
                jsonSchemaExamples: [null],
              }),
            ),
            amount_in_decimal: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 39, {
                        expected: 'a string of at most 39 characters',
                      }),
                    ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description:
                  'The decimal representation of the amount for the [one-time charge](https://www.chargebee.com/docs/charges.html#one-time-charges ).\nProvide the value in major units of the currency. Can be provided only when [multi-decimal pricing](/docs/api/currencies)\nis enabled.\n',
                jsonSchemaExamples: [null],
              }),
            ),
            description: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 250, {
                        expected: 'a string of at most 250 characters',
                      }),
                    ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description:
                  'The name of this one-time charge as displayed on the invoice line item.\n',
                jsonSchemaExamples: [null],
              }),
            ),
            taxable: Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
                    .annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                ),
              ),
            ).annotate({
              description: 'The amount to be charged is taxable or not.\n',
              jsonSchemaExamples: [null],
            }),
            tax_profile_id: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description: 'Tax profile of the charge.\n',
                jsonSchemaExamples: [null],
              }),
            ),
            avalara_tax_code: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description:
                  "The Avalara tax codes to which items are mapped to should be provided here. Applicable only if you use Chargebee's [AvaTax for Sales integration](https://www.chargebee.com/docs/avalara.html)\n.\n",
                jsonSchemaExamples: [null],
              }),
            ),
            hsn_code: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description:
                  "The [HSN code](https://cbic-gst.gov.in/gst-goods-services-rates.html)\nto which the item is mapped for calculating the customer's tax in India. Applicable only when both of the following conditions are true:\n\n* [**India**](https://www.chargebee.com/docs/indian-gst.html#configuring-indian-gst) has been enabled as a **Tax Region**. (An error is returned when this condition is not true.)\n* The [**AvaTax for Sales** integration](https://www.chargebee.com/docs/avalara.html) has been enabled in Chargebee.\n",
                jsonSchemaExamples: [null],
              }),
            ),
            taxjar_product_code: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description:
                  "The TaxJar product codes to which items are mapped to should be provided here. Applicable only if you use Chargebee's [TaxJar integration](https://www.chargebee.com/docs/taxjar.html)\n.\n",
                jsonSchemaExamples: [null],
              }),
            ),
            avalara_sale_type: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.Literals(['wholesale', 'retail', 'consumed', 'vendor_use']).annotate({
                      description:
                        "Indicates the type of sale carried out. This is applicable only if you use [Chargebee's AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html)\nintegration.\n\n* vendor_use - Transaction is for an item that is subject to vendor use tax\n* consumed - Transaction is for an item that is consumed directly\n* wholesale - Transaction is a sale to another company that will resell your product or service to another consumer\n* retail - Transaction is a sale to an end user\n",
                      jsonSchemaExamples: [null],
                      jsonSchemaDeprecated: false,
                    }),
                  ),
                ),
              ).annotate({ jsonSchemaExamples: [null] }),
            ),
            avalara_transaction_type: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32())
                      .annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description:
                  "Indicates the type of product to be taxed. Values for this field can be taken from Avalara. This is applicable only if you use [Chargebee's AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html)\nintegration.\n",
                jsonSchemaExamples: [null],
              }),
            ),
            avalara_service_type: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32())
                      .annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description:
                  "Indicates the type of service for the product to be taxed. Values for this field can be taken from Avalara. This is applicable only if you use [Chargebee's AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html)\nintegration.\n",
                jsonSchemaExamples: [null],
              }),
            ),
            date_from: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt())
                      .annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description: 'The time when the service period for the charge starts.\n',
                jsonSchemaExamples: [null],
              }),
            ),
            date_to: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt())
                      .annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description: 'The time when the service period for the charge ends.\n',
                jsonSchemaExamples: [null],
              }),
            ),
            entity_description: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 2000, {
                        expected: 'a string of at most 2000 characters',
                      }),
                    ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description:
                  'Descriptive text for this one-time charge displayed on the invoice, shown below the line item name.\n',
                jsonSchemaExamples: [null],
              }),
            ),
          }).annotate({
            description: 'Parameters for charges\n',
            jsonSchemaExamples: [null],
            jsonSchemaDeprecated: false,
          }),
          notes_to_remove: Schema.optionalKey(
            Schema.Struct({
              entity_type: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.Literals([
                        'customer',
                        'subscription',
                        'coupon',
                        'plan_item_price',
                        'addon_item_price',
                        'charge_item_price',
                      ]).annotate({
                        description:
                          'Type of entity to which the [note](/docs/api/invoices/invoice-object#notes)\nbelongs. To remove the general note, use the `remove_general_note`\nparameter.\n\n* addon_item_price - Indicates that this line item is based on addon Item Price\n* charge_item_price - Indicates that this line item is based on charge Item Price\n* plan_item_price - Indicates that this line item is based on plan Item Price\n* customer - Entity that represents a customer.\n* subscription - Entity that represents a subscription of customer.\n* coupon - Entity that represents a coupon.\n',
                        jsonSchemaExamples: [null],
                        jsonSchemaDeprecated: false,
                      }),
                    ),
                  ),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              entity_id: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 100, {
                          expected: 'a string of at most 100 characters',
                        }),
                      ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                    ),
                  ),
                ).annotate({
                  description:
                    'Unique identifier of the [note](/docs/api/invoices/invoice-object#notes)\n.\n',
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({
              description: 'Parameters for notes_to_remove\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          discounts: Schema.optionalKey(
            Schema.Struct({
              percentage: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isGreaterThanOrEqualTo(0.01), Schema.isLessThanOrEqualTo(100))
                        .annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                    ),
                  ),
                ).annotate({
                  description:
                    'The percentage of the original amount that should be deducted from it.\n',
                  jsonSchemaExamples: [null],
                }),
              ),
              amount: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.BigIntFromString.check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                        Schema.isGreaterThanOrEqualToBigInt(0n),
                      ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                    ),
                  ),
                ).annotate({
                  description:
                    'The value of the discount. [The format of this value](/docs/api/currencies)\ndepends on the kind of currency.\n',
                  jsonSchemaExamples: [null],
                }),
              ),
              quantity: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
                        .annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                    ),
                  ),
                ).annotate({
                  description:
                    'Specifies the number of free units provided for the item, without affecting the total quantity sold\n',
                  jsonSchemaExamples: [null],
                }),
              ),
              apply_on: Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.Literals(['invoice_amount', 'specific_item_price']).annotate({
                      description:
                        'The amount on the invoice to which the discount is applied.\n\n* invoice_amount -\n  The discount is applied to the invoice `sub_total`\n  .\n* specific_item_price -\n  The discount is applied to the `invoice.line_item.amount`\n  that corresponds to the item price specified by `item_price_id`\n  .\n',
                      jsonSchemaExamples: [null],
                      jsonSchemaDeprecated: false,
                    }),
                  ),
                ),
              ).annotate({ jsonSchemaExamples: [null] }),
              item_price_id: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 100, {
                          expected: 'a string of at most 100 characters',
                        }),
                      ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                    ),
                  ),
                ).annotate({
                  description:
                    'The [id of the item price](/docs/api/subscriptions/subscription-object#subscription_items_item_price_id)\nin the subscription to which the discount is to be applied. Relevant only when `apply_on`\n= `specific_item_price`.\n',
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({
              description: 'Parameters for discounts\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          tax_providers_fields: Schema.optionalKey(
            Schema.Struct({
              provider_name: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 50, {
                          expected: 'a string of at most 50 characters',
                        }),
                      ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                    ),
                  ),
                ).annotate({
                  description: 'Name of the tax provider.\n',
                  jsonSchemaExamples: [null],
                }),
              ),
              field_id: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 50, {
                          expected: 'a string of at most 50 characters',
                        }),
                      ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                    ),
                  ),
                ).annotate({
                  description:
                    'Field id of the attribute which tax vendor has provided while getting onboarded with Chargebee.\n',
                  jsonSchemaExamples: [null],
                }),
              ),
              field_value: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 50, {
                          expected: 'a string of at most 50 characters',
                        }),
                      ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                    ),
                  ),
                ).annotate({
                  description: 'The value of the related tax field\n',
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({
              description: 'Parameters for tax_providers_fields\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/estimates/gift_subscription_for_items',
    describeRoute({
      tags: ['estimates'],
      summary: 'Gift subscription estimate for items',
      description:
        'This endpoint generates an estimate for a subscription that is intended to be a gift. The estimate provides details about the gift sender, gift recipient, address details of the recipient, and the type and details of subscription items included in the gift.\n',
      operationId: 'gift_subscription_estimate_for_items',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    estimate: EstimateSchema.annotate({
                      description: 'Resource object representing estimate\n',
                    }),
                  }).annotate({ jsonSchemaExamples: [null] }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_400Schema)) },
          },
        },
        '401': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_401Schema)) },
          },
        },
        '403': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_403Schema)) },
          },
        },
        '404': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_404Schema)) },
          },
        },
        '405': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_405Schema)) },
          },
        },
        '409': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_409Schema)) },
          },
        },
        '422': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_422Schema)) },
          },
        },
        '429': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_429Schema)) },
          },
        },
        '500': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_500Schema)) },
          },
        },
        '503': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_503Schema)) },
          },
        },
      },
      deprecated: false,
      security: [{ BasicAuth: [] }],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chargebee-request-origin-device': Schema.optionalKey(
            Schema.String.annotate({
              description: 'The device from which the customer has made the request',
              jsonSchemaExamples: ['Android'],
            }),
          ),
          'chargebee-request-origin-user': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description:
                'The email address of your customer/user. Use this when the email address has only ASCII characters.',
              jsonSchemaExamples: ['user@example.com'],
            }),
          ),
          'chargebee-request-origin-user-encoded': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description:
                'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
              jsonSchemaExamples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
            }),
          ),
          'chargebee-request-origin-ip': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\-]*[a-fA-F0-9])\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$/,
              ),
            ).annotate({
              description: 'The IP address of the customer where the request originated',
              jsonSchemaExamples: ['192.168.1.2'],
            }),
          ),
          'chargebee-event-actions': Schema.optionalKey(
            Schema.Literal('all-disabled').annotate({
              description: 'skip all actions to be done on the events',
            }),
          ),
          'chargebee-event-email': Schema.optionalKey(
            Schema.Literal('all-disabled').annotate({ description: 'skip only emails' }),
          ),
          'chargebee-event-webhook': Schema.optionalKey(
            Schema.Literal('all-disabled').annotate({ description: ' skip only webhooks' }),
          ),
          'chargebee-business-entity-id': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          coupon_ids: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 100, {
                      expected: 'a string of at most 100 characters',
                    }),
                  ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                ),
              ),
            ).annotate({
              description:
                'List of coupons to be applied to this subscription. You can provide coupon ids or coupon codes.\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          gift: Schema.Struct({
            scheduled_at: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt())
                .annotate({
                  description:
                    'Indicates the date on which the gift notification is sent to the receiver. If not passed, the receiver is notified immediately.\n',
                  jsonSchemaExamples: [null],
                  jsonSchemaDeprecated: false,
                }),
            ),
            auto_claim: Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
              .annotate({
                description:
                  'When `true`\n, the claim happens automatically. When not passed, the default value in the site settings is used.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            no_expiry: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              )
                .pipe(
                  Schema.decodeTo(
                    Schema.Boolean,
                    SchemaTransformation.transform({
                      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                      encode: (output) => (output ? 'true' : 'false'),
                    }),
                  ),
                )
                .annotate({
                  description:
                    'When `true`\n, indicates that the gift does not expire. Do not pass or pass as `false`\nwhen `auto_claim`\nis set.\n',
                  jsonSchemaExamples: [null],
                  jsonSchemaDeprecated: false,
                }),
            ),
            claim_expiry_date: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt())
                .annotate({
                  description:
                    'The date until which the gift can be claimed. Must be set to a value after `scheduled_at`.\nIf the gift is not claimed within `claim_expiry_date`\n, it will expire and the subscription will move to `cancelled`\nstate. When not passed, the value specified in the site settings will be used.\nPass as `NULL`\nor do not pass when `auto_claim`\nor `no_expiry`\nare set.\n',
                  jsonSchemaExamples: [null],
                  jsonSchemaDeprecated: false,
                }),
            ),
          }).annotate({
            description: 'Parameters for gift\n',
            jsonSchemaExamples: [null],
            jsonSchemaDeprecated: false,
          }),
          gifter: Schema.optionalKey(
            Schema.Struct({
              customer_id: Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description: 'Gifter customer id.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
              signature: Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description: 'Gifter sign-off name\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
              note: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 500, {
                    expected: 'a string of at most 500 characters',
                  }),
                ).annotate({
                  description: 'Personalized message for the gift.\n',
                  jsonSchemaExamples: [null],
                  jsonSchemaDeprecated: false,
                }),
              ),
              payment_src_id: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 40, {
                    expected: 'a string of at most 40 characters',
                  }),
                ).annotate({
                  description: 'Identifier of the payment source\n',
                  jsonSchemaExamples: [null],
                  jsonSchemaDeprecated: false,
                }),
              ),
            }).annotate({
              description: 'Parameters for gifter\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          gift_receiver: Schema.optionalKey(
            Schema.Struct({
              customer_id: Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description: 'Receiver customer id.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
              first_name: Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 150, {
                  expected: 'a string of at most 150 characters',
                }),
              ).annotate({
                description: 'First name of the receiver as given by the gifter.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
              last_name: Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 150, {
                  expected: 'a string of at most 150 characters',
                }),
              ).annotate({
                description: 'Last name of the receiver as given by the gifter,\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
              email: Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                Schema.makeFilter((input) => [...input].length <= 70, {
                  expected: 'a string of at most 70 characters',
                }),
              ).annotate({
                description:
                  'Email of the receiver. All gift related emails are sent to this email.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            }).annotate({
              description: 'Parameters for gift_receiver\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          payment_intent: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 150, {
                    expected: 'a string of at most 150 characters',
                  }),
                ).annotate({
                  description:
                    "Identifier for PaymentIntent generated by Chargebee.js. Applicable only when you are using Chargebee.js for completing the 3DS flow. The PaymentIntent should be in 'authorized' state while passing it here. You need not pass other PaymentIntent parameters if this is passed.\n",
                  jsonSchemaExamples: [null],
                  jsonSchemaDeprecated: false,
                }),
              ),
              gateway_account_id: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 50, {
                    expected: 'a string of at most 50 characters',
                  }),
                ).annotate({
                  description: 'The gateway account used for performing the 3DS flow.\n',
                  jsonSchemaExamples: [null],
                  jsonSchemaDeprecated: false,
                }),
              ),
              gw_token: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 65000, {
                    expected: 'a string of at most 65000 characters',
                  }),
                ).annotate({
                  description:
                    'Identifier for 3DS transaction/verification object at the gateway. Can be passed only after successfully completing the 3DS flow. Refer [3DS implementation in Chargebee](/docs/api/3ds_card_payments)\nto find out the gateway-specific gw_token format. Applicable when you are using gateway APIs directly for completing the 3DS flow.\n',
                  jsonSchemaExamples: [null],
                  jsonSchemaDeprecated: false,
                }),
              ),
              payment_method_type: Schema.optionalKey(
                Schema.Literals([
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
                ]).annotate({
                  description:
                    "The list of payment method types (For example, card, ideal, sofort, bancontact, etc.) this Payment Intent is allowed to use. If payment method type is empty, Card is taken as the default type for all gateways except Razorpay.\n\n* card - card\n* twint - Payments made via Twint\n* swish - Payments made via Swish\n* dotpay - dotpay\n* faster_payments - Faster Payments\n* upi - upi\n* kbc_payment_button - KBC Payment Button\n* klarna - Payments made via Klarna.\n* payme - Payments made via PayMe\n* thai_qr - Payments made via Thai QR.\n* go_pay - Payments made via GoPay\n* google_pay - google_pay\n* trustly - Trustly\n* naver_pay - Payments made via Naver Pay.\n* stablecoin - Payments made via Stablecoin.\n* paypal_express_checkout - paypal_express_checkout\n* pix - Pix\n* venmo - Venmo\n* klarna_pay_now - Klarna Pay Now\n* alipay - Payments made via Alipay.\n* tamara - Payments made via Tamara.\n* ideal - ideal\n* picpay - Payments made via PicPay.\n* pay_to - PayTo\n* ovo - Payments made via OVO.\n* boleto - boleto\n* pay_co - Payments made via PayCo\n* wechat_pay - Payments made via WeChat Pay.\n* cash_app_pay - Payments made via Cash App Pay.\n* rakuten_pay - Payments made via Rakuten Pay.\n* alipay_hk - Payments made via Alipay HK.\n* after_pay - Payments made via Afterpay\n* netbanking_emandates - netbanking_emandates\n* nequi - Payments made via Nequi.\n* grab_pay - Payments made via GrabPay\n* paypay - PayPay\n* payconiq_by_bancontact - Payments made via Payconiq by Bancontact.\n* mercado_pago - Payments made via Mercado Pago.\n* p24 - Payments made via Przelewy24 (P24).\n* electronic_payment_standard - Electronic Payment Standard\n* direct_debit - direct_debit\n* sepa_instant_transfer - Sepa Instant Transfer\n* bancontact - bancontact\n* wero - Payments made via Wero.\n* pay_by_bank - Pay By Bank\n* touch_n_go - Payments made via Touch 'n Go.\n* apple_pay - apple_pay\n* qpay - Payments made via Qpay.\n* online_banking_poland - Online Banking Poland\n* gcash - Payments made via GCash.\n* nupay - Payments made via NuPay.\n* giropay - giropay\n* momo - Payments made via MoMo.\n* sofort - sofort\n* amazon_payments - Amazon Payments\n* affirm_pay - Payments made via Affirm Pay.\n* kakao_pay - Payments made via Kakao Pay.\n* fpx - Payments made via FPX.\n* blik - Payments made via BLIK.\n* dana - Payments made via Dana.\n* south_korean_cards - Payments made via South Korean Cards\n* revolut_pay - Payments made via Revolut Pay.\n",
                  jsonSchemaExamples: [null],
                  jsonSchemaDeprecated: false,
                }),
              ),
              reference_id: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 65000, {
                    expected: 'a string of at most 65000 characters',
                  }),
                ).annotate({
                  description:
                    'Identifier for Braintree permanent token. Applicable when you are using Braintree APIs for completing the 3DS flow.\n',
                  jsonSchemaExamples: [null],
                  jsonSchemaDeprecated: false,
                }),
              ),
              additional_information: Schema.optionalKey(
                Schema.Unknown.annotate({
                  description:
                    "* `checkout_com`: While adding a new payment method using [permanent token](/docs/api/payment_sources/create-using-permanent-token) or passing raw card details to Checkout.com, `document` ID and `country_of_residence` are required to support payments through [dLocal](https://www.checkout.com/docs/previous/payments/payment-methods/cards/dlocal).\n\n  * `payer`: User related information.\n    * `country_of_residence`: This is required since the billing country associated with the user's payment method may not be the same as their country of residence. Hence the user's country of residence needs to be specified. The country code should be a [two-character ISO code](https://docs.checkout.com/resources/codes/country-codes).\n    * `document`: Document ID is the user's [identification number](https://docs.dlocal.com/api-documentation/payins-api-reference/country-reference#documents) based on their country.\n* `bluesnap`: While passing raw card details to BlueSnap, if `fraud_session_id` is added, [additional validation](https://developers.bluesnap.com/docs/fraud-prevention) is performed to avoid fraudulent transactions.\n\n  * `fraud`: Fraud identification related information.\n    * `fraud_session_id`: Your [BlueSnap fraud session ID](https://developers.bluesnap.com/docs/fraud-prevention#section-implementing-device-data-collector) required to perform anti-fraud validation.\n* `braintree`: While passing raw card details to Braintree, your `fraud_merchant_id` and the user's `device_session_id` can be added to perform [additional validation](https://developers.braintreepayments.com/guides/premium-fraud-management-tools/device-data-collection/javascript/v3#collecting-device-data) and avoid fraudulent transactions.\n\n  * `fraud`: Fraud identification related information.\n    * `device_session_id`: Session ID associated with the user's device.\n    * `fraud_merchant_id`: Your [merchant ID](https://developers.braintreepayments.com/guides/premium-fraud-management-tools/device-data-collection/javascript/v3#collecting-device-data) for fraud detection.\n* `chargebee_payments`: While passing raw card details to Chargebee Payments, if `fraud_session_id` is added, additional validation is performed to avoid fraudulent transactions.\n\n  * `fraud`: Fraud identification related information.\n    * `fraud_session_id`: Your Chargebee Payments fraud session ID required to perform anti-fraud validation.\n* `bank_of_america`: While passing raw card details to Bank of America, your user's `device_session_id` can be added to perform additional validation and avoid fraudulent transactions.\n\n  * `fraud`: Fraud identification related information.\n    * `device_session_id`: Session ID associated with the user's device.\n* `ecentric`: This parameter is used to verify and process payment method details in Ecentric. If the `merchant_id` parameter is included, Chargebee will vault it / perform a lookup and verification against this `merchant_id`, overriding the one configured in Chargebee. If tokens and processing occur in the same Merchant GUID, you can just skip this part.\n\n  * `merchant_id`: Merchant GUID where the card is vaulted or need to be vaulted.\n* `ebanx`: While passing raw card details to EBANX, the user's `document` is required for some countries and `device_session_id` can be added to perform [additional validation](https://developer.ebanx.com/docs/payments/guides/features/device-fingerprint#device-fingerprint) and avoid fraudulent transactions.\n\n  * `payer`: User related information.\n    * `document`: Document is the user's identification number based on their country.\n  * `fraud`: Fraud identification related information.\n    * `device_session_id`: Session ID associated with the user's device\n",
                  jsonSchemaExamples: [null],
                  jsonSchemaDeprecated: false,
                }),
              ),
            }).annotate({
              description: 'Parameters for payment_intent\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          shipping_address: Schema.Struct({
            first_name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 150, {
                  expected: 'a string of at most 150 characters',
                }),
              ).annotate({
                description: 'The first name of the contact.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            last_name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 150, {
                  expected: 'a string of at most 150 characters',
                }),
              ).annotate({
                description: 'The last name of the contact.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            email: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                Schema.makeFilter((input) => [...input].length <= 70, {
                  expected: 'a string of at most 70 characters',
                }),
              ).annotate({
                description: 'The email address.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            company: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 250, {
                  expected: 'a string of at most 250 characters',
                }),
              ).annotate({
                description: 'The company name.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            phone: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description: 'The phone number.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            line1: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 150, {
                  expected: 'a string of at most 150 characters',
                }),
              ).annotate({
                description: 'Address line 1\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            line2: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 150, {
                  expected: 'a string of at most 150 characters',
                }),
              ).annotate({
                description: 'Address line 2\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            line3: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 150, {
                  expected: 'a string of at most 150 characters',
                }),
              ).annotate({
                description: 'Address line 3\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            city: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description: 'The name of the city.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            state_code: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description:
                  'The [ISO 3166-2 state/province code](https://www.iso.org/obp/ui/#search/code)\nwithout the country prefix. Currently supported for USA, Canada and India. For instance, for Arizona (USA), set `state_code`\nas `AZ`\n(not `US-AZ`\n). For Tamil Nadu (India), set as `TN`\n(not `IN-TN`\n). For British Columbia (Canada), set as `BC`\n(not `CA-BC`\n).\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            state: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description:
                  'The state/province name. Is set by Chargebee automatically for US, Canada and India If `state_code`\nis provided.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            zip: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 20, {
                  expected: 'a string of at most 20 characters',
                }),
              ).annotate({
                description:
                  'Zip or postal code. The number of characters is validated according to the rules [specified here](https://chromium-i18n.appspot.com/ssl-address)\n.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            country: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description:
                  'The billing address country of the customer. Must be one of [ISO 3166 alpha-2 country code](https://www.iso.org/iso-3166-country-codes.html)\n.\n\n**Note**:\nIf you enter an invalid country code, the system will return an error.  \n**Brexit**\n\nIf you have enabled [EU VAT](https://www.chargebee.com/docs/eu-vat.html) in 2021 or later, or have [manually enable](https://www.chargebee.com/docs/brexit.html#what-needs-to-be-done-in-chargebee) the Brexit configuration, then `XI` (the code for **United Kingdom - Northern Ireland**) is available as an option.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            validation_status: Schema.Literals([
              'not_validated',
              'valid',
              'partially_valid',
              'invalid',
            ])
              .pipe(Schema.withDecodingDefaultType(Effect.succeed('not_validated')))
              .annotate({
                description:
                  'The address verification status.\n\n* partially_valid - The address is valid for taxability but has not been validated for shipping.\n* invalid - Address is invalid.\n* not_validated - Address is not yet validated.\n* valid - Address was validated successfully.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
          }).annotate({
            description: 'Parameters for shipping_address\n',
            jsonSchemaExamples: [null],
            jsonSchemaDeprecated: false,
          }),
          subscription_items: Schema.Struct({
            item_price_id: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 100, {
                        expected: 'a string of at most 100 characters',
                      }),
                    ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description: 'The unique identifier of the item price.\n',
                jsonSchemaExamples: [null],
              }),
            ),
            quantity: Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
                    .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
                    .annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                ),
              ),
            ).annotate({
              description: 'The quantity of the item purchased\n',
              jsonSchemaExamples: [null],
            }),
            quantity_in_decimal: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 33, {
                        expected: 'a string of at most 33 characters',
                      }),
                    ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description:
                  'The decimal representation of the quantity of the item purchased. Can be provided for quantity-based item prices and only when [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
                jsonSchemaExamples: [null],
              }),
            ),
            unit_price: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.BigIntFromString.check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                      Schema.isGreaterThanOrEqualToBigInt(0n),
                    ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description:
                  'The price/per unit price of the item. The value is interpreted as per the type of [currency](/docs/api/currencies).  \n**Prerequisites**\n\n* The `pricing_model` of the item price is `flat_fee` or `per_unit`.\n* [Price overriding](https://www.chargebee.com/docs/price-override.html) is enabled for the site.  \n**Default value**\n\n* [`item_price.price`](/docs/api/item_prices/item_price-object#price).\n',
                jsonSchemaExamples: [null],
              }),
            ),
            unit_price_in_decimal: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 39, {
                        expected: 'a string of at most 39 characters',
                      }),
                    ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description:
                  'The price/per unit price of the item in major units of the [currency](/docs/api/currencies). When not provided, the [value set for the item price](/docs/api/item_prices/item_price-object#price) is used.  \n**Prerequisites**\n\n* The `pricing_model` of the item price is `flat_fee` or `per_unit`.\n* [Multi-decimal](https://www.chargebee.com/docs/billing/2.0/site-configuration/multi-decimal-support#configuring-multi-decimal-support) pricing is enabled.\n* [Price overriding](https://www.chargebee.com/docs/2.0/price-override.html) is enabled for the site.  \n**Default value**\n\n* [`item_price.price_in_decimal`](/docs/api/item_prices/item_price-object#price_in_decimal).\n',
                jsonSchemaExamples: [null],
              }),
            ),
          }).annotate({
            description: 'Parameters for subscription_items\n',
            jsonSchemaExamples: [null],
            jsonSchemaDeprecated: false,
          }),
          item_tiers: Schema.Struct({
            item_price_id: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 100, {
                        expected: 'a string of at most 100 characters',
                      }),
                    ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description:
                  'The id of the item price for which the tier price is being overridden.\n',
                jsonSchemaExamples: [null],
              }),
            ),
            starting_unit: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
                      .annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description:
                  'The lowest value in the quantity tier.  \n**Constraints**\n\n* Must be zero for the lowest tier.\n* For all other tiers, it must be equal to the `ending_unit` of the next lower tier.\n',
                jsonSchemaExamples: [null],
              }),
            ),
            ending_unit: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32())
                      .annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description:
                  'The highest value in the quantity tier.  \n**Constraints**\n\n* Not applicable for the highest tier.\n* Must be equal to the `starting_unit` of the next higher tier.\n',
                jsonSchemaExamples: [null],
              }),
            ),
            price: Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                    Schema.isGreaterThanOrEqualToBigInt(0n),
                  )
                    .pipe(Schema.withDecodingDefaultType(Effect.succeed(0n)))
                    .annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                ),
              ),
            ).annotate({
              description:
                'The overridden price of the tier. The value depends on the [type of currency](/docs/api/currencies).\n',
              jsonSchemaExamples: [null],
            }),
            starting_unit_in_decimal: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 33, {
                        expected: 'a string of at most 33 characters',
                      }),
                    ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description:
                  'The decimal representation of the lowest value of quantity in this tier.  \n**Constraints**\n\n* Must be zero for the lowest tier.\n* For all other tiers, it must be equal to the `ending_unit_in_decimal` of the next lower tier.  \n**Prerequisite**\n\n* [Multi-decimal](https://www.chargebee.com/docs/billing/2.0/site-configuration/multi-decimal-support#configuring-multi-decimal-support) pricing is enabled.\n',
                jsonSchemaExamples: [null],
              }),
            ),
            ending_unit_in_decimal: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 33, {
                        expected: 'a string of at most 33 characters',
                      }),
                    ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description:
                  'The decimal representation of the highest value of quantity in this tier.  \n**Constraints**\n\n* Not applicable for the highest tier.\n* Must be equal to the `starting_unit_in_decimal` of the next higher tier.  \n**Prerequisite**\n\n* [Multi-decimal](https://www.chargebee.com/docs/billing/2.0/site-configuration/multi-decimal-support#configuring-multi-decimal-support) pricing is enabled.\n',
                jsonSchemaExamples: [null],
              }),
            ),
            price_in_decimal: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 39, {
                        expected: 'a string of at most 39 characters',
                      }),
                    ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description:
                  '* The decimal representation of the per-unit price for the tier when the [item_price.pricing_model](/docs/api/item_prices/item_price-object#pricing_model) is `tiered` or `volume`.\n* The decimal representation of the total price for the item when the [item_price.pricing_model](/docs/api/item_prices/item_price-object#pricing_model) is `stairstep`.\n\n**Constraints**\n\n* The value must be in major units of the [currency](/docs/api/currencies).  \n**Prerequisite**\n\n* [Multi-decimal](https://www.chargebee.com/docs/billing/2.0/site-configuration/multi-decimal-support#configuring-multi-decimal-support) pricing is enabled.\n',
                jsonSchemaExamples: [null],
              }),
            ),
          }).annotate({
            description: 'Parameters for item_tiers\n',
            jsonSchemaExamples: [null],
            jsonSchemaDeprecated: false,
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/estimates/update_subscription_for_items',
    describeRoute({
      tags: ['estimates'],
      summary: 'Estimate for updating a subscription',
      description:
        'Returns an estimate for updating a subscription.\n\nIn the response,\n\n* [subscription_estimate](/docs/api/estimates/estimate-object): The details of the changed subscription such as `status`, next billing date, and so on.\n* [invoice_estimate](/docs/api/estimates/estimate-object):The details of the immediate invoice, if it is generated. An immediate invoice is not generated when:\n  * `end_of_term` parameter is true\n  * `prorate` parameter is `false`\n  * No changes are made to the plan item prices or addon item prices in `subscription_items`.\n  * For changes such as [quantity downgrades](https://www.chargebee.com/docs/proration.html#proration-mechanism_plan-quantity-downgrade-paid-invoice).\n* [next_invoice_estimate](/docs/api/estimates/estimate-object):The details of the invoice to be generated later (if any) on the occasion that no immediate invoice has been generated.\n* [credit_note_estimates](/docs/api/estimates/estimate-object):The list of credit notes (if any) generated during this operation.\n* [unbilled_charge_estimates](/docs/api/estimates/estimate-object): The details of charges that have not been invoiced. This is returned only if the `invoice_immediately` parameter is set to `false`.\n\nThe following conditions must be met or **tax calculation** is ignored:\n\n* The `taxability` [attribute](/docs/api/customers/customer-object#taxability) for the customer is `true`.\n* Necessary parameters for tax calculation such as the following are passed: `billing_address`, `shipping_address`, `customer[vat_number]`\n',
      operationId: 'estimate_for_updating_a_subscription',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    estimate: EstimateSchema.annotate({
                      description: 'Resource object representing estimate\n',
                    }),
                  }).annotate({ jsonSchemaExamples: [null] }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_400Schema)) },
          },
        },
        '401': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_401Schema)) },
          },
        },
        '403': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_403Schema)) },
          },
        },
        '404': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_404Schema)) },
          },
        },
        '405': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_405Schema)) },
          },
        },
        '409': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_409Schema)) },
          },
        },
        '422': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_422Schema)) },
          },
        },
        '429': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_429Schema)) },
          },
        },
        '500': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_500Schema)) },
          },
        },
        '503': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_503Schema)) },
          },
        },
      },
      deprecated: false,
      security: [{ BasicAuth: [] }],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chargebee-request-origin-device': Schema.optionalKey(
            Schema.String.annotate({
              description: 'The device from which the customer has made the request',
              jsonSchemaExamples: ['Android'],
            }),
          ),
          'chargebee-request-origin-user': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description:
                'The email address of your customer/user. Use this when the email address has only ASCII characters.',
              jsonSchemaExamples: ['user@example.com'],
            }),
          ),
          'chargebee-request-origin-user-encoded': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description:
                'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
              jsonSchemaExamples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
            }),
          ),
          'chargebee-request-origin-ip': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\-]*[a-fA-F0-9])\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$/,
              ),
            ).annotate({
              description: 'The IP address of the customer where the request originated',
              jsonSchemaExamples: ['192.168.1.2'],
            }),
          ),
          'chargebee-event-actions': Schema.optionalKey(
            Schema.Literal('all-disabled').annotate({
              description: 'skip all actions to be done on the events',
            }),
          ),
          'chargebee-event-email': Schema.optionalKey(
            Schema.Literal('all-disabled').annotate({ description: 'skip only emails' }),
          ),
          'chargebee-event-webhook': Schema.optionalKey(
            Schema.Literal('all-disabled').annotate({ description: ' skip only webhooks' }),
          ),
          'chargebee-business-entity-id': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          changes_scheduled_at: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({
                description:
                  'When `change_option` is set to `specific_date`, then set the date/time at which the subscription change is to happen or has happened.  \n**Constraints**\n\n* Do not pass this parameter along with `reactivate_from`.\n* The `changes_scheduled_at` parameter does not apply to `auto_collection`, `shipping_address`, and `po_number`; these parameters take effect **immediately** when scheduling a subscription update.  \n**Backdated changes**\n\n`changes_scheduled_at`can be set to a value in the past. This is called backdating the subscription change and is performed when the subscription change has already been provisioned but its billing has been delayed. Backdating is allowed only when the following prerequisites are met:\n\n* Backdating must be enabled for subscription change operations.\n* Only the following changes can be backdated:\n  * Changes in the recurring items or their prices.\n  * Addition of non-recurring items.\n* Subscription `status` is `active`, `cancelled`, or `non_renewing`.\n* The current day of the month does not exceed the limit set in Chargebee for backdating subscription change. This limit is typically the day of the month by which the accounting for the previous month must be closed.\n* The date is on or after `current_term_start`.\n* The date is on or after the last date/time any of the following changes were made:\n  * Changes in the recurring items or their prices.\n  * Addition of non-recurring items.\n* The date is not more than duration X into the past where X is the billing period of the plan. For example, if the period of the plan in the subscription is 2 months and today is 14th April, `changes_scheduled_at` cannot be earlier than 14th February.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
          ),
          change_option: Schema.optionalKey(
            Schema.Literals(['immediately', 'end_of_term', 'specific_date']).annotate({
              description:
                'Specifies the effective date for the subscription change.\n\n* end_of_term - The change is carried out at the end of the current billing cycle of the subscription.\n* specific_date - Executes the change on a specified date. The change occurs as of the date/time defined in `changes_scheduled_at`.\n* immediately - The change is carried out immediately.\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          mandatory_items_to_remove: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 100, {
                      expected: 'a string of at most 100 characters',
                    }),
                  ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                ),
              ),
            ).annotate({
              description:
                'Item ids of [mandatorily attached addons](/docs/api/attached_items)\nthat are to be removed from the subscription.\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          replace_items_list: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description:
                'If `true`\nthen the existing `subscription_items`\nlist for the subscription is replaced by the one provided. If `false`\nthen the provided `subscription_items`\nlist gets added to the existing list.\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          invoice_date: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({
                description:
                  'The document date displayed on the invoice PDF. The default value is the current date. Provide this value to backdate the invoice. Backdating an invoice is done for reasons such as booking revenue for a previous date or when the subscription is effective as of a past date. Moreover, if `create_pending_invoices`\nis set to `true`\n, and if the site is configured to set invoice dates to date of closing, then upon invoice closure, this date is changed to the invoice closing date. taxes and line_item_taxes are computed based on the tax configuration as of `invoice_date`.\nWhen passing this parameter, the following prerequisites must be met:\n\n* `invoice_date` must be in the past.\n* `invoice_date` is not more than one calendar month into the past. For example, if today is 13th January, then you cannot pass a value that is earlier than 13th December.\n* It is not earlier than `changes_scheduled_at`, `reactivate_from`, or `trial_end`.\n* `invoice_immediately` is `true`. .\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
          ),
          billing_cycles: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
              .annotate({
                description: 'Billing cycles set for plan-item price is used by default.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
          ),
          terms_to_charge: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
              .annotate({
                description:
                  'The number of subscription billing cycles to [invoice in advance](https://www.chargebee.com/docs/advance-invoices.html).\nIf a new term is started for the subscription due to this API call, then `terms_to_charge`\nis inclusive of this new term. See description for the `force_term_reset`\nparameter to learn more about when a subscription term is reset.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
          ),
          reactivate_from: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({
                description:
                  'If the subscription `status`\nis `cancelled`\nand it is being reactivated via this operation, this is the date/time at which the subscription should be reactivated.\n**Note:**\nIt is recommended not to pass this parameter along with `changed_scheduled_at`.\n`reactivate_from`\ncan be backdated (set to a value in the past). Use backdating when the subscription has been reactivated already but its billing has been delayed. Backdating is allowed only when the following prerequisites are met:\n\n* Backdating must be enabled for subscription reactivation operations.\n* The current day of the month does not exceed the limit set in Chargebee for backdating subscription change. This limit is the day of the month by which the accounting for the previous month must be closed.\n* The date is on or after the last date/time any of the product catalog items of the subscription were changed.\n* The date is not more than duration X into the past where X is the billing period of the plan. For example, if the period of the plan in the subscription is 2 months and today is 14th April, `changes_scheduled_at` cannot be earlier than 14th February. .\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
          ),
          billing_alignment_mode: Schema.optionalKey(
            Schema.Literals(['immediate', 'delayed']).annotate({
              description:
                'Override the [billing alignment mode](https://www.chargebee.com/docs/calendar-billing.html#alignment-of-billing-date)\nchosen for the site for calendar billing. Only applicable when using calendar billing.\n\n* immediate - Subscription period will be aligned with the configured billing date immediately, with credits or charges raised accordingly..\n* delayed - Subscription period will be aligned with the configured billing date at the next renewal.\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          coupon_ids: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 100, {
                      expected: 'a string of at most 100 characters',
                    }),
                  ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                ),
              ),
            ).annotate({
              description:
                'List of coupons to be applied to this subscription. You can provide coupon ids or [coupon codes](/docs/api/coupon_codes)\n.\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          replace_coupon_list: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description:
                'If `true`\nthen the existing `coupon_ids`\nlist for the subscription is replaced by the one provided. If `false`\nthen the provided list gets added to the existing `coupon_ids`\n.\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          prorate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  "* When `true`: [Prorated credits or charges](https://www.chargebee.com/docs/2.0/proration.html#proration-mechanism) are created as applicable for this change.\n* When `false`: The subscription is changed without creating any credits or charges.\n* When not provided, the value configured in the [site settings](https://www.chargebee.com/docs/2.0/proration.html#proration-for-subscription-change) is considered.\n\n**Caveat**\n\nFor further changes within the same billing term, when `prorate` is set to `true`, **credits** are **not created** when **all** the conditions below hold true:\n\nAn immediate previous change was made\n\n* with `prorate` set to `false` and\n* no changes were made to the subscription's billing term and\n* a change was made to either the subscription's items or their prices.\n",
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
          ),
          end_of_term: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description:
                '**Deprecated**\n\n* Use `change_option` instead.\n* If you pass this parameter along with `change_option`, then `change_option` wins.\n\nSet this to true if you want the update to be applied at the end of the current subscription billing cycle.\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          force_term_reset: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description:
                'Say the subscription has the renewal date as 28th of every month. When the plan-item price of the subscription is set to one that has the same billing period as the current plan-item price, the subscription change does not change the term. In other words, the subscription still renews on the 28th. Passing this parameter as `true`\nwill have the subscription reset its term to the current date (provided `end_of_term`\nis false).\n**Note**:\nWhen the new plan-item price has a billing period different from the current plan-item price of the subscription, the term is always reset, regardless of the value passed for this parameter.\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          reactivate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  'Applicable only for `cancelled`\nsubscriptions. When passed as `true`\n, the canceled subscription is activated; otherwise subscription changes are made without changing its `status`.\nIf not passed, subscription will be activated only if `subscription_items`\nis passed.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
          ),
          include_delayed_charges: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description:
                'If true, all the unbilled charges will be included for the invoice estimate.\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          use_existing_balances: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
            .annotate({
              description:
                "The generated invoice_estimate/next_invoice_estimate will include all the balances - Promotional Credits, Refundable Credits, and Excess Payments - if any. If you don't want these balances to be included you can specify 'false' for the parameter *use_existing_balances*\n.\n",
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          invoice_immediately: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  'If there are charges raised immediately for the subscription, this parameter specifies whether those charges are to be invoiced immediately or added to [unbilled charges](https://www.chargebee.com/docs/unbilled-charges.html).\nThe default value is as per the [site settings](https://www.chargebee.com/docs/unbilled-charges.html#configuration)\n.  \n**Note:**\n`invoice_immediately`\nonly affects charges that are raised at the time of execution of this API call. Any charges scheduled to be raised in the future are not affected by this parameter.\n\n.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
          ),
          invoice_usages: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description:
                'Setting this attribute to `true` will invoice the overages for the metered item during subscription changes\n.\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          subscription: Schema.optionalKey(
            Schema.Struct({
              id: Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description:
                  'A unique and immutable identifier for the subscription. If not provided, it is autogenerated.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
              start_date: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt())
                  .annotate({
                    description:
                      'The new start date of a `future`\nsubscription. Applicable only for `future`\nsubscriptions.\n',
                    jsonSchemaExamples: [null],
                    jsonSchemaDeprecated: false,
                  }),
              ),
              trial_end: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt())
                  .annotate({
                    description:
                      'The time at which the trial has ended or will end for the subscription. This is only allowed when the subscription `status`\nis `future`\n, `in_trial`\n, or `cancelled`.\nAlso, the value must not be earlier than `changes_scheduled_at`\nor `start_date`.\n**Note** :\nThis parameter can be backdated (set to a value in the past) only when the subscription is in `cancelled`\nor `in_trial`\n`status`.\nDo this to keep a record of when the trial ended in case it ended at some point in the past. When `trial_end`\nis backdated, the subscription immediately goes into `active`\nor `non_renewing`\nstatus.\n',
                    jsonSchemaExamples: [null],
                    jsonSchemaDeprecated: false,
                  }),
              ),
              auto_collection: Schema.optionalKey(
                Schema.Literals(['on', 'off']).annotate({
                  description:
                    "Defines whether payments need to be collected automatically for this subscription. Overrides customer's auto-collection property.\n\n* off - Automatic collection of charges will not be made for this subscription. Use this for offline payments.\n* on - Whenever an invoice is created for this subscription, an automatic charge will be attempted on the payment method available.\n",
                  jsonSchemaExamples: [null],
                  jsonSchemaDeprecated: false,
                }),
              ),
              offline_payment_method: Schema.optionalKey(
                Schema.Literals([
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
                ]).annotate({
                  description:
                    'The preferred offline payment method for the subscription.\n\n* uk_automated_bank_transfer - UK Automated Bank Transfer\n* jp_automated_bank_transfer - JP Automated Bank Transfer\n* bank_transfer - Bank Transfer\n* us_automated_bank_transfer - US Automated Bank Transfer\n* boleto - Boleto\n* no_preference - No Preference\n* sepa_credit - SEPA Credit\n* mx_automated_bank_transfer - MX Automated Bank Transfer\n* ach_credit - ACH Credit\n* custom - Custom\n* eu_automated_bank_transfer - EU Automated Bank Transfer\n* cash - Cash\n* check - Check\n',
                  jsonSchemaExamples: [null],
                  jsonSchemaDeprecated: false,
                }),
              ),
              free_period: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
                  .annotate({
                    description:
                      'The period of time by which the first term of the subscription is to be extended free-of-charge. The value must be in multiples of free_period_unit.\n',
                    jsonSchemaExamples: [null],
                    jsonSchemaDeprecated: false,
                  }),
              ),
              free_period_unit: Schema.optionalKey(
                Schema.Literals(['day', 'week', 'month', 'year']).annotate({
                  description:
                    'The unit of time in multiples of which the free_period parameter is expressed. The value must be equal to or lower than the [period_unit](/docs/api/v2/pcv-1/plans/create-a-plan#period_unit)\nattribute of the [plan](/docs/api/v2/pcv-1/subscriptions/create-a-subscription#plan_id)\nchosen.\n\n* year - Charge based on year(s)\n* day - Charge based on day(s)\n* month - Charge based on month(s)\n* week - Charge based on week(s)\n',
                  jsonSchemaExamples: [null],
                  jsonSchemaDeprecated: false,
                }),
              ),
              trial_end_action: Schema.optionalKey(
                Schema.Literals([
                  'site_default',
                  'plan_default',
                  'activate_subscription',
                  'cancel_subscription',
                ]).annotate({
                  description:
                    'Applicable only when [End-of-trial Action](https://www.chargebee.com/docs/2.0/trial_periods_hidden.html#how-to-define-the-end-of-trial-actions-for-subscriptions)\nhas been enabled for the site. Whenever the subscription has a trial period, this attribute (parameter) is returned (required) and specifies the operation to be carried out for the subscription once the trial ends.\n\n* activate_subscription - The subscription activates and charges are raised for non-metered items.\n* cancel_subscription - The subscription cancels.\n* plan_default -\n  The action [configured for the site](https://www.chargebee.com/docs/2.0/trial_periods_hidden.html#how-to-define-the-end-of-trial-actions-for-subscriptions)\n  at the time when the trial ends, takes effect.\n* site_default -\n  This is the default value. The action [configured for the site](https://www.chargebee.com/docs/2.0/trial_periods_hidden.html#how-to-define-the-end-of-trial-actions-for-subscriptions)\n  at the time when the trial ends, takes effect.\n',
                  jsonSchemaExamples: [null],
                  jsonSchemaDeprecated: false,
                }),
              ),
            }).annotate({
              description: 'Parameters for subscription\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          billing_address: Schema.Struct({
            line1: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 150, {
                  expected: 'a string of at most 150 characters',
                }),
              ).annotate({
                description: 'Address line 1\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            line2: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 150, {
                  expected: 'a string of at most 150 characters',
                }),
              ).annotate({
                description: 'Address line 2\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            line3: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 150, {
                  expected: 'a string of at most 150 characters',
                }),
              ).annotate({
                description: 'Address line 3\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            city: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description: 'The name of the city.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            state_code: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description:
                  'The [ISO 3166-2 state/province code](https://www.iso.org/obp/ui/#search/code)\nwithout the country prefix. Currently supported for USA, Canada and India. For instance, for Arizona (USA), set `state_code`\nas `AZ`\n(not `US-AZ`\n). For Tamil Nadu (India), set as `TN`\n(not `IN-TN`\n). For British Columbia (Canada), set as `BC`\n(not `CA-BC`\n).\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            zip: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 20, {
                  expected: 'a string of at most 20 characters',
                }),
              ).annotate({
                description:
                  'Zip or postal code. The number of characters is validated according to the rules [specified here](https://chromium-i18n.appspot.com/ssl-address)\n.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            country: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description:
                  'The billing address country of the customer. Must be one of [ISO 3166 alpha-2 country code](https://www.iso.org/iso-3166-country-codes.html)\n.\n\n**Note**:\nIf you enter an invalid country code, the system will return an error.  \n**Brexit**\n\nIf you have enabled [EU VAT](https://www.chargebee.com/docs/eu-vat.html) in 2021 or later, or have [manually enable](https://www.chargebee.com/docs/brexit.html#what-needs-to-be-done-in-chargebee) the Brexit configuration, then `XI` (the code for **United Kingdom - Northern Ireland**) is available as an option.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            validation_status: Schema.Literals([
              'not_validated',
              'valid',
              'partially_valid',
              'invalid',
            ])
              .pipe(Schema.withDecodingDefaultType(Effect.succeed('not_validated')))
              .annotate({
                description:
                  'The address verification status.\n\n* valid - Address was validated successfully.\n* partially_valid - The address is valid for taxability but has not been validated for shipping.\n* invalid - Address is invalid.\n* not_validated - Address is not yet validated.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
          }).annotate({
            description: 'Parameters for billing_address\n',
            jsonSchemaExamples: [null],
            jsonSchemaDeprecated: false,
          }),
          shipping_address: Schema.Struct({
            line1: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 150, {
                  expected: 'a string of at most 150 characters',
                }),
              ).annotate({
                description: 'Address line 1\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            line2: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 150, {
                  expected: 'a string of at most 150 characters',
                }),
              ).annotate({
                description: 'Address line 2\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            line3: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 150, {
                  expected: 'a string of at most 150 characters',
                }),
              ).annotate({
                description: 'Address line 3\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            city: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description: 'The name of the city.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            state_code: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description:
                  'The [ISO 3166-2 state/province code](https://www.iso.org/obp/ui/#search/code)\nwithout the country prefix. Currently supported for USA, Canada and India. For instance, for Arizona (USA), set `state_code`\nas `AZ`\n(not `US-AZ`\n). For Tamil Nadu (India), set as `TN`\n(not `IN-TN`\n). For British Columbia (Canada), set as `BC`\n(not `CA-BC`\n).\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            zip: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 20, {
                  expected: 'a string of at most 20 characters',
                }),
              ).annotate({
                description:
                  'Zip or postal code. The number of characters is validated according to the rules [specified here](https://chromium-i18n.appspot.com/ssl-address)\n.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            country: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description:
                  'The billing address country of the customer. Must be one of [ISO 3166 alpha-2 country code](https://www.iso.org/iso-3166-country-codes.html)\n.\n\n**Note**:\nIf you enter an invalid country code, the system will return an error.  \n**Brexit**\n\nIf you have enabled [EU VAT](https://www.chargebee.com/docs/eu-vat.html) in 2021 or later, or have [manually enable](https://www.chargebee.com/docs/brexit.html#what-needs-to-be-done-in-chargebee) the Brexit configuration, then `XI` (the code for **United Kingdom - Northern Ireland**) is available as an option.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            validation_status: Schema.Literals([
              'not_validated',
              'valid',
              'partially_valid',
              'invalid',
            ])
              .pipe(Schema.withDecodingDefaultType(Effect.succeed('not_validated')))
              .annotate({
                description:
                  'The address verification status.\n\n* partially_valid - The address is valid for taxability but has not been validated for shipping.\n* invalid - Address is invalid.\n* not_validated - Address is not yet validated.\n* valid - Address was validated successfully.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
          }).annotate({
            description: 'Parameters for shipping_address\n',
            jsonSchemaExamples: [null],
            jsonSchemaDeprecated: false,
          }),
          customer: Schema.optionalKey(
            Schema.Struct({
              vat_number: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 20, {
                    expected: 'a string of at most 20 characters',
                  }),
                ).annotate({
                  description:
                    'VAT number of this customer. If not provided then taxes are not calculated for the estimate. Applicable only when taxes are configured for the EU or UK region. VAT validation is not done for this.\n',
                  jsonSchemaExamples: [null],
                  jsonSchemaDeprecated: false,
                }),
              ),
              vat_number_prefix: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 10, {
                    expected: 'a string of at most 10 characters',
                  }),
                ).annotate({
                  description:
                    "An overridden value for the first two characters of the [full VAT number](https://en.wikipedia.org/wiki/VAT_identification_number).\nOnly applicable specifically for customers with [billing_address](/docs/api/customers/customer-object#billing_address)\n\n`country`\nas `XI`\n(which is **United Kingdom - Northern Ireland**\n).\n\nWhen you have enabled [EU VAT](https://www.chargebee.com/docs/eu-vat.html)\nin 2021 or have [manually enabled](https://www.chargebee.com/docs/brexit.html#what-needs-to-be-done-in-chargebee)\nthe Brexit configuration, you have the option of setting [billing_address](/docs/api/customers/customer-object#billing_address)\n\n`country`\nas `XI`.\nThat's the code for **United Kingdom - Northern Ireland** .\nThe first two characters of the VAT number in such a case is\n`XI`\nby default. However, if the VAT number was registered in UK, the value should be `GB`.\nSet\n`vat_number_prefix`\nto `GB`\nfor such cases.\n",
                  jsonSchemaExamples: [null],
                  jsonSchemaDeprecated: false,
                }),
              ),
              registered_for_gst: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Confirms that a customer is registered under GST. If set to `true`\nthen the [Reverse Charge Mechanism](https://www.chargebee.com/docs/australian-gst.html#reverse-charge-mechanism)\nis applicable. This field is applicable only when Australian GST is configured for your site.\n',
                    jsonSchemaExamples: [null],
                    jsonSchemaDeprecated: false,
                  }),
              ),
            }).annotate({
              description: 'Parameters for customer\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          billing_override: Schema.optionalKey(
            Schema.Struct({
              max_excess_payment_usage: Schema.optionalKey(
                Schema.BigIntFromString.check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(-1n),
                ).annotate({
                  description:
                    'Maximum amount of [excess payments](/docs/api/customers/customer-object#excess_payments) that can be automatically applied to a single invoice associated with this subscription.\n\n**Supported values:**\n\n* `-1`: Set to `-1` to reset the subscription-level limit. In this case, the site-level configuration will apply, whether it is configured to Auto Apply or Do Not Auto Apply excess payments.\n* `0`: Disable auto-application for the subscription. No excess payments will be automatically applied to invoices.\n* Any positive value: Specifies the maximum amount of excess payments that can be automatically applied to a single invoice for this subscription.\n',
                  jsonSchemaExamples: [null],
                  jsonSchemaDeprecated: false,
                }),
              ),
              max_refundable_credits_usage: Schema.optionalKey(
                Schema.BigIntFromString.check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(-1n),
                ).annotate({
                  description:
                    'Maximum amount of [refundable credits](/docs/api/customers/customer-object#refundable_credits) that can be automatically applied to a single invoice associated with this subscription.\n\n**Supported values:**\n\n* `-1`: Set to `-1` to reset the subscription-level limit. In this case, the site-level configuration will apply, whether it is configured to Auto Apply or Do Not Auto Apply refundable credits.\n* `0`: Disable auto-application for the subscription. No refundable credits will be automatically applied to invoices.\n* Any positive value: Specifies the maximum amount of refundable credits that can be automatically applied to a single invoice for this subscription.\n',
                  jsonSchemaExamples: [null],
                  jsonSchemaDeprecated: false,
                }),
              ),
            }).annotate({
              description: 'Parameters for billing_override\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          subscription_items: Schema.optionalKey(
            Schema.Struct({
              item_price_id: Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 100, {
                        expected: 'a string of at most 100 characters',
                      }),
                    ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description: 'The unique identifier of the item price.\n',
                jsonSchemaExamples: [null],
              }),
              quantity: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
                        .annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                    ),
                  ),
                ).annotate({
                  description: 'The quantity of the item purchased\n',
                  jsonSchemaExamples: [null],
                }),
              ),
              quantity_in_decimal: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 33, {
                          expected: 'a string of at most 33 characters',
                        }),
                      ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                    ),
                  ),
                ).annotate({
                  description:
                    'The decimal representation of the quantity of the item purchased. Can be provided for quantity-based item prices and only when [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
                  jsonSchemaExamples: [null],
                }),
              ),
              unit_price: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.BigIntFromString.check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                        Schema.isGreaterThanOrEqualToBigInt(0n),
                      ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                    ),
                  ),
                ).annotate({
                  description:
                    "The price/per unit price of the item. When not provided, [the value set](/docs/api/item_prices/item-price-object)\nfor the item price is used. This is only applicable when the `pricing_model`\nof the item price is `flat_fee`\nor `per_unit`.\nAlso, it is only allowed when [price overriding](https://www.chargebee.com/docs/price-override.html)\nis enabled for the site. The value depends on the type of currency. If `changes_scheduled_at`\nis in the past and a `unit_price`\nis not passed, then the item price's current unit price is considered even if the item price did not exist on the date as of when the change is scheduled.\n",
                  jsonSchemaExamples: [null],
                }),
              ),
              unit_price_in_decimal: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 39, {
                          expected: 'a string of at most 39 characters',
                        }),
                      ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                    ),
                  ),
                ).annotate({
                  description:
                    "When [price overriding](https://www.chargebee.com/docs/price-override.html)\nis enabled for the site, the price or per-unit price of the item can be set here. The [value set for the item price](/docs/api/item_prices/item_price-object#price)\nis used by default. Provide the value as a decimal string in major units of the currency. Can be provided only when [multi-decimal pricing](/docs/api/getting-started)\nis enabled. If `changes_scheduled_at`\nis in the past and a `unit_price_in_decimal`\nis not passed, then the item price's current unit price is considered even if the item price did not exist on the date as of when the change is scheduled.\n",
                  jsonSchemaExamples: [null],
                }),
              ),
              billing_cycles: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
                        .annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                    ),
                  ),
                ).annotate({
                  description:
                    'For the plan-item price:\nthe value determines the number of billing cycles the subscription runs before canceling automatically. If not provided, then [the value set](/docs/api/item_prices/item-price-object)\nfor the plan-item price is used.\n\nFor addon-item prices:\nIf [addon billing cycles](https://www.chargebee.com/docs/2.0/addons-billingcycle.html)\nare enabled then this is the number of subscription billing cycles for which the addon is included. If not provided, then [the value set under attached addons](/docs/api/attached_items/attached-item-object)\nis used. Further, if that value is not provided, then [the value set for the addon-item price](/docs/api/item_prices/item-price-object)\nis used.\n',
                  jsonSchemaExamples: [null],
                }),
              ),
              trial_end: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt())
                        .annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                    ),
                  ),
                ).annotate({
                  description:
                    'The date/time when the trial period of the item ends. Applies to plan-items and--when [enabled](https://www.chargebee.com/docs/2.0/addons-trial.html)\n--addon-items as well.\n',
                  jsonSchemaExamples: [null],
                }),
              ),
              service_period_days: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(
                          Schema.isInt32(),
                          Schema.isGreaterThanOrEqualTo(1),
                          Schema.isLessThanOrEqualTo(4000),
                        )
                        .annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                    ),
                  ),
                ).annotate({
                  description: 'The service period of the item in days from the day of charge.\n',
                  jsonSchemaExamples: [null],
                }),
              ),
              charge_on_event: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.Literals([
                        'subscription_creation',
                        'subscription_trial_start',
                        'plan_activation',
                        'subscription_activation',
                        'contract_termination',
                      ]).annotate({
                        description:
                          'When `charge_on_option`\noption is set to `on_event`\n, this parameter specifies the event at which the charge-item is applied to the subscription. This parameter only applies to charge-items.\n\n* contract_termination -\n  when a contract term is [terminated](/docs/api/subscriptions/cancel-subscription-for-items#contract_term_cancel_option)\n  .\n* subscription_trial_start - the time when the trial period of the subscription begins.\n* plan_activation - same as subscription activation, but also includes the case when the plan-item of the subscription is changed.\n* subscription_activation -\n  the moment a subscription enters an `active`\n  or `non-renewing`\n  state. Also includes reactivations of canceled subscriptions.\n* subscription_creation - the time of creation of the subscription.\n',
                        jsonSchemaExamples: [null],
                        jsonSchemaDeprecated: false,
                      }),
                    ),
                  ),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              charge_once: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                    ),
                  ),
                ).annotate({
                  description:
                    'Indicates if the charge-item is to be charged only once or each time the `charge_on_event`\noccurs. This parameter only applies to charge-items.\n',
                  jsonSchemaExamples: [null],
                }),
              ),
              charge_on_option: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.Literals(['immediately', 'on_event']).annotate({
                        description:
                          'Indicates when the charge-item is to be charged. This parameter only applies to charge-items.\n\n* on_event -\n  The item is charged at the occurrence of the event specified as `charge_on_event`\n  .\n* immediately - The item is charged immediately on being added to the subscription.\n',
                        jsonSchemaExamples: [null],
                        jsonSchemaDeprecated: false,
                      }),
                    ),
                  ),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              description: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 2000, {
                          expected: 'a string of at most 2000 characters',
                        }),
                      ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                    ),
                  ),
                ).annotate({
                  description:
                    "**Limited availability**\n\nSubscription-level item descriptions are available only on sites where this feature is enabled. Please reach out to the Chargebee [support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support) to enable this feature.\n\nA description for this item that applies only to this subscription. When set, it is used on the customer-facing invoice instead of the description configured for the item price, and is returned as `entity_description` on the invoice [line item](/docs/api/invoices/invoice-object#invoice_line_items).\n\nOmit this parameter to retain the description currently stored for the item. Pass an empty value to remove it, after which the description configured for the item price is used.  \n**Constraints**\n\n* Maximum 500 characters.\n* Whether a description is shown on the invoice at all continues to be controlled by the item price's [show_description_in_invoices](/docs/api/item_prices#show_description_in_invoices) setting. This parameter determines which description is shown, not whether one is shown.\n",
                  jsonSchemaExamples: [null],
                }),
              ),
              proration_type: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.Literals(['full_term', 'partial_term', 'none']).annotate({
                        description:
                          "**Note**\nApplicable only for item prices with:\n\n* [item_type](/docs/api/item_prices/item_price-object#item_type) = `addon`.\n* [pricing_model](/docs/api/item_prices/item_price-object#pricing_model) = `per_unit`.\n\nSpecifies how to manage charges or credits for the addon item price for this subscription update estimate. You may use this parameter only if the change to the subscription takes effect [immediately](/docs/api/subscriptions/update-subscription-for-items#change_option).  \n**Note** :\nIf you don't provide a value, Chargebee determines the proration logic based on the following precedence: this parameter \\> [prorate](/docs/api/estimates/estimate-object)\nparameter \\> [item_price.proration_type](/docs/api/item_prices/item_price-object#proration_type)\n> [site-wide proration](https://www.chargebee.com/docs/2.0/proration.html#proration-for-subscription-change)\n> setting.\n\n* none - Don't apply any charges or credits for the addon.\n* partial_term - Prorate the charges or credits for the rest of the current term.\n* full_term - Charge the full price of the addon or give the full credit. Don't apply any proration.\n",
                        jsonSchemaExamples: [null],
                        jsonSchemaDeprecated: false,
                      }),
                    ),
                  ),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
            }).annotate({
              description: 'Parameters for subscription_items\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          discounts: Schema.Struct({
            apply_on: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.Literals(['invoice_amount', 'specific_item_price']).annotate({
                      description:
                        'The amount on the invoice to which the discount is applied.\n\n* invoice_amount -\n  The discount is applied to the invoice `sub_total`\n  .\n* specific_item_price -\n  The discount is applied to the `invoice.line_item.amount`\n  that corresponds to the item price specified by `item_price_id`\n  .\n',
                      jsonSchemaExamples: [null],
                      jsonSchemaDeprecated: false,
                    }),
                  ),
                ),
              ).annotate({ jsonSchemaExamples: [null] }),
            ),
            duration_type: Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['one_time', 'forever', 'limited_period'])
                    .pipe(Schema.withDecodingDefaultType(Effect.succeed('forever')))
                    .annotate({
                      description:
                        'Specifies the time duration for which this discount is attached to the subscription.\n\n* forever -\n  The discount is attached to the subscription and applied on the invoices till it is [explicitly removed](/docs/api/subscriptions/update-subscription-for-items#discounts_operation_type)\n  .\n* limited_period -\n  The discount is attached to the subscription and applied on the invoices for a limited duration. This duration starts from the point it is applied to an invoice for the first time and expires after a period specified by `period`\n  and `period_unit`\n  .\n* one_time -\n  The discount stays attached to the subscription till it is applied on an invoice **once**.\n  It is removed after that from the subscription.\n',
                      jsonSchemaExamples: [null],
                      jsonSchemaDeprecated: false,
                    }),
                ),
              ),
            ).annotate({ jsonSchemaExamples: [null] }),
            percentage: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(
                      Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    )
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isGreaterThanOrEqualTo(0.01), Schema.isLessThanOrEqualTo(100))
                      .annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description:
                  'The percentage of the original amount that should be deducted from it.\n',
                jsonSchemaExamples: [null],
              }),
            ),
            amount: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.BigIntFromString.check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                      Schema.isGreaterThanOrEqualToBigInt(0n),
                    ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description:
                  'The value of the discount. [The format of this value](/docs/api/currencies)\ndepends on the kind of currency.\n',
                jsonSchemaExamples: [null],
              }),
            ),
            period: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
                      .annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description:
                  'The duration of time for which the discount is attached to the subscription, in `period_units`.\nApplicable only when `duration_type`\nis `limited_period`.\n',
                jsonSchemaExamples: [null],
              }),
            ),
            period_unit: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.Literals(['day', 'week', 'month', 'year']).annotate({
                      description:
                        'The unit of time for `period`.\nApplicable only when `duration_type`\nis `limited_period`.\n\n* day - A period of 24 hours.\n* week - A period of 7 days.\n* month - A period of 1 calendar month.\n* year - A period of 1 calendar year.\n',
                      jsonSchemaExamples: [null],
                      jsonSchemaDeprecated: false,
                    }),
                  ),
                ),
              ).annotate({ jsonSchemaExamples: [null] }),
            ),
            included_in_mrr: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    )
                      .pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      )
                      .annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description:
                  'The discount is included in MRR calculations for your site. This attribute is only applicable when `duration_type`\nis `one_time`\nand when the [feature is enabled](https://www.chargebee.com/docs/reporting.html#dashboards_flexible-mrr-calculation)\nin Chargebee. Also, If the [site-level setting](https://www.chargebee.com/docs/reporting.html#chart_flexible-mrr-calculation)\nis to exclude one-time discounts from MRR calculations, this value is always returned `false`.\n',
                jsonSchemaExamples: [null],
              }),
            ),
            item_price_id: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 100, {
                        expected: 'a string of at most 100 characters',
                      }),
                    ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description:
                  'The [id of the item price](/docs/api/subscriptions/subscription-object#subscription_items_item_price_id)\nin the subscription to which the discount is to be applied. Relevant only when `apply_on`\n= `specific_item_price`.\n',
                jsonSchemaExamples: [null],
              }),
            ),
            quantity: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
                      .annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description:
                  'Specifies the number of free units provided for the item, without affecting the total quantity sold\n',
                jsonSchemaExamples: [null],
              }),
            ),
            operation_type: Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['add', 'remove']).annotate({
                    description:
                      'The operation to be carried out for the discount.\n\n* add - The discount is attached to the subscription.\n* remove -\n  The discount (given by `discounts[id]`\n  ) is removed from the subscription. Subsequent invoices will no longer have the discount applied. **Tip:**\n  If you want to replace a discount, `remove`\n  it and `add`\n  another in the same API call.\n',
                    jsonSchemaExamples: [null],
                    jsonSchemaDeprecated: false,
                  }),
                ),
              ),
            ).annotate({ jsonSchemaExamples: [null] }),
            id: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description:
                  'An immutable unique id for the discount. It is always auto-generated.\n',
                jsonSchemaExamples: [null],
              }),
            ),
            description: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 100, {
                        expected: 'a string of at most 100 characters',
                      }),
                    ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({ jsonSchemaExamples: [null] }),
            ),
          }).annotate({
            description: 'Parameters for discounts\n',
            jsonSchemaExamples: [null],
            jsonSchemaDeprecated: false,
          }),
          item_tiers: Schema.Struct({
            item_price_id: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 100, {
                        expected: 'a string of at most 100 characters',
                      }),
                    ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description:
                  'The id of the item price for which the tier price is being overridden.\n',
                jsonSchemaExamples: [null],
              }),
            ),
            starting_unit: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
                      .annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description: 'The lowest value in the quantity tier.\n',
                jsonSchemaExamples: [null],
              }),
            ),
            ending_unit: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32())
                      .annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description: 'The highest value in the quantity tier.\n',
                jsonSchemaExamples: [null],
              }),
            ),
            price: Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                    Schema.isGreaterThanOrEqualToBigInt(0n),
                  )
                    .pipe(Schema.withDecodingDefaultType(Effect.succeed(0n)))
                    .annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                ),
              ),
            ).annotate({
              description:
                'The overridden price of the tier. The value depends on the [type of currency](/docs/api/estimates)\n.\n',
              jsonSchemaExamples: [null],
            }),
            starting_unit_in_decimal: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 33, {
                        expected: 'a string of at most 33 characters',
                      }),
                    ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description:
                  'The decimal representation of the lowest value of quantity in this tier. This is zero for the lowest tier. For all other tiers, it is the same as `ending_unit_in_decimal`\nof the next lower tier. Returned only when the pricing_model is `tiered`\n, `volume`\nor `stairstep`\nand [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
                jsonSchemaExamples: [null],
              }),
            ),
            ending_unit_in_decimal: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 33, {
                        expected: 'a string of at most 33 characters',
                      }),
                    ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description:
                  'The decimal representation of the highest value of quantity in this tier. This attribute is not applicable for the highest tier. For all other tiers, it must be equal to the `starting_unit_in_decimal`\nof the next higher tier. Returned only when the pricing_model is `tiered`\n, `volume`\nor `stairstep`\nand [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
                jsonSchemaExamples: [null],
              }),
            ),
            price_in_decimal: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 39, {
                        expected: 'a string of at most 39 characters',
                      }),
                    ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description:
                  'The decimal representation of the per-unit price for the tier when the `pricing_model`\nis `tiered`\nor `volume`.\nWhen the `pricing_model`\nis `stairstep`\n, it is the decimal representation of the total price for the item. The value is in major units of the currency. Returned when the plan is quantity-based and [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
                jsonSchemaExamples: [null],
              }),
            ),
            pricing_type: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.Literals(['per_unit', 'flat_fee', 'package']).annotate({
                      description:
                        'Pricing type for the tier.\n\n* package - Indicates that the tier pricing is based on a package of units. Customers are charged for each block or package of units. For example, if the package size is 100 units and the cost per block is $20 consuming 400 units will result in a charge of $80 (4 × $20).\n* flat_fee -\n  Indicates that the tier pricing is a flat fee, applied to the entire tier regardless of the number of units consumed. For the **stairstep**\n  pricing model, `pricing_type`\n  will be set to `flat_fee`\n  by default. For example, if the flat fee for a tier is $100, the customer pays $100 whether they consume 1 unit or the maximum number of units within that tier.\n* per_unit - Indicates that the tier pricing is based on individual units. Customers are charged a fixed price per unit. For example, if the price per unit is $2 and the customer consumes 150 units, they will be charged $300 (150 × $2).\n',
                      jsonSchemaExamples: [null],
                      jsonSchemaDeprecated: false,
                    }),
                  ),
                ),
              ).annotate({ jsonSchemaExamples: [null] }),
            ),
            package_size: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
                      .annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description:
                  'Package size for the tier when pricing type is `package`.\nSpecify the number of units that make up one package. For example, if 1000 API hits are grouped into a single package, set the package size to 1000.\n',
                jsonSchemaExamples: [null],
              }),
            ),
          }).annotate({
            description: 'Parameters for item_tiers\n',
            jsonSchemaExamples: [null],
            jsonSchemaDeprecated: false,
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
