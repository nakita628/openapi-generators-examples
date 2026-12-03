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
  PricingPageSessionSchema,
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
                toStandardSchemaV1(
                  Type.Object(
                    { pricing_page_session: PricingPageSessionSchema },
                    { examples: [null] },
                  ),
                ),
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
            redirect_url: Type.Optional(
              Type.String({
                maxLength: 250,
                description:
                  'The customers will be redirected to this URL upon successful checkout.\n',
                examples: [null],
                deprecated: false,
              }),
            ),
            custom: Type.Optional(
              Type.Any({
                description:
                  'JSON object of custom attributes (key-value pairs) used for pricing page targeting or content. [Configure](https://www.chargebee.com/docs/retention/settings-and-installation/chargebee-retention-field-mappings) custom attributes in the dashboard.\n',
                examples: [null],
                deprecated: false,
              }),
            ),
            pricing_page: Type.Optional(
              Type.Object(
                {
                  id: Type.Optional(
                    Type.String({
                      maxLength: 50,
                      description:
                        'The unique identifier of the pricing table for which the hosted page is created. See [documentation](https://www.chargebee.com/docs/growth/offers/customize-pricing-table#obtain-the-pricing-table-id) to obtain the pricing table id from Chargebee Growth. If you want the pricing table to be auto-selected based on your [Play configuration](https://www.chargebee.com/docs/growth/plays/plays-overview) in Chargebee Growth, do not pass this parameter.  \n\n**Required if**\nYou are on the legacy version of Pricing Tables (i.e. Atomic Pricing). See [documentation](https://www.chargebee.com/docs/billing/2.0/hosted-capabilities/customize-pricing-table#obtain-the-site-id-and-pricing-table-id) to obtain the pricing table id.\n\n\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                },
                {
                  description: 'Parameters for pricing page\n',
                  examples: [null],
                  deprecated: false,
                },
              ),
            ),
            subscription: Type.Optional(
              Type.Object(
                {
                  id: Type.String({
                    maxLength: 50,
                    description:
                      'The unique identifier of an existing subscription for which the hosted pricing page is created.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                },
                {
                  description: 'Parameters for subscription\n',
                  examples: [null],
                  deprecated: false,
                },
              ),
            ),
            contract_term: Type.Optional(
              Type.Object(
                {
                  action_at_term_end: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('renew'),
                        Type.Literal('evergreen'),
                        Type.Literal('cancel'),
                        Type.Literal('renew_once'),
                      ],
                      {
                        description:
                          'Action to be taken when the contract term completes.\n\n* evergreen - Contract term completes and the subscription renews.\n* cancel - Contract term completes and subscription is canceled.\n* renew -\n  * Contract term completes and a new contract term is started for the default number of billing cycles.\n  * The `action_at_term_end` for the new contract term is set to `renew`.\n* renew_once -\n  Used when you want to renew the contract term just once. Does the following:\n\n  * Contract term completes and a new contract term is started for the number of billing cycles specified in [`contract_term_billing_cycle_on_renewal`](/docs/api/subscriptions/create-subscription-for-items#contract_term_billing_cycle_on_renewal).\n  * The `action_at_term_end` for the new contract term is set to `cancel`.\n',
                        examples: [null],
                        deprecated: false,
                        default: 'renew',
                      },
                    ),
                  ),
                  cancellation_cutoff_period: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                },
                {
                  description: 'Parameters for contract_term\n',
                  examples: [null],
                  deprecated: false,
                },
              ),
            ),
            discounts: Type.Optional(
              Type.Object(
                {
                  apply_on: Type.Optional(
                    Type.Array(
                      Type.Union(
                        [Type.Literal('invoice_amount'), Type.Literal('specific_item_price')],
                        {
                          description:
                            'The amount on the invoice to which the discount is applied.\n\n* invoice_amount -\n  The discount is applied to the invoice `sub_total`.  \n  **Note:**\n  This enum value is not supported for `pricing_page_sessions` resource, soon this value will be available for this resource. For more details please reach out to [atomic-pricing@chargebee.com](mailto:atomic-pricing@chargebee.com)\n* specific_item_price -\n  The discount is applied to the `invoice.line_item.amount`\n  that corresponds to the item price specified by `item_price_id`\n  .\n',
                          examples: [null],
                          deprecated: false,
                        },
                      ),
                      { examples: [null] },
                    ),
                  ),
                  duration_type: Type.Array(
                    Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('one_time'),
                          Type.Literal('forever'),
                          Type.Literal('limited_period'),
                        ],
                        {
                          description:
                            'Specifies the time duration for which this discount is attached to the subscription.\n\n* forever -\n  The discount is attached to the subscription and applied on the invoices till it is [explicitly removed](/docs/api/subscriptions/update-subscription-for-items#discounts_operation_type)\n  .\n* one_time -\n  The discount stays attached to the subscription till it is applied on an invoice **once**.\n  It is removed after that from the subscription.\n* limited_period -\n  The discount is attached to the subscription and applied on the invoices for a limited duration. This duration starts from the point it is applied to an invoice for the first time and expires after a period specified by `period`\n  and `period_unit`\n  .\n',
                          examples: [null],
                          deprecated: false,
                          default: 'forever',
                        },
                      ),
                    ),
                    { examples: [null] },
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
                          'The percentage of the original amount that should be deducted from it.\n',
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
                          'The value of the discount. The format of this value depends on the kind of [currency](/docs/api/currencies)\nyou want to use for a discount. This is only applicable when [`type`](/docs/api/discounts/discount-object#type)\nis `fixed_amount`\n.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  period: Type.Optional(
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
                          'The duration of time for which the discount is attached to the subscription, in `period_units`.\nApplicable only when `duration_type`\nis `limited_period`\n.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  period_unit: Type.Optional(
                    Type.Array(
                      Type.Union(
                        [
                          Type.Literal('day'),
                          Type.Literal('week'),
                          Type.Literal('month'),
                          Type.Literal('year'),
                        ],
                        {
                          description:
                            'The unit of time for `period`.\nApplicable only when `duration_type`\nis `limited_period`\n.\n\n* day - A period of 24 hours.\n* month - A period of 1 calendar month.\n* year - A period of 1 calendar year.\n* week - A period of 7 days.\n',
                          examples: [null],
                          deprecated: false,
                        },
                      ),
                      { examples: [null] },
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
                          'The discount is included in MRR calculations for your site. This attribute is only applicable when `duration_type`\nis `one_time`\nand when the [feature is enabled](https://www.chargebee.com/docs/reporting.html#dashboards_flexible-mrr-calculation)\nin Chargebee. Also, If the [site-level setting](https://www.chargebee.com/docs/reporting.html#chart_flexible-mrr-calculation)\nis to exclude one-time discounts from MRR calculations, this value is always returned `false`\n.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  item_price_id: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 100, examples: [null], deprecated: false }),
                      {
                        description:
                          'The [id of the item price](/docs/api/subscriptions/subscription-object#subscription_items_item_price_id)\nin the subscription to which the discount is to be applied. Relevant only when `apply_on`\n= `specific_item_price`\n.\n',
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
                          'Specifies the number of free units provided for the item, without affecting the total quantity sold\n',
                        examples: [null],
                      },
                    ),
                  ),
                  label: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 100, examples: [null], deprecated: false }),
                      { description: 'Label for the discount\n', examples: [null] },
                    ),
                  ),
                },
                { description: 'Parameters for discounts\n', examples: [null], deprecated: false },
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
                toStandardSchemaV1(
                  Type.Object(
                    { pricing_page_session: PricingPageSessionSchema },
                    { examples: [null] },
                  ),
                ),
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
            redirect_url: Type.Optional(
              Type.String({
                maxLength: 250,
                description:
                  'The customers will be redirected to this URL upon successful checkout.\n',
                examples: [null],
                deprecated: false,
              }),
            ),
            business_entity_id: Type.Optional(
              Type.String({
                maxLength: 50,
                description:
                  'Sets the [context](/docs/api/business_entities) for this operation to the [business entity](/docs/api/business_entities) specified. Applicable only when multiple business entities have been created for the site. When this parameter is provided, new subscription and customer resources are created within the business entity.\n',
                examples: [null],
                deprecated: false,
              }),
            ),
            brand_id: Type.Optional(
              Type.String({
                maxLength: 50,
                description:
                  'The unique ID of the [brand](/docs/api/brands) this pricing page session should be linked to. Applicable only when multiple brands have been created for the site. The customer and subscription created through the session are linked to the same brand. An alternative way of passing this parameter is by means of the `chargebee-brand-id` custom HTTP header; when both are provided, they must specify the same brand.  \n**Default behavior**\n\n* When not provided, the default brand defined for the site is used.\n',
                examples: [null],
                deprecated: false,
              }),
            ),
            auto_select_local_currency: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  default: 'false',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            custom: Type.Optional(
              Type.Any({
                description:
                  'JSON object of custom attributes (key-value pairs) used for pricing page targeting or content. [Configure](https://www.chargebee.com/docs/retention/settings-and-installation/chargebee-retention-field-mappings) custom attributes in the dashboard.\n',
                examples: [null],
                deprecated: false,
              }),
            ),
            pricing_page: Type.Optional(
              Type.Object(
                {
                  id: Type.Optional(
                    Type.String({
                      maxLength: 50,
                      description:
                        'The unique identifier of the pricing table for which the hosted page is created. See [documentation](https://www.chargebee.com/docs/growth/offers/customize-pricing-table#obtain-the-pricing-table-id) to obtain the pricing table id from Chargebee Growth. If you want the pricing table to be auto-selected based on your [Play configuration](https://www.chargebee.com/docs/growth/plays/plays-overview) in Chargebee Growth, do not pass this parameter.  \n**Required if**\n\n* You are on the legacy version of Pricing Tables (i.e. Atomic Pricing). See [documentation](https://www.chargebee.com/docs/billing/2.0/hosted-capabilities/customize-pricing-table#obtain-the-site-id-and-pricing-table-id) to obtain the pricing table id.\n* Chargebee Growth is enabled for your site and either `customer[id]` is not provided or it does not identify an existing customer.\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                },
                {
                  description: 'Parameters for pricing page\n',
                  examples: [null],
                  deprecated: false,
                },
              ),
            ),
            subscription: Type.Optional(
              Type.Object(
                {
                  id: Type.Optional(
                    Type.String({
                      maxLength: 50,
                      description:
                        'A unique and immutable identifier for the subscription. If not provided, it is autogenerated.\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                },
                {
                  description: 'Parameters for subscription\n',
                  examples: [null],
                  deprecated: false,
                },
              ),
            ),
            customer: Type.Optional(
              Type.Object(
                {
                  id: Type.Optional(
                    Type.String({
                      maxLength: 50,
                      description:
                        'The unique ID of the customer for which this `hosted_page`\nshould be created. When not provided, a new customer is created with the ID set to the value provided for `subscription[id]`.\nIf `subscription[id]`\nis unavailable, then the customer ID is autogenerated.  \n**Required if**\n\n* Chargebee Growth is enabled for your site and `pricing_page[id]` is not provided.  \n**Constraints**\n\n* For Chargebee Growth auto-selection, when `pricing_page[id]` is not provided, must identify an existing customer in Chargebee. If the customer does not exist, the API returns a `resource_not_found` error.\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  email: Type.Optional(
                    Type.String({
                      format: 'email',
                      maxLength: 70,
                      description:
                        'Email of the customer. Configured email notifications will be sent to this email.\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  first_name: Type.Optional(
                    Type.String({
                      maxLength: 150,
                      description:
                        'First name of the customer. If not provided it will be got from contact information entered in the hosted page\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  last_name: Type.Optional(
                    Type.String({
                      maxLength: 150,
                      description:
                        'Last name of the customer. If not provided it will be got from contact information entered in the hosted page\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  company: Type.Optional(
                    Type.String({
                      maxLength: 250,
                      description: 'Company name of the customer.\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  phone: Type.Optional(
                    Type.String({
                      maxLength: 50,
                      description: 'Phone number of the customer\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  locale: Type.Optional(
                    Type.String({
                      maxLength: 50,
                      description:
                        "Determines which region-specific language Chargebee uses to communicate with the customer. In the absence of the locale attribute, Chargebee will use your site's default language for customer communication.\n",
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                },
                { description: 'Parameters for customer\n', examples: [null], deprecated: false },
              ),
            ),
            billing_address: Type.Optional(
              Type.Object(
                {
                  first_name: Type.Optional(
                    Type.String({
                      maxLength: 150,
                      description: 'The first name of the billing contact.\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  last_name: Type.Optional(
                    Type.String({
                      maxLength: 150,
                      description: 'The last name of the billing contact.\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  email: Type.Optional(
                    Type.String({
                      format: 'email',
                      maxLength: 70,
                      description: 'The email address.\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  company: Type.Optional(
                    Type.String({
                      maxLength: 250,
                      description: 'The company name.\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  phone: Type.Optional(
                    Type.String({
                      maxLength: 50,
                      description: 'The phone number.\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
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
                  state: Type.Optional(
                    Type.String({
                      maxLength: 50,
                      description:
                        'The state/province name. Is set by Chargebee automatically for US, Canada and India If `state_code`\nis provided.\n',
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
            shipping_address: Type.Optional(
              Type.Object(
                {
                  first_name: Type.Optional(
                    Type.String({
                      maxLength: 150,
                      description: 'The first name of the contact.\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  last_name: Type.Optional(
                    Type.String({
                      maxLength: 150,
                      description: 'The last name of the contact.\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  email: Type.Optional(
                    Type.String({
                      format: 'email',
                      maxLength: 70,
                      description: 'The email address.\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  company: Type.Optional(
                    Type.String({
                      maxLength: 250,
                      description: 'The company name.\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  phone: Type.Optional(
                    Type.String({
                      maxLength: 50,
                      description: 'The phone number.\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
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
                  state: Type.Optional(
                    Type.String({
                      maxLength: 50,
                      description:
                        'The state/province name. Is set by Chargebee automatically for US, Canada and India If `state_code`\nis provided.\n',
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
                          'The address verification status.\n\n* partially_valid - The address is valid for taxability but has not been validated for shipping.\n* invalid - Address is invalid.\n* not_validated - Address is not yet validated.\n* valid - Address was validated successfully.\n',
                        examples: [null],
                        deprecated: false,
                        default: 'not_validated',
                      },
                    ),
                  ),
                },
                {
                  description: 'Parameters for shipping_address\n',
                  examples: [null],
                  deprecated: false,
                },
              ),
            ),
            contract_term: Type.Optional(
              Type.Object(
                {
                  action_at_term_end: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('renew'),
                        Type.Literal('evergreen'),
                        Type.Literal('cancel'),
                        Type.Literal('renew_once'),
                      ],
                      {
                        description:
                          'Action to be taken when the contract term completes.\n\n* evergreen - Contract term completes and the subscription renews.\n* renew -\n  * Contract term completes and a new contract term is started for the default number of billing cycles.\n  * The `action_at_term_end` for the new contract term is set to `renew`.\n* renew_once -\n  Used when you want to renew the contract term just once. Does the following:\n\n  * Contract term completes and a new contract term is started for the number of billing cycles specified in [`contract_term_billing_cycle_on_renewal`](/docs/api/subscriptions/create-subscription-for-items#contract_term_billing_cycle_on_renewal).\n  * The `action_at_term_end` for the new contract term is set to `cancel`.\n* cancel - Contract term completes and subscription is canceled.\n',
                        examples: [null],
                        deprecated: false,
                        default: 'renew',
                      },
                    ),
                  ),
                  cancellation_cutoff_period: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                },
                {
                  description: 'Parameters for contract_term\n',
                  examples: [null],
                  deprecated: false,
                },
              ),
            ),
            discounts: Type.Optional(
              Type.Object(
                {
                  apply_on: Type.Optional(
                    Type.Array(
                      Type.Union(
                        [Type.Literal('invoice_amount'), Type.Literal('specific_item_price')],
                        {
                          description:
                            'The amount on the invoice to which the discount is applied.\n\n* invoice_amount -\n  The discount is applied to the invoice `sub_total`.  \n  **Note:**\n  This enum value is not supported for `pricing_page_sessions` resource, soon this value will be available for this resource. For more details please reach out to [atomic-pricing@chargebee.com](mailto:atomic-pricing@chargebee.com)\n* specific_item_price -\n  The discount is applied to the `invoice.line_item.amount`\n  that corresponds to the item price specified by `item_price_id`\n  .\n',
                          examples: [null],
                          deprecated: false,
                        },
                      ),
                      { examples: [null] },
                    ),
                  ),
                  duration_type: Type.Array(
                    Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('one_time'),
                          Type.Literal('forever'),
                          Type.Literal('limited_period'),
                        ],
                        {
                          description:
                            'Specifies the time duration for which this discount is attached to the subscription.\n\n* forever -\n  The discount is attached to the subscription and applied on the invoices till it is [explicitly removed](/docs/api/subscriptions/update-subscription-for-items#discounts_operation_type)\n  .\n* one_time -\n  The discount stays attached to the subscription till it is applied on an invoice **once**.\n  It is removed after that from the subscription.\n* limited_period -\n  The discount is attached to the subscription and applied on the invoices for a limited duration. This duration starts from the point it is applied to an invoice for the first time and expires after a period specified by `period`\n  and `period_unit`\n  .\n',
                          examples: [null],
                          deprecated: false,
                          default: 'forever',
                        },
                      ),
                    ),
                    { examples: [null] },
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
                          'The percentage of the original amount that should be deducted from it.\n',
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
                          'The value of the discount. The format of this value depends on the kind of [currency](/docs/api/currencies)\nyou want to use for a discount. This is only applicable when [`type`](/docs/api/discounts/discount-object#type)\nis `fixed_amount`\n.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  period: Type.Optional(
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
                          'The duration of time for which the discount is attached to the subscription, in `period_units`.\nApplicable only when `duration_type`\nis `limited_period`\n.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  period_unit: Type.Optional(
                    Type.Array(
                      Type.Union(
                        [
                          Type.Literal('day'),
                          Type.Literal('week'),
                          Type.Literal('month'),
                          Type.Literal('year'),
                        ],
                        {
                          description:
                            'The unit of time for `period`.\nApplicable only when `duration_type`\nis `limited_period`\n.\n\n* day - A period of 24 hours.\n* year - A period of 1 calendar year.\n* week - A period of 7 days.\n* month - A period of 1 calendar month.\n',
                          examples: [null],
                          deprecated: false,
                        },
                      ),
                      { examples: [null] },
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
                          'The discount is included in MRR calculations for your site. This attribute is only applicable when `duration_type`\nis `one_time`\nand when the [feature is enabled](https://www.chargebee.com/docs/reporting.html#dashboards_flexible-mrr-calculation)\nin Chargebee. Also, If the [site-level setting](https://www.chargebee.com/docs/reporting.html#chart_flexible-mrr-calculation)\nis to exclude one-time discounts from MRR calculations, this value is always returned `false`\n.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  item_price_id: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 100, examples: [null], deprecated: false }),
                      {
                        description:
                          'The [id of the item price](/docs/api/subscriptions/subscription-object#subscription_items_item_price_id)\nin the subscription to which the discount is to be applied. Relevant only when [`apply_on`](/docs/api/discounts/discount-object#apply_on)\nis `specific_item_price`\n.\n',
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
                          'Specifies the number of free units provided for the item, without affecting the total quantity sold\n',
                        examples: [null],
                      },
                    ),
                  ),
                  label: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 100, examples: [null], deprecated: false }),
                      { description: 'Label for the discount\n', examples: [null] },
                    ),
                  ),
                },
                { description: 'Parameters for discounts\n', examples: [null], deprecated: false },
              ),
            ),
          },
          { examples: [null] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
