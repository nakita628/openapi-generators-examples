import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
  PricingPageSessionSchema,
} from '../components'

export const pricingPageSessionsHandler = new Hono()
  .post(
    '/pricing_page_sessions/create_for_existing_subscription',
    describeRoute({
      tags: ['pricing_page_sessions'],
      summary: 'Create pricing page for existing subscription',
      description:
        "This endpoint streamlines the generation of a pricing page session to enable subscription [upgrade](https://www.chargebee.com/docs/2.0/proration.html#introduction_proration)\n, and [downgrade](https://www.chargebee.com/docs/2.0/proration.html#introduction_proration)\nworkflows using Chargebee's hosted pricing pages ([Atomic Pricing](https://www.atomicpricing.com/)\n). By providing a subscription ID as a parameter, you will obtain a hosted pricing page session URL.  \nNote: [Full access key](https://www.chargebee.com/docs/api_keys.html#types-of-api-keys_full-access-key)\nauthentication is needed for this API request.\n",
      operationId: 'create_pricing_page_for_existing_subscription',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({
                    pricing_page_session: PricingPageSessionSchema.meta({
                      description: 'Resource object representing pricing_page_session\n',
                    }),
                  })
                  .meta({ examples: [null] }),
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
      z.object({
        'chargebee-request-origin-device': z
          .string()
          .meta({
            description: 'The device from which the customer has made the request',
            examples: ['Android'],
          })
          .exactOptional(),
        'chargebee-request-origin-user': z
          .email()
          .meta({
            description:
              'The email address of your customer/user. Use this when the email address has only ASCII characters.',
            examples: ['user@example.com'],
          })
          .exactOptional(),
        'chargebee-request-origin-user-encoded': z
          .email()
          .meta({
            description:
              'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
            examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
          })
          .exactOptional(),
        'chargebee-request-origin-ip': z
          .string()
          .regex(
            /^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\-]*[a-fA-F0-9])\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$/,
          )
          .meta({
            description: 'The IP address of the customer where the request originated',
            examples: ['192.168.1.2'],
          })
          .exactOptional(),
        'chargebee-event-actions': z
          .literal('all-disabled')
          .meta({ description: 'skip all actions to be done on the events' })
          .exactOptional(),
        'chargebee-event-email': z
          .literal('all-disabled')
          .meta({ description: 'skip only emails' })
          .exactOptional(),
        'chargebee-event-webhook': z
          .literal('all-disabled')
          .meta({ description: ' skip only webhooks' })
          .exactOptional(),
        'chargebee-business-entity-id': z
          .string()
          .max(50)
          .meta({
            description:
              'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          })
          .exactOptional(),
      }),
    ),
    validator(
      'form',
      z
        .object({
          redirect_url: z
            .string()
            .max(250)
            .meta({
              description:
                'The customers will be redirected to this URL upon successful checkout.\n',
              examples: [null],
              deprecated: false,
            })
            .exactOptional(),
          custom: z
            .any()
            .meta({
              description:
                'JSON object of custom attributes (key-value pairs) used for pricing page targeting or content. [Configure](https://www.chargebee.com/docs/retention/settings-and-installation/chargebee-retention-field-mappings) custom attributes in the dashboard.\n',
              examples: [null],
              deprecated: false,
            })
            .exactOptional(),
          pricing_page: z
            .object({
              id: z
                .string()
                .max(50)
                .meta({
                  description:
                    'The unique identifier of the pricing table for which the hosted page is created. See [documentation](https://www.chargebee.com/docs/growth/offers/customize-pricing-table#obtain-the-pricing-table-id) to obtain the pricing table id from Chargebee Growth. If you want the pricing table to be auto-selected based on your [Play configuration](https://www.chargebee.com/docs/growth/plays/plays-overview) in Chargebee Growth, do not pass this parameter.  \n\n**Required if**\nYou are on the legacy version of Pricing Tables (i.e. Atomic Pricing). See [documentation](https://www.chargebee.com/docs/billing/2.0/hosted-capabilities/customize-pricing-table#obtain-the-site-id-and-pricing-table-id) to obtain the pricing table id.\n\n\n',
                  examples: [null],
                  deprecated: false,
                })
                .exactOptional(),
            })
            .meta({
              description: 'Parameters for pricing page\n',
              examples: [null],
              deprecated: false,
            })
            .exactOptional(),
          subscription: z
            .looseObject({
              id: z
                .string()
                .max(50)
                .meta({
                  description:
                    'The unique identifier of an existing subscription for which the hosted pricing page is created.\n',
                  examples: [null],
                  deprecated: false,
                }),
            })
            .meta({
              description: 'Parameters for subscription\n',
              examples: [null],
              deprecated: false,
            })
            .exactOptional(),
          contract_term: z
            .object({
              action_at_term_end: z
                .enum(['renew', 'evergreen', 'cancel', 'renew_once'])
                .default('renew')
                .meta({
                  description:
                    'Action to be taken when the contract term completes.\n\n* evergreen - Contract term completes and the subscription renews.\n* cancel - Contract term completes and subscription is canceled.\n* renew -\n  * Contract term completes and a new contract term is started for the default number of billing cycles.\n  * The `action_at_term_end` for the new contract term is set to `renew`.\n* renew_once -\n  Used when you want to renew the contract term just once. Does the following:\n\n  * Contract term completes and a new contract term is started for the number of billing cycles specified in [`contract_term_billing_cycle_on_renewal`](/docs/api/subscriptions/create-subscription-for-items#contract_term_billing_cycle_on_renewal).\n  * The `action_at_term_end` for the new contract term is set to `cancel`.\n',
                  examples: [null],
                  deprecated: false,
                })
                .exactOptional(),
              cancellation_cutoff_period: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                )
                .default(0)
                .meta({
                  description:
                    'The number of days before [`contract_end`](/docs/api/contract_terms/contract_term-object#contract_end)\n, during which the customer is barred from canceling the contract term. The customer is allowed to cancel the contract term via the Self-Serve Portal only before this period. This allows you to have sufficient time for processing the contract term closure.\n',
                  examples: [null],
                  deprecated: false,
                })
                .exactOptional(),
            })
            .meta({
              description: 'Parameters for contract_term\n',
              examples: [null],
              deprecated: false,
            })
            .exactOptional(),
          discounts: z
            .object({
              apply_on: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z
                      .enum(['invoice_amount', 'specific_item_price'])
                      .meta({
                        description:
                          'The amount on the invoice to which the discount is applied.\n\n* invoice_amount -\n  The discount is applied to the invoice `sub_total`.  \n  **Note:**\n  This enum value is not supported for `pricing_page_sessions` resource, soon this value will be available for this resource. For more details please reach out to [atomic-pricing@chargebee.com](mailto:atomic-pricing@chargebee.com)\n* specific_item_price -\n  The discount is applied to the `invoice.line_item.amount`\n  that corresponds to the item price specified by `item_price_id`\n  .\n',
                        examples: [null],
                        deprecated: false,
                      }),
                  ),
                )
                .meta({ examples: [null] })
                .exactOptional(),
              duration_type: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z
                      .enum(['one_time', 'forever', 'limited_period'])
                      .default('forever')
                      .meta({
                        description:
                          'Specifies the time duration for which this discount is attached to the subscription.\n\n* forever -\n  The discount is attached to the subscription and applied on the invoices till it is [explicitly removed](/docs/api/subscriptions/update-subscription-for-items#discounts_operation_type)\n  .\n* one_time -\n  The discount stays attached to the subscription till it is applied on an invoice **once**.\n  It is removed after that from the subscription.\n* limited_period -\n  The discount is attached to the subscription and applied on the invoices for a limited duration. This duration starts from the point it is applied to an invoice for the first time and expires after a period specified by `period`\n  and `period_unit`\n  .\n',
                        examples: [null],
                        deprecated: false,
                      }),
                  ),
                )
                .meta({ examples: [null] }),
              percentage: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().min(0.01).max(100),
                      )
                      .meta({ examples: [null], deprecated: false }),
                  ),
                )
                .meta({
                  description:
                    'The percentage of the original amount that should be deducted from it.\n',
                  examples: [null],
                })
                .exactOptional(),
              amount: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.coerce
                      .bigint()
                      .pipe(z.int64().min(0n))
                      .meta({ examples: [null], deprecated: false }),
                  ),
                )
                .meta({
                  description:
                    'The value of the discount. The format of this value depends on the kind of [currency](/docs/api/currencies)\nyou want to use for a discount. This is only applicable when [`type`](/docs/api/discounts/discount-object#type)\nis `fixed_amount`\n.\n',
                  examples: [null],
                })
                .exactOptional(),
              period: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32().min(1),
                      )
                      .meta({ examples: [null], deprecated: false }),
                  ),
                )
                .meta({
                  description:
                    'The duration of time for which the discount is attached to the subscription, in `period_units`.\nApplicable only when `duration_type`\nis `limited_period`\n.\n',
                  examples: [null],
                })
                .exactOptional(),
              period_unit: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z
                      .enum(['day', 'week', 'month', 'year'])
                      .meta({
                        description:
                          'The unit of time for `period`.\nApplicable only when `duration_type`\nis `limited_period`\n.\n\n* day - A period of 24 hours.\n* month - A period of 1 calendar month.\n* year - A period of 1 calendar year.\n* week - A period of 7 days.\n',
                        examples: [null],
                        deprecated: false,
                      }),
                  ),
                )
                .meta({ examples: [null] })
                .exactOptional(),
              included_in_mrr: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.stringbool().meta({ examples: [null], deprecated: false })),
                )
                .meta({
                  description:
                    'The discount is included in MRR calculations for your site. This attribute is only applicable when `duration_type`\nis `one_time`\nand when the [feature is enabled](https://www.chargebee.com/docs/reporting.html#dashboards_flexible-mrr-calculation)\nin Chargebee. Also, If the [site-level setting](https://www.chargebee.com/docs/reporting.html#chart_flexible-mrr-calculation)\nis to exclude one-time discounts from MRR calculations, this value is always returned `false`\n.\n',
                  examples: [null],
                })
                .exactOptional(),
              item_price_id: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z
                      .string()
                      .max(100)
                      .meta({ examples: [null], deprecated: false }),
                  ),
                )
                .meta({
                  description:
                    'The [id of the item price](/docs/api/subscriptions/subscription-object#subscription_items_item_price_id)\nin the subscription to which the discount is to be applied. Relevant only when `apply_on`\n= `specific_item_price`\n.\n',
                  examples: [null],
                })
                .exactOptional(),
              quantity: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32().min(1),
                      )
                      .meta({ examples: [null], deprecated: false }),
                  ),
                )
                .meta({
                  description:
                    'Specifies the number of free units provided for the item, without affecting the total quantity sold\n',
                  examples: [null],
                })
                .exactOptional(),
              label: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z
                      .string()
                      .max(100)
                      .meta({ examples: [null], deprecated: false }),
                  ),
                )
                .meta({ description: 'Label for the discount\n', examples: [null] })
                .exactOptional(),
            })
            .meta({
              description: 'Parameters for discounts\n',
              examples: [null],
              deprecated: false,
            })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pricing_page_sessions/create_for_new_subscription',
    describeRoute({
      tags: ['pricing_page_sessions'],
      summary: 'Create pricing page for new subscription',
      description:
        "This endpoint streamlines the generation of a pricing page session to enable new subscription creation workflows using Chargebee's hosted pricing pages ([Atomic Pricing](https://www.atomicpricing.com/)\n). By providing a subscription ID and/or customer ID as a parameter, you'll obtain a pricing page session URL.  \nNote: [Full access key](https://www.chargebee.com/docs/api_keys.html#types-of-api-keys_full-access-key)\nauthentication is needed for this API request.\n",
      operationId: 'create_pricing_page_for_new_subscription',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({
                    pricing_page_session: PricingPageSessionSchema.meta({
                      description: 'Resource object representing pricing_page_session\n',
                    }),
                  })
                  .meta({ examples: [null] }),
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
      z.object({
        'chargebee-request-origin-device': z
          .string()
          .meta({
            description: 'The device from which the customer has made the request',
            examples: ['Android'],
          })
          .exactOptional(),
        'chargebee-request-origin-user': z
          .email()
          .meta({
            description:
              'The email address of your customer/user. Use this when the email address has only ASCII characters.',
            examples: ['user@example.com'],
          })
          .exactOptional(),
        'chargebee-request-origin-user-encoded': z
          .email()
          .meta({
            description:
              'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
            examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
          })
          .exactOptional(),
        'chargebee-request-origin-ip': z
          .string()
          .regex(
            /^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\-]*[a-fA-F0-9])\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$/,
          )
          .meta({
            description: 'The IP address of the customer where the request originated',
            examples: ['192.168.1.2'],
          })
          .exactOptional(),
        'chargebee-event-actions': z
          .literal('all-disabled')
          .meta({ description: 'skip all actions to be done on the events' })
          .exactOptional(),
        'chargebee-event-email': z
          .literal('all-disabled')
          .meta({ description: 'skip only emails' })
          .exactOptional(),
        'chargebee-event-webhook': z
          .literal('all-disabled')
          .meta({ description: ' skip only webhooks' })
          .exactOptional(),
        'chargebee-business-entity-id': z
          .string()
          .max(50)
          .meta({
            description:
              'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          })
          .exactOptional(),
      }),
    ),
    validator(
      'form',
      z
        .object({
          redirect_url: z
            .string()
            .max(250)
            .meta({
              description:
                'The customers will be redirected to this URL upon successful checkout.\n',
              examples: [null],
              deprecated: false,
            })
            .exactOptional(),
          business_entity_id: z
            .string()
            .max(50)
            .meta({
              description:
                'Sets the [context](/docs/api/business_entities) for this operation to the [business entity](/docs/api/business_entities) specified. Applicable only when multiple business entities have been created for the site. When this parameter is provided, new subscription and customer resources are created within the business entity.\n',
              examples: [null],
              deprecated: false,
            })
            .exactOptional(),
          brand_id: z
            .string()
            .max(50)
            .meta({
              description:
                'The unique ID of the [brand](/docs/api/brands) this pricing page session should be linked to. Applicable only when multiple brands have been created for the site. The customer and subscription created through the session are linked to the same brand. An alternative way of passing this parameter is by means of the `chargebee-brand-id` custom HTTP header; when both are provided, they must specify the same brand.  \n**Default behavior**\n\n* When not provided, the default brand defined for the site is used.\n',
              examples: [null],
              deprecated: false,
            })
            .exactOptional(),
          auto_select_local_currency: z
            .stringbool()
            .default(false)
            .meta({
              description:
                "* **`false`:** The first currency in the dropdown list is selected.\n* **`true`:** Automatically determines the currency based on the visitor's geolocation. For example, if the visitor is from the United States and this flag is enabled, USD is selected as the currency-if it's available on the pricing page. Similarly, if the visitor is from India, INR is selected. If the visitor's country currency isn't available, the first currency in the dropdown list is selected.\n",
              examples: [null],
              deprecated: false,
            })
            .exactOptional(),
          custom: z
            .any()
            .meta({
              description:
                'JSON object of custom attributes (key-value pairs) used for pricing page targeting or content. [Configure](https://www.chargebee.com/docs/retention/settings-and-installation/chargebee-retention-field-mappings) custom attributes in the dashboard.\n',
              examples: [null],
              deprecated: false,
            })
            .exactOptional(),
          pricing_page: z
            .object({
              id: z
                .string()
                .max(50)
                .meta({
                  description:
                    'The unique identifier of the pricing table for which the hosted page is created. See [documentation](https://www.chargebee.com/docs/growth/offers/customize-pricing-table#obtain-the-pricing-table-id) to obtain the pricing table id from Chargebee Growth. If you want the pricing table to be auto-selected based on your [Play configuration](https://www.chargebee.com/docs/growth/plays/plays-overview) in Chargebee Growth, do not pass this parameter.  \n**Required if**\n\n* You are on the legacy version of Pricing Tables (i.e. Atomic Pricing). See [documentation](https://www.chargebee.com/docs/billing/2.0/hosted-capabilities/customize-pricing-table#obtain-the-site-id-and-pricing-table-id) to obtain the pricing table id.\n* Chargebee Growth is enabled for your site and either `customer[id]` is not provided or it does not identify an existing customer.\n',
                  examples: [null],
                  deprecated: false,
                })
                .exactOptional(),
            })
            .meta({
              description: 'Parameters for pricing page\n',
              examples: [null],
              deprecated: false,
            })
            .exactOptional(),
          subscription: z
            .looseObject({
              id: z
                .string()
                .max(50)
                .meta({
                  description:
                    'A unique and immutable identifier for the subscription. If not provided, it is autogenerated.\n',
                  examples: [null],
                  deprecated: false,
                })
                .exactOptional(),
            })
            .meta({
              description: 'Parameters for subscription\n',
              examples: [null],
              deprecated: false,
            })
            .exactOptional(),
          customer: z
            .looseObject({
              id: z
                .string()
                .max(50)
                .meta({
                  description:
                    'The unique ID of the customer for which this `hosted_page`\nshould be created. When not provided, a new customer is created with the ID set to the value provided for `subscription[id]`.\nIf `subscription[id]`\nis unavailable, then the customer ID is autogenerated.  \n**Required if**\n\n* Chargebee Growth is enabled for your site and `pricing_page[id]` is not provided.  \n**Constraints**\n\n* For Chargebee Growth auto-selection, when `pricing_page[id]` is not provided, must identify an existing customer in Chargebee. If the customer does not exist, the API returns a `resource_not_found` error.\n',
                  examples: [null],
                  deprecated: false,
                })
                .exactOptional(),
              email: z
                .email()
                .max(70)
                .meta({
                  description:
                    'Email of the customer. Configured email notifications will be sent to this email.\n',
                  examples: [null],
                  deprecated: false,
                })
                .exactOptional(),
              first_name: z
                .string()
                .max(150)
                .meta({
                  description:
                    'First name of the customer. If not provided it will be got from contact information entered in the hosted page\n',
                  examples: [null],
                  deprecated: false,
                })
                .exactOptional(),
              last_name: z
                .string()
                .max(150)
                .meta({
                  description:
                    'Last name of the customer. If not provided it will be got from contact information entered in the hosted page\n',
                  examples: [null],
                  deprecated: false,
                })
                .exactOptional(),
              company: z
                .string()
                .max(250)
                .meta({
                  description: 'Company name of the customer.\n',
                  examples: [null],
                  deprecated: false,
                })
                .exactOptional(),
              phone: z
                .string()
                .max(50)
                .meta({
                  description: 'Phone number of the customer\n',
                  examples: [null],
                  deprecated: false,
                })
                .exactOptional(),
              locale: z
                .string()
                .max(50)
                .meta({
                  description:
                    "Determines which region-specific language Chargebee uses to communicate with the customer. In the absence of the locale attribute, Chargebee will use your site's default language for customer communication.\n",
                  examples: [null],
                  deprecated: false,
                })
                .exactOptional(),
            })
            .meta({ description: 'Parameters for customer\n', examples: [null], deprecated: false })
            .exactOptional(),
          billing_address: z
            .object({
              first_name: z
                .string()
                .max(150)
                .meta({
                  description: 'The first name of the billing contact.\n',
                  examples: [null],
                  deprecated: false,
                })
                .exactOptional(),
              last_name: z
                .string()
                .max(150)
                .meta({
                  description: 'The last name of the billing contact.\n',
                  examples: [null],
                  deprecated: false,
                })
                .exactOptional(),
              email: z
                .email()
                .max(70)
                .meta({ description: 'The email address.\n', examples: [null], deprecated: false })
                .exactOptional(),
              company: z
                .string()
                .max(250)
                .meta({ description: 'The company name.\n', examples: [null], deprecated: false })
                .exactOptional(),
              phone: z
                .string()
                .max(50)
                .meta({ description: 'The phone number.\n', examples: [null], deprecated: false })
                .exactOptional(),
              line1: z
                .string()
                .max(150)
                .meta({ description: 'Address line 1\n', examples: [null], deprecated: false })
                .exactOptional(),
              line2: z
                .string()
                .max(150)
                .meta({ description: 'Address line 2\n', examples: [null], deprecated: false })
                .exactOptional(),
              line3: z
                .string()
                .max(150)
                .meta({ description: 'Address line 3\n', examples: [null], deprecated: false })
                .exactOptional(),
              city: z
                .string()
                .max(50)
                .meta({
                  description: 'The name of the city.\n',
                  examples: [null],
                  deprecated: false,
                })
                .exactOptional(),
              state_code: z
                .string()
                .max(50)
                .meta({
                  description:
                    'The [ISO 3166-2 state/province code](https://www.iso.org/obp/ui/#search/code)\nwithout the country prefix. Currently supported for USA, Canada and India. For instance, for Arizona (USA), set `state_code`\nas `AZ`\n(not `US-AZ`\n). For Tamil Nadu (India), set as `TN`\n(not `IN-TN`\n). For British Columbia (Canada), set as `BC`\n(not `CA-BC`\n).\n',
                  examples: [null],
                  deprecated: false,
                })
                .exactOptional(),
              state: z
                .string()
                .max(50)
                .meta({
                  description:
                    'The state/province name. Is set by Chargebee automatically for US, Canada and India If `state_code`\nis provided.\n',
                  examples: [null],
                  deprecated: false,
                })
                .exactOptional(),
              zip: z
                .string()
                .max(20)
                .meta({
                  description:
                    'Zip or postal code. The number of characters is validated according to the rules [specified here](https://chromium-i18n.appspot.com/ssl-address)\n.\n',
                  examples: [null],
                  deprecated: false,
                })
                .exactOptional(),
              country: z
                .string()
                .max(50)
                .meta({
                  description:
                    'The billing address country of the customer. Must be one of [ISO 3166 alpha-2 country code](https://www.iso.org/iso-3166-country-codes.html)\n.\n\n**Note**:\nIf you enter an invalid country code, the system will return an error.  \n**Brexit**\n\nIf you have enabled [EU VAT](https://www.chargebee.com/docs/eu-vat.html) in 2021 or later, or have [manually enable](https://www.chargebee.com/docs/brexit.html#what-needs-to-be-done-in-chargebee) the Brexit configuration, then `XI` (the code for **United Kingdom - Northern Ireland**) is available as an option.\n',
                  examples: [null],
                  deprecated: false,
                })
                .exactOptional(),
              validation_status: z
                .enum(['not_validated', 'valid', 'partially_valid', 'invalid'])
                .default('not_validated')
                .meta({
                  description:
                    'The address verification status.\n\n* valid - Address was validated successfully.\n* partially_valid - The address is valid for taxability but has not been validated for shipping.\n* invalid - Address is invalid.\n* not_validated - Address is not yet validated.\n',
                  examples: [null],
                  deprecated: false,
                })
                .exactOptional(),
            })
            .meta({
              description: 'Parameters for billing_address\n',
              examples: [null],
              deprecated: false,
            })
            .exactOptional(),
          shipping_address: z
            .object({
              first_name: z
                .string()
                .max(150)
                .meta({
                  description: 'The first name of the contact.\n',
                  examples: [null],
                  deprecated: false,
                })
                .exactOptional(),
              last_name: z
                .string()
                .max(150)
                .meta({
                  description: 'The last name of the contact.\n',
                  examples: [null],
                  deprecated: false,
                })
                .exactOptional(),
              email: z
                .email()
                .max(70)
                .meta({ description: 'The email address.\n', examples: [null], deprecated: false })
                .exactOptional(),
              company: z
                .string()
                .max(250)
                .meta({ description: 'The company name.\n', examples: [null], deprecated: false })
                .exactOptional(),
              phone: z
                .string()
                .max(50)
                .meta({ description: 'The phone number.\n', examples: [null], deprecated: false })
                .exactOptional(),
              line1: z
                .string()
                .max(150)
                .meta({ description: 'Address line 1\n', examples: [null], deprecated: false })
                .exactOptional(),
              line2: z
                .string()
                .max(150)
                .meta({ description: 'Address line 2\n', examples: [null], deprecated: false })
                .exactOptional(),
              line3: z
                .string()
                .max(150)
                .meta({ description: 'Address line 3\n', examples: [null], deprecated: false })
                .exactOptional(),
              city: z
                .string()
                .max(50)
                .meta({
                  description: 'The name of the city.\n',
                  examples: [null],
                  deprecated: false,
                })
                .exactOptional(),
              state_code: z
                .string()
                .max(50)
                .meta({
                  description:
                    'The [ISO 3166-2 state/province code](https://www.iso.org/obp/ui/#search/code)\nwithout the country prefix. Currently supported for USA, Canada and India. For instance, for Arizona (USA), set `state_code`\nas `AZ`\n(not `US-AZ`\n). For Tamil Nadu (India), set as `TN`\n(not `IN-TN`\n). For British Columbia (Canada), set as `BC`\n(not `CA-BC`\n).\n',
                  examples: [null],
                  deprecated: false,
                })
                .exactOptional(),
              state: z
                .string()
                .max(50)
                .meta({
                  description:
                    'The state/province name. Is set by Chargebee automatically for US, Canada and India If `state_code`\nis provided.\n',
                  examples: [null],
                  deprecated: false,
                })
                .exactOptional(),
              zip: z
                .string()
                .max(20)
                .meta({
                  description:
                    'Zip or postal code. The number of characters is validated according to the rules [specified here](https://chromium-i18n.appspot.com/ssl-address)\n.\n',
                  examples: [null],
                  deprecated: false,
                })
                .exactOptional(),
              country: z
                .string()
                .max(50)
                .meta({
                  description:
                    'The billing address country of the customer. Must be one of [ISO 3166 alpha-2 country code](https://www.iso.org/iso-3166-country-codes.html)\n.\n\n**Note**:\nIf you enter an invalid country code, the system will return an error.  \n**Brexit**\n\nIf you have enabled [EU VAT](https://www.chargebee.com/docs/eu-vat.html) in 2021 or later, or have [manually enable](https://www.chargebee.com/docs/brexit.html#what-needs-to-be-done-in-chargebee) the Brexit configuration, then `XI` (the code for **United Kingdom - Northern Ireland**) is available as an option.\n',
                  examples: [null],
                  deprecated: false,
                })
                .exactOptional(),
              validation_status: z
                .enum(['not_validated', 'valid', 'partially_valid', 'invalid'])
                .default('not_validated')
                .meta({
                  description:
                    'The address verification status.\n\n* partially_valid - The address is valid for taxability but has not been validated for shipping.\n* invalid - Address is invalid.\n* not_validated - Address is not yet validated.\n* valid - Address was validated successfully.\n',
                  examples: [null],
                  deprecated: false,
                })
                .exactOptional(),
            })
            .meta({
              description: 'Parameters for shipping_address\n',
              examples: [null],
              deprecated: false,
            })
            .exactOptional(),
          contract_term: z
            .object({
              action_at_term_end: z
                .enum(['renew', 'evergreen', 'cancel', 'renew_once'])
                .default('renew')
                .meta({
                  description:
                    'Action to be taken when the contract term completes.\n\n* evergreen - Contract term completes and the subscription renews.\n* renew -\n  * Contract term completes and a new contract term is started for the default number of billing cycles.\n  * The `action_at_term_end` for the new contract term is set to `renew`.\n* renew_once -\n  Used when you want to renew the contract term just once. Does the following:\n\n  * Contract term completes and a new contract term is started for the number of billing cycles specified in [`contract_term_billing_cycle_on_renewal`](/docs/api/subscriptions/create-subscription-for-items#contract_term_billing_cycle_on_renewal).\n  * The `action_at_term_end` for the new contract term is set to `cancel`.\n* cancel - Contract term completes and subscription is canceled.\n',
                  examples: [null],
                  deprecated: false,
                })
                .exactOptional(),
              cancellation_cutoff_period: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                )
                .default(0)
                .meta({
                  description:
                    'The number of days before [`contract_end`](/docs/api/contract_terms/contract_term-object#contract_end)\n, during which the customer is barred from canceling the contract term. The customer is allowed to cancel the contract term via the Self-Serve Portal only before this period. This allows you to have sufficient time for processing the contract term closure.\n',
                  examples: [null],
                  deprecated: false,
                })
                .exactOptional(),
            })
            .meta({
              description: 'Parameters for contract_term\n',
              examples: [null],
              deprecated: false,
            })
            .exactOptional(),
          discounts: z
            .object({
              apply_on: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z
                      .enum(['invoice_amount', 'specific_item_price'])
                      .meta({
                        description:
                          'The amount on the invoice to which the discount is applied.\n\n* invoice_amount -\n  The discount is applied to the invoice `sub_total`.  \n  **Note:**\n  This enum value is not supported for `pricing_page_sessions` resource, soon this value will be available for this resource. For more details please reach out to [atomic-pricing@chargebee.com](mailto:atomic-pricing@chargebee.com)\n* specific_item_price -\n  The discount is applied to the `invoice.line_item.amount`\n  that corresponds to the item price specified by `item_price_id`\n  .\n',
                        examples: [null],
                        deprecated: false,
                      }),
                  ),
                )
                .meta({ examples: [null] })
                .exactOptional(),
              duration_type: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z
                      .enum(['one_time', 'forever', 'limited_period'])
                      .default('forever')
                      .meta({
                        description:
                          'Specifies the time duration for which this discount is attached to the subscription.\n\n* forever -\n  The discount is attached to the subscription and applied on the invoices till it is [explicitly removed](/docs/api/subscriptions/update-subscription-for-items#discounts_operation_type)\n  .\n* one_time -\n  The discount stays attached to the subscription till it is applied on an invoice **once**.\n  It is removed after that from the subscription.\n* limited_period -\n  The discount is attached to the subscription and applied on the invoices for a limited duration. This duration starts from the point it is applied to an invoice for the first time and expires after a period specified by `period`\n  and `period_unit`\n  .\n',
                        examples: [null],
                        deprecated: false,
                      }),
                  ),
                )
                .meta({ examples: [null] }),
              percentage: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().min(0.01).max(100),
                      )
                      .meta({ examples: [null], deprecated: false }),
                  ),
                )
                .meta({
                  description:
                    'The percentage of the original amount that should be deducted from it.\n',
                  examples: [null],
                })
                .exactOptional(),
              amount: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.coerce
                      .bigint()
                      .pipe(z.int64().min(0n))
                      .meta({ examples: [null], deprecated: false }),
                  ),
                )
                .meta({
                  description:
                    'The value of the discount. The format of this value depends on the kind of [currency](/docs/api/currencies)\nyou want to use for a discount. This is only applicable when [`type`](/docs/api/discounts/discount-object#type)\nis `fixed_amount`\n.\n',
                  examples: [null],
                })
                .exactOptional(),
              period: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32().min(1),
                      )
                      .meta({ examples: [null], deprecated: false }),
                  ),
                )
                .meta({
                  description:
                    'The duration of time for which the discount is attached to the subscription, in `period_units`.\nApplicable only when `duration_type`\nis `limited_period`\n.\n',
                  examples: [null],
                })
                .exactOptional(),
              period_unit: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z
                      .enum(['day', 'week', 'month', 'year'])
                      .meta({
                        description:
                          'The unit of time for `period`.\nApplicable only when `duration_type`\nis `limited_period`\n.\n\n* day - A period of 24 hours.\n* year - A period of 1 calendar year.\n* week - A period of 7 days.\n* month - A period of 1 calendar month.\n',
                        examples: [null],
                        deprecated: false,
                      }),
                  ),
                )
                .meta({ examples: [null] })
                .exactOptional(),
              included_in_mrr: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.stringbool().meta({ examples: [null], deprecated: false })),
                )
                .meta({
                  description:
                    'The discount is included in MRR calculations for your site. This attribute is only applicable when `duration_type`\nis `one_time`\nand when the [feature is enabled](https://www.chargebee.com/docs/reporting.html#dashboards_flexible-mrr-calculation)\nin Chargebee. Also, If the [site-level setting](https://www.chargebee.com/docs/reporting.html#chart_flexible-mrr-calculation)\nis to exclude one-time discounts from MRR calculations, this value is always returned `false`\n.\n',
                  examples: [null],
                })
                .exactOptional(),
              item_price_id: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z
                      .string()
                      .max(100)
                      .meta({ examples: [null], deprecated: false }),
                  ),
                )
                .meta({
                  description:
                    'The [id of the item price](/docs/api/subscriptions/subscription-object#subscription_items_item_price_id)\nin the subscription to which the discount is to be applied. Relevant only when [`apply_on`](/docs/api/discounts/discount-object#apply_on)\nis `specific_item_price`\n.\n',
                  examples: [null],
                })
                .exactOptional(),
              quantity: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32().min(1),
                      )
                      .meta({ examples: [null], deprecated: false }),
                  ),
                )
                .meta({
                  description:
                    'Specifies the number of free units provided for the item, without affecting the total quantity sold\n',
                  examples: [null],
                })
                .exactOptional(),
              label: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z
                      .string()
                      .max(100)
                      .meta({ examples: [null], deprecated: false }),
                  ),
                )
                .meta({ description: 'Label for the discount\n', examples: [null] })
                .exactOptional(),
            })
            .meta({
              description: 'Parameters for discounts\n',
              examples: [null],
              deprecated: false,
            })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
