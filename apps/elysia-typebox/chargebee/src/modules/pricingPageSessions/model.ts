import { t, type UnwrapSchema } from 'elysia'
import { PricingPageSessionSchema } from '../../components/schemas'

export const PricingPageSessionsModel = {
  create_pricing_page_for_existing_subscriptionHeaders: t.Object({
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
  create_pricing_page_for_existing_subscriptionBody: t.Object(
    {
      redirect_url: t.Optional(
        t.String({
          maxLength: 250,
          example: null,
          description: 'The customers will be redirected to this URL upon successful checkout.\n',
          deprecated: false,
        }),
      ),
      custom: t.Optional(
        t.Object(
          {},
          {
            example: null,
            description:
              'JSON object of custom attributes (key-value pairs) used for pricing page targeting or content. [Configure](https://www.chargebee.com/docs/retention/settings-and-installation/chargebee-retention-field-mappings) custom attributes in the dashboard.\n',
            deprecated: false,
          },
        ),
      ),
      pricing_page: t.Optional(
        t.Object(
          {
            id: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description:
                  'The unique identifier of the pricing table for which the hosted page is created. See [documentation](https://www.chargebee.com/docs/growth/offers/customize-pricing-table#obtain-the-pricing-table-id) to obtain the pricing table id from Chargebee Growth. If you want the pricing table to be auto-selected based on your [Play configuration](https://www.chargebee.com/docs/growth/plays/plays-overview) in Chargebee Growth, do not pass this parameter.  \n\n**Required if**\nYou are on the legacy version of Pricing Tables (i.e. Atomic Pricing). See [documentation](https://www.chargebee.com/docs/billing/2.0/hosted-capabilities/customize-pricing-table#obtain-the-site-id-and-pricing-table-id) to obtain the pricing table id.\n\n\n',
                deprecated: false,
              }),
            ),
          },
          { example: null, description: 'Parameters for pricing page\n', deprecated: false },
        ),
      ),
      subscription: t.Optional(
        t.Object(
          {
            id: t.String({
              maxLength: 50,
              example: null,
              description:
                'The unique identifier of an existing subscription for which the hosted pricing page is created.\n',
              deprecated: false,
            }),
          },
          { example: null, description: 'Parameters for subscription\n', deprecated: false },
        ),
      ),
      contract_term: t.Optional(
        t.Object(
          {
            action_at_term_end: t.Optional(
              t.UnionEnum(['renew', 'evergreen', 'cancel', 'renew_once'], {
                example: null,
                description:
                  'Action to be taken when the contract term completes.\n\n* evergreen - Contract term completes and the subscription renews.\n* cancel - Contract term completes and subscription is canceled.\n* renew -\n  * Contract term completes and a new contract term is started for the default number of billing cycles.\n  * The `action_at_term_end` for the new contract term is set to `renew`.\n* renew_once -\n  Used when you want to renew the contract term just once. Does the following:\n\n  * Contract term completes and a new contract term is started for the number of billing cycles specified in [`contract_term_billing_cycle_on_renewal`](/docs/api/subscriptions/create-subscription-for-items#contract_term_billing_cycle_on_renewal).\n  * The `action_at_term_end` for the new contract term is set to `cancel`.\n',
                default: 'renew',
                deprecated: false,
              }),
            ),
            cancellation_cutoff_period: t.Optional(
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                example: null,
                description:
                  'The number of days before [`contract_end`](/docs/api/contract_terms/contract_term-object#contract_end)\n, during which the customer is barred from canceling the contract term. The customer is allowed to cancel the contract term via the Self-Serve Portal only before this period. This allows you to have sufficient time for processing the contract term closure.\n',
                default: 0,
                deprecated: false,
              }),
            ),
          },
          { example: null, description: 'Parameters for contract_term\n', deprecated: false },
        ),
      ),
      discounts: t.Optional(
        t.Object(
          {
            apply_on: t.Optional(
              t.ArrayQuery(
                t.UnionEnum(['invoice_amount', 'specific_item_price'], {
                  example: null,
                  description:
                    'The amount on the invoice to which the discount is applied.\n\n* invoice_amount -\n  The discount is applied to the invoice `sub_total`.  \n  **Note:**\n  This enum value is not supported for `pricing_page_sessions` resource, soon this value will be available for this resource. For more details please reach out to [atomic-pricing@chargebee.com](mailto:atomic-pricing@chargebee.com)\n* specific_item_price -\n  The discount is applied to the `invoice.line_item.amount`\n  that corresponds to the item price specified by `item_price_id`\n  .\n',
                  deprecated: false,
                  default: undefined,
                }),
                { example: null },
              ),
            ),
            duration_type: t.ArrayQuery(
              t.UnionEnum(['one_time', 'forever', 'limited_period'], {
                example: null,
                description:
                  'Specifies the time duration for which this discount is attached to the subscription.\n\n* forever -\n  The discount is attached to the subscription and applied on the invoices till it is [explicitly removed](/docs/api/subscriptions/update-subscription-for-items#discounts_operation_type)\n  .\n* one_time -\n  The discount stays attached to the subscription till it is applied on an invoice **once**.\n  It is removed after that from the subscription.\n* limited_period -\n  The discount is attached to the subscription and applied on the invoices for a limited duration. This duration starts from the point it is applied to an invoice for the first time and expires after a period specified by `period`\n  and `period_unit`\n  .\n',
                default: 'forever',
                deprecated: false,
              }),
              { example: null },
            ),
            percentage: t.Optional(
              t.ArrayQuery(
                t.Numeric({
                  format: 'double',
                  minimum: 0.01,
                  maximum: 100,
                  example: null,
                  deprecated: false,
                }),
                {
                  example: null,
                  description:
                    'The percentage of the original amount that should be deducted from it.\n',
                },
              ),
            ),
            amount: t.Optional(
              t.ArrayQuery(
                t.Integer({
                  format: 'int64',
                  minimum: 0,
                  maximum: 9007199254740991,
                  example: null,
                  deprecated: false,
                }),
                {
                  example: null,
                  description:
                    'The value of the discount. The format of this value depends on the kind of [currency](/docs/api/currencies)\nyou want to use for a discount. This is only applicable when [`type`](/docs/api/discounts/discount-object#type)\nis `fixed_amount`\n.\n',
                },
              ),
            ),
            period: t.Optional(
              t.ArrayQuery(
                t.Integer({
                  format: 'int32',
                  minimum: 1,
                  maximum: 2147483647,
                  example: null,
                  deprecated: false,
                }),
                {
                  example: null,
                  description:
                    'The duration of time for which the discount is attached to the subscription, in `period_units`.\nApplicable only when `duration_type`\nis `limited_period`\n.\n',
                },
              ),
            ),
            period_unit: t.Optional(
              t.ArrayQuery(
                t.UnionEnum(['day', 'week', 'month', 'year'], {
                  example: null,
                  description:
                    'The unit of time for `period`.\nApplicable only when `duration_type`\nis `limited_period`\n.\n\n* day - A period of 24 hours.\n* month - A period of 1 calendar month.\n* year - A period of 1 calendar year.\n* week - A period of 7 days.\n',
                  deprecated: false,
                  default: undefined,
                }),
                { example: null },
              ),
            ),
            included_in_mrr: t.Optional(
              t.ArrayQuery(t.BooleanString({ example: null, deprecated: false }), {
                example: null,
                description:
                  'The discount is included in MRR calculations for your site. This attribute is only applicable when `duration_type`\nis `one_time`\nand when the [feature is enabled](https://www.chargebee.com/docs/reporting.html#dashboards_flexible-mrr-calculation)\nin Chargebee. Also, If the [site-level setting](https://www.chargebee.com/docs/reporting.html#chart_flexible-mrr-calculation)\nis to exclude one-time discounts from MRR calculations, this value is always returned `false`\n.\n',
              }),
            ),
            item_price_id: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 100, example: null, deprecated: false }), {
                example: null,
                description:
                  'The [id of the item price](/docs/api/subscriptions/subscription-object#subscription_items_item_price_id)\nin the subscription to which the discount is to be applied. Relevant only when `apply_on`\n= `specific_item_price`\n.\n',
              }),
            ),
            quantity: t.Optional(
              t.ArrayQuery(
                t.Integer({
                  format: 'int32',
                  minimum: 1,
                  maximum: 2147483647,
                  example: null,
                  deprecated: false,
                }),
                {
                  example: null,
                  description:
                    'Specifies the number of free units provided for the item, without affecting the total quantity sold\n',
                },
              ),
            ),
            label: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 100, example: null, deprecated: false }), {
                example: null,
                description: 'Label for the discount\n',
              }),
            ),
          },
          { example: null, description: 'Parameters for discounts\n', deprecated: false },
        ),
      ),
    },
    { example: null },
  ),
  create_pricing_page_for_existing_subscriptionResponse200: t.Object(
    { pricing_page_session: PricingPageSessionSchema },
    { example: null },
  ),
  create_pricing_page_for_new_subscriptionHeaders: t.Object({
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
  create_pricing_page_for_new_subscriptionBody: t.Object(
    {
      redirect_url: t.Optional(
        t.String({
          maxLength: 250,
          example: null,
          description: 'The customers will be redirected to this URL upon successful checkout.\n',
          deprecated: false,
        }),
      ),
      business_entity_id: t.Optional(
        t.String({
          maxLength: 50,
          example: null,
          description:
            'Sets the [context](/docs/api/business_entities) for this operation to the [business entity](/docs/api/business_entities) specified. Applicable only when multiple business entities have been created for the site. When this parameter is provided, new subscription and customer resources are created within the business entity.\n',
          deprecated: false,
        }),
      ),
      brand_id: t.Optional(
        t.String({
          maxLength: 50,
          example: null,
          description:
            'The unique ID of the [brand](/docs/api/brands) this pricing page session should be linked to. Applicable only when multiple brands have been created for the site. The customer and subscription created through the session are linked to the same brand. An alternative way of passing this parameter is by means of the `chargebee-brand-id` custom HTTP header; when both are provided, they must specify the same brand.  \n**Default behavior**\n\n* When not provided, the default brand defined for the site is used.\n',
          deprecated: false,
        }),
      ),
      auto_select_local_currency: t.Optional(
        t.BooleanString({
          example: null,
          description:
            "* **`false`:** The first currency in the dropdown list is selected.\n* **`true`:** Automatically determines the currency based on the visitor's geolocation. For example, if the visitor is from the United States and this flag is enabled, USD is selected as the currency-if it's available on the pricing page. Similarly, if the visitor is from India, INR is selected. If the visitor's country currency isn't available, the first currency in the dropdown list is selected.\n",
          default: false,
          deprecated: false,
        }),
      ),
      custom: t.Optional(
        t.Object(
          {},
          {
            example: null,
            description:
              'JSON object of custom attributes (key-value pairs) used for pricing page targeting or content. [Configure](https://www.chargebee.com/docs/retention/settings-and-installation/chargebee-retention-field-mappings) custom attributes in the dashboard.\n',
            deprecated: false,
          },
        ),
      ),
      pricing_page: t.Optional(
        t.Object(
          {
            id: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description:
                  'The unique identifier of the pricing table for which the hosted page is created. See [documentation](https://www.chargebee.com/docs/growth/offers/customize-pricing-table#obtain-the-pricing-table-id) to obtain the pricing table id from Chargebee Growth. If you want the pricing table to be auto-selected based on your [Play configuration](https://www.chargebee.com/docs/growth/plays/plays-overview) in Chargebee Growth, do not pass this parameter.  \n**Required if**\n\n* You are on the legacy version of Pricing Tables (i.e. Atomic Pricing). See [documentation](https://www.chargebee.com/docs/billing/2.0/hosted-capabilities/customize-pricing-table#obtain-the-site-id-and-pricing-table-id) to obtain the pricing table id.\n* Chargebee Growth is enabled for your site and either `customer[id]` is not provided or it does not identify an existing customer.\n',
                deprecated: false,
              }),
            ),
          },
          { example: null, description: 'Parameters for pricing page\n', deprecated: false },
        ),
      ),
      subscription: t.Optional(
        t.Object(
          {
            id: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description:
                  'A unique and immutable identifier for the subscription. If not provided, it is autogenerated.\n',
                deprecated: false,
              }),
            ),
          },
          { example: null, description: 'Parameters for subscription\n', deprecated: false },
        ),
      ),
      customer: t.Optional(
        t.Object(
          {
            id: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description:
                  'The unique ID of the customer for which this `hosted_page`\nshould be created. When not provided, a new customer is created with the ID set to the value provided for `subscription[id]`.\nIf `subscription[id]`\nis unavailable, then the customer ID is autogenerated.  \n**Required if**\n\n* Chargebee Growth is enabled for your site and `pricing_page[id]` is not provided.  \n**Constraints**\n\n* For Chargebee Growth auto-selection, when `pricing_page[id]` is not provided, must identify an existing customer in Chargebee. If the customer does not exist, the API returns a `resource_not_found` error.\n',
                deprecated: false,
              }),
            ),
            email: t.Optional(
              t.String({
                format: 'email',
                maxLength: 70,
                example: null,
                description:
                  'Email of the customer. Configured email notifications will be sent to this email.\n',
                deprecated: false,
              }),
            ),
            first_name: t.Optional(
              t.String({
                maxLength: 150,
                example: null,
                description:
                  'First name of the customer. If not provided it will be got from contact information entered in the hosted page\n',
                deprecated: false,
              }),
            ),
            last_name: t.Optional(
              t.String({
                maxLength: 150,
                example: null,
                description:
                  'Last name of the customer. If not provided it will be got from contact information entered in the hosted page\n',
                deprecated: false,
              }),
            ),
            company: t.Optional(
              t.String({
                maxLength: 250,
                example: null,
                description: 'Company name of the customer.\n',
                deprecated: false,
              }),
            ),
            phone: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description: 'Phone number of the customer\n',
                deprecated: false,
              }),
            ),
            locale: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description:
                  "Determines which region-specific language Chargebee uses to communicate with the customer. In the absence of the locale attribute, Chargebee will use your site's default language for customer communication.\n",
                deprecated: false,
              }),
            ),
          },
          { example: null, description: 'Parameters for customer\n', deprecated: false },
        ),
      ),
      billing_address: t.Optional(
        t.Object(
          {
            first_name: t.Optional(
              t.String({
                maxLength: 150,
                example: null,
                description: 'The first name of the billing contact.\n',
                deprecated: false,
              }),
            ),
            last_name: t.Optional(
              t.String({
                maxLength: 150,
                example: null,
                description: 'The last name of the billing contact.\n',
                deprecated: false,
              }),
            ),
            email: t.Optional(
              t.String({
                format: 'email',
                maxLength: 70,
                example: null,
                description: 'The email address.\n',
                deprecated: false,
              }),
            ),
            company: t.Optional(
              t.String({
                maxLength: 250,
                example: null,
                description: 'The company name.\n',
                deprecated: false,
              }),
            ),
            phone: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description: 'The phone number.\n',
                deprecated: false,
              }),
            ),
            line1: t.Optional(
              t.String({
                maxLength: 150,
                example: null,
                description: 'Address line 1\n',
                deprecated: false,
              }),
            ),
            line2: t.Optional(
              t.String({
                maxLength: 150,
                example: null,
                description: 'Address line 2\n',
                deprecated: false,
              }),
            ),
            line3: t.Optional(
              t.String({
                maxLength: 150,
                example: null,
                description: 'Address line 3\n',
                deprecated: false,
              }),
            ),
            city: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description: 'The name of the city.\n',
                deprecated: false,
              }),
            ),
            state_code: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description:
                  'The [ISO 3166-2 state/province code](https://www.iso.org/obp/ui/#search/code)\nwithout the country prefix. Currently supported for USA, Canada and India. For instance, for Arizona (USA), set `state_code`\nas `AZ`\n(not `US-AZ`\n). For Tamil Nadu (India), set as `TN`\n(not `IN-TN`\n). For British Columbia (Canada), set as `BC`\n(not `CA-BC`\n).\n',
                deprecated: false,
              }),
            ),
            state: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description:
                  'The state/province name. Is set by Chargebee automatically for US, Canada and India If `state_code`\nis provided.\n',
                deprecated: false,
              }),
            ),
            zip: t.Optional(
              t.String({
                maxLength: 20,
                example: null,
                description:
                  'Zip or postal code. The number of characters is validated according to the rules [specified here](https://chromium-i18n.appspot.com/ssl-address)\n.\n',
                deprecated: false,
              }),
            ),
            country: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description:
                  'The billing address country of the customer. Must be one of [ISO 3166 alpha-2 country code](https://www.iso.org/iso-3166-country-codes.html)\n.\n\n**Note**:\nIf you enter an invalid country code, the system will return an error.  \n**Brexit**\n\nIf you have enabled [EU VAT](https://www.chargebee.com/docs/eu-vat.html) in 2021 or later, or have [manually enable](https://www.chargebee.com/docs/brexit.html#what-needs-to-be-done-in-chargebee) the Brexit configuration, then `XI` (the code for **United Kingdom - Northern Ireland**) is available as an option.\n',
                deprecated: false,
              }),
            ),
            validation_status: t.Optional(
              t.UnionEnum(['not_validated', 'valid', 'partially_valid', 'invalid'], {
                example: null,
                description:
                  'The address verification status.\n\n* valid - Address was validated successfully.\n* partially_valid - The address is valid for taxability but has not been validated for shipping.\n* invalid - Address is invalid.\n* not_validated - Address is not yet validated.\n',
                default: 'not_validated',
                deprecated: false,
              }),
            ),
          },
          { example: null, description: 'Parameters for billing_address\n', deprecated: false },
        ),
      ),
      shipping_address: t.Optional(
        t.Object(
          {
            first_name: t.Optional(
              t.String({
                maxLength: 150,
                example: null,
                description: 'The first name of the contact.\n',
                deprecated: false,
              }),
            ),
            last_name: t.Optional(
              t.String({
                maxLength: 150,
                example: null,
                description: 'The last name of the contact.\n',
                deprecated: false,
              }),
            ),
            email: t.Optional(
              t.String({
                format: 'email',
                maxLength: 70,
                example: null,
                description: 'The email address.\n',
                deprecated: false,
              }),
            ),
            company: t.Optional(
              t.String({
                maxLength: 250,
                example: null,
                description: 'The company name.\n',
                deprecated: false,
              }),
            ),
            phone: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description: 'The phone number.\n',
                deprecated: false,
              }),
            ),
            line1: t.Optional(
              t.String({
                maxLength: 150,
                example: null,
                description: 'Address line 1\n',
                deprecated: false,
              }),
            ),
            line2: t.Optional(
              t.String({
                maxLength: 150,
                example: null,
                description: 'Address line 2\n',
                deprecated: false,
              }),
            ),
            line3: t.Optional(
              t.String({
                maxLength: 150,
                example: null,
                description: 'Address line 3\n',
                deprecated: false,
              }),
            ),
            city: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description: 'The name of the city.\n',
                deprecated: false,
              }),
            ),
            state_code: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description:
                  'The [ISO 3166-2 state/province code](https://www.iso.org/obp/ui/#search/code)\nwithout the country prefix. Currently supported for USA, Canada and India. For instance, for Arizona (USA), set `state_code`\nas `AZ`\n(not `US-AZ`\n). For Tamil Nadu (India), set as `TN`\n(not `IN-TN`\n). For British Columbia (Canada), set as `BC`\n(not `CA-BC`\n).\n',
                deprecated: false,
              }),
            ),
            state: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description:
                  'The state/province name. Is set by Chargebee automatically for US, Canada and India If `state_code`\nis provided.\n',
                deprecated: false,
              }),
            ),
            zip: t.Optional(
              t.String({
                maxLength: 20,
                example: null,
                description:
                  'Zip or postal code. The number of characters is validated according to the rules [specified here](https://chromium-i18n.appspot.com/ssl-address)\n.\n',
                deprecated: false,
              }),
            ),
            country: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description:
                  'The billing address country of the customer. Must be one of [ISO 3166 alpha-2 country code](https://www.iso.org/iso-3166-country-codes.html)\n.\n\n**Note**:\nIf you enter an invalid country code, the system will return an error.  \n**Brexit**\n\nIf you have enabled [EU VAT](https://www.chargebee.com/docs/eu-vat.html) in 2021 or later, or have [manually enable](https://www.chargebee.com/docs/brexit.html#what-needs-to-be-done-in-chargebee) the Brexit configuration, then `XI` (the code for **United Kingdom - Northern Ireland**) is available as an option.\n',
                deprecated: false,
              }),
            ),
            validation_status: t.Optional(
              t.UnionEnum(['not_validated', 'valid', 'partially_valid', 'invalid'], {
                example: null,
                description:
                  'The address verification status.\n\n* partially_valid - The address is valid for taxability but has not been validated for shipping.\n* invalid - Address is invalid.\n* not_validated - Address is not yet validated.\n* valid - Address was validated successfully.\n',
                default: 'not_validated',
                deprecated: false,
              }),
            ),
          },
          { example: null, description: 'Parameters for shipping_address\n', deprecated: false },
        ),
      ),
      contract_term: t.Optional(
        t.Object(
          {
            action_at_term_end: t.Optional(
              t.UnionEnum(['renew', 'evergreen', 'cancel', 'renew_once'], {
                example: null,
                description:
                  'Action to be taken when the contract term completes.\n\n* evergreen - Contract term completes and the subscription renews.\n* renew -\n  * Contract term completes and a new contract term is started for the default number of billing cycles.\n  * The `action_at_term_end` for the new contract term is set to `renew`.\n* renew_once -\n  Used when you want to renew the contract term just once. Does the following:\n\n  * Contract term completes and a new contract term is started for the number of billing cycles specified in [`contract_term_billing_cycle_on_renewal`](/docs/api/subscriptions/create-subscription-for-items#contract_term_billing_cycle_on_renewal).\n  * The `action_at_term_end` for the new contract term is set to `cancel`.\n* cancel - Contract term completes and subscription is canceled.\n',
                default: 'renew',
                deprecated: false,
              }),
            ),
            cancellation_cutoff_period: t.Optional(
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                example: null,
                description:
                  'The number of days before [`contract_end`](/docs/api/contract_terms/contract_term-object#contract_end)\n, during which the customer is barred from canceling the contract term. The customer is allowed to cancel the contract term via the Self-Serve Portal only before this period. This allows you to have sufficient time for processing the contract term closure.\n',
                default: 0,
                deprecated: false,
              }),
            ),
          },
          { example: null, description: 'Parameters for contract_term\n', deprecated: false },
        ),
      ),
      discounts: t.Optional(
        t.Object(
          {
            apply_on: t.Optional(
              t.ArrayQuery(
                t.UnionEnum(['invoice_amount', 'specific_item_price'], {
                  example: null,
                  description:
                    'The amount on the invoice to which the discount is applied.\n\n* invoice_amount -\n  The discount is applied to the invoice `sub_total`.  \n  **Note:**\n  This enum value is not supported for `pricing_page_sessions` resource, soon this value will be available for this resource. For more details please reach out to [atomic-pricing@chargebee.com](mailto:atomic-pricing@chargebee.com)\n* specific_item_price -\n  The discount is applied to the `invoice.line_item.amount`\n  that corresponds to the item price specified by `item_price_id`\n  .\n',
                  deprecated: false,
                  default: undefined,
                }),
                { example: null },
              ),
            ),
            duration_type: t.ArrayQuery(
              t.UnionEnum(['one_time', 'forever', 'limited_period'], {
                example: null,
                description:
                  'Specifies the time duration for which this discount is attached to the subscription.\n\n* forever -\n  The discount is attached to the subscription and applied on the invoices till it is [explicitly removed](/docs/api/subscriptions/update-subscription-for-items#discounts_operation_type)\n  .\n* one_time -\n  The discount stays attached to the subscription till it is applied on an invoice **once**.\n  It is removed after that from the subscription.\n* limited_period -\n  The discount is attached to the subscription and applied on the invoices for a limited duration. This duration starts from the point it is applied to an invoice for the first time and expires after a period specified by `period`\n  and `period_unit`\n  .\n',
                default: 'forever',
                deprecated: false,
              }),
              { example: null },
            ),
            percentage: t.Optional(
              t.ArrayQuery(
                t.Numeric({
                  format: 'double',
                  minimum: 0.01,
                  maximum: 100,
                  example: null,
                  deprecated: false,
                }),
                {
                  example: null,
                  description:
                    'The percentage of the original amount that should be deducted from it.\n',
                },
              ),
            ),
            amount: t.Optional(
              t.ArrayQuery(
                t.Integer({
                  format: 'int64',
                  minimum: 0,
                  maximum: 9007199254740991,
                  example: null,
                  deprecated: false,
                }),
                {
                  example: null,
                  description:
                    'The value of the discount. The format of this value depends on the kind of [currency](/docs/api/currencies)\nyou want to use for a discount. This is only applicable when [`type`](/docs/api/discounts/discount-object#type)\nis `fixed_amount`\n.\n',
                },
              ),
            ),
            period: t.Optional(
              t.ArrayQuery(
                t.Integer({
                  format: 'int32',
                  minimum: 1,
                  maximum: 2147483647,
                  example: null,
                  deprecated: false,
                }),
                {
                  example: null,
                  description:
                    'The duration of time for which the discount is attached to the subscription, in `period_units`.\nApplicable only when `duration_type`\nis `limited_period`\n.\n',
                },
              ),
            ),
            period_unit: t.Optional(
              t.ArrayQuery(
                t.UnionEnum(['day', 'week', 'month', 'year'], {
                  example: null,
                  description:
                    'The unit of time for `period`.\nApplicable only when `duration_type`\nis `limited_period`\n.\n\n* day - A period of 24 hours.\n* year - A period of 1 calendar year.\n* week - A period of 7 days.\n* month - A period of 1 calendar month.\n',
                  deprecated: false,
                  default: undefined,
                }),
                { example: null },
              ),
            ),
            included_in_mrr: t.Optional(
              t.ArrayQuery(t.BooleanString({ example: null, deprecated: false }), {
                example: null,
                description:
                  'The discount is included in MRR calculations for your site. This attribute is only applicable when `duration_type`\nis `one_time`\nand when the [feature is enabled](https://www.chargebee.com/docs/reporting.html#dashboards_flexible-mrr-calculation)\nin Chargebee. Also, If the [site-level setting](https://www.chargebee.com/docs/reporting.html#chart_flexible-mrr-calculation)\nis to exclude one-time discounts from MRR calculations, this value is always returned `false`\n.\n',
              }),
            ),
            item_price_id: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 100, example: null, deprecated: false }), {
                example: null,
                description:
                  'The [id of the item price](/docs/api/subscriptions/subscription-object#subscription_items_item_price_id)\nin the subscription to which the discount is to be applied. Relevant only when [`apply_on`](/docs/api/discounts/discount-object#apply_on)\nis `specific_item_price`\n.\n',
              }),
            ),
            quantity: t.Optional(
              t.ArrayQuery(
                t.Integer({
                  format: 'int32',
                  minimum: 1,
                  maximum: 2147483647,
                  example: null,
                  deprecated: false,
                }),
                {
                  example: null,
                  description:
                    'Specifies the number of free units provided for the item, without affecting the total quantity sold\n',
                },
              ),
            ),
            label: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 100, example: null, deprecated: false }), {
                example: null,
                description: 'Label for the discount\n',
              }),
            ),
          },
          { example: null, description: 'Parameters for discounts\n', deprecated: false },
        ),
      ),
    },
    { example: null },
  ),
  create_pricing_page_for_new_subscriptionResponse200: t.Object(
    { pricing_page_session: PricingPageSessionSchema },
    { example: null },
  ),
} as const

export type PricingPageSessionsModel = {
  [k in keyof typeof PricingPageSessionsModel]: UnwrapSchema<(typeof PricingPageSessionsModel)[k]>
}
