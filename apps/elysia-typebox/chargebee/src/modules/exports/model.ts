import { t, type UnwrapSchema } from 'elysia'
import { ExportSchema } from '../../components/schemas'

export const ExportsModel = {
  export_customersHeaders: t.Object({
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
  export_customersBody: t.Object(
    {
      export_type: t.Optional(
        t.UnionEnum(['data', 'import_friendly_data'], {
          example: null,
          description:
            'Determines the format of the data. Returns the export type based on the selected value.\n\n* data - Provides the full set of data for the customers in multiple `.csv` files.\n* import_friendly_data - Provides a `.csv` file whose columns match the [`customer`](/docs/api/customers/customer-object) schema. This file format can be readily imported through the UI by using [Bulk Operations](https://www.chargebee.com/docs/bulk-operations.html).\n',
          default: 'data',
          deprecated: false,
        }),
      ),
      business_entity_id: t.Optional(
        t.Object(
          {
            is: t.Optional(t.String({ minLength: 1, example: null })),
            is_not: t.Optional(t.String({ minLength: 1, example: null })),
            starts_with: t.Optional(t.String({ minLength: 1, example: null })),
          },
          {
            example: 'business_entity_id',
            description:
              'optional, string filter\n\nThe unique ID of the\n[business entity](/docs/api/getting-started)\nof this subscription. This is always the same as the\n[business entity](/docs/api/subscriptions/subscription-object#customer_id)\nof the customer.\n\n**Supported operators :**\nis, is_not, starts_with\n\n**Example →**\n*business_entity_id\\[is\\] = "business_entity_id"*\n',
            deprecated: false,
          },
        ),
      ),
      customer: t.Optional(
        t.Object(
          {
            id: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                  not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                },
                {
                  example: '9bsvnHgsvmsI',
                  description: 'Identifier of the customer.\n',
                  deprecated: false,
                },
              ),
            ),
            first_name: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  is_present: t.Optional(
                    t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
                  ),
                },
                { example: 'John', description: 'First name of the customer\n', deprecated: false },
              ),
            ),
            last_name: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  is_present: t.Optional(
                    t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
                  ),
                },
                { example: 'Clint', description: 'Last name of the customer\n', deprecated: false },
              ),
            ),
            email: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  is_present: t.Optional(
                    t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
                  ),
                },
                {
                  example: 'john@test.com',
                  description:
                    'Email of the customer. Configured email notifications will be sent to this email.\n',
                  deprecated: false,
                },
              ),
            ),
            company: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  is_present: t.Optional(
                    t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
                  ),
                },
                {
                  example: 'Globex Corp',
                  description: 'Company name of the customer.\n',
                  deprecated: false,
                },
              ),
            ),
            phone: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  is_present: t.Optional(
                    t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
                  ),
                },
                {
                  example: '(541) 754-3010',
                  description: 'Phone number of the customer\n',
                  deprecated: false,
                },
              ),
            ),
            auto_collection: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['on', 'off'], {
                      example: null,
                      description:
                        "* `on` - Whenever an invoice is created, an automatic attempt to charge the customer's payment method is made.\n* `off` - Automatic collection of charges will not be made. All payments must be recorded offline.",
                      default: undefined,
                    }),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(['on', 'off'], {
                      example: null,
                      description:
                        "* `on` - Whenever an invoice is created, an automatic attempt to charge the customer's payment method is made.\n* `off` - Automatic collection of charges will not be made. All payments must be recorded offline.",
                      default: undefined,
                    }),
                  ),
                  in: t.Optional(
                    t.UnionEnum(['on', 'off'], {
                      example: null,
                      description:
                        "* `on` - Whenever an invoice is created, an automatic attempt to charge the customer's payment method is made.\n* `off` - Automatic collection of charges will not be made. All payments must be recorded offline.",
                      default: undefined,
                    }),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(['on', 'off'], {
                      example: null,
                      description:
                        "* `on` - Whenever an invoice is created, an automatic attempt to charge the customer's payment method is made.\n* `off` - Automatic collection of charges will not be made. All payments must be recorded offline.",
                      default: undefined,
                    }),
                  ),
                },
                {
                  example: 'on',
                  description:
                    'Whether payments needs to be collected automatically for this customer\n',
                  deprecated: false,
                },
              ),
            ),
            taxability: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['taxable', 'exempt', 'zero_rated'], {
                      example: null,
                      description:
                        "* `taxable` - Computes tax for the customer based on the [site configuration](https://www.chargebee.com/docs/tax.html). In some cases, depending on the region, shipping_address is needed. If not provided, then billing_address is used to compute tax. If that's not available either, the tax is taken as zero.\n* `exempt` -\n  * Customer is exempted from tax. When using Chargebee's native [Taxes](https://www.chargebee.com/docs/tax.html) feature or when using the [TaxJar integration](https://www.chargebee.com/docs/taxjar.html), no other action is needed.\n  * However, when using our [Avalara integration](https://www.chargebee.com/docs/avalara.html), optionally, specify `entity_code` or `exempt_number` attributes if you use Chargebee's [AvaTax for Sales](https://www.chargebee.com/docs/avalara.html#configuring-tax-exemption) or specify `exemption_details` attribute if you use [Chargebee's AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html) integration. Tax may still be applied by Avalara for certain values of `entity_code`/`exempt_number`/`exemption_details` based on the state/region/province of the taxable address.\n* `zero_rated` - With [Chargebee Taxes](https://www.chargebee.com/docs/tax.html), otherwise taxable line items for the customer are taxed at 0%. These line items have `is_taxed` set to `true`, the tax rate and tax amount set to `0`, and `tax_exempt_reason` set to `zero_rated`. Unlike `exempt`, this option follows the taxable tax path at a zero rate.\n",
                      default: undefined,
                    }),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(['taxable', 'exempt', 'zero_rated'], {
                      example: null,
                      description:
                        "* `taxable` - Computes tax for the customer based on the [site configuration](https://www.chargebee.com/docs/tax.html). In some cases, depending on the region, shipping_address is needed. If not provided, then billing_address is used to compute tax. If that's not available either, the tax is taken as zero.\n* `exempt` -\n  * Customer is exempted from tax. When using Chargebee's native [Taxes](https://www.chargebee.com/docs/tax.html) feature or when using the [TaxJar integration](https://www.chargebee.com/docs/taxjar.html), no other action is needed.\n  * However, when using our [Avalara integration](https://www.chargebee.com/docs/avalara.html), optionally, specify `entity_code` or `exempt_number` attributes if you use Chargebee's [AvaTax for Sales](https://www.chargebee.com/docs/avalara.html#configuring-tax-exemption) or specify `exemption_details` attribute if you use [Chargebee's AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html) integration. Tax may still be applied by Avalara for certain values of `entity_code`/`exempt_number`/`exemption_details` based on the state/region/province of the taxable address.\n* `zero_rated` - With [Chargebee Taxes](https://www.chargebee.com/docs/tax.html), otherwise taxable line items for the customer are taxed at 0%. These line items have `is_taxed` set to `true`, the tax rate and tax amount set to `0`, and `tax_exempt_reason` set to `zero_rated`. Unlike `exempt`, this option follows the taxable tax path at a zero rate.\n",
                      default: undefined,
                    }),
                  ),
                  in: t.Optional(
                    t.UnionEnum(['taxable', 'exempt', 'zero_rated'], {
                      example: null,
                      description:
                        "* `taxable` - Computes tax for the customer based on the [site configuration](https://www.chargebee.com/docs/tax.html). In some cases, depending on the region, shipping_address is needed. If not provided, then billing_address is used to compute tax. If that's not available either, the tax is taken as zero.\n* `exempt` -\n  * Customer is exempted from tax. When using Chargebee's native [Taxes](https://www.chargebee.com/docs/tax.html) feature or when using the [TaxJar integration](https://www.chargebee.com/docs/taxjar.html), no other action is needed.\n  * However, when using our [Avalara integration](https://www.chargebee.com/docs/avalara.html), optionally, specify `entity_code` or `exempt_number` attributes if you use Chargebee's [AvaTax for Sales](https://www.chargebee.com/docs/avalara.html#configuring-tax-exemption) or specify `exemption_details` attribute if you use [Chargebee's AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html) integration. Tax may still be applied by Avalara for certain values of `entity_code`/`exempt_number`/`exemption_details` based on the state/region/province of the taxable address.\n* `zero_rated` - With [Chargebee Taxes](https://www.chargebee.com/docs/tax.html), otherwise taxable line items for the customer are taxed at 0%. These line items have `is_taxed` set to `true`, the tax rate and tax amount set to `0`, and `tax_exempt_reason` set to `zero_rated`. Unlike `exempt`, this option follows the taxable tax path at a zero rate.\n",
                      default: undefined,
                    }),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(['taxable', 'exempt', 'zero_rated'], {
                      example: null,
                      description:
                        "* `taxable` - Computes tax for the customer based on the [site configuration](https://www.chargebee.com/docs/tax.html). In some cases, depending on the region, shipping_address is needed. If not provided, then billing_address is used to compute tax. If that's not available either, the tax is taken as zero.\n* `exempt` -\n  * Customer is exempted from tax. When using Chargebee's native [Taxes](https://www.chargebee.com/docs/tax.html) feature or when using the [TaxJar integration](https://www.chargebee.com/docs/taxjar.html), no other action is needed.\n  * However, when using our [Avalara integration](https://www.chargebee.com/docs/avalara.html), optionally, specify `entity_code` or `exempt_number` attributes if you use Chargebee's [AvaTax for Sales](https://www.chargebee.com/docs/avalara.html#configuring-tax-exemption) or specify `exemption_details` attribute if you use [Chargebee's AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html) integration. Tax may still be applied by Avalara for certain values of `entity_code`/`exempt_number`/`exemption_details` based on the state/region/province of the taxable address.\n* `zero_rated` - With [Chargebee Taxes](https://www.chargebee.com/docs/tax.html), otherwise taxable line items for the customer are taxed at 0%. These line items have `is_taxed` set to `true`, the tax rate and tax amount set to `0`, and `tax_exempt_reason` set to `zero_rated`. Unlike `exempt`, this option follows the taxable tax path at a zero rate.\n",
                      default: undefined,
                    }),
                  ),
                },
                {
                  example: 'taxable',
                  description:
                    'Specifies if the customer is liable for tax. Possible values are : taxable, exempt, zero_rated.\n',
                  deprecated: false,
                },
              ),
            ),
            created_at: t.Optional(
              t.Object(
                {
                  after: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  before: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  on: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', example: null }),
                  ),
                },
                {
                  example: '1435054328',
                  description: 'Timestamp indicating when this customer resource is created.\n',
                  deprecated: false,
                },
              ),
            ),
            updated_at: t.Optional(
              t.Object(
                {
                  after: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  before: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  on: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', example: null }),
                  ),
                },
                {
                  example: '1243545465',
                  description:
                    'To filter based on `updated_at`.\nThis attribute will be present only if the resource has been updated after 2016-09-28. It is advisable when using this filter, to pass the `sort_by`\ninput parameter as `updated_at`\nfor a faster response.\n',
                  deprecated: false,
                },
              ),
            ),
            offline_payment_method: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(
                      [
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
                      ],
                      {
                        example: null,
                        description:
                          '* `no_preference` - No Preference\n* `cash` - Cash\n* `check` - Check\n* `bank_transfer` - Bank Transfer\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `boleto` - Boleto\n* `us_automated_bank_transfer` - US Automated Bank Transfer\n* `eu_automated_bank_transfer` - EU Automated Bank Transfer\n* `uk_automated_bank_transfer` - UK Automated Bank Transfer\n* `jp_automated_bank_transfer` - JP Automated Bank Transfer\n* `mx_automated_bank_transfer` - MX Automated Bank Transfer\n* `custom` - Custom',
                        default: undefined,
                      },
                    ),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(
                      [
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
                      ],
                      {
                        example: null,
                        description:
                          '* `no_preference` - No Preference\n* `cash` - Cash\n* `check` - Check\n* `bank_transfer` - Bank Transfer\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `boleto` - Boleto\n* `us_automated_bank_transfer` - US Automated Bank Transfer\n* `eu_automated_bank_transfer` - EU Automated Bank Transfer\n* `uk_automated_bank_transfer` - UK Automated Bank Transfer\n* `jp_automated_bank_transfer` - JP Automated Bank Transfer\n* `mx_automated_bank_transfer` - MX Automated Bank Transfer\n* `custom` - Custom',
                        default: undefined,
                      },
                    ),
                  ),
                  in: t.Optional(
                    t.UnionEnum(
                      [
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
                      ],
                      {
                        example: null,
                        description:
                          '* `no_preference` - No Preference\n* `cash` - Cash\n* `check` - Check\n* `bank_transfer` - Bank Transfer\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `boleto` - Boleto\n* `us_automated_bank_transfer` - US Automated Bank Transfer\n* `eu_automated_bank_transfer` - EU Automated Bank Transfer\n* `uk_automated_bank_transfer` - UK Automated Bank Transfer\n* `jp_automated_bank_transfer` - JP Automated Bank Transfer\n* `mx_automated_bank_transfer` - MX Automated Bank Transfer\n* `custom` - Custom',
                        default: undefined,
                      },
                    ),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(
                      [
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
                      ],
                      {
                        example: null,
                        description:
                          '* `no_preference` - No Preference\n* `cash` - Cash\n* `check` - Check\n* `bank_transfer` - Bank Transfer\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `boleto` - Boleto\n* `us_automated_bank_transfer` - US Automated Bank Transfer\n* `eu_automated_bank_transfer` - EU Automated Bank Transfer\n* `uk_automated_bank_transfer` - UK Automated Bank Transfer\n* `jp_automated_bank_transfer` - JP Automated Bank Transfer\n* `mx_automated_bank_transfer` - MX Automated Bank Transfer\n* `custom` - Custom',
                        default: undefined,
                      },
                    ),
                  ),
                },
                {
                  example: 'cash',
                  description: 'The preferred offline payment method for the customer.\n',
                  deprecated: false,
                },
              ),
            ),
            auto_close_invoices: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
                  ),
                },
                {
                  example: 'true',
                  description:
                    'Override for this customer, the [site-level setting](https://www.chargebee.com/docs/billing/2.0/usage-based-billing/metered_billing#configuring-metered-billing)\nfor auto-closing invoices. Only applicable when auto-closing invoices has been enabled for the site. This attribute is also available at the [subscription level](/docs/api/subscriptions/subscription-object#auto_close_invoices)\nwhich takes precedence.\n',
                  deprecated: false,
                },
              ),
            ),
            channel: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['web', 'app_store', 'play_store'], {
                      example: null,
                      description:
                        '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                      default: undefined,
                    }),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(['web', 'app_store', 'play_store'], {
                      example: null,
                      description:
                        '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                      default: undefined,
                    }),
                  ),
                  in: t.Optional(
                    t.UnionEnum(['web', 'app_store', 'play_store'], {
                      example: null,
                      description:
                        '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                      default: undefined,
                    }),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(['web', 'app_store', 'play_store'], {
                      example: null,
                      description:
                        '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                      default: undefined,
                    }),
                  ),
                },
                {
                  example: 'APP STORE',
                  description:
                    'The subscription channel this object originated from and is maintained in.\n',
                  deprecated: false,
                },
              ),
            ),
          },
          { example: null, description: 'Parameters for customer\n', deprecated: false },
        ),
      ),
      relationship: t.Optional(
        t.Object(
          {
            parent_id: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                },
                {
                  example: 'future_billing',
                  description: 'Immediate parent with whom we will link our new customer(child)\n',
                  deprecated: false,
                },
              ),
            ),
            payment_owner_id: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                },
                {
                  example: 'active1',
                  description: 'Parent who is going to pay\n',
                  deprecated: false,
                },
              ),
            ),
            invoice_owner_id: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                },
                {
                  example: 'future_billing',
                  description: 'Parent who is going to handle invoices\n',
                  deprecated: false,
                },
              ),
            ),
          },
          { example: null, description: 'Parameters for relationship\n', deprecated: false },
        ),
      ),
    },
    { example: null },
  ),
  export_customersResponse200: t.Object({ export: ExportSchema }, { example: null }),
  export_attached_itemsHeaders: t.Object({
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
  export_attached_itemsBody: t.Object(
    {
      item_type: t.Optional(
        t.Object(
          {
            is: t.Optional(
              t.UnionEnum(['plan', 'addon', 'charge'], {
                example: null,
                description:
                  '* `plan` - An essential component of a subscription. Every subscription has exactly one plan. It has a recurring charge and its period defines the billing period of the subscription.\n* `addon` - A recurring component that can be added to a subscription in addition to its plan.\n* `charge` - A non-recurring component that can be added to a subscription in addition to its plan. An charge can also be applied to a customer [directly](./invoices?prod_cat_ver=2#create_invoice_for_a_charge-item) without being applied to a subscription.\n',
                default: undefined,
              }),
            ),
            is_not: t.Optional(
              t.UnionEnum(['plan', 'addon', 'charge'], {
                example: null,
                description:
                  '* `plan` - An essential component of a subscription. Every subscription has exactly one plan. It has a recurring charge and its period defines the billing period of the subscription.\n* `addon` - A recurring component that can be added to a subscription in addition to its plan.\n* `charge` - A non-recurring component that can be added to a subscription in addition to its plan. An charge can also be applied to a customer [directly](./invoices?prod_cat_ver=2#create_invoice_for_a_charge-item) without being applied to a subscription.\n',
                default: undefined,
              }),
            ),
            in: t.Optional(
              t.UnionEnum(['plan', 'addon', 'charge'], {
                example: null,
                description:
                  '* `plan` - An essential component of a subscription. Every subscription has exactly one plan. It has a recurring charge and its period defines the billing period of the subscription.\n* `addon` - A recurring component that can be added to a subscription in addition to its plan.\n* `charge` - A non-recurring component that can be added to a subscription in addition to its plan. An charge can also be applied to a customer [directly](./invoices?prod_cat_ver=2#create_invoice_for_a_charge-item) without being applied to a subscription.\n',
                default: undefined,
              }),
            ),
            not_in: t.Optional(
              t.UnionEnum(['plan', 'addon', 'charge'], {
                example: null,
                description:
                  '* `plan` - An essential component of a subscription. Every subscription has exactly one plan. It has a recurring charge and its period defines the billing period of the subscription.\n* `addon` - A recurring component that can be added to a subscription in addition to its plan.\n* `charge` - A non-recurring component that can be added to a subscription in addition to its plan. An charge can also be applied to a customer [directly](./invoices?prod_cat_ver=2#create_invoice_for_a_charge-item) without being applied to a subscription.\n',
                default: undefined,
              }),
            ),
          },
          {
            example: 'plan',
            description:
              'optional, enumerated string filter\n\nTo filter based on the type of of the attached item. Possible values are : `addon`\n, `charge`.\nPossible values are : plan, addon, charge.\n\n**Supported operators :**\nis, is_not, in, not_in\n\n**Example →**\n*item_type\\[is_not\\] = "plan"*\n',
            deprecated: false,
          },
        ),
      ),
      attached_item: t.Optional(
        t.Object(
          {
            id: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                  not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                },
                {
                  example: 'bec0c324-adb6-44d3-ad4f-694f449be97c',
                  description: 'Filter attached items based on their id.\n',
                  deprecated: false,
                },
              ),
            ),
            item_id: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                  not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                },
                {
                  example: 'basic',
                  description:
                    'Filter attached items based on the `item_id`\nof the item being attached.\n',
                  deprecated: false,
                },
              ),
            ),
            type: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['recommended', 'mandatory', 'optional'], {
                      example: null,
                      description:
                        '* `recommended` - The addon is recommended to go with the plan-item when using [Checkout](https://www.chargebee.com/docs/2.0/configure-inapp.html#fundamental-settings_recommending-addons-in-checkout) or [Portal](https://www.chargebee.com/docs/2.0/inapp-self-serve-portal.html#allow-change-subscription).\n* `mandatory` - The addon is attached automatically to the subscription for the plan-item unless [explicitly removed](./subscriptions?prod_cat_ver=2) via API.\n* `optional` - The addon is neither mandatory, nor recommended. This allows you to attach an addon so you can specify a `quantity` and `billing_cycles` for the addon, for when it is applied to subscriptions with the plan.\n',
                      default: undefined,
                    }),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(['recommended', 'mandatory', 'optional'], {
                      example: null,
                      description:
                        '* `recommended` - The addon is recommended to go with the plan-item when using [Checkout](https://www.chargebee.com/docs/2.0/configure-inapp.html#fundamental-settings_recommending-addons-in-checkout) or [Portal](https://www.chargebee.com/docs/2.0/inapp-self-serve-portal.html#allow-change-subscription).\n* `mandatory` - The addon is attached automatically to the subscription for the plan-item unless [explicitly removed](./subscriptions?prod_cat_ver=2) via API.\n* `optional` - The addon is neither mandatory, nor recommended. This allows you to attach an addon so you can specify a `quantity` and `billing_cycles` for the addon, for when it is applied to subscriptions with the plan.\n',
                      default: undefined,
                    }),
                  ),
                  in: t.Optional(
                    t.UnionEnum(['recommended', 'mandatory', 'optional'], {
                      example: null,
                      description:
                        '* `recommended` - The addon is recommended to go with the plan-item when using [Checkout](https://www.chargebee.com/docs/2.0/configure-inapp.html#fundamental-settings_recommending-addons-in-checkout) or [Portal](https://www.chargebee.com/docs/2.0/inapp-self-serve-portal.html#allow-change-subscription).\n* `mandatory` - The addon is attached automatically to the subscription for the plan-item unless [explicitly removed](./subscriptions?prod_cat_ver=2) via API.\n* `optional` - The addon is neither mandatory, nor recommended. This allows you to attach an addon so you can specify a `quantity` and `billing_cycles` for the addon, for when it is applied to subscriptions with the plan.\n',
                      default: undefined,
                    }),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(['recommended', 'mandatory', 'optional'], {
                      example: null,
                      description:
                        '* `recommended` - The addon is recommended to go with the plan-item when using [Checkout](https://www.chargebee.com/docs/2.0/configure-inapp.html#fundamental-settings_recommending-addons-in-checkout) or [Portal](https://www.chargebee.com/docs/2.0/inapp-self-serve-portal.html#allow-change-subscription).\n* `mandatory` - The addon is attached automatically to the subscription for the plan-item unless [explicitly removed](./subscriptions?prod_cat_ver=2) via API.\n* `optional` - The addon is neither mandatory, nor recommended. This allows you to attach an addon so you can specify a `quantity` and `billing_cycles` for the addon, for when it is applied to subscriptions with the plan.\n',
                      default: undefined,
                    }),
                  ),
                },
                {
                  example: 'mandatory',
                  description:
                    'Filter attached items based on the `type`\nof attached item. Possible values are : `recommended`\n, `mandatory`\n, `optional`\n.\n',
                  deprecated: false,
                },
              ),
            ),
            charge_on_event: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(
                      [
                        'subscription_creation',
                        'subscription_trial_start',
                        'plan_activation',
                        'subscription_activation',
                        'contract_termination',
                        'on_demand',
                      ],
                      {
                        example: null,
                        description:
                          '* `subscription_creation` - the time of creation of the subscription.\n* `subscription_trial_start` - the time when the trial period of the subscription begins.\n* `plan_activation` - same as subscription activation, but also includes the case when the plan-item of the subscription is changed.\n* `subscription_activation` - the moment a subscription enters an `active` or `non-renewing` state. Also includes reactivations of canceled subscriptions.\n* `contract_termination` - when a contract term is [terminated](./subscriptions?prod_cat_ver=2#cancel_subscription_for_items_contract_term_cancel_option).\n* `on_demand` - Item can be charged on demand\n',
                        default: undefined,
                      },
                    ),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(
                      [
                        'subscription_creation',
                        'subscription_trial_start',
                        'plan_activation',
                        'subscription_activation',
                        'contract_termination',
                        'on_demand',
                      ],
                      {
                        example: null,
                        description:
                          '* `subscription_creation` - the time of creation of the subscription.\n* `subscription_trial_start` - the time when the trial period of the subscription begins.\n* `plan_activation` - same as subscription activation, but also includes the case when the plan-item of the subscription is changed.\n* `subscription_activation` - the moment a subscription enters an `active` or `non-renewing` state. Also includes reactivations of canceled subscriptions.\n* `contract_termination` - when a contract term is [terminated](./subscriptions?prod_cat_ver=2#cancel_subscription_for_items_contract_term_cancel_option).\n* `on_demand` - Item can be charged on demand\n',
                        default: undefined,
                      },
                    ),
                  ),
                  in: t.Optional(
                    t.UnionEnum(
                      [
                        'subscription_creation',
                        'subscription_trial_start',
                        'plan_activation',
                        'subscription_activation',
                        'contract_termination',
                        'on_demand',
                      ],
                      {
                        example: null,
                        description:
                          '* `subscription_creation` - the time of creation of the subscription.\n* `subscription_trial_start` - the time when the trial period of the subscription begins.\n* `plan_activation` - same as subscription activation, but also includes the case when the plan-item of the subscription is changed.\n* `subscription_activation` - the moment a subscription enters an `active` or `non-renewing` state. Also includes reactivations of canceled subscriptions.\n* `contract_termination` - when a contract term is [terminated](./subscriptions?prod_cat_ver=2#cancel_subscription_for_items_contract_term_cancel_option).\n* `on_demand` - Item can be charged on demand\n',
                        default: undefined,
                      },
                    ),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(
                      [
                        'subscription_creation',
                        'subscription_trial_start',
                        'plan_activation',
                        'subscription_activation',
                        'contract_termination',
                        'on_demand',
                      ],
                      {
                        example: null,
                        description:
                          '* `subscription_creation` - the time of creation of the subscription.\n* `subscription_trial_start` - the time when the trial period of the subscription begins.\n* `plan_activation` - same as subscription activation, but also includes the case when the plan-item of the subscription is changed.\n* `subscription_activation` - the moment a subscription enters an `active` or `non-renewing` state. Also includes reactivations of canceled subscriptions.\n* `contract_termination` - when a contract term is [terminated](./subscriptions?prod_cat_ver=2#cancel_subscription_for_items_contract_term_cancel_option).\n* `on_demand` - Item can be charged on demand\n',
                        default: undefined,
                      },
                    ),
                  ),
                },
                {
                  example: 'subscription_creation',
                  description:
                    'Indicates when the item is charged. This attribute only applies to charge-items.\n',
                  deprecated: false,
                },
              ),
            ),
            updated_at: t.Optional(
              t.Object(
                {
                  after: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  before: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  on: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', example: null }),
                  ),
                },
                {
                  example: '1243545465',
                  description:
                    'Filter attached items based on when the attached items were last updated.\n',
                  deprecated: false,
                },
              ),
            ),
            parent_item_id: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                  not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                },
                {
                  example: 'silver',
                  description: 'The id of the plan-item to which the item is attached.\n',
                  deprecated: false,
                },
              ),
            ),
          },
          { example: null, description: 'Parameters for attached_item\n', deprecated: false },
        ),
      ),
    },
    { example: null },
  ),
  export_attached_itemsResponse200: t.Object({ export: ExportSchema }, { example: null }),
  export_transactionsHeaders: t.Object({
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
  export_transactionsBody: t.Object(
    {
      transaction: t.Optional(
        t.Object(
          {
            id: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                  not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                },
                {
                  example: 'txn_88ybdbsnvf2',
                  description: 'Uniquely identifies the transaction.\n',
                  deprecated: false,
                },
              ),
            ),
            customer_id: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  is_present: t.Optional(
                    t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
                  ),
                  in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                  not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                },
                {
                  example: '5hjdk8nOpd',
                  description: 'Identifier of the customer for which this transaction is made\n',
                  deprecated: false,
                },
              ),
            ),
            subscription_id: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  is_present: t.Optional(
                    t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
                  ),
                  in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                  not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                },
                {
                  example: '5hjdk8nOpd',
                  description:
                    'Identifier of the subscription for which this transaction is made.\n',
                  deprecated: false,
                },
              ),
            ),
            payment_source_id: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  is_present: t.Optional(
                    t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
                  ),
                  in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                  not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                },
                {
                  example: 'pm_3Nl8XXUQUXDVFa2',
                  description: 'To filter based on Transaction payment source id.\n',
                  deprecated: false,
                },
              ),
            ),
            payment_method: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(
                      [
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
                      ],
                      {
                        example: null,
                        description:
                          "* `card` - Card\n* `cash` - Cash\n* `check` - Check\n* `chargeback` - Only applicable for a transaction of [type](transactions#transaction_type) = `refund`. This value is set by Chargebee when an automated [chargeback](https://www.chargebee.com/docs/chargeback.html#chargeback-process) occurs. You can also set this explicitly when [recording a refund](transactions#record_an_offline_refund).\n* `bank_transfer` - Bank Transfer\n* `amazon_payments` - Amazon Payments\n* `paypal_express_checkout` - Paypal Express Checkout\n* `direct_debit` - Direct Debit\n* `alipay` - Alipay\n* `unionpay` - Unionpay\n* `apple_pay` - Apple Pay\n* `wechat_pay` - WeChat Pay\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `ideal` - IDEAL\n* `google_pay` - Google Pay\n* `sofort` - Sofort\n* `bancontact` - Bancontact\n* `giropay` - giropay\n* `dotpay` - Dotpay\n* `other` - Payment Methods other than the above types\n* `app_store` - **(Deprecated)** App Store\n* `upi` - upi\n* `netbanking_emandates` - netbanking_emandates\n* `play_store` - **(Deprecated)** Play Store\n* `custom` - Custom\n* `boleto` - boleto\n* `venmo` - Venmo\n* `pay_to` - PayTo\n* `faster_payments` - Faster Payments\n* `sepa_instant_transfer` - Sepa Instant Transfer\n* `automated_bank_transfer` - Automated Bank Transfer\n* `klarna_pay_now` - Klarna Pay Now\n* `online_banking_poland` - Online Banking Poland\n* `payconiq_by_bancontact` - Payconiq by Bancontact\n* `electronic_payment_standard` - Payments made via Electronic Payment Standard.\n* `kbc_payment_button` - Payments made via KBC Payment Button.\n* `pay_by_bank` - Payments made via Pay By Bank.\n* `trustly` - Payments made via Trustly.\n* `stablecoin` - Stablecoin\n* `kakao_pay` - Kakao Pay\n* `naver_pay` - Naver Pay\n* `revolut_pay` - Revolut Pay\n* `cash_app_pay` - Cash App Pay\n* `pix` - Payments made via Pix\n* `twint` - Twint\n* `go_pay` - Go Pay\n* `grab_pay` - Grab Pay\n* `pay_co` - Pay Co\n* `after_pay` - After Pay\n* `swish` - Swish\n* `payme` - PayMe\n* `klarna` - Payments made via Klarna\n* `alipay_hk` - Alipay HK\n* `paypay` - PayPay\n* `gcash` - GCash\n* `south_korean_cards` - Payments made via South Korean Cards\n* `paynow` - Payments made via PayNow\n* `bizum` - Payments made via Bizum\n* `promptpay` - Payments made via PromptPay\n* `dana` - Dana\n* `touch_n_go` - Touch 'n Go\n* `tamara` - Tamara\n* `qpay` - Qpay\n* `ovo` - OVO\n* `momo` - MoMo\n* `mercado_pago` - Mercado Pago\n* `nequi` - Nequi\n* `nupay` - NuPay\n* `picpay` - PicPay\n* `thai_qr` - Thai QR\n* `blik` - BLIK\n* `fpx` - FPX\n* `wero` - Wero\n* `p24` - Przelewy24 (P24)\n* `affirm_pay` - Affirm Pay\n* `rakuten_pay` - Rakuten Pay\n",
                        default: undefined,
                      },
                    ),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(
                      [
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
                      ],
                      {
                        example: null,
                        description:
                          "* `card` - Card\n* `cash` - Cash\n* `check` - Check\n* `chargeback` - Only applicable for a transaction of [type](transactions#transaction_type) = `refund`. This value is set by Chargebee when an automated [chargeback](https://www.chargebee.com/docs/chargeback.html#chargeback-process) occurs. You can also set this explicitly when [recording a refund](transactions#record_an_offline_refund).\n* `bank_transfer` - Bank Transfer\n* `amazon_payments` - Amazon Payments\n* `paypal_express_checkout` - Paypal Express Checkout\n* `direct_debit` - Direct Debit\n* `alipay` - Alipay\n* `unionpay` - Unionpay\n* `apple_pay` - Apple Pay\n* `wechat_pay` - WeChat Pay\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `ideal` - IDEAL\n* `google_pay` - Google Pay\n* `sofort` - Sofort\n* `bancontact` - Bancontact\n* `giropay` - giropay\n* `dotpay` - Dotpay\n* `other` - Payment Methods other than the above types\n* `app_store` - **(Deprecated)** App Store\n* `upi` - upi\n* `netbanking_emandates` - netbanking_emandates\n* `play_store` - **(Deprecated)** Play Store\n* `custom` - Custom\n* `boleto` - boleto\n* `venmo` - Venmo\n* `pay_to` - PayTo\n* `faster_payments` - Faster Payments\n* `sepa_instant_transfer` - Sepa Instant Transfer\n* `automated_bank_transfer` - Automated Bank Transfer\n* `klarna_pay_now` - Klarna Pay Now\n* `online_banking_poland` - Online Banking Poland\n* `payconiq_by_bancontact` - Payconiq by Bancontact\n* `electronic_payment_standard` - Payments made via Electronic Payment Standard.\n* `kbc_payment_button` - Payments made via KBC Payment Button.\n* `pay_by_bank` - Payments made via Pay By Bank.\n* `trustly` - Payments made via Trustly.\n* `stablecoin` - Stablecoin\n* `kakao_pay` - Kakao Pay\n* `naver_pay` - Naver Pay\n* `revolut_pay` - Revolut Pay\n* `cash_app_pay` - Cash App Pay\n* `pix` - Payments made via Pix\n* `twint` - Twint\n* `go_pay` - Go Pay\n* `grab_pay` - Grab Pay\n* `pay_co` - Pay Co\n* `after_pay` - After Pay\n* `swish` - Swish\n* `payme` - PayMe\n* `klarna` - Payments made via Klarna\n* `alipay_hk` - Alipay HK\n* `paypay` - PayPay\n* `gcash` - GCash\n* `south_korean_cards` - Payments made via South Korean Cards\n* `paynow` - Payments made via PayNow\n* `bizum` - Payments made via Bizum\n* `promptpay` - Payments made via PromptPay\n* `dana` - Dana\n* `touch_n_go` - Touch 'n Go\n* `tamara` - Tamara\n* `qpay` - Qpay\n* `ovo` - OVO\n* `momo` - MoMo\n* `mercado_pago` - Mercado Pago\n* `nequi` - Nequi\n* `nupay` - NuPay\n* `picpay` - PicPay\n* `thai_qr` - Thai QR\n* `blik` - BLIK\n* `fpx` - FPX\n* `wero` - Wero\n* `p24` - Przelewy24 (P24)\n* `affirm_pay` - Affirm Pay\n* `rakuten_pay` - Rakuten Pay\n",
                        default: undefined,
                      },
                    ),
                  ),
                  in: t.Optional(
                    t.UnionEnum(
                      [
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
                      ],
                      {
                        example: null,
                        description:
                          "* `card` - Card\n* `cash` - Cash\n* `check` - Check\n* `chargeback` - Only applicable for a transaction of [type](transactions#transaction_type) = `refund`. This value is set by Chargebee when an automated [chargeback](https://www.chargebee.com/docs/chargeback.html#chargeback-process) occurs. You can also set this explicitly when [recording a refund](transactions#record_an_offline_refund).\n* `bank_transfer` - Bank Transfer\n* `amazon_payments` - Amazon Payments\n* `paypal_express_checkout` - Paypal Express Checkout\n* `direct_debit` - Direct Debit\n* `alipay` - Alipay\n* `unionpay` - Unionpay\n* `apple_pay` - Apple Pay\n* `wechat_pay` - WeChat Pay\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `ideal` - IDEAL\n* `google_pay` - Google Pay\n* `sofort` - Sofort\n* `bancontact` - Bancontact\n* `giropay` - giropay\n* `dotpay` - Dotpay\n* `other` - Payment Methods other than the above types\n* `app_store` - **(Deprecated)** App Store\n* `upi` - upi\n* `netbanking_emandates` - netbanking_emandates\n* `play_store` - **(Deprecated)** Play Store\n* `custom` - Custom\n* `boleto` - boleto\n* `venmo` - Venmo\n* `pay_to` - PayTo\n* `faster_payments` - Faster Payments\n* `sepa_instant_transfer` - Sepa Instant Transfer\n* `automated_bank_transfer` - Automated Bank Transfer\n* `klarna_pay_now` - Klarna Pay Now\n* `online_banking_poland` - Online Banking Poland\n* `payconiq_by_bancontact` - Payconiq by Bancontact\n* `electronic_payment_standard` - Payments made via Electronic Payment Standard.\n* `kbc_payment_button` - Payments made via KBC Payment Button.\n* `pay_by_bank` - Payments made via Pay By Bank.\n* `trustly` - Payments made via Trustly.\n* `stablecoin` - Stablecoin\n* `kakao_pay` - Kakao Pay\n* `naver_pay` - Naver Pay\n* `revolut_pay` - Revolut Pay\n* `cash_app_pay` - Cash App Pay\n* `pix` - Payments made via Pix\n* `twint` - Twint\n* `go_pay` - Go Pay\n* `grab_pay` - Grab Pay\n* `pay_co` - Pay Co\n* `after_pay` - After Pay\n* `swish` - Swish\n* `payme` - PayMe\n* `klarna` - Payments made via Klarna\n* `alipay_hk` - Alipay HK\n* `paypay` - PayPay\n* `gcash` - GCash\n* `south_korean_cards` - Payments made via South Korean Cards\n* `paynow` - Payments made via PayNow\n* `bizum` - Payments made via Bizum\n* `promptpay` - Payments made via PromptPay\n* `dana` - Dana\n* `touch_n_go` - Touch 'n Go\n* `tamara` - Tamara\n* `qpay` - Qpay\n* `ovo` - OVO\n* `momo` - MoMo\n* `mercado_pago` - Mercado Pago\n* `nequi` - Nequi\n* `nupay` - NuPay\n* `picpay` - PicPay\n* `thai_qr` - Thai QR\n* `blik` - BLIK\n* `fpx` - FPX\n* `wero` - Wero\n* `p24` - Przelewy24 (P24)\n* `affirm_pay` - Affirm Pay\n* `rakuten_pay` - Rakuten Pay\n",
                        default: undefined,
                      },
                    ),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(
                      [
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
                      ],
                      {
                        example: null,
                        description:
                          "* `card` - Card\n* `cash` - Cash\n* `check` - Check\n* `chargeback` - Only applicable for a transaction of [type](transactions#transaction_type) = `refund`. This value is set by Chargebee when an automated [chargeback](https://www.chargebee.com/docs/chargeback.html#chargeback-process) occurs. You can also set this explicitly when [recording a refund](transactions#record_an_offline_refund).\n* `bank_transfer` - Bank Transfer\n* `amazon_payments` - Amazon Payments\n* `paypal_express_checkout` - Paypal Express Checkout\n* `direct_debit` - Direct Debit\n* `alipay` - Alipay\n* `unionpay` - Unionpay\n* `apple_pay` - Apple Pay\n* `wechat_pay` - WeChat Pay\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `ideal` - IDEAL\n* `google_pay` - Google Pay\n* `sofort` - Sofort\n* `bancontact` - Bancontact\n* `giropay` - giropay\n* `dotpay` - Dotpay\n* `other` - Payment Methods other than the above types\n* `app_store` - **(Deprecated)** App Store\n* `upi` - upi\n* `netbanking_emandates` - netbanking_emandates\n* `play_store` - **(Deprecated)** Play Store\n* `custom` - Custom\n* `boleto` - boleto\n* `venmo` - Venmo\n* `pay_to` - PayTo\n* `faster_payments` - Faster Payments\n* `sepa_instant_transfer` - Sepa Instant Transfer\n* `automated_bank_transfer` - Automated Bank Transfer\n* `klarna_pay_now` - Klarna Pay Now\n* `online_banking_poland` - Online Banking Poland\n* `payconiq_by_bancontact` - Payconiq by Bancontact\n* `electronic_payment_standard` - Payments made via Electronic Payment Standard.\n* `kbc_payment_button` - Payments made via KBC Payment Button.\n* `pay_by_bank` - Payments made via Pay By Bank.\n* `trustly` - Payments made via Trustly.\n* `stablecoin` - Stablecoin\n* `kakao_pay` - Kakao Pay\n* `naver_pay` - Naver Pay\n* `revolut_pay` - Revolut Pay\n* `cash_app_pay` - Cash App Pay\n* `pix` - Payments made via Pix\n* `twint` - Twint\n* `go_pay` - Go Pay\n* `grab_pay` - Grab Pay\n* `pay_co` - Pay Co\n* `after_pay` - After Pay\n* `swish` - Swish\n* `payme` - PayMe\n* `klarna` - Payments made via Klarna\n* `alipay_hk` - Alipay HK\n* `paypay` - PayPay\n* `gcash` - GCash\n* `south_korean_cards` - Payments made via South Korean Cards\n* `paynow` - Payments made via PayNow\n* `bizum` - Payments made via Bizum\n* `promptpay` - Payments made via PromptPay\n* `dana` - Dana\n* `touch_n_go` - Touch 'n Go\n* `tamara` - Tamara\n* `qpay` - Qpay\n* `ovo` - OVO\n* `momo` - MoMo\n* `mercado_pago` - Mercado Pago\n* `nequi` - Nequi\n* `nupay` - NuPay\n* `picpay` - PicPay\n* `thai_qr` - Thai QR\n* `blik` - BLIK\n* `fpx` - FPX\n* `wero` - Wero\n* `p24` - Przelewy24 (P24)\n* `affirm_pay` - Affirm Pay\n* `rakuten_pay` - Rakuten Pay\n",
                        default: undefined,
                      },
                    ),
                  ),
                },
                {
                  example: 'card',
                  description: 'The payment method of this transaction\n',
                  deprecated: false,
                },
              ),
            ),
            gateway: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(
                      [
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
                      ],
                      {
                        example: null,
                        description:
                          '* `chargebee` - Chargebee test gateway.\n* `chargebee_payments` - Chargebee Pay gateway\n* `adyen` - Adyen is a payment gateway.\n* `stripe` - Stripe is a payment gateway.\n* `wepay` - WePay is a payment gateway.\n* `braintree` - Braintree is a payment gateway.\n* `authorize_net` - Authorize.net is a payment gateway\n* `paypal_pro` - PayPal Pro Account is a payment gateway.\n* `pin` - Pin is a payment gateway\n* `eway` - eWAY Account is a payment gateway.\n* `eway_rapid` - eWAY Rapid is a payment gateway.\n* `worldpay` - WorldPay is a payment gateway\n* `balanced_payments` - Balanced is a payment gateway\n* `beanstream` - Bambora(formerly known as Beanstream) is a payment gateway.\n* `bluepay` - BluePay is a payment gateway.\n* `elavon` - Elavon Virtual Merchant is a payment solution.\n* `first_data_global` - First Data Global Gateway Virtual Terminal Account\n* `hdfc` - HDFC Account is a payment gateway.\n* `migs` - MasterCard Internet Gateway Service payment gateway.\n* `nmi` - NMI is a payment gateway.\n* `ogone` - Ingenico ePayments (formerly known as Ogone) is a payment gateway.\n* `paymill` - PAYMILL is a payment gateway.\n* `paypal_payflow_pro` - PayPal Payflow Pro is a payment gateway.\n* `sage_pay` - Sage Pay is a payment gateway.\n* `tco` - 2Checkout is a payment gateway.\n* `wirecard` - WireCard Account is a payment service provider.\n* `amazon_payments` - Amazon Payments is a payment service provider.\n* `paypal_express_checkout` - PayPal Express Checkout is a payment gateway.\n* `gocardless` - GoCardless is a payment service provider.\n* `orbital` - Chase Paymentech(Orbital) is a payment gateway.\n* `moneris_us` - Moneris USA is a payment gateway.\n* `moneris` - Moneris is a payment gateway.\n* `bluesnap` - BlueSnap is a payment gateway.\n* `cybersource` - CyberSource is a payment gateway.\n* `vantiv` - Vantiv is a payment gateway.\n* `checkout_com` - Checkout.com is a payment gateway.\n* `paypal` - PayPal Commerce is a payment gateway.\n* `ingenico_direct` - Worldline Online Payments is a payment gateway.\n* `exact` - Exact Payments is a payment gateway.\n* `mollie` - Mollie is a payment gateway.\n* `quickbooks` - Intuit QuickBooks Payments gateway\n* `razorpay` - Razorpay is a fast growing payment service provider in India working with all leading banks and support for major local payment methods including Netbanking, UPI etc.\n* `global_payments` - Global Payments is a payment service provider.\n* `bank_of_america` - Bank of America Gateway\n* `ecentric` - Ecentric provides a seamless payment processing service in South Africa specializing on omnichannel capabilities.\n* `metrics_global` - Metrics global is a leading payment service provider providing unified payment services in the US.\n* `windcave` - Windcave provides an end to end payment processing solution in ANZ and other leading global markets.\n* `pay_com` - Pay.com provides payment services focused on simplicity and hassle-free operations for businesses of all sizes.\n* `ebanx` - EBANX is a payment gateway, enabling businesses to accept diverse local payment methods from various countries for increased market reach and conversion.\n* `dlocal` - Dlocal provides payment solutions for global commerce by accepting local payment methods.\n* `nuvei` - Nuvei is a secure and reliable payment processing solution that allows you to accept payments from customers and suitable for various types of businesses.\n* `solidgate` - Solidgate is a secure and reliable payment processing solution that allows you to accept payments from customers and suitable for various types of businesses.\n* `paystack` - Paystack is a payment gateway for businesses in Africa. It enables secure payment acceptance both online and offline.\n* `jp_morgan` - J.P. Morgan Mobility Payment Solutions is a payment gateway that enables you to securely accept and manage digital payments across different `payment_source_type`.\n* `deutsche_bank` - Deutsche Bank is the leading German bank with strong European roots and a global network.\n* `ezidebit` -\n  Ezidebit is a payment gateway integration based in Australia that supports automated direct debit, BPAY, and card payments for businesses.  \n  Ezidebit is in beta.\n* `twikey` - Twikey is a payment gateway that provides automated payment collection and mandate management solutions.\n* `tempus` - Tempus Technologies is a payment gateway and payments technology provider offering secure payment processing with end-to-end encryption (P2PE) and tokenization.\n* `moyasar` - Moyasar is a fully integrated online payment services that makes accepting payments simple and secure\n* `payway` - Payway is a payment gateway that enables secure card and payment acceptance.\n* `payu` - PayU is a payment gateway that enables secure card payment acceptance via PaymentsOS.\n* `not_applicable` - Indicates that payment gateway is not applicable for this resource.\n',
                        default: undefined,
                      },
                    ),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(
                      [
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
                      ],
                      {
                        example: null,
                        description:
                          '* `chargebee` - Chargebee test gateway.\n* `chargebee_payments` - Chargebee Pay gateway\n* `adyen` - Adyen is a payment gateway.\n* `stripe` - Stripe is a payment gateway.\n* `wepay` - WePay is a payment gateway.\n* `braintree` - Braintree is a payment gateway.\n* `authorize_net` - Authorize.net is a payment gateway\n* `paypal_pro` - PayPal Pro Account is a payment gateway.\n* `pin` - Pin is a payment gateway\n* `eway` - eWAY Account is a payment gateway.\n* `eway_rapid` - eWAY Rapid is a payment gateway.\n* `worldpay` - WorldPay is a payment gateway\n* `balanced_payments` - Balanced is a payment gateway\n* `beanstream` - Bambora(formerly known as Beanstream) is a payment gateway.\n* `bluepay` - BluePay is a payment gateway.\n* `elavon` - Elavon Virtual Merchant is a payment solution.\n* `first_data_global` - First Data Global Gateway Virtual Terminal Account\n* `hdfc` - HDFC Account is a payment gateway.\n* `migs` - MasterCard Internet Gateway Service payment gateway.\n* `nmi` - NMI is a payment gateway.\n* `ogone` - Ingenico ePayments (formerly known as Ogone) is a payment gateway.\n* `paymill` - PAYMILL is a payment gateway.\n* `paypal_payflow_pro` - PayPal Payflow Pro is a payment gateway.\n* `sage_pay` - Sage Pay is a payment gateway.\n* `tco` - 2Checkout is a payment gateway.\n* `wirecard` - WireCard Account is a payment service provider.\n* `amazon_payments` - Amazon Payments is a payment service provider.\n* `paypal_express_checkout` - PayPal Express Checkout is a payment gateway.\n* `gocardless` - GoCardless is a payment service provider.\n* `orbital` - Chase Paymentech(Orbital) is a payment gateway.\n* `moneris_us` - Moneris USA is a payment gateway.\n* `moneris` - Moneris is a payment gateway.\n* `bluesnap` - BlueSnap is a payment gateway.\n* `cybersource` - CyberSource is a payment gateway.\n* `vantiv` - Vantiv is a payment gateway.\n* `checkout_com` - Checkout.com is a payment gateway.\n* `paypal` - PayPal Commerce is a payment gateway.\n* `ingenico_direct` - Worldline Online Payments is a payment gateway.\n* `exact` - Exact Payments is a payment gateway.\n* `mollie` - Mollie is a payment gateway.\n* `quickbooks` - Intuit QuickBooks Payments gateway\n* `razorpay` - Razorpay is a fast growing payment service provider in India working with all leading banks and support for major local payment methods including Netbanking, UPI etc.\n* `global_payments` - Global Payments is a payment service provider.\n* `bank_of_america` - Bank of America Gateway\n* `ecentric` - Ecentric provides a seamless payment processing service in South Africa specializing on omnichannel capabilities.\n* `metrics_global` - Metrics global is a leading payment service provider providing unified payment services in the US.\n* `windcave` - Windcave provides an end to end payment processing solution in ANZ and other leading global markets.\n* `pay_com` - Pay.com provides payment services focused on simplicity and hassle-free operations for businesses of all sizes.\n* `ebanx` - EBANX is a payment gateway, enabling businesses to accept diverse local payment methods from various countries for increased market reach and conversion.\n* `dlocal` - Dlocal provides payment solutions for global commerce by accepting local payment methods.\n* `nuvei` - Nuvei is a secure and reliable payment processing solution that allows you to accept payments from customers and suitable for various types of businesses.\n* `solidgate` - Solidgate is a secure and reliable payment processing solution that allows you to accept payments from customers and suitable for various types of businesses.\n* `paystack` - Paystack is a payment gateway for businesses in Africa. It enables secure payment acceptance both online and offline.\n* `jp_morgan` - J.P. Morgan Mobility Payment Solutions is a payment gateway that enables you to securely accept and manage digital payments across different `payment_source_type`.\n* `deutsche_bank` - Deutsche Bank is the leading German bank with strong European roots and a global network.\n* `ezidebit` -\n  Ezidebit is a payment gateway integration based in Australia that supports automated direct debit, BPAY, and card payments for businesses.  \n  Ezidebit is in beta.\n* `twikey` - Twikey is a payment gateway that provides automated payment collection and mandate management solutions.\n* `tempus` - Tempus Technologies is a payment gateway and payments technology provider offering secure payment processing with end-to-end encryption (P2PE) and tokenization.\n* `moyasar` - Moyasar is a fully integrated online payment services that makes accepting payments simple and secure\n* `payway` - Payway is a payment gateway that enables secure card and payment acceptance.\n* `payu` - PayU is a payment gateway that enables secure card payment acceptance via PaymentsOS.\n* `not_applicable` - Indicates that payment gateway is not applicable for this resource.\n',
                        default: undefined,
                      },
                    ),
                  ),
                  in: t.Optional(
                    t.UnionEnum(
                      [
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
                      ],
                      {
                        example: null,
                        description:
                          '* `chargebee` - Chargebee test gateway.\n* `chargebee_payments` - Chargebee Pay gateway\n* `adyen` - Adyen is a payment gateway.\n* `stripe` - Stripe is a payment gateway.\n* `wepay` - WePay is a payment gateway.\n* `braintree` - Braintree is a payment gateway.\n* `authorize_net` - Authorize.net is a payment gateway\n* `paypal_pro` - PayPal Pro Account is a payment gateway.\n* `pin` - Pin is a payment gateway\n* `eway` - eWAY Account is a payment gateway.\n* `eway_rapid` - eWAY Rapid is a payment gateway.\n* `worldpay` - WorldPay is a payment gateway\n* `balanced_payments` - Balanced is a payment gateway\n* `beanstream` - Bambora(formerly known as Beanstream) is a payment gateway.\n* `bluepay` - BluePay is a payment gateway.\n* `elavon` - Elavon Virtual Merchant is a payment solution.\n* `first_data_global` - First Data Global Gateway Virtual Terminal Account\n* `hdfc` - HDFC Account is a payment gateway.\n* `migs` - MasterCard Internet Gateway Service payment gateway.\n* `nmi` - NMI is a payment gateway.\n* `ogone` - Ingenico ePayments (formerly known as Ogone) is a payment gateway.\n* `paymill` - PAYMILL is a payment gateway.\n* `paypal_payflow_pro` - PayPal Payflow Pro is a payment gateway.\n* `sage_pay` - Sage Pay is a payment gateway.\n* `tco` - 2Checkout is a payment gateway.\n* `wirecard` - WireCard Account is a payment service provider.\n* `amazon_payments` - Amazon Payments is a payment service provider.\n* `paypal_express_checkout` - PayPal Express Checkout is a payment gateway.\n* `gocardless` - GoCardless is a payment service provider.\n* `orbital` - Chase Paymentech(Orbital) is a payment gateway.\n* `moneris_us` - Moneris USA is a payment gateway.\n* `moneris` - Moneris is a payment gateway.\n* `bluesnap` - BlueSnap is a payment gateway.\n* `cybersource` - CyberSource is a payment gateway.\n* `vantiv` - Vantiv is a payment gateway.\n* `checkout_com` - Checkout.com is a payment gateway.\n* `paypal` - PayPal Commerce is a payment gateway.\n* `ingenico_direct` - Worldline Online Payments is a payment gateway.\n* `exact` - Exact Payments is a payment gateway.\n* `mollie` - Mollie is a payment gateway.\n* `quickbooks` - Intuit QuickBooks Payments gateway\n* `razorpay` - Razorpay is a fast growing payment service provider in India working with all leading banks and support for major local payment methods including Netbanking, UPI etc.\n* `global_payments` - Global Payments is a payment service provider.\n* `bank_of_america` - Bank of America Gateway\n* `ecentric` - Ecentric provides a seamless payment processing service in South Africa specializing on omnichannel capabilities.\n* `metrics_global` - Metrics global is a leading payment service provider providing unified payment services in the US.\n* `windcave` - Windcave provides an end to end payment processing solution in ANZ and other leading global markets.\n* `pay_com` - Pay.com provides payment services focused on simplicity and hassle-free operations for businesses of all sizes.\n* `ebanx` - EBANX is a payment gateway, enabling businesses to accept diverse local payment methods from various countries for increased market reach and conversion.\n* `dlocal` - Dlocal provides payment solutions for global commerce by accepting local payment methods.\n* `nuvei` - Nuvei is a secure and reliable payment processing solution that allows you to accept payments from customers and suitable for various types of businesses.\n* `solidgate` - Solidgate is a secure and reliable payment processing solution that allows you to accept payments from customers and suitable for various types of businesses.\n* `paystack` - Paystack is a payment gateway for businesses in Africa. It enables secure payment acceptance both online and offline.\n* `jp_morgan` - J.P. Morgan Mobility Payment Solutions is a payment gateway that enables you to securely accept and manage digital payments across different `payment_source_type`.\n* `deutsche_bank` - Deutsche Bank is the leading German bank with strong European roots and a global network.\n* `ezidebit` -\n  Ezidebit is a payment gateway integration based in Australia that supports automated direct debit, BPAY, and card payments for businesses.  \n  Ezidebit is in beta.\n* `twikey` - Twikey is a payment gateway that provides automated payment collection and mandate management solutions.\n* `tempus` - Tempus Technologies is a payment gateway and payments technology provider offering secure payment processing with end-to-end encryption (P2PE) and tokenization.\n* `moyasar` - Moyasar is a fully integrated online payment services that makes accepting payments simple and secure\n* `payway` - Payway is a payment gateway that enables secure card and payment acceptance.\n* `payu` - PayU is a payment gateway that enables secure card payment acceptance via PaymentsOS.\n* `not_applicable` - Indicates that payment gateway is not applicable for this resource.\n',
                        default: undefined,
                      },
                    ),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(
                      [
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
                      ],
                      {
                        example: null,
                        description:
                          '* `chargebee` - Chargebee test gateway.\n* `chargebee_payments` - Chargebee Pay gateway\n* `adyen` - Adyen is a payment gateway.\n* `stripe` - Stripe is a payment gateway.\n* `wepay` - WePay is a payment gateway.\n* `braintree` - Braintree is a payment gateway.\n* `authorize_net` - Authorize.net is a payment gateway\n* `paypal_pro` - PayPal Pro Account is a payment gateway.\n* `pin` - Pin is a payment gateway\n* `eway` - eWAY Account is a payment gateway.\n* `eway_rapid` - eWAY Rapid is a payment gateway.\n* `worldpay` - WorldPay is a payment gateway\n* `balanced_payments` - Balanced is a payment gateway\n* `beanstream` - Bambora(formerly known as Beanstream) is a payment gateway.\n* `bluepay` - BluePay is a payment gateway.\n* `elavon` - Elavon Virtual Merchant is a payment solution.\n* `first_data_global` - First Data Global Gateway Virtual Terminal Account\n* `hdfc` - HDFC Account is a payment gateway.\n* `migs` - MasterCard Internet Gateway Service payment gateway.\n* `nmi` - NMI is a payment gateway.\n* `ogone` - Ingenico ePayments (formerly known as Ogone) is a payment gateway.\n* `paymill` - PAYMILL is a payment gateway.\n* `paypal_payflow_pro` - PayPal Payflow Pro is a payment gateway.\n* `sage_pay` - Sage Pay is a payment gateway.\n* `tco` - 2Checkout is a payment gateway.\n* `wirecard` - WireCard Account is a payment service provider.\n* `amazon_payments` - Amazon Payments is a payment service provider.\n* `paypal_express_checkout` - PayPal Express Checkout is a payment gateway.\n* `gocardless` - GoCardless is a payment service provider.\n* `orbital` - Chase Paymentech(Orbital) is a payment gateway.\n* `moneris_us` - Moneris USA is a payment gateway.\n* `moneris` - Moneris is a payment gateway.\n* `bluesnap` - BlueSnap is a payment gateway.\n* `cybersource` - CyberSource is a payment gateway.\n* `vantiv` - Vantiv is a payment gateway.\n* `checkout_com` - Checkout.com is a payment gateway.\n* `paypal` - PayPal Commerce is a payment gateway.\n* `ingenico_direct` - Worldline Online Payments is a payment gateway.\n* `exact` - Exact Payments is a payment gateway.\n* `mollie` - Mollie is a payment gateway.\n* `quickbooks` - Intuit QuickBooks Payments gateway\n* `razorpay` - Razorpay is a fast growing payment service provider in India working with all leading banks and support for major local payment methods including Netbanking, UPI etc.\n* `global_payments` - Global Payments is a payment service provider.\n* `bank_of_america` - Bank of America Gateway\n* `ecentric` - Ecentric provides a seamless payment processing service in South Africa specializing on omnichannel capabilities.\n* `metrics_global` - Metrics global is a leading payment service provider providing unified payment services in the US.\n* `windcave` - Windcave provides an end to end payment processing solution in ANZ and other leading global markets.\n* `pay_com` - Pay.com provides payment services focused on simplicity and hassle-free operations for businesses of all sizes.\n* `ebanx` - EBANX is a payment gateway, enabling businesses to accept diverse local payment methods from various countries for increased market reach and conversion.\n* `dlocal` - Dlocal provides payment solutions for global commerce by accepting local payment methods.\n* `nuvei` - Nuvei is a secure and reliable payment processing solution that allows you to accept payments from customers and suitable for various types of businesses.\n* `solidgate` - Solidgate is a secure and reliable payment processing solution that allows you to accept payments from customers and suitable for various types of businesses.\n* `paystack` - Paystack is a payment gateway for businesses in Africa. It enables secure payment acceptance both online and offline.\n* `jp_morgan` - J.P. Morgan Mobility Payment Solutions is a payment gateway that enables you to securely accept and manage digital payments across different `payment_source_type`.\n* `deutsche_bank` - Deutsche Bank is the leading German bank with strong European roots and a global network.\n* `ezidebit` -\n  Ezidebit is a payment gateway integration based in Australia that supports automated direct debit, BPAY, and card payments for businesses.  \n  Ezidebit is in beta.\n* `twikey` - Twikey is a payment gateway that provides automated payment collection and mandate management solutions.\n* `tempus` - Tempus Technologies is a payment gateway and payments technology provider offering secure payment processing with end-to-end encryption (P2PE) and tokenization.\n* `moyasar` - Moyasar is a fully integrated online payment services that makes accepting payments simple and secure\n* `payway` - Payway is a payment gateway that enables secure card and payment acceptance.\n* `payu` - PayU is a payment gateway that enables secure card payment acceptance via PaymentsOS.\n* `not_applicable` - Indicates that payment gateway is not applicable for this resource.\n',
                        default: undefined,
                      },
                    ),
                  ),
                },
                {
                  example: 'stripe',
                  description:
                    "Gateway through which this transaction was done. Applicable only for 'Card' Payment Method\n",
                  deprecated: false,
                },
              ),
            ),
            gateway_account_id: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                  not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                },
                {
                  example: 'gw_3Nl9BNeQ7438Ks1',
                  description: 'The gateway account used for this transaction\n',
                  deprecated: false,
                },
              ),
            ),
            id_at_gateway: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                },
                {
                  example: 'txn_5678HJS89900',
                  description: 'The id with which this transaction is referred in gateway.\n',
                  deprecated: false,
                },
              ),
            ),
            reference_number: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  is_present: t.Optional(
                    t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
                  ),
                },
                {
                  example: 'cus_u239732',
                  description:
                    'The reference number for this transaction. For example, the check number when [payment_method](/docs/api/transactions/transaction-object#payment_method)\n= `check`\n.\n',
                  deprecated: false,
                },
              ),
            ),
            type: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['authorization', 'payment', 'refund', 'payment_reversal'], {
                      example: null,
                      description:
                        "* `authorization` - The transaction represents an authorization for capturing the [amount](transactions#transaction_amount) from the customer's [payment_source](payment_sources).\n* `payment` - The transaction represents capture of [amount](transactions#transaction_amount) from the customer's [payment_source](payment_sources).\n* `refund` - The transaction represents a refund of [amount](transactions#transaction_amount) to the customer's [payment_source](payment_sources).\n* `payment_reversal` - Indicates a reversal transaction.\n",
                      default: undefined,
                    }),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(['authorization', 'payment', 'refund', 'payment_reversal'], {
                      example: null,
                      description:
                        "* `authorization` - The transaction represents an authorization for capturing the [amount](transactions#transaction_amount) from the customer's [payment_source](payment_sources).\n* `payment` - The transaction represents capture of [amount](transactions#transaction_amount) from the customer's [payment_source](payment_sources).\n* `refund` - The transaction represents a refund of [amount](transactions#transaction_amount) to the customer's [payment_source](payment_sources).\n* `payment_reversal` - Indicates a reversal transaction.\n",
                      default: undefined,
                    }),
                  ),
                  in: t.Optional(
                    t.UnionEnum(['authorization', 'payment', 'refund', 'payment_reversal'], {
                      example: null,
                      description:
                        "* `authorization` - The transaction represents an authorization for capturing the [amount](transactions#transaction_amount) from the customer's [payment_source](payment_sources).\n* `payment` - The transaction represents capture of [amount](transactions#transaction_amount) from the customer's [payment_source](payment_sources).\n* `refund` - The transaction represents a refund of [amount](transactions#transaction_amount) to the customer's [payment_source](payment_sources).\n* `payment_reversal` - Indicates a reversal transaction.\n",
                      default: undefined,
                    }),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(['authorization', 'payment', 'refund', 'payment_reversal'], {
                      example: null,
                      description:
                        "* `authorization` - The transaction represents an authorization for capturing the [amount](transactions#transaction_amount) from the customer's [payment_source](payment_sources).\n* `payment` - The transaction represents capture of [amount](transactions#transaction_amount) from the customer's [payment_source](payment_sources).\n* `refund` - The transaction represents a refund of [amount](transactions#transaction_amount) to the customer's [payment_source](payment_sources).\n* `payment_reversal` - Indicates a reversal transaction.\n",
                      default: undefined,
                    }),
                  ),
                },
                {
                  example: 'payment',
                  description: 'Type of the transaction.\n',
                  deprecated: false,
                },
              ),
            ),
            date: t.Optional(
              t.Object(
                {
                  after: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  before: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  on: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', example: null }),
                  ),
                },
                {
                  example: '1435054328',
                  description: 'Indicates when this transaction occurred.\n',
                  deprecated: false,
                },
              ),
            ),
            amount: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  is_not: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  lt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  lte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  gt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  gte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[-?\\d+,-?\\d+\\]$', example: null }),
                  ),
                },
                {
                  example: '1200',
                  description: 'Amount for this transaction.\n',
                  deprecated: false,
                },
              ),
            ),
            amount_capturable: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  is_not: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  lt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  lte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  gt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  gte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[-?\\d+,-?\\d+\\]$', example: null }),
                  ),
                },
                {
                  example: '1200',
                  description:
                    "To filter based on transaction's unused authorized/blocked amount.\n",
                  deprecated: false,
                },
              ),
            ),
            status: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(
                      [
                        'in_progress',
                        'success',
                        'voided',
                        'failure',
                        'timeout',
                        'needs_attention',
                        'late_failure',
                      ],
                      {
                        example: null,
                        description:
                          "* `in_progress` - Transaction is being processed by the gateway. This typically happens for [direct debit transactions](https://www.chargebee.com/docs/direct-debit-payments.html) or, in case of cards, refund transactions. Such transactions can take 2-7 days to complete, depending on the gateway and payment method.\n* `success` - The transaction is successful.\n* `voided` - The transaction got voided or authorization expired at gateway.\n* `failure` - Transaction failed. Refer the 'error_code' and 'error_text' fields to know the reason for failure\n* `timeout` - Transaction failed because of Gateway not accepting the connection.\n* `needs_attention` - Connection with Gateway got terminated abruptly. So, status of this transaction needs to be resolved manually\n* `late_failure` - This status indicates that late failure has been recorded for the transaction that has encountered success state in the previous stage.\n",
                        default: undefined,
                      },
                    ),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(
                      [
                        'in_progress',
                        'success',
                        'voided',
                        'failure',
                        'timeout',
                        'needs_attention',
                        'late_failure',
                      ],
                      {
                        example: null,
                        description:
                          "* `in_progress` - Transaction is being processed by the gateway. This typically happens for [direct debit transactions](https://www.chargebee.com/docs/direct-debit-payments.html) or, in case of cards, refund transactions. Such transactions can take 2-7 days to complete, depending on the gateway and payment method.\n* `success` - The transaction is successful.\n* `voided` - The transaction got voided or authorization expired at gateway.\n* `failure` - Transaction failed. Refer the 'error_code' and 'error_text' fields to know the reason for failure\n* `timeout` - Transaction failed because of Gateway not accepting the connection.\n* `needs_attention` - Connection with Gateway got terminated abruptly. So, status of this transaction needs to be resolved manually\n* `late_failure` - This status indicates that late failure has been recorded for the transaction that has encountered success state in the previous stage.\n",
                        default: undefined,
                      },
                    ),
                  ),
                  in: t.Optional(
                    t.UnionEnum(
                      [
                        'in_progress',
                        'success',
                        'voided',
                        'failure',
                        'timeout',
                        'needs_attention',
                        'late_failure',
                      ],
                      {
                        example: null,
                        description:
                          "* `in_progress` - Transaction is being processed by the gateway. This typically happens for [direct debit transactions](https://www.chargebee.com/docs/direct-debit-payments.html) or, in case of cards, refund transactions. Such transactions can take 2-7 days to complete, depending on the gateway and payment method.\n* `success` - The transaction is successful.\n* `voided` - The transaction got voided or authorization expired at gateway.\n* `failure` - Transaction failed. Refer the 'error_code' and 'error_text' fields to know the reason for failure\n* `timeout` - Transaction failed because of Gateway not accepting the connection.\n* `needs_attention` - Connection with Gateway got terminated abruptly. So, status of this transaction needs to be resolved manually\n* `late_failure` - This status indicates that late failure has been recorded for the transaction that has encountered success state in the previous stage.\n",
                        default: undefined,
                      },
                    ),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(
                      [
                        'in_progress',
                        'success',
                        'voided',
                        'failure',
                        'timeout',
                        'needs_attention',
                        'late_failure',
                      ],
                      {
                        example: null,
                        description:
                          "* `in_progress` - Transaction is being processed by the gateway. This typically happens for [direct debit transactions](https://www.chargebee.com/docs/direct-debit-payments.html) or, in case of cards, refund transactions. Such transactions can take 2-7 days to complete, depending on the gateway and payment method.\n* `success` - The transaction is successful.\n* `voided` - The transaction got voided or authorization expired at gateway.\n* `failure` - Transaction failed. Refer the 'error_code' and 'error_text' fields to know the reason for failure\n* `timeout` - Transaction failed because of Gateway not accepting the connection.\n* `needs_attention` - Connection with Gateway got terminated abruptly. So, status of this transaction needs to be resolved manually\n* `late_failure` - This status indicates that late failure has been recorded for the transaction that has encountered success state in the previous stage.\n",
                        default: undefined,
                      },
                    ),
                  ),
                },
                {
                  example: 'success',
                  description: 'The status of this transaction.\n',
                  deprecated: false,
                },
              ),
            ),
            updated_at: t.Optional(
              t.Object(
                {
                  after: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  before: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  on: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', example: null }),
                  ),
                },
                {
                  example: '1243545465',
                  description:
                    'To filter based on `updated_at`.\nThis attribute will be present only if the resource has been updated after 2016-09-28. It is advisable when using this filter, to pass the `sort_by`\ninput parameter as `updated_at`\nfor a faster response.\n',
                  deprecated: false,
                },
              ),
            ),
          },
          { example: null, description: 'Parameters for transaction\n', deprecated: false },
        ),
      ),
    },
    { example: null },
  ),
  export_transactionsResponse200: t.Object({ export: ExportSchema }, { example: null }),
  export_subscription_rampsHeaders: t.Object({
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
  export_subscription_rampsBody: t.Object(
    {
      export_type: t.Optional(
        t.UnionEnum(['data', 'import_friendly_data'], {
          example: null,
          description:
            'Determines the format of the data. Returns the export type based on the selected value.\n\n* data - Provides the full set of data for the subscription ramps in multiple `.csv` files.\n* import_friendly_data - Provides a `.csv` file whose columns match the [`ramp`](/docs/api/ramps/ramp-object) schema. This file format can be readily imported through the UI by using [Bulk Operations](https://www.chargebee.com/docs/bulk-operations.html).\n',
          default: 'data',
          deprecated: false,
        }),
      ),
      ramp: t.Optional(
        t.Object(
          {
            status: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['scheduled', 'succeeded', 'failed', 'draft'], {
                      example: null,
                      description:
                        '* `scheduled` - Status of the subscription schedule on creation. \n* `succeeded` - The execution status of the schedule if success. \n* `failed` - The execution status of the schedule if failed. \n* `draft` - Status of the subscription schedule considering as draft',
                      default: undefined,
                    }),
                  ),
                  in: t.Optional(
                    t.UnionEnum(['scheduled', 'succeeded', 'failed', 'draft'], {
                      example: null,
                      description:
                        '* `scheduled` - Status of the subscription schedule on creation. \n* `succeeded` - The execution status of the schedule if success. \n* `failed` - The execution status of the schedule if failed. \n* `draft` - Status of the subscription schedule considering as draft',
                      default: undefined,
                    }),
                  ),
                },
                {
                  example: 'SCHEDULED',
                  description:
                    'The execution status of the ramp. Use this filter to export ramps in a specific status, such as `scheduled`\n, `succeeded`\n, `failed`\n, or `draft`.\n',
                  deprecated: false,
                },
              ),
            ),
            subscription_id: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                },
                {
                  example: '8gsnbYfsMLds',
                  description:
                    'The ID of the subscription for which the ramp was created. Use this filter to export ramps that belong to specific subscriptions.\n',
                  deprecated: false,
                },
              ),
            ),
            effective_from: t.Optional(
              t.Object(
                {
                  after: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  before: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  on: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', example: null }),
                  ),
                },
                {
                  example: '1435054328',
                  description:
                    'To filter based on `effective_from`\n, the time when the changes defined in the ramp are applied to the subscription by executing the ramp.\n',
                  deprecated: false,
                },
              ),
            ),
            updated_at: t.Optional(
              t.Object(
                {
                  after: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  before: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  on: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', example: null }),
                  ),
                },
                {
                  example: '1435052328',
                  description:
                    'To filter based on `updated_at`.\nThis attribute will be present only if the resource has been updated after 2016-09-28. It is advisable when using this filter, to pass the `sort_by`\ninput parameter as `updated_at`\nfor a faster response. [Learn more](/docs/api/exports) about the best practice before performing full export.\n',
                  deprecated: false,
                },
              ),
            ),
          },
          { example: null, description: 'Parameters for ramp\n', deprecated: false },
        ),
      ),
    },
    { example: null },
  ),
  export_subscription_rampsResponse200: t.Object({ export: ExportSchema }, { example: null }),
  export_differential_priceHeaders: t.Object({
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
  export_differential_priceBody: t.Object(
    {
      item_id: t.Optional(
        t.Object(
          {
            is: t.Optional(t.String({ minLength: 1, example: null })),
            is_not: t.Optional(t.String({ minLength: 1, example: null })),
            starts_with: t.Optional(t.String({ minLength: 1, example: null })),
            in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
            not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
          },
          {
            example: 'day-pass',
            description:
              'optional, string filter\n\nItem Id of Addon / Charge item price for which differential pricing is applied to.\n**Supported operators :**\nis, is_not, starts_with, in, not_in\n\n**Example →**\n*item_id\\[is\\] = "day-pass"*\n',
            deprecated: false,
          },
        ),
      ),
      differential_price: t.Optional(
        t.Object(
          {
            item_price_id: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                  not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                },
                {
                  example: 'day-pass-USD',
                  description:
                    'The id of the item price (`addon`\nor `charge`\n) whose price should change according to the plan-item it is applied to.\n',
                  deprecated: false,
                },
              ),
            ),
            id: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                  not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                },
                {
                  example: 'defcc4f1-f21f-47f4-8019-beddb9beab5f',
                  description:
                    'A unique and immutable id for the differential price. It is auto-generated when the differential price is created.\n',
                  deprecated: false,
                },
              ),
            ),
            parent_item_id: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                  not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                },
                {
                  example: 'basic',
                  description:
                    'The id of the plan-item, in relation to which, the differential pricing for the addon or charge is defined. For example, this would be the id of the *Standard*\nor *Enterprise*\nplans-items mentioned in the [examples above](/docs/api/differential_prices)\n.\n',
                  deprecated: false,
                },
              ),
            ),
          },
          { example: null, description: 'Parameters for differential_price\n', deprecated: false },
        ),
      ),
    },
    { example: null },
  ),
  export_differential_priceResponse200: t.Object({ export: ExportSchema }, { example: null }),
  export_item_familiesHeaders: t.Object({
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
  export_item_familiesBody: t.Object(
    {
      business_entity_id: t.Optional(
        t.Object(
          {
            is: t.Optional(t.String({ minLength: 1, example: null })),
            is_present: t.Optional(
              t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
            ),
          },
          {
            example: 'business_entity_id',
            description:
              'optional, string filter\n\nThe unique ID of the\n[business entity](/docs/api/business_entities)\nof this `item_family`.\n[Learn more](/docs/api/using_business_entity_filters_in_product_catalog_list_apis)\nabout all the scenarios before using this filter.\n\n**Supported operators :**\nis, is_present\n\n**Example →**\n*business_entity_id\\[is_present\\] = "true"*\n',
            deprecated: false,
          },
        ),
      ),
      include_site_level_resources: t.Optional(
        t.Object(
          { is: t.Optional(t.UnionEnum(['true', 'false'], { example: null, default: undefined })) },
          {
            example: null,
            description:
              'optional, boolean filter\n\nDefault value is `true` . To exclude site-level resources in [specific cases](/docs/api/using_business_entity_filters_in_product_catalog_list_apis), set this parameter to `false`.\nPossible values are : *true, false*\n\n**Supported operators :**\nis\n\n**Example →**\n*include_site_level_resources\\[is\\] = "null"*\n',
            deprecated: false,
          },
        ),
      ),
      item_family: t.Optional(
        t.Object(
          {
            id: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                  not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                },
                {
                  example: 'family-id',
                  description: 'The identifier for the item family. It is unique and immutable.\n',
                  deprecated: false,
                },
              ),
            ),
            name: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                },
                {
                  example: 'family-name',
                  description:
                    'A unique display name for the item family. This is visible only in Chargebee and not to customers.\n',
                  deprecated: false,
                },
              ),
            ),
            updated_at: t.Optional(
              t.Object(
                {
                  after: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  before: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  on: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', example: null }),
                  ),
                },
                {
                  example: '1243545465',
                  description: 'When the item family was last updated.\n',
                  deprecated: false,
                },
              ),
            ),
          },
          { example: null, description: 'Parameters for item_family\n', deprecated: false },
        ),
      ),
    },
    { example: null },
  ),
  export_item_familiesResponse200: t.Object({ export: ExportSchema }, { example: null }),
  export_invoicesHeaders: t.Object({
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
  export_invoicesBody: t.Object(
    {
      payment_owner: t.Optional(
        t.Object(
          {
            is: t.Optional(t.String({ minLength: 1, example: null })),
            is_not: t.Optional(t.String({ minLength: 1, example: null })),
            starts_with: t.Optional(t.String({ minLength: 1, example: null })),
            in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
            not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
          },
          {
            example: 'payment_customer',
            description:
              'optional, string filter\n\nPayment owner of an invoice.\n**Supported operators :**\nis, is_not, starts_with, in, not_in\n\n**Example →**\n*payment_owner\\[is\\] = "payment_customer"*\n',
            deprecated: false,
          },
        ),
      ),
      invoice: t.Optional(
        t.Object(
          {
            id: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                  not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                },
                {
                  example: 'INVOICE_654',
                  description:
                    'The invoice number. Acts as a identifier for invoice and typically generated sequentially.\n',
                  deprecated: false,
                },
              ),
            ),
            subscription_id: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  is_present: t.Optional(
                    t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
                  ),
                  in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                  not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                },
                {
                  example: '3bdjnDnsdQn',
                  description:
                    'To filter based on subscription_id.\nNOTE: Not to be used if *consolidated invoicing*\nis enabled.\n',
                  deprecated: false,
                },
              ),
            ),
            customer_id: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                  not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                },
                {
                  example: '3bdjnDnsdQn',
                  description: 'The identifier of the customer this invoice belongs to.\n',
                  deprecated: false,
                },
              ),
            ),
            recurring: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
                  ),
                },
                {
                  example: 'true',
                  description:
                    'Boolean indicating whether this invoice belongs to a subscription\n',
                  deprecated: false,
                },
              ),
            ),
            status: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(
                      ['paid', 'posted', 'payment_due', 'not_paid', 'voided', 'pending'],
                      {
                        example: null,
                        description:
                          '* `paid` - Indicates a paid invoice.\n* `posted` - Indicates the payment is not yet collected and will be in this state till the due date to indicate the due period\n* `payment_due` - Indicates the payment is not yet collected and is being retried as per retry settings.\n* `not_paid` - Indicates the payment is not made and all attempts to collect is failed.\n* `voided` - Indicates a voided invoice.\n* `pending` -\n  The [invoice](/docs/api/invoices?prod_cat_ver=2#invoice_status) is yet to be closed (sent for payment collection). An invoice is generated with this `status` when it has line items that belong to items that are `metered` or when the `subscription.create_pending_invoices`attribute is set to `true`.  \n  The [invoice](/docs/api/invoices?prod_cat_ver=1#invoice_status) is yet to be closed (sent for payment collection). All invoices are generated with this `status` when [Metered Billing](https://www.chargebee.com/docs/1.0/metered_billing.html) is enabled for the site.\n',
                        default: undefined,
                      },
                    ),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(
                      ['paid', 'posted', 'payment_due', 'not_paid', 'voided', 'pending'],
                      {
                        example: null,
                        description:
                          '* `paid` - Indicates a paid invoice.\n* `posted` - Indicates the payment is not yet collected and will be in this state till the due date to indicate the due period\n* `payment_due` - Indicates the payment is not yet collected and is being retried as per retry settings.\n* `not_paid` - Indicates the payment is not made and all attempts to collect is failed.\n* `voided` - Indicates a voided invoice.\n* `pending` -\n  The [invoice](/docs/api/invoices?prod_cat_ver=2#invoice_status) is yet to be closed (sent for payment collection). An invoice is generated with this `status` when it has line items that belong to items that are `metered` or when the `subscription.create_pending_invoices`attribute is set to `true`.  \n  The [invoice](/docs/api/invoices?prod_cat_ver=1#invoice_status) is yet to be closed (sent for payment collection). All invoices are generated with this `status` when [Metered Billing](https://www.chargebee.com/docs/1.0/metered_billing.html) is enabled for the site.\n',
                        default: undefined,
                      },
                    ),
                  ),
                  in: t.Optional(
                    t.UnionEnum(
                      ['paid', 'posted', 'payment_due', 'not_paid', 'voided', 'pending'],
                      {
                        example: null,
                        description:
                          '* `paid` - Indicates a paid invoice.\n* `posted` - Indicates the payment is not yet collected and will be in this state till the due date to indicate the due period\n* `payment_due` - Indicates the payment is not yet collected and is being retried as per retry settings.\n* `not_paid` - Indicates the payment is not made and all attempts to collect is failed.\n* `voided` - Indicates a voided invoice.\n* `pending` -\n  The [invoice](/docs/api/invoices?prod_cat_ver=2#invoice_status) is yet to be closed (sent for payment collection). An invoice is generated with this `status` when it has line items that belong to items that are `metered` or when the `subscription.create_pending_invoices`attribute is set to `true`.  \n  The [invoice](/docs/api/invoices?prod_cat_ver=1#invoice_status) is yet to be closed (sent for payment collection). All invoices are generated with this `status` when [Metered Billing](https://www.chargebee.com/docs/1.0/metered_billing.html) is enabled for the site.\n',
                        default: undefined,
                      },
                    ),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(
                      ['paid', 'posted', 'payment_due', 'not_paid', 'voided', 'pending'],
                      {
                        example: null,
                        description:
                          '* `paid` - Indicates a paid invoice.\n* `posted` - Indicates the payment is not yet collected and will be in this state till the due date to indicate the due period\n* `payment_due` - Indicates the payment is not yet collected and is being retried as per retry settings.\n* `not_paid` - Indicates the payment is not made and all attempts to collect is failed.\n* `voided` - Indicates a voided invoice.\n* `pending` -\n  The [invoice](/docs/api/invoices?prod_cat_ver=2#invoice_status) is yet to be closed (sent for payment collection). An invoice is generated with this `status` when it has line items that belong to items that are `metered` or when the `subscription.create_pending_invoices`attribute is set to `true`.  \n  The [invoice](/docs/api/invoices?prod_cat_ver=1#invoice_status) is yet to be closed (sent for payment collection). All invoices are generated with this `status` when [Metered Billing](https://www.chargebee.com/docs/1.0/metered_billing.html) is enabled for the site.\n',
                        default: undefined,
                      },
                    ),
                  ),
                },
                {
                  example: 'paid',
                  description: 'Current status of this invoice.\n',
                  deprecated: false,
                },
              ),
            ),
            price_type: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['tax_exclusive', 'tax_inclusive'], {
                      example: null,
                      description:
                        '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
                      default: undefined,
                    }),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(['tax_exclusive', 'tax_inclusive'], {
                      example: null,
                      description:
                        '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
                      default: undefined,
                    }),
                  ),
                  in: t.Optional(
                    t.UnionEnum(['tax_exclusive', 'tax_inclusive'], {
                      example: null,
                      description:
                        '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
                      default: undefined,
                    }),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(['tax_exclusive', 'tax_inclusive'], {
                      example: null,
                      description:
                        '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
                      default: undefined,
                    }),
                  ),
                },
                {
                  example: 'tax_exclusive',
                  description: 'The price type of the invoice.\n',
                  deprecated: false,
                },
              ),
            ),
            date: t.Optional(
              t.Object(
                {
                  after: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  before: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  on: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', example: null }),
                  ),
                },
                {
                  example: '1394532759',
                  description: 'The document date displayed on the invoice PDF.\n',
                  deprecated: false,
                },
              ),
            ),
            paid_at: t.Optional(
              t.Object(
                {
                  after: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  before: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  on: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', example: null }),
                  ),
                },
                {
                  example: '1394532759',
                  description: 'Timestamp indicating the date \\& time this invoice got paid.\n',
                  deprecated: false,
                },
              ),
            ),
            total: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  is_not: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  lt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  lte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  gt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  gte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[-?\\d+,-?\\d+\\]$', example: null }),
                  ),
                },
                {
                  example: '1000',
                  description:
                    'Invoiced amount displayed in cents; that is, a decimal point is not present between the whole number and the decimal part. For example, $499.99 is displayed as 49999, and so on.\n',
                  deprecated: false,
                },
              ),
            ),
            amount_paid: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  is_not: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  lt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  lte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  gt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  gte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[-?\\d+,-?\\d+\\]$', example: null }),
                  ),
                },
                {
                  example: '800',
                  description:
                    'Payments collected successfully for the invoice. This is the sum of [linked_payments[]](/docs/api/invoices/invoice-object#linked_payments)`.txn_amount`\nfor all `linked_payments[]`\nthat have `txn_status`\nas `success`.\n',
                  deprecated: false,
                },
              ),
            ),
            amount_adjusted: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  is_not: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  lt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  lte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  gt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  gte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[-?\\d+,-?\\d+\\]$', example: null }),
                  ),
                },
                {
                  example: '100',
                  description: 'Total adjustments made against this invoice.\n',
                  deprecated: false,
                },
              ),
            ),
            credits_applied: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  is_not: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  lt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  lte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  gt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  gte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[-?\\d+,-?\\d+\\]$', example: null }),
                  ),
                },
                {
                  example: '100',
                  description: 'Total credits applied against this invoice.\n',
                  deprecated: false,
                },
              ),
            ),
            amount_due: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  is_not: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  lt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  lte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  gt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  gte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[-?\\d+,-?\\d+\\]$', example: null }),
                  ),
                },
                {
                  example: '200',
                  description:
                    'The unpaid amount that is due on the invoice. This is calculated as: [total](/docs/api/invoices/invoice-object#total)\n\n* [amount_paid](/docs/api/invoices/invoice-object#amount_paid)\n* sum of [applied_credits](/docs/api/invoices/invoice-object#applied_credits)`.applied_amount`\n* sum of [adjustment_credit_notes](/docs/api/invoices/invoice-object#adjustment_credit_notes)`.cn_total`\n* sum of [linked_taxes_withheld](/docs/api/invoices/invoice-object#linked_taxes_withheld)`.amount`.\n',
                  deprecated: false,
                },
              ),
            ),
            dunning_status: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['in_progress', 'exhausted', 'stopped', 'success'], {
                      example: null,
                      description:
                        '* `in_progress` - Dunning is still in progress.\n* `exhausted` - Maximum number of attempts have been made.\n* `stopped` - Dunning has stopped for this invoice.\n* `success` - Payment successfully collected during dunning process.',
                      default: undefined,
                    }),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(['in_progress', 'exhausted', 'stopped', 'success'], {
                      example: null,
                      description:
                        '* `in_progress` - Dunning is still in progress.\n* `exhausted` - Maximum number of attempts have been made.\n* `stopped` - Dunning has stopped for this invoice.\n* `success` - Payment successfully collected during dunning process.',
                      default: undefined,
                    }),
                  ),
                  in: t.Optional(
                    t.UnionEnum(['in_progress', 'exhausted', 'stopped', 'success'], {
                      example: null,
                      description:
                        '* `in_progress` - Dunning is still in progress.\n* `exhausted` - Maximum number of attempts have been made.\n* `stopped` - Dunning has stopped for this invoice.\n* `success` - Payment successfully collected during dunning process.',
                      default: undefined,
                    }),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(['in_progress', 'exhausted', 'stopped', 'success'], {
                      example: null,
                      description:
                        '* `in_progress` - Dunning is still in progress.\n* `exhausted` - Maximum number of attempts have been made.\n* `stopped` - Dunning has stopped for this invoice.\n* `success` - Payment successfully collected during dunning process.',
                      default: undefined,
                    }),
                  ),
                  is_present: t.Optional(
                    t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
                  ),
                },
                {
                  example: 'in_progress',
                  description: 'Current dunning status of the invoice.\n',
                  deprecated: false,
                },
              ),
            ),
            updated_at: t.Optional(
              t.Object(
                {
                  after: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  before: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  on: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', example: null }),
                  ),
                },
                {
                  example: '1243545465',
                  description:
                    'To filter based on `updated_at`.\nThis attribute will be present only if the resource has been updated after 2016-09-28. It is advisable when using this filter, to pass the `sort_by`\ninput parameter as `updated_at`\nfor a faster response. [Learn more](/docs/api/exports) about the best practice before performing full export.\n',
                  deprecated: false,
                },
              ),
            ),
            channel: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['web', 'app_store', 'play_store'], {
                      example: null,
                      description:
                        '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                      default: undefined,
                    }),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(['web', 'app_store', 'play_store'], {
                      example: null,
                      description:
                        '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                      default: undefined,
                    }),
                  ),
                  in: t.Optional(
                    t.UnionEnum(['web', 'app_store', 'play_store'], {
                      example: null,
                      description:
                        '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                      default: undefined,
                    }),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(['web', 'app_store', 'play_store'], {
                      example: null,
                      description:
                        '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                      default: undefined,
                    }),
                  ),
                },
                {
                  example: 'APP STORE',
                  description:
                    'The subscription channel this object originated from and is maintained in.\n',
                  deprecated: false,
                },
              ),
            ),
          },
          { example: null, description: 'Parameters for invoice\n', deprecated: false },
        ),
      ),
    },
    { example: null },
  ),
  export_invoicesResponse200: t.Object({ export: ExportSchema }, { example: null }),
  retrieve_an_exportParams: t.Object({ 'export-id': t.String() }),
  retrieve_an_exportHeaders: t.Object({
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
    'chargebee-business-entity-id': t.Optional(
      t.String({
        maxLength: 50,
        description:
          'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
      }),
    ),
  }),
  retrieve_an_exportResponse200: t.Object({ export: ExportSchema }, { example: null }),
  export_price_variantsHeaders: t.Object({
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
  export_price_variantsBody: t.Object(
    {
      business_entity_id: t.Optional(
        t.Object(
          {
            is: t.Optional(t.String({ minLength: 1, example: null })),
            is_present: t.Optional(
              t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
            ),
          },
          {
            example: 'business_entity_id',
            description:
              'optional, string filter\n\nThe unique ID of the\n[business entity](/docs/api/business_entities)\nof this `price_variant`.\n[Learn more](/docs/api/using_business_entity_filters_in_product_catalog_list_apis)\nabout all the scenarios before using this filter.\n\n**Supported operators :**\nis, is_present\n\n**Example →**\n*business_entity_id\\[is_present\\] = "true"*\n',
            deprecated: false,
          },
        ),
      ),
      include_site_level_resources: t.Optional(
        t.Object(
          { is: t.Optional(t.UnionEnum(['true', 'false'], { example: null, default: undefined })) },
          {
            example: null,
            description:
              'optional, boolean filter\n\nDefault value is `true` . To exclude site-level resources in [specific cases](), set this parameter to `false`.\nPossible values are : *true, false*\n\n**Supported operators :**\nis\n\n**Example →**\n*include_site_level_resources\\[is\\] = "null"*\n',
            deprecated: false,
          },
        ),
      ),
      price_variant: t.Optional(
        t.Object(
          {
            id: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                  not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                },
                {
                  example: 'basic',
                  description: 'Filter variant based on their [id](/docs/api/exports)\n.\n',
                  deprecated: false,
                },
              ),
            ),
            name: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                  not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                },
                {
                  example: 'basic',
                  description: 'Filter variant based on their `name`\ns.\n',
                  deprecated: false,
                },
              ),
            ),
            status: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['active', 'archived'], {
                      example: null,
                      description: '* `active` - Active\n* `archived` - Archived',
                      default: undefined,
                    }),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(['active', 'archived'], {
                      example: null,
                      description: '* `active` - Active\n* `archived` - Archived',
                      default: undefined,
                    }),
                  ),
                  in: t.Optional(
                    t.UnionEnum(['active', 'archived'], {
                      example: null,
                      description: '* `active` - Active\n* `archived` - Archived',
                      default: undefined,
                    }),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(['active', 'archived'], {
                      example: null,
                      description: '* `active` - Active\n* `archived` - Archived',
                      default: undefined,
                    }),
                  ),
                },
                {
                  example: 'active',
                  description: 'Filter variant based on their `status`\n.\n',
                  deprecated: false,
                },
              ),
            ),
            updated_at: t.Optional(
              t.Object(
                {
                  after: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  before: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  on: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', example: null }),
                  ),
                },
                {
                  example: '1243545465',
                  description: 'Filter product based on their `updated time`\n.\n',
                  deprecated: false,
                },
              ),
            ),
            created_at: t.Optional(
              t.Object(
                {
                  after: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  before: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  on: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', example: null }),
                  ),
                },
                {
                  example: '1243545465',
                  description: 'Filter product based on their `created time`\n.\n',
                  deprecated: false,
                },
              ),
            ),
          },
          { example: null, description: 'Parameters for price_variant\n', deprecated: false },
        ),
      ),
    },
    { example: null },
  ),
  export_price_variantsResponse200: t.Object({ export: ExportSchema }, { example: null }),
  export_itemsHeaders: t.Object({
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
  export_itemsBody: t.Object(
    {
      business_entity_id: t.Optional(
        t.Object(
          {
            is: t.Optional(t.String({ minLength: 1, example: null })),
            is_present: t.Optional(
              t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
            ),
          },
          {
            example: 'business_entity_id',
            description:
              'optional, string filter\n\nThe unique ID of the\n[business entity](/docs/api/business_entities)\nof this `item`.\n[Learn more](/docs/api/using_business_entity_filters_in_product_catalog_list_apis)\nabout all the scenarios before using this filter.\n\n**Supported operators :**\nis, is_present\n\n**Example →**\n*business_entity_id\\[is_present\\] = "true"*\n',
            deprecated: false,
          },
        ),
      ),
      include_site_level_resources: t.Optional(
        t.Object(
          { is: t.Optional(t.UnionEnum(['true', 'false'], { example: null, default: undefined })) },
          {
            example: null,
            description:
              'optional, boolean filter\n\nDefault value is `true` . To exclude site-level resources in [specific cases](), set this parameter to `false`.\nPossible values are : *true, false*\n\n**Supported operators :**\nis\n\n**Example →**\n*include_site_level_resources\\[is\\] = "null"*\n',
            deprecated: false,
          },
        ),
      ),
      item: t.Optional(
        t.Object(
          {
            id: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                  not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                },
                {
                  example: 'basic',
                  description: 'Filter items based on item id.\n',
                  deprecated: false,
                },
              ),
            ),
            item_family_id: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                  not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                },
                {
                  example: 'acme',
                  description: 'Filter items based on `item_family_id`\n.\n',
                  deprecated: false,
                },
              ),
            ),
            type: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['plan', 'addon', 'charge'], {
                      example: null,
                      description:
                        '* `plan` - An essential component of a subscription. Every subscription has exactly one plan. It has a recurring charge and its period defines the billing period of the subscription.\n* `addon` - A recurring component that can be added to a subscription in addition to its plan.\n* `charge` - A non-recurring component that can be added to a subscription in addition to its plan. An charge can also be applied to a customer [directly](./invoices?prod_cat_ver=2#create_invoice_for_a_charge-item) without being applied to a subscription.\n',
                      default: undefined,
                    }),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(['plan', 'addon', 'charge'], {
                      example: null,
                      description:
                        '* `plan` - An essential component of a subscription. Every subscription has exactly one plan. It has a recurring charge and its period defines the billing period of the subscription.\n* `addon` - A recurring component that can be added to a subscription in addition to its plan.\n* `charge` - A non-recurring component that can be added to a subscription in addition to its plan. An charge can also be applied to a customer [directly](./invoices?prod_cat_ver=2#create_invoice_for_a_charge-item) without being applied to a subscription.\n',
                      default: undefined,
                    }),
                  ),
                  in: t.Optional(
                    t.UnionEnum(['plan', 'addon', 'charge'], {
                      example: null,
                      description:
                        '* `plan` - An essential component of a subscription. Every subscription has exactly one plan. It has a recurring charge and its period defines the billing period of the subscription.\n* `addon` - A recurring component that can be added to a subscription in addition to its plan.\n* `charge` - A non-recurring component that can be added to a subscription in addition to its plan. An charge can also be applied to a customer [directly](./invoices?prod_cat_ver=2#create_invoice_for_a_charge-item) without being applied to a subscription.\n',
                      default: undefined,
                    }),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(['plan', 'addon', 'charge'], {
                      example: null,
                      description:
                        '* `plan` - An essential component of a subscription. Every subscription has exactly one plan. It has a recurring charge and its period defines the billing period of the subscription.\n* `addon` - A recurring component that can be added to a subscription in addition to its plan.\n* `charge` - A non-recurring component that can be added to a subscription in addition to its plan. An charge can also be applied to a customer [directly](./invoices?prod_cat_ver=2#create_invoice_for_a_charge-item) without being applied to a subscription.\n',
                      default: undefined,
                    }),
                  ),
                },
                {
                  example: 'plan',
                  description: 'Filter items based on item `type`\n.\n',
                  deprecated: false,
                },
              ),
            ),
            name: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                },
                {
                  example: 'basic',
                  description: 'Filter items based on item `name`\n.\n',
                  deprecated: false,
                },
              ),
            ),
            item_applicability: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['all', 'restricted'], {
                      example: null,
                      description:
                        '* `all` - all addon-items and charge-items are applicable to this plan-item.\n* `restricted` - only the addon-items or charge-items provided in `applicable_items` can be applied to this plan-item.\n',
                      default: undefined,
                    }),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(['all', 'restricted'], {
                      example: null,
                      description:
                        '* `all` - all addon-items and charge-items are applicable to this plan-item.\n* `restricted` - only the addon-items or charge-items provided in `applicable_items` can be applied to this plan-item.\n',
                      default: undefined,
                    }),
                  ),
                  in: t.Optional(
                    t.UnionEnum(['all', 'restricted'], {
                      example: null,
                      description:
                        '* `all` - all addon-items and charge-items are applicable to this plan-item.\n* `restricted` - only the addon-items or charge-items provided in `applicable_items` can be applied to this plan-item.\n',
                      default: undefined,
                    }),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(['all', 'restricted'], {
                      example: null,
                      description:
                        '* `all` - all addon-items and charge-items are applicable to this plan-item.\n* `restricted` - only the addon-items or charge-items provided in `applicable_items` can be applied to this plan-item.\n',
                      default: undefined,
                    }),
                  ),
                },
                {
                  example: 'all',
                  description: 'Filter items based on `item_applicability`\n.\n',
                  deprecated: false,
                },
              ),
            ),
            status: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['active', 'archived', 'deleted'], {
                      example: null,
                      description:
                        '* `active` - The item can be used to create new item prices.\n* `archived` - The item is no longer active and no new item prices can be created\n* `deleted` - Indicates that the item has been [deleted](./items?prod_cat_ver=2#delete_an_item). The `id` and `name` can be reused. Deleted items can be retrieved using [List items](./items?prod_cat_ver=2#list_items).\n',
                      default: undefined,
                    }),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(['active', 'archived', 'deleted'], {
                      example: null,
                      description:
                        '* `active` - The item can be used to create new item prices.\n* `archived` - The item is no longer active and no new item prices can be created\n* `deleted` - Indicates that the item has been [deleted](./items?prod_cat_ver=2#delete_an_item). The `id` and `name` can be reused. Deleted items can be retrieved using [List items](./items?prod_cat_ver=2#list_items).\n',
                      default: undefined,
                    }),
                  ),
                  in: t.Optional(
                    t.UnionEnum(['active', 'archived', 'deleted'], {
                      example: null,
                      description:
                        '* `active` - The item can be used to create new item prices.\n* `archived` - The item is no longer active and no new item prices can be created\n* `deleted` - Indicates that the item has been [deleted](./items?prod_cat_ver=2#delete_an_item). The `id` and `name` can be reused. Deleted items can be retrieved using [List items](./items?prod_cat_ver=2#list_items).\n',
                      default: undefined,
                    }),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(['active', 'archived', 'deleted'], {
                      example: null,
                      description:
                        '* `active` - The item can be used to create new item prices.\n* `archived` - The item is no longer active and no new item prices can be created\n* `deleted` - Indicates that the item has been [deleted](./items?prod_cat_ver=2#delete_an_item). The `id` and `name` can be reused. Deleted items can be retrieved using [List items](./items?prod_cat_ver=2#list_items).\n',
                      default: undefined,
                    }),
                  ),
                },
                {
                  example: 'active',
                  description: 'Filter items based on item `status`\n.\n',
                  deprecated: false,
                },
              ),
            ),
            is_giftable: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
                  ),
                },
                {
                  example: 'true',
                  description: 'Specifies if gift subscriptions can be created for this item.\n',
                  deprecated: false,
                },
              ),
            ),
            updated_at: t.Optional(
              t.Object(
                {
                  after: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  before: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  on: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', example: null }),
                  ),
                },
                {
                  example: '1243545465',
                  description: 'Filter items based on when the items were last updated.\n',
                  deprecated: false,
                },
              ),
            ),
            enabled_for_checkout: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
                  ),
                },
                {
                  example: null,
                  description:
                    'Allow the plan to subscribed to via Checkout. Applies only for plan-items.\n**Note:**\nOnly the in-app layout of Checkout is supported.\n',
                  deprecated: false,
                },
              ),
            ),
            enabled_in_portal: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
                  ),
                },
                {
                  example: null,
                  description:
                    'Allow customers to change their subscription to this plan via the [Self-Serve Portal](https://www.chargebee.com/docs/2.0/inapp-self-serve-portal.html).\nApplies only for plan-items. This requires the Portal configuration to [allow changing subscriptions](https://www.chargebee.com/docs/2.0/inapp-self-serve-portal.html#allow-change-subscription)\n.\n',
                  deprecated: false,
                },
              ),
            ),
            metered: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
                  ),
                },
                {
                  example: 'true',
                  description:
                    'Specifies whether the item undergoes metered billing. When `true`, the quantity is calculated from [usage records](/docs/api/usages). When `false`, the `quantity` is as determined while adding an item price to the subscription. Applicable only for items of `type` `plan` or `addon` and when [Metered Billing](https://www.chargebee.com/docs/billing/2.0/usage-based-billing/metered_billing) is enabled. The value of this attribute cannot be changed.\n',
                  deprecated: false,
                },
              ),
            ),
            usage_calculation: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['sum_of_usages', 'last_usage', 'max_usage'], {
                      example: null,
                      description:
                        '* `sum_of_usages` - the net quantity is the sum of the `quantity` of all usages for the current term.\n* `last_usage` - from among the usage records for the [item price](/docs/api/subscriptions?prod_cat_ver=2#subscription_subscription_items_item_price_id) with `usage_date` within the relevant billing period, the `quantity` of the usage record with the most recent `usage_date` is taken as the net quantity consumed.\n* `max_usage` - from among the usage records for the [item price](/docs/api/subscriptions?prod_cat_ver=2#subscription_subscription_items_item_price_id) with `usage_date` within the relevant billing period, the `quantity` of the usage record with the maximum value is taken as the net quantity consumed.\n',
                      default: undefined,
                    }),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(['sum_of_usages', 'last_usage', 'max_usage'], {
                      example: null,
                      description:
                        '* `sum_of_usages` - the net quantity is the sum of the `quantity` of all usages for the current term.\n* `last_usage` - from among the usage records for the [item price](/docs/api/subscriptions?prod_cat_ver=2#subscription_subscription_items_item_price_id) with `usage_date` within the relevant billing period, the `quantity` of the usage record with the most recent `usage_date` is taken as the net quantity consumed.\n* `max_usage` - from among the usage records for the [item price](/docs/api/subscriptions?prod_cat_ver=2#subscription_subscription_items_item_price_id) with `usage_date` within the relevant billing period, the `quantity` of the usage record with the maximum value is taken as the net quantity consumed.\n',
                      default: undefined,
                    }),
                  ),
                  in: t.Optional(
                    t.UnionEnum(['sum_of_usages', 'last_usage', 'max_usage'], {
                      example: null,
                      description:
                        '* `sum_of_usages` - the net quantity is the sum of the `quantity` of all usages for the current term.\n* `last_usage` - from among the usage records for the [item price](/docs/api/subscriptions?prod_cat_ver=2#subscription_subscription_items_item_price_id) with `usage_date` within the relevant billing period, the `quantity` of the usage record with the most recent `usage_date` is taken as the net quantity consumed.\n* `max_usage` - from among the usage records for the [item price](/docs/api/subscriptions?prod_cat_ver=2#subscription_subscription_items_item_price_id) with `usage_date` within the relevant billing period, the `quantity` of the usage record with the maximum value is taken as the net quantity consumed.\n',
                      default: undefined,
                    }),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(['sum_of_usages', 'last_usage', 'max_usage'], {
                      example: null,
                      description:
                        '* `sum_of_usages` - the net quantity is the sum of the `quantity` of all usages for the current term.\n* `last_usage` - from among the usage records for the [item price](/docs/api/subscriptions?prod_cat_ver=2#subscription_subscription_items_item_price_id) with `usage_date` within the relevant billing period, the `quantity` of the usage record with the most recent `usage_date` is taken as the net quantity consumed.\n* `max_usage` - from among the usage records for the [item price](/docs/api/subscriptions?prod_cat_ver=2#subscription_subscription_items_item_price_id) with `usage_date` within the relevant billing period, the `quantity` of the usage record with the maximum value is taken as the net quantity consumed.\n',
                      default: undefined,
                    }),
                  ),
                },
                {
                  example: 'SUM_OF_USAGES',
                  description:
                    'How the quantity is calculated from usage data for the item prices belonging to this item. Only applicable when the item is `metered`.\nThis value overrides the one [set at the site level](https://www.chargebee.com/docs/billing/2.0/usage-based-billing/metered_billing#configuring-metered-billing)\n.\n',
                  deprecated: false,
                },
              ),
            ),
            channel: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['web', 'app_store', 'play_store'], {
                      example: null,
                      description:
                        '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                      default: undefined,
                    }),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(['web', 'app_store', 'play_store'], {
                      example: null,
                      description:
                        '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                      default: undefined,
                    }),
                  ),
                  in: t.Optional(
                    t.UnionEnum(['web', 'app_store', 'play_store'], {
                      example: null,
                      description:
                        '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                      default: undefined,
                    }),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(['web', 'app_store', 'play_store'], {
                      example: null,
                      description:
                        '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                      default: undefined,
                    }),
                  ),
                },
                {
                  example: 'APP STORE',
                  description:
                    'The subscription channel this object originated from and is maintained in.\n',
                  deprecated: false,
                },
              ),
            ),
          },
          { example: null, description: 'Parameters for item\n', deprecated: false },
        ),
      ),
    },
    { example: null },
  ),
  export_itemsResponse200: t.Object({ export: ExportSchema }, { example: null }),
  export_deferred_revenue_reportsHeaders: t.Object({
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
  export_deferred_revenue_reportsBody: t.Object(
    {
      report_by: t.UnionEnum(['customer', 'invoice', 'product', 'subscription'], {
        example: null,
        description:
          'Determines the scope of the report. Returns the report based on the value specified.\n\n* subscription - Subscription\n* invoice - Invoice\n* product - Product (Includes Plan, Addon and Adhoc)\n* customer - Customer\n',
        deprecated: false,
        default: undefined,
      }),
      currency_code: t.Optional(
        t.String({
          maxLength: 3,
          example: null,
          description:
            'Value must be in ISO 4217 format. Generates the report based on the value specified. If no currency_code value is specified, then consolidated report based on base currency is returned.\n',
          deprecated: false,
        }),
      ),
      report_from_month: t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description:
          'Obtains report data from the specified month, combined with the value specified for report_from_year.Values must be between 1 and 12, where 1 is January and 12 is December.\n',
        deprecated: false,
      }),
      report_from_year: t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description:
          'Obtains report data from the specified year, combined with the value specified for report_from_month.\n',
        deprecated: false,
      }),
      report_to_month: t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description:
          'Obtains report data from the specified month, combined with the value specified for report_to_year.Values must be between 1 and 12, where 1 is January and 12 is December.\n',
        deprecated: false,
      }),
      report_to_year: t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description:
          'Obtains report data until the specified year, combined with the value specified for report_to_month.\n',
        deprecated: false,
      }),
      include_discounts: t.Optional(
        t.BooleanString({
          example: null,
          description:
            'Returns amount with discount in the report. If value specified is false, it returns amount without discount.\n',
          default: true,
          deprecated: false,
        }),
      ),
      payment_owner: t.Optional(
        t.Object(
          {
            is: t.Optional(t.String({ minLength: 1, example: null })),
            is_not: t.Optional(t.String({ minLength: 1, example: null })),
            starts_with: t.Optional(t.String({ minLength: 1, example: null })),
            in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
            not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
          },
          {
            example: 'payment_customer',
            description:
              'optional, string filter\n\nPayment owner of an invoice.\n**Supported operators :**\nis, is_not, starts_with, in, not_in\n\n**Example →**\n*payment_owner\\[is\\] = "payment_customer"*\n',
            deprecated: false,
          },
        ),
      ),
      item_id: t.Optional(
        t.Object(
          {
            is: t.Optional(t.String({ minLength: 1, example: null })),
            is_not: t.Optional(t.String({ minLength: 1, example: null })),
            starts_with: t.Optional(t.String({ minLength: 1, example: null })),
            in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
            not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
          },
          {
            example: 'silver',
            description:
              'optional, string filter\n\nThe plan item code.\n**Supported operators :**\nis, is_not, starts_with, in, not_in\n\n**Example →**\n*item_id\\[is\\] = "silver"*\n',
            deprecated: false,
          },
        ),
      ),
      item_price_id: t.Optional(
        t.Object(
          {
            is: t.Optional(t.String({ minLength: 1, example: null })),
            is_not: t.Optional(t.String({ minLength: 1, example: null })),
            starts_with: t.Optional(t.String({ minLength: 1, example: null })),
            in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
            not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
          },
          {
            example: 'silver-USD-monthly',
            description:
              'optional, string filter\n\nThe plan item price code.\n**Supported operators :**\nis, is_not, starts_with, in, not_in\n\n**Example →**\n*item_price_id\\[is\\] = "silver-USD-monthly"*\n',
            deprecated: false,
          },
        ),
      ),
      cancel_reason_code: t.Optional(
        t.Object(
          {
            is: t.Optional(t.String({ minLength: 1, example: null })),
            is_not: t.Optional(t.String({ minLength: 1, example: null })),
            starts_with: t.Optional(t.String({ minLength: 1, example: null })),
            in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
            not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
          },
          {
            example: 'Not Paid',
            description:
              'optional, string filter\n\nReason code for canceling the subscription. Must be one from a list of reason codes set in the Chargebee app in **Settings \\> Configure Chargebee \\> Reason Codes \\> Subscriptions \\> Subscription Cancellation** .\nMust be passed if set as mandatory in the app. The codes are case-sensitive.\n**Supported operators :**\nis, is_not, starts_with, in, not_in\n\n**Example →**\n*cancel_reason_code\\[is\\] = "Not Paid"*\n',
            deprecated: false,
          },
        ),
      ),
      business_entity_id: t.Optional(
        t.Object(
          {
            is: t.Optional(t.String({ minLength: 1, example: null })),
            is_not: t.Optional(t.String({ minLength: 1, example: null })),
            starts_with: t.Optional(t.String({ minLength: 1, example: null })),
          },
          {
            example: 'business_entity_id',
            description:
              'optional, string filter\n\nThe unique ID of the\n[business entity](/docs/api/getting-started)\nof this subscription. This is always the same as the\n[business entity](/docs/api/subscriptions/subscription-object#customer_id)\nof the customer.\n\n**Supported operators :**\nis, is_not, starts_with\n\n**Example →**\n*business_entity_id\\[is_not\\] = "business_entity_id"*\n',
            deprecated: false,
          },
        ),
      ),
      invoice: t.Optional(
        t.Object(
          {
            id: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                  not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                },
                {
                  example: 'INVOICE_654',
                  description:
                    'The invoice number. Acts as a identifier for invoice and typically generated sequentially.\n',
                  deprecated: false,
                },
              ),
            ),
            recurring: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
                  ),
                },
                {
                  example: 'true',
                  description:
                    'Boolean indicating whether this invoice belongs to a subscription\n',
                  deprecated: false,
                },
              ),
            ),
            status: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(
                      ['paid', 'posted', 'payment_due', 'not_paid', 'voided', 'pending'],
                      {
                        example: null,
                        description:
                          '* `paid` - Indicates a paid invoice.\n* `posted` - Indicates the payment is not yet collected and will be in this state till the due date to indicate the due period\n* `payment_due` - Indicates the payment is not yet collected and is being retried as per retry settings.\n* `not_paid` - Indicates the payment is not made and all attempts to collect is failed.\n* `voided` - Indicates a voided invoice.\n* `pending` -\n  The [invoice](/docs/api/invoices?prod_cat_ver=2#invoice_status) is yet to be closed (sent for payment collection). An invoice is generated with this `status` when it has line items that belong to items that are `metered` or when the `subscription.create_pending_invoices`attribute is set to `true`.  \n  The [invoice](/docs/api/invoices?prod_cat_ver=1#invoice_status) is yet to be closed (sent for payment collection). All invoices are generated with this `status` when [Metered Billing](https://www.chargebee.com/docs/1.0/metered_billing.html) is enabled for the site.\n',
                        default: undefined,
                      },
                    ),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(
                      ['paid', 'posted', 'payment_due', 'not_paid', 'voided', 'pending'],
                      {
                        example: null,
                        description:
                          '* `paid` - Indicates a paid invoice.\n* `posted` - Indicates the payment is not yet collected and will be in this state till the due date to indicate the due period\n* `payment_due` - Indicates the payment is not yet collected and is being retried as per retry settings.\n* `not_paid` - Indicates the payment is not made and all attempts to collect is failed.\n* `voided` - Indicates a voided invoice.\n* `pending` -\n  The [invoice](/docs/api/invoices?prod_cat_ver=2#invoice_status) is yet to be closed (sent for payment collection). An invoice is generated with this `status` when it has line items that belong to items that are `metered` or when the `subscription.create_pending_invoices`attribute is set to `true`.  \n  The [invoice](/docs/api/invoices?prod_cat_ver=1#invoice_status) is yet to be closed (sent for payment collection). All invoices are generated with this `status` when [Metered Billing](https://www.chargebee.com/docs/1.0/metered_billing.html) is enabled for the site.\n',
                        default: undefined,
                      },
                    ),
                  ),
                  in: t.Optional(
                    t.UnionEnum(
                      ['paid', 'posted', 'payment_due', 'not_paid', 'voided', 'pending'],
                      {
                        example: null,
                        description:
                          '* `paid` - Indicates a paid invoice.\n* `posted` - Indicates the payment is not yet collected and will be in this state till the due date to indicate the due period\n* `payment_due` - Indicates the payment is not yet collected and is being retried as per retry settings.\n* `not_paid` - Indicates the payment is not made and all attempts to collect is failed.\n* `voided` - Indicates a voided invoice.\n* `pending` -\n  The [invoice](/docs/api/invoices?prod_cat_ver=2#invoice_status) is yet to be closed (sent for payment collection). An invoice is generated with this `status` when it has line items that belong to items that are `metered` or when the `subscription.create_pending_invoices`attribute is set to `true`.  \n  The [invoice](/docs/api/invoices?prod_cat_ver=1#invoice_status) is yet to be closed (sent for payment collection). All invoices are generated with this `status` when [Metered Billing](https://www.chargebee.com/docs/1.0/metered_billing.html) is enabled for the site.\n',
                        default: undefined,
                      },
                    ),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(
                      ['paid', 'posted', 'payment_due', 'not_paid', 'voided', 'pending'],
                      {
                        example: null,
                        description:
                          '* `paid` - Indicates a paid invoice.\n* `posted` - Indicates the payment is not yet collected and will be in this state till the due date to indicate the due period\n* `payment_due` - Indicates the payment is not yet collected and is being retried as per retry settings.\n* `not_paid` - Indicates the payment is not made and all attempts to collect is failed.\n* `voided` - Indicates a voided invoice.\n* `pending` -\n  The [invoice](/docs/api/invoices?prod_cat_ver=2#invoice_status) is yet to be closed (sent for payment collection). An invoice is generated with this `status` when it has line items that belong to items that are `metered` or when the `subscription.create_pending_invoices`attribute is set to `true`.  \n  The [invoice](/docs/api/invoices?prod_cat_ver=1#invoice_status) is yet to be closed (sent for payment collection). All invoices are generated with this `status` when [Metered Billing](https://www.chargebee.com/docs/1.0/metered_billing.html) is enabled for the site.\n',
                        default: undefined,
                      },
                    ),
                  ),
                },
                {
                  example: 'paid',
                  description: 'Current status of this invoice.\n',
                  deprecated: false,
                },
              ),
            ),
            price_type: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['tax_exclusive', 'tax_inclusive'], {
                      example: null,
                      description:
                        '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
                      default: undefined,
                    }),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(['tax_exclusive', 'tax_inclusive'], {
                      example: null,
                      description:
                        '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
                      default: undefined,
                    }),
                  ),
                  in: t.Optional(
                    t.UnionEnum(['tax_exclusive', 'tax_inclusive'], {
                      example: null,
                      description:
                        '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
                      default: undefined,
                    }),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(['tax_exclusive', 'tax_inclusive'], {
                      example: null,
                      description:
                        '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
                      default: undefined,
                    }),
                  ),
                },
                {
                  example: 'tax_exclusive',
                  description: 'The price type of the invoice.\n',
                  deprecated: false,
                },
              ),
            ),
            date: t.Optional(
              t.Object(
                {
                  after: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  before: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  on: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', example: null }),
                  ),
                },
                {
                  example: '1394532759',
                  description: 'The document date displayed on the invoice PDF.\n',
                  deprecated: false,
                },
              ),
            ),
            paid_at: t.Optional(
              t.Object(
                {
                  after: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  before: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  on: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', example: null }),
                  ),
                },
                {
                  example: '1394532759',
                  description: 'Timestamp indicating the date \\& time this invoice got paid.\n',
                  deprecated: false,
                },
              ),
            ),
            total: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  is_not: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  lt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  lte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  gt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  gte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[-?\\d+,-?\\d+\\]$', example: null }),
                  ),
                },
                {
                  example: '1000',
                  description:
                    'Invoiced amount displayed in cents; that is, a decimal point is not present between the whole number and the decimal part. For example, $499.99 is displayed as 49999, and so on.\n',
                  deprecated: false,
                },
              ),
            ),
            amount_paid: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  is_not: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  lt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  lte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  gt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  gte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[-?\\d+,-?\\d+\\]$', example: null }),
                  ),
                },
                {
                  example: '800',
                  description:
                    'Payments collected successfully for the invoice. This is the sum of [linked_payments[]](/docs/api/invoices/invoice-object#linked_payments)`.txn_amount`\nfor all `linked_payments[]`\nthat have `txn_status`\nas `success`.\n',
                  deprecated: false,
                },
              ),
            ),
            amount_adjusted: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  is_not: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  lt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  lte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  gt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  gte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[-?\\d+,-?\\d+\\]$', example: null }),
                  ),
                },
                {
                  example: '100',
                  description: 'Total adjustments made against this invoice.\n',
                  deprecated: false,
                },
              ),
            ),
            credits_applied: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  is_not: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  lt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  lte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  gt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  gte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[-?\\d+,-?\\d+\\]$', example: null }),
                  ),
                },
                {
                  example: '100',
                  description: 'Total credits applied against this invoice.\n',
                  deprecated: false,
                },
              ),
            ),
            amount_due: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  is_not: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  lt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  lte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  gt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  gte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[-?\\d+,-?\\d+\\]$', example: null }),
                  ),
                },
                {
                  example: '200',
                  description:
                    'The unpaid amount that is due on the invoice. This is calculated as: [total](/docs/api/invoices/invoice-object#total)\n\n* [amount_paid](/docs/api/invoices/invoice-object#amount_paid)\n* sum of [applied_credits](/docs/api/invoices/invoice-object#applied_credits)`.applied_amount`\n* sum of [adjustment_credit_notes](/docs/api/invoices/invoice-object#adjustment_credit_notes)`.cn_total`\n* sum of [linked_taxes_withheld](/docs/api/invoices/invoice-object#linked_taxes_withheld)`.amount`.\n',
                  deprecated: false,
                },
              ),
            ),
            dunning_status: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['in_progress', 'exhausted', 'stopped', 'success'], {
                      example: null,
                      description:
                        '* `in_progress` - Dunning is still in progress.\n* `exhausted` - Maximum number of attempts have been made.\n* `stopped` - Dunning has stopped for this invoice.\n* `success` - Payment successfully collected during dunning process.',
                      default: undefined,
                    }),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(['in_progress', 'exhausted', 'stopped', 'success'], {
                      example: null,
                      description:
                        '* `in_progress` - Dunning is still in progress.\n* `exhausted` - Maximum number of attempts have been made.\n* `stopped` - Dunning has stopped for this invoice.\n* `success` - Payment successfully collected during dunning process.',
                      default: undefined,
                    }),
                  ),
                  in: t.Optional(
                    t.UnionEnum(['in_progress', 'exhausted', 'stopped', 'success'], {
                      example: null,
                      description:
                        '* `in_progress` - Dunning is still in progress.\n* `exhausted` - Maximum number of attempts have been made.\n* `stopped` - Dunning has stopped for this invoice.\n* `success` - Payment successfully collected during dunning process.',
                      default: undefined,
                    }),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(['in_progress', 'exhausted', 'stopped', 'success'], {
                      example: null,
                      description:
                        '* `in_progress` - Dunning is still in progress.\n* `exhausted` - Maximum number of attempts have been made.\n* `stopped` - Dunning has stopped for this invoice.\n* `success` - Payment successfully collected during dunning process.',
                      default: undefined,
                    }),
                  ),
                  is_present: t.Optional(
                    t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
                  ),
                },
                {
                  example: 'in_progress',
                  description: 'Current dunning status of the invoice.\n',
                  deprecated: false,
                },
              ),
            ),
            updated_at: t.Optional(
              t.Object(
                {
                  after: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  before: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  on: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', example: null }),
                  ),
                },
                {
                  example: '1243545465',
                  description:
                    'To filter based on `updated_at`.\nThis attribute will be present only if the resource has been updated after 2016-09-28. It is advisable when using this filter, to pass the `sort_by`\ninput parameter as `updated_at`\nfor a faster response.\n',
                  deprecated: false,
                },
              ),
            ),
            channel: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['web', 'app_store', 'play_store'], {
                      example: null,
                      description:
                        '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                      default: undefined,
                    }),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(['web', 'app_store', 'play_store'], {
                      example: null,
                      description:
                        '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                      default: undefined,
                    }),
                  ),
                  in: t.Optional(
                    t.UnionEnum(['web', 'app_store', 'play_store'], {
                      example: null,
                      description:
                        '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                      default: undefined,
                    }),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(['web', 'app_store', 'play_store'], {
                      example: null,
                      description:
                        '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                      default: undefined,
                    }),
                  ),
                },
                {
                  example: 'APP STORE',
                  description:
                    'The subscription channel this object originated from and is maintained in.\n',
                  deprecated: false,
                },
              ),
            ),
          },
          { example: null, description: 'Parameters for invoice\n', deprecated: false },
        ),
      ),
      subscription: t.Optional(
        t.Object(
          {
            id: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                  not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                },
                {
                  example: '8gsnbYfsMLds',
                  description:
                    'A unique and immutable identifier for the subscription. If not provided, it is autogenerated.\n',
                  deprecated: false,
                },
              ),
            ),
            customer_id: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                  not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                },
                {
                  example: '8gsnbYfsMLds',
                  description:
                    'Identifier of the customer with whom this subscription is associated.\n',
                  deprecated: false,
                },
              ),
            ),
            status: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(
                      [
                        'future',
                        'in_trial',
                        'active',
                        'non_renewing',
                        'paused',
                        'cancelled',
                        'transferred',
                      ],
                      {
                        example: null,
                        description:
                          '* `future` - The subscription is scheduled to start at a future date.\n* `in_trial` - The subscription is in trial.\n* `active` - The subscription is active and will be charged for automatically based on the items in it.\n* `non_renewing` - The subscription will be canceled at the end of the current term.\n* `paused` - The subscription is [paused](https://www.chargebee.com/docs/2.0/pause-subscription.html). The subscription will not renew while in this state.\n* `cancelled` - The subscription has been canceled and is no longer in service.\n* `transferred` - The subscription has been transferred to another business entity within the organization.\n',
                        default: undefined,
                      },
                    ),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(
                      [
                        'future',
                        'in_trial',
                        'active',
                        'non_renewing',
                        'paused',
                        'cancelled',
                        'transferred',
                      ],
                      {
                        example: null,
                        description:
                          '* `future` - The subscription is scheduled to start at a future date.\n* `in_trial` - The subscription is in trial.\n* `active` - The subscription is active and will be charged for automatically based on the items in it.\n* `non_renewing` - The subscription will be canceled at the end of the current term.\n* `paused` - The subscription is [paused](https://www.chargebee.com/docs/2.0/pause-subscription.html). The subscription will not renew while in this state.\n* `cancelled` - The subscription has been canceled and is no longer in service.\n* `transferred` - The subscription has been transferred to another business entity within the organization.\n',
                        default: undefined,
                      },
                    ),
                  ),
                  in: t.Optional(
                    t.UnionEnum(
                      [
                        'future',
                        'in_trial',
                        'active',
                        'non_renewing',
                        'paused',
                        'cancelled',
                        'transferred',
                      ],
                      {
                        example: null,
                        description:
                          '* `future` - The subscription is scheduled to start at a future date.\n* `in_trial` - The subscription is in trial.\n* `active` - The subscription is active and will be charged for automatically based on the items in it.\n* `non_renewing` - The subscription will be canceled at the end of the current term.\n* `paused` - The subscription is [paused](https://www.chargebee.com/docs/2.0/pause-subscription.html). The subscription will not renew while in this state.\n* `cancelled` - The subscription has been canceled and is no longer in service.\n* `transferred` - The subscription has been transferred to another business entity within the organization.\n',
                        default: undefined,
                      },
                    ),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(
                      [
                        'future',
                        'in_trial',
                        'active',
                        'non_renewing',
                        'paused',
                        'cancelled',
                        'transferred',
                      ],
                      {
                        example: null,
                        description:
                          '* `future` - The subscription is scheduled to start at a future date.\n* `in_trial` - The subscription is in trial.\n* `active` - The subscription is active and will be charged for automatically based on the items in it.\n* `non_renewing` - The subscription will be canceled at the end of the current term.\n* `paused` - The subscription is [paused](https://www.chargebee.com/docs/2.0/pause-subscription.html). The subscription will not renew while in this state.\n* `cancelled` - The subscription has been canceled and is no longer in service.\n* `transferred` - The subscription has been transferred to another business entity within the organization.\n',
                        default: undefined,
                      },
                    ),
                  ),
                },
                {
                  example: 'active',
                  description: 'Current state of the subscription\n',
                  deprecated: false,
                },
              ),
            ),
            cancel_reason: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(
                      [
                        'not_paid',
                        'no_card',
                        'fraud_review_failed',
                        'non_compliant_eu_customer',
                        'tax_calculation_failed',
                        'currency_incompatible_with_gateway',
                        'non_compliant_customer',
                      ],
                      {
                        example: null,
                        description:
                          '* `not_paid` - Not Paid\n* `no_card` - No Card\n* `fraud_review_failed` - Fraud Review Failed\n* `non_compliant_eu_customer` - Non Compliant EU Customer\n* `tax_calculation_failed` - Tax Calculation Failed\n* `currency_incompatible_with_gateway` - Currency incompatible with Gateway\n* `non_compliant_customer` - Non Compliant Customer',
                        default: undefined,
                      },
                    ),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(
                      [
                        'not_paid',
                        'no_card',
                        'fraud_review_failed',
                        'non_compliant_eu_customer',
                        'tax_calculation_failed',
                        'currency_incompatible_with_gateway',
                        'non_compliant_customer',
                      ],
                      {
                        example: null,
                        description:
                          '* `not_paid` - Not Paid\n* `no_card` - No Card\n* `fraud_review_failed` - Fraud Review Failed\n* `non_compliant_eu_customer` - Non Compliant EU Customer\n* `tax_calculation_failed` - Tax Calculation Failed\n* `currency_incompatible_with_gateway` - Currency incompatible with Gateway\n* `non_compliant_customer` - Non Compliant Customer',
                        default: undefined,
                      },
                    ),
                  ),
                  in: t.Optional(
                    t.UnionEnum(
                      [
                        'not_paid',
                        'no_card',
                        'fraud_review_failed',
                        'non_compliant_eu_customer',
                        'tax_calculation_failed',
                        'currency_incompatible_with_gateway',
                        'non_compliant_customer',
                      ],
                      {
                        example: null,
                        description:
                          '* `not_paid` - Not Paid\n* `no_card` - No Card\n* `fraud_review_failed` - Fraud Review Failed\n* `non_compliant_eu_customer` - Non Compliant EU Customer\n* `tax_calculation_failed` - Tax Calculation Failed\n* `currency_incompatible_with_gateway` - Currency incompatible with Gateway\n* `non_compliant_customer` - Non Compliant Customer',
                        default: undefined,
                      },
                    ),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(
                      [
                        'not_paid',
                        'no_card',
                        'fraud_review_failed',
                        'non_compliant_eu_customer',
                        'tax_calculation_failed',
                        'currency_incompatible_with_gateway',
                        'non_compliant_customer',
                      ],
                      {
                        example: null,
                        description:
                          '* `not_paid` - Not Paid\n* `no_card` - No Card\n* `fraud_review_failed` - Fraud Review Failed\n* `non_compliant_eu_customer` - Non Compliant EU Customer\n* `tax_calculation_failed` - Tax Calculation Failed\n* `currency_incompatible_with_gateway` - Currency incompatible with Gateway\n* `non_compliant_customer` - Non Compliant Customer',
                        default: undefined,
                      },
                    ),
                  ),
                  is_present: t.Optional(
                    t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
                  ),
                },
                {
                  example: 'not_paid',
                  description:
                    'The reason for canceling the subscription. Set by Chargebee automatically.\n',
                  deprecated: false,
                },
              ),
            ),
            remaining_billing_cycles: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  is_not: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  lt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  lte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  gt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  gte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[-?\\d+,-?\\d+\\]$', example: null }),
                  ),
                  is_present: t.Optional(
                    t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
                  ),
                },
                {
                  example: '3',
                  description:
                    '* When the subscription is not on a contract term: this value is the number of billing cycles remaining after the current cycle, at the end of which, the subscription cancels.\n* When the subscription is on a [contract term](/docs/api/contract_terms): this value is the number of billing cycles remaining in the contract term after the current billing cycle.\n',
                  deprecated: false,
                },
              ),
            ),
            created_at: t.Optional(
              t.Object(
                {
                  after: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  before: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  on: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', example: null }),
                  ),
                },
                {
                  example: '1435054328',
                  description: 'The time at which the subscription was created.\n',
                  deprecated: false,
                },
              ),
            ),
            activated_at: t.Optional(
              t.Object(
                {
                  after: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  before: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  on: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', example: null }),
                  ),
                  is_present: t.Optional(
                    t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
                  ),
                },
                {
                  example: '1435054328',
                  description:
                    'Time at which the subscription `status`\nlast changed to\n`active`.\nFor example, this value is updated when an `in_trial`\nor\n`cancelled`\nsubscription activates.\n',
                  deprecated: false,
                },
              ),
            ),
            next_billing_at: t.Optional(
              t.Object(
                {
                  after: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  before: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  on: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', example: null }),
                  ),
                },
                {
                  example: '1435054328',
                  description:
                    'The date/time at which the next billing for the subscription happens. This is usually right after `current_term_end`\nunless multiple subscription terms were invoiced in advance using the `terms_to_charge`\nparameter.\n',
                  deprecated: false,
                },
              ),
            ),
            cancelled_at: t.Optional(
              t.Object(
                {
                  after: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  before: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  on: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', example: null }),
                  ),
                },
                {
                  example: '1435054328',
                  description:
                    'Time at which subscription was cancelled or is set to be cancelled.\n',
                  deprecated: false,
                },
              ),
            ),
            has_scheduled_changes: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
                  ),
                },
                {
                  example: 'true',
                  description:
                    'If `true`\n, there are subscription changes scheduled on next renewal.\n',
                  deprecated: false,
                },
              ),
            ),
            updated_at: t.Optional(
              t.Object(
                {
                  after: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  before: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  on: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', example: null }),
                  ),
                },
                {
                  example: '1243545465',
                  description:
                    'To filter based on `updated_at`.\nThis attribute will be present only if the resource has been updated after 2016-09-28. It is advisable when using this filter, to pass the `sort_by`\ninput parameter as `updated_at`\nfor a faster response.\n',
                  deprecated: false,
                },
              ),
            ),
            offline_payment_method: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(
                      [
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
                      ],
                      {
                        example: null,
                        description:
                          '* `no_preference` - No Preference\n* `cash` - Cash\n* `check` - Check\n* `bank_transfer` - Bank Transfer\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `boleto` - Boleto\n* `us_automated_bank_transfer` - US Automated Bank Transfer\n* `eu_automated_bank_transfer` - EU Automated Bank Transfer\n* `uk_automated_bank_transfer` - UK Automated Bank Transfer\n* `jp_automated_bank_transfer` - JP Automated Bank Transfer\n* `mx_automated_bank_transfer` - MX Automated Bank Transfer\n* `custom` - Custom',
                        default: undefined,
                      },
                    ),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(
                      [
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
                      ],
                      {
                        example: null,
                        description:
                          '* `no_preference` - No Preference\n* `cash` - Cash\n* `check` - Check\n* `bank_transfer` - Bank Transfer\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `boleto` - Boleto\n* `us_automated_bank_transfer` - US Automated Bank Transfer\n* `eu_automated_bank_transfer` - EU Automated Bank Transfer\n* `uk_automated_bank_transfer` - UK Automated Bank Transfer\n* `jp_automated_bank_transfer` - JP Automated Bank Transfer\n* `mx_automated_bank_transfer` - MX Automated Bank Transfer\n* `custom` - Custom',
                        default: undefined,
                      },
                    ),
                  ),
                  in: t.Optional(
                    t.UnionEnum(
                      [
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
                      ],
                      {
                        example: null,
                        description:
                          '* `no_preference` - No Preference\n* `cash` - Cash\n* `check` - Check\n* `bank_transfer` - Bank Transfer\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `boleto` - Boleto\n* `us_automated_bank_transfer` - US Automated Bank Transfer\n* `eu_automated_bank_transfer` - EU Automated Bank Transfer\n* `uk_automated_bank_transfer` - UK Automated Bank Transfer\n* `jp_automated_bank_transfer` - JP Automated Bank Transfer\n* `mx_automated_bank_transfer` - MX Automated Bank Transfer\n* `custom` - Custom',
                        default: undefined,
                      },
                    ),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(
                      [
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
                      ],
                      {
                        example: null,
                        description:
                          '* `no_preference` - No Preference\n* `cash` - Cash\n* `check` - Check\n* `bank_transfer` - Bank Transfer\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `boleto` - Boleto\n* `us_automated_bank_transfer` - US Automated Bank Transfer\n* `eu_automated_bank_transfer` - EU Automated Bank Transfer\n* `uk_automated_bank_transfer` - UK Automated Bank Transfer\n* `jp_automated_bank_transfer` - JP Automated Bank Transfer\n* `mx_automated_bank_transfer` - MX Automated Bank Transfer\n* `custom` - Custom',
                        default: undefined,
                      },
                    ),
                  ),
                },
                {
                  example: 'cash',
                  description: 'The preferred offline payment method for the subscription.\n',
                  deprecated: false,
                },
              ),
            ),
            auto_close_invoices: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
                  ),
                },
                {
                  example: 'true',
                  description:
                    'Set to `false`\nto override for this subscription, the [site-level setting](https://www.chargebee.com/docs/billing/2.0/usage-based-billing/metered_billing#configuring-metered-billing)\nfor auto-closing invoices. Only applicable when auto-closing invoices has been enabled for the site. This attribute has a higher precedence than the same attribute at the [customer level](/docs/api/customers/customer-object#auto_close_invoices)\n.\n',
                  deprecated: false,
                },
              ),
            ),
            channel: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['web', 'app_store', 'play_store'], {
                      example: null,
                      description:
                        '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                      default: undefined,
                    }),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(['web', 'app_store', 'play_store'], {
                      example: null,
                      description:
                        '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                      default: undefined,
                    }),
                  ),
                  in: t.Optional(
                    t.UnionEnum(['web', 'app_store', 'play_store'], {
                      example: null,
                      description:
                        '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                      default: undefined,
                    }),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(['web', 'app_store', 'play_store'], {
                      example: null,
                      description:
                        '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                      default: undefined,
                    }),
                  ),
                },
                {
                  example: 'APP STORE',
                  description:
                    'The subscription channel this object originated from and is maintained in.\n',
                  deprecated: false,
                },
              ),
            ),
          },
          { example: null, description: 'Parameters for subscription\n', deprecated: false },
        ),
      ),
      customer: t.Optional(
        t.Object(
          {
            id: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                  not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                },
                {
                  example: '9bsvnHgsvmsI',
                  description: 'Identifier of the customer.\n',
                  deprecated: false,
                },
              ),
            ),
            first_name: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  is_present: t.Optional(
                    t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
                  ),
                },
                { example: 'John', description: 'First name of the customer\n', deprecated: false },
              ),
            ),
            last_name: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  is_present: t.Optional(
                    t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
                  ),
                },
                { example: 'Clint', description: 'Last name of the customer\n', deprecated: false },
              ),
            ),
            email: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  is_present: t.Optional(
                    t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
                  ),
                },
                {
                  example: 'john@test.com',
                  description:
                    'Email of the customer. Configured email notifications will be sent to this email.\n',
                  deprecated: false,
                },
              ),
            ),
            company: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  is_present: t.Optional(
                    t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
                  ),
                },
                {
                  example: 'Globex Corp',
                  description: 'Company name of the customer.\n',
                  deprecated: false,
                },
              ),
            ),
            phone: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  is_present: t.Optional(
                    t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
                  ),
                },
                {
                  example: '(541) 754-3010',
                  description: 'Phone number of the customer\n',
                  deprecated: false,
                },
              ),
            ),
            auto_collection: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['on', 'off'], {
                      example: null,
                      description:
                        "* `on` - Whenever an invoice is created, an automatic attempt to charge the customer's payment method is made.\n* `off` - Automatic collection of charges will not be made. All payments must be recorded offline.",
                      default: undefined,
                    }),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(['on', 'off'], {
                      example: null,
                      description:
                        "* `on` - Whenever an invoice is created, an automatic attempt to charge the customer's payment method is made.\n* `off` - Automatic collection of charges will not be made. All payments must be recorded offline.",
                      default: undefined,
                    }),
                  ),
                  in: t.Optional(
                    t.UnionEnum(['on', 'off'], {
                      example: null,
                      description:
                        "* `on` - Whenever an invoice is created, an automatic attempt to charge the customer's payment method is made.\n* `off` - Automatic collection of charges will not be made. All payments must be recorded offline.",
                      default: undefined,
                    }),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(['on', 'off'], {
                      example: null,
                      description:
                        "* `on` - Whenever an invoice is created, an automatic attempt to charge the customer's payment method is made.\n* `off` - Automatic collection of charges will not be made. All payments must be recorded offline.",
                      default: undefined,
                    }),
                  ),
                },
                {
                  example: 'on',
                  description:
                    'Whether payments needs to be collected automatically for this customer\n',
                  deprecated: false,
                },
              ),
            ),
            taxability: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['taxable', 'exempt', 'zero_rated'], {
                      example: null,
                      description:
                        "* `taxable` - Computes tax for the customer based on the [site configuration](https://www.chargebee.com/docs/tax.html). In some cases, depending on the region, shipping_address is needed. If not provided, then billing_address is used to compute tax. If that's not available either, the tax is taken as zero.\n* `exempt` -\n  * Customer is exempted from tax. When using Chargebee's native [Taxes](https://www.chargebee.com/docs/tax.html) feature or when using the [TaxJar integration](https://www.chargebee.com/docs/taxjar.html), no other action is needed.\n  * However, when using our [Avalara integration](https://www.chargebee.com/docs/avalara.html), optionally, specify `entity_code` or `exempt_number` attributes if you use Chargebee's [AvaTax for Sales](https://www.chargebee.com/docs/avalara.html#configuring-tax-exemption) or specify `exemption_details` attribute if you use [Chargebee's AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html) integration. Tax may still be applied by Avalara for certain values of `entity_code`/`exempt_number`/`exemption_details` based on the state/region/province of the taxable address.\n* `zero_rated` - With [Chargebee Taxes](https://www.chargebee.com/docs/tax.html), otherwise taxable line items for the customer are taxed at 0%. These line items have `is_taxed` set to `true`, the tax rate and tax amount set to `0`, and `tax_exempt_reason` set to `zero_rated`. Unlike `exempt`, this option follows the taxable tax path at a zero rate.\n",
                      default: undefined,
                    }),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(['taxable', 'exempt', 'zero_rated'], {
                      example: null,
                      description:
                        "* `taxable` - Computes tax for the customer based on the [site configuration](https://www.chargebee.com/docs/tax.html). In some cases, depending on the region, shipping_address is needed. If not provided, then billing_address is used to compute tax. If that's not available either, the tax is taken as zero.\n* `exempt` -\n  * Customer is exempted from tax. When using Chargebee's native [Taxes](https://www.chargebee.com/docs/tax.html) feature or when using the [TaxJar integration](https://www.chargebee.com/docs/taxjar.html), no other action is needed.\n  * However, when using our [Avalara integration](https://www.chargebee.com/docs/avalara.html), optionally, specify `entity_code` or `exempt_number` attributes if you use Chargebee's [AvaTax for Sales](https://www.chargebee.com/docs/avalara.html#configuring-tax-exemption) or specify `exemption_details` attribute if you use [Chargebee's AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html) integration. Tax may still be applied by Avalara for certain values of `entity_code`/`exempt_number`/`exemption_details` based on the state/region/province of the taxable address.\n* `zero_rated` - With [Chargebee Taxes](https://www.chargebee.com/docs/tax.html), otherwise taxable line items for the customer are taxed at 0%. These line items have `is_taxed` set to `true`, the tax rate and tax amount set to `0`, and `tax_exempt_reason` set to `zero_rated`. Unlike `exempt`, this option follows the taxable tax path at a zero rate.\n",
                      default: undefined,
                    }),
                  ),
                  in: t.Optional(
                    t.UnionEnum(['taxable', 'exempt', 'zero_rated'], {
                      example: null,
                      description:
                        "* `taxable` - Computes tax for the customer based on the [site configuration](https://www.chargebee.com/docs/tax.html). In some cases, depending on the region, shipping_address is needed. If not provided, then billing_address is used to compute tax. If that's not available either, the tax is taken as zero.\n* `exempt` -\n  * Customer is exempted from tax. When using Chargebee's native [Taxes](https://www.chargebee.com/docs/tax.html) feature or when using the [TaxJar integration](https://www.chargebee.com/docs/taxjar.html), no other action is needed.\n  * However, when using our [Avalara integration](https://www.chargebee.com/docs/avalara.html), optionally, specify `entity_code` or `exempt_number` attributes if you use Chargebee's [AvaTax for Sales](https://www.chargebee.com/docs/avalara.html#configuring-tax-exemption) or specify `exemption_details` attribute if you use [Chargebee's AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html) integration. Tax may still be applied by Avalara for certain values of `entity_code`/`exempt_number`/`exemption_details` based on the state/region/province of the taxable address.\n* `zero_rated` - With [Chargebee Taxes](https://www.chargebee.com/docs/tax.html), otherwise taxable line items for the customer are taxed at 0%. These line items have `is_taxed` set to `true`, the tax rate and tax amount set to `0`, and `tax_exempt_reason` set to `zero_rated`. Unlike `exempt`, this option follows the taxable tax path at a zero rate.\n",
                      default: undefined,
                    }),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(['taxable', 'exempt', 'zero_rated'], {
                      example: null,
                      description:
                        "* `taxable` - Computes tax for the customer based on the [site configuration](https://www.chargebee.com/docs/tax.html). In some cases, depending on the region, shipping_address is needed. If not provided, then billing_address is used to compute tax. If that's not available either, the tax is taken as zero.\n* `exempt` -\n  * Customer is exempted from tax. When using Chargebee's native [Taxes](https://www.chargebee.com/docs/tax.html) feature or when using the [TaxJar integration](https://www.chargebee.com/docs/taxjar.html), no other action is needed.\n  * However, when using our [Avalara integration](https://www.chargebee.com/docs/avalara.html), optionally, specify `entity_code` or `exempt_number` attributes if you use Chargebee's [AvaTax for Sales](https://www.chargebee.com/docs/avalara.html#configuring-tax-exemption) or specify `exemption_details` attribute if you use [Chargebee's AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html) integration. Tax may still be applied by Avalara for certain values of `entity_code`/`exempt_number`/`exemption_details` based on the state/region/province of the taxable address.\n* `zero_rated` - With [Chargebee Taxes](https://www.chargebee.com/docs/tax.html), otherwise taxable line items for the customer are taxed at 0%. These line items have `is_taxed` set to `true`, the tax rate and tax amount set to `0`, and `tax_exempt_reason` set to `zero_rated`. Unlike `exempt`, this option follows the taxable tax path at a zero rate.\n",
                      default: undefined,
                    }),
                  ),
                },
                {
                  example: 'taxable',
                  description:
                    'Specifies if the customer is liable for tax. Possible values are : taxable, exempt, zero_rated.\n',
                  deprecated: false,
                },
              ),
            ),
            created_at: t.Optional(
              t.Object(
                {
                  after: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  before: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  on: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', example: null }),
                  ),
                },
                {
                  example: '1435054328',
                  description: 'Timestamp indicating when this customer resource is created.\n',
                  deprecated: false,
                },
              ),
            ),
            updated_at: t.Optional(
              t.Object(
                {
                  after: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  before: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  on: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', example: null }),
                  ),
                },
                {
                  example: '1243545465',
                  description:
                    'To filter based on `updated_at`.\nThis attribute will be present only if the resource has been updated after 2016-09-28. It is advisable when using this filter, to pass the `sort_by`\ninput parameter as `updated_at`\nfor a faster response.\n',
                  deprecated: false,
                },
              ),
            ),
            offline_payment_method: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(
                      [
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
                      ],
                      {
                        example: null,
                        description:
                          '* `no_preference` - No Preference\n* `cash` - Cash\n* `check` - Check\n* `bank_transfer` - Bank Transfer\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `boleto` - Boleto\n* `us_automated_bank_transfer` - US Automated Bank Transfer\n* `eu_automated_bank_transfer` - EU Automated Bank Transfer\n* `uk_automated_bank_transfer` - UK Automated Bank Transfer\n* `jp_automated_bank_transfer` - JP Automated Bank Transfer\n* `mx_automated_bank_transfer` - MX Automated Bank Transfer\n* `custom` - Custom',
                        default: undefined,
                      },
                    ),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(
                      [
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
                      ],
                      {
                        example: null,
                        description:
                          '* `no_preference` - No Preference\n* `cash` - Cash\n* `check` - Check\n* `bank_transfer` - Bank Transfer\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `boleto` - Boleto\n* `us_automated_bank_transfer` - US Automated Bank Transfer\n* `eu_automated_bank_transfer` - EU Automated Bank Transfer\n* `uk_automated_bank_transfer` - UK Automated Bank Transfer\n* `jp_automated_bank_transfer` - JP Automated Bank Transfer\n* `mx_automated_bank_transfer` - MX Automated Bank Transfer\n* `custom` - Custom',
                        default: undefined,
                      },
                    ),
                  ),
                  in: t.Optional(
                    t.UnionEnum(
                      [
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
                      ],
                      {
                        example: null,
                        description:
                          '* `no_preference` - No Preference\n* `cash` - Cash\n* `check` - Check\n* `bank_transfer` - Bank Transfer\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `boleto` - Boleto\n* `us_automated_bank_transfer` - US Automated Bank Transfer\n* `eu_automated_bank_transfer` - EU Automated Bank Transfer\n* `uk_automated_bank_transfer` - UK Automated Bank Transfer\n* `jp_automated_bank_transfer` - JP Automated Bank Transfer\n* `mx_automated_bank_transfer` - MX Automated Bank Transfer\n* `custom` - Custom',
                        default: undefined,
                      },
                    ),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(
                      [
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
                      ],
                      {
                        example: null,
                        description:
                          '* `no_preference` - No Preference\n* `cash` - Cash\n* `check` - Check\n* `bank_transfer` - Bank Transfer\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `boleto` - Boleto\n* `us_automated_bank_transfer` - US Automated Bank Transfer\n* `eu_automated_bank_transfer` - EU Automated Bank Transfer\n* `uk_automated_bank_transfer` - UK Automated Bank Transfer\n* `jp_automated_bank_transfer` - JP Automated Bank Transfer\n* `mx_automated_bank_transfer` - MX Automated Bank Transfer\n* `custom` - Custom',
                        default: undefined,
                      },
                    ),
                  ),
                },
                {
                  example: 'cash',
                  description: 'The preferred offline payment method for the customer.\n',
                  deprecated: false,
                },
              ),
            ),
            auto_close_invoices: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
                  ),
                },
                {
                  example: 'true',
                  description:
                    'Override for this customer, the [site-level setting](https://www.chargebee.com/docs/billing/2.0/usage-based-billing/metered_billing#configuring-metered-billing)\nfor auto-closing invoices. Only applicable when auto-closing invoices has been enabled for the site. This attribute is also available at the [subscription level](/docs/api/subscriptions/subscription-object#auto_close_invoices)\nwhich takes precedence.\n',
                  deprecated: false,
                },
              ),
            ),
            channel: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['web', 'app_store', 'play_store'], {
                      example: null,
                      description:
                        '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                      default: undefined,
                    }),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(['web', 'app_store', 'play_store'], {
                      example: null,
                      description:
                        '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                      default: undefined,
                    }),
                  ),
                  in: t.Optional(
                    t.UnionEnum(['web', 'app_store', 'play_store'], {
                      example: null,
                      description:
                        '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                      default: undefined,
                    }),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(['web', 'app_store', 'play_store'], {
                      example: null,
                      description:
                        '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                      default: undefined,
                    }),
                  ),
                },
                {
                  example: 'APP STORE',
                  description:
                    'The subscription channel this object originated from and is maintained in.\n',
                  deprecated: false,
                },
              ),
            ),
          },
          { example: null, description: 'Parameters for customer\n', deprecated: false },
        ),
      ),
      relationship: t.Optional(
        t.Object(
          {
            parent_id: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                },
                {
                  example: 'future_billing',
                  description: 'Immediate parent with whom we will link our new customer(child)\n',
                  deprecated: false,
                },
              ),
            ),
            payment_owner_id: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                },
                {
                  example: 'active1',
                  description: 'Parent who is going to pay\n',
                  deprecated: false,
                },
              ),
            ),
            invoice_owner_id: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                },
                {
                  example: 'future_billing',
                  description: 'Parent who is going to handle invoices\n',
                  deprecated: false,
                },
              ),
            ),
          },
          { example: null, description: 'Parameters for relationship\n', deprecated: false },
        ),
      ),
    },
    { example: null },
  ),
  export_deferred_revenue_reportsResponse200: t.Object({ export: ExportSchema }, { example: null }),
  export_revenue_recognition_reportsHeaders: t.Object({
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
  export_revenue_recognition_reportsBody: t.Object(
    {
      report_by: t.UnionEnum(['customer', 'invoice', 'product', 'subscription'], {
        example: null,
        description:
          'Determines the scope of the report. Returns the report based on the value specified.\n\n* subscription - Subscription\n* invoice - Invoice\n* product - Product (Includes Plan, Addon and Adhoc)\n* customer - Customer\n',
        deprecated: false,
        default: undefined,
      }),
      currency_code: t.Optional(
        t.String({
          maxLength: 3,
          example: null,
          description:
            'Value must be in [ISO 4217](https://www.iso.org/iso-4217-currency-codes.html)\nformat. Generates the report based on the value specified. If no currency_code value is specified, then consolidated report based on base currency is returned.\n',
          deprecated: false,
        }),
      ),
      report_from_month: t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description:
          'Obtains report data from the specified month, combined with the value specified for report_from_year. Values must be between 1 and 12, where 1 is January and 12 is December.\n',
        deprecated: false,
      }),
      report_from_year: t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description:
          'Obtains report data from the specified year, combined with the value specified for report_from_month.\n',
        deprecated: false,
      }),
      report_to_month: t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description:
          'Obtains report data from the specified month, combined with the value specified for report_to_year. Values must be between 1 and 12, where 1 is January and 12 is December.\n',
        deprecated: false,
      }),
      report_to_year: t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description:
          'Obtains report data until the specified year, combined with the value specified for report_to_month.\n',
        deprecated: false,
      }),
      include_discounts: t.Optional(
        t.BooleanString({
          example: null,
          description:
            'Returns amount with discount in the report. If value specified is false, it returns amount without discount.\n',
          default: true,
          deprecated: false,
        }),
      ),
      payment_owner: t.Optional(
        t.Object(
          {
            is: t.Optional(t.String({ minLength: 1, example: null })),
            is_not: t.Optional(t.String({ minLength: 1, example: null })),
            starts_with: t.Optional(t.String({ minLength: 1, example: null })),
            in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
            not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
          },
          {
            example: 'payment_customer',
            description:
              'optional, string filter\n\nPayment owner of an invoice.\n**Supported operators :**\nis, is_not, starts_with, in, not_in\n\n**Example →**\n*payment_owner\\[is\\] = "payment_customer"*\n',
            deprecated: false,
          },
        ),
      ),
      item_id: t.Optional(
        t.Object(
          {
            is: t.Optional(t.String({ minLength: 1, example: null })),
            is_not: t.Optional(t.String({ minLength: 1, example: null })),
            starts_with: t.Optional(t.String({ minLength: 1, example: null })),
            in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
            not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
          },
          {
            example: 'silver',
            description:
              'optional, string filter\n\nThe plan item code.\n**Supported operators :**\nis, is_not, starts_with, in, not_in\n\n**Example →**\n*item_id\\[is\\] = "silver"*\n',
            deprecated: false,
          },
        ),
      ),
      item_price_id: t.Optional(
        t.Object(
          {
            is: t.Optional(t.String({ minLength: 1, example: null })),
            is_not: t.Optional(t.String({ minLength: 1, example: null })),
            starts_with: t.Optional(t.String({ minLength: 1, example: null })),
            in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
            not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
          },
          {
            example: 'silver-USD-monthly',
            description:
              'optional, string filter\n\nThe plan item price code.\n**Supported operators :**\nis, is_not, starts_with, in, not_in\n\n**Example →**\n*item_price_id\\[is\\] = "silver-USD-monthly"*\n',
            deprecated: false,
          },
        ),
      ),
      cancel_reason_code: t.Optional(
        t.Object(
          {
            is: t.Optional(t.String({ minLength: 1, example: null })),
            is_not: t.Optional(t.String({ minLength: 1, example: null })),
            starts_with: t.Optional(t.String({ minLength: 1, example: null })),
            in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
            not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
          },
          {
            example: 'Not Paid',
            description:
              'optional, string filter\n\nReason code for canceling the subscription. Must be one from a list of reason codes set in the Chargebee app in **Settings \\> Configure Chargebee \\> Reason Codes \\> Subscriptions \\> Subscription Cancellation** .\nMust be passed if set as mandatory in the app. The codes are case-sensitive.\n**Supported operators :**\nis, is_not, starts_with, in, not_in\n\n**Example →**\n*cancel_reason_code\\[is\\] = "Not Paid"*\n',
            deprecated: false,
          },
        ),
      ),
      business_entity_id: t.Optional(
        t.Object(
          {
            is: t.Optional(t.String({ minLength: 1, example: null })),
            is_not: t.Optional(t.String({ minLength: 1, example: null })),
            starts_with: t.Optional(t.String({ minLength: 1, example: null })),
          },
          {
            example: 'business_entity_id',
            description:
              'optional, string filter\n\nThe unique ID of the\n[business entity](/docs/api/getting-started)\nof this subscription. This is always the same as the\n[business entity](/docs/api/subscriptions/subscription-object#customer_id)\nof the customer.\n\n**Supported operators :**\nis, is_not, starts_with\n\n**Example →**\n*business_entity_id\\[is_not\\] = "business_entity_id"*\n',
            deprecated: false,
          },
        ),
      ),
      invoice: t.Optional(
        t.Object(
          {
            id: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                  not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                },
                {
                  example: 'INVOICE_654',
                  description:
                    'The invoice number. Acts as a identifier for invoice and typically generated sequentially.\n',
                  deprecated: false,
                },
              ),
            ),
            recurring: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
                  ),
                },
                {
                  example: 'true',
                  description:
                    'Boolean indicating whether this invoice belongs to a subscription\n',
                  deprecated: false,
                },
              ),
            ),
            status: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(
                      ['paid', 'posted', 'payment_due', 'not_paid', 'voided', 'pending'],
                      {
                        example: null,
                        description:
                          '* `paid` - Indicates a paid invoice.\n* `posted` - Indicates the payment is not yet collected and will be in this state till the due date to indicate the due period\n* `payment_due` - Indicates the payment is not yet collected and is being retried as per retry settings.\n* `not_paid` - Indicates the payment is not made and all attempts to collect is failed.\n* `voided` - Indicates a voided invoice.\n* `pending` -\n  The [invoice](/docs/api/invoices?prod_cat_ver=2#invoice_status) is yet to be closed (sent for payment collection). An invoice is generated with this `status` when it has line items that belong to items that are `metered` or when the `subscription.create_pending_invoices`attribute is set to `true`.  \n  The [invoice](/docs/api/invoices?prod_cat_ver=1#invoice_status) is yet to be closed (sent for payment collection). All invoices are generated with this `status` when [Metered Billing](https://www.chargebee.com/docs/1.0/metered_billing.html) is enabled for the site.\n',
                        default: undefined,
                      },
                    ),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(
                      ['paid', 'posted', 'payment_due', 'not_paid', 'voided', 'pending'],
                      {
                        example: null,
                        description:
                          '* `paid` - Indicates a paid invoice.\n* `posted` - Indicates the payment is not yet collected and will be in this state till the due date to indicate the due period\n* `payment_due` - Indicates the payment is not yet collected and is being retried as per retry settings.\n* `not_paid` - Indicates the payment is not made and all attempts to collect is failed.\n* `voided` - Indicates a voided invoice.\n* `pending` -\n  The [invoice](/docs/api/invoices?prod_cat_ver=2#invoice_status) is yet to be closed (sent for payment collection). An invoice is generated with this `status` when it has line items that belong to items that are `metered` or when the `subscription.create_pending_invoices`attribute is set to `true`.  \n  The [invoice](/docs/api/invoices?prod_cat_ver=1#invoice_status) is yet to be closed (sent for payment collection). All invoices are generated with this `status` when [Metered Billing](https://www.chargebee.com/docs/1.0/metered_billing.html) is enabled for the site.\n',
                        default: undefined,
                      },
                    ),
                  ),
                  in: t.Optional(
                    t.UnionEnum(
                      ['paid', 'posted', 'payment_due', 'not_paid', 'voided', 'pending'],
                      {
                        example: null,
                        description:
                          '* `paid` - Indicates a paid invoice.\n* `posted` - Indicates the payment is not yet collected and will be in this state till the due date to indicate the due period\n* `payment_due` - Indicates the payment is not yet collected and is being retried as per retry settings.\n* `not_paid` - Indicates the payment is not made and all attempts to collect is failed.\n* `voided` - Indicates a voided invoice.\n* `pending` -\n  The [invoice](/docs/api/invoices?prod_cat_ver=2#invoice_status) is yet to be closed (sent for payment collection). An invoice is generated with this `status` when it has line items that belong to items that are `metered` or when the `subscription.create_pending_invoices`attribute is set to `true`.  \n  The [invoice](/docs/api/invoices?prod_cat_ver=1#invoice_status) is yet to be closed (sent for payment collection). All invoices are generated with this `status` when [Metered Billing](https://www.chargebee.com/docs/1.0/metered_billing.html) is enabled for the site.\n',
                        default: undefined,
                      },
                    ),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(
                      ['paid', 'posted', 'payment_due', 'not_paid', 'voided', 'pending'],
                      {
                        example: null,
                        description:
                          '* `paid` - Indicates a paid invoice.\n* `posted` - Indicates the payment is not yet collected and will be in this state till the due date to indicate the due period\n* `payment_due` - Indicates the payment is not yet collected and is being retried as per retry settings.\n* `not_paid` - Indicates the payment is not made and all attempts to collect is failed.\n* `voided` - Indicates a voided invoice.\n* `pending` -\n  The [invoice](/docs/api/invoices?prod_cat_ver=2#invoice_status) is yet to be closed (sent for payment collection). An invoice is generated with this `status` when it has line items that belong to items that are `metered` or when the `subscription.create_pending_invoices`attribute is set to `true`.  \n  The [invoice](/docs/api/invoices?prod_cat_ver=1#invoice_status) is yet to be closed (sent for payment collection). All invoices are generated with this `status` when [Metered Billing](https://www.chargebee.com/docs/1.0/metered_billing.html) is enabled for the site.\n',
                        default: undefined,
                      },
                    ),
                  ),
                },
                {
                  example: 'paid',
                  description: 'Current status of this invoice.\n',
                  deprecated: false,
                },
              ),
            ),
            price_type: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['tax_exclusive', 'tax_inclusive'], {
                      example: null,
                      description:
                        '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
                      default: undefined,
                    }),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(['tax_exclusive', 'tax_inclusive'], {
                      example: null,
                      description:
                        '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
                      default: undefined,
                    }),
                  ),
                  in: t.Optional(
                    t.UnionEnum(['tax_exclusive', 'tax_inclusive'], {
                      example: null,
                      description:
                        '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
                      default: undefined,
                    }),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(['tax_exclusive', 'tax_inclusive'], {
                      example: null,
                      description:
                        '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
                      default: undefined,
                    }),
                  ),
                },
                {
                  example: 'tax_exclusive',
                  description: 'The price type of the invoice.\n',
                  deprecated: false,
                },
              ),
            ),
            date: t.Optional(
              t.Object(
                {
                  after: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  before: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  on: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', example: null }),
                  ),
                },
                {
                  example: '1394532759',
                  description: 'The document date displayed on the invoice PDF.\n',
                  deprecated: false,
                },
              ),
            ),
            paid_at: t.Optional(
              t.Object(
                {
                  after: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  before: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  on: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', example: null }),
                  ),
                },
                {
                  example: '1394532759',
                  description: 'Timestamp indicating the date \\& time this invoice got paid.\n',
                  deprecated: false,
                },
              ),
            ),
            total: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  is_not: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  lt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  lte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  gt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  gte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[-?\\d+,-?\\d+\\]$', example: null }),
                  ),
                },
                {
                  example: '1000',
                  description:
                    'Invoiced amount displayed in cents; that is, a decimal point is not present between the whole number and the decimal part. For example, $499.99 is displayed as 49999, and so on.\n',
                  deprecated: false,
                },
              ),
            ),
            amount_paid: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  is_not: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  lt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  lte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  gt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  gte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[-?\\d+,-?\\d+\\]$', example: null }),
                  ),
                },
                {
                  example: '800',
                  description:
                    'Payments collected successfully for the invoice. This is the sum of [linked_payments[]](/docs/api/invoices/invoice-object#linked_payments)`.txn_amount`\nfor all `linked_payments[]`\nthat have `txn_status`\nas `success`.\n',
                  deprecated: false,
                },
              ),
            ),
            amount_adjusted: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  is_not: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  lt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  lte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  gt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  gte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[-?\\d+,-?\\d+\\]$', example: null }),
                  ),
                },
                {
                  example: '100',
                  description: 'Total adjustments made against this invoice.\n',
                  deprecated: false,
                },
              ),
            ),
            credits_applied: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  is_not: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  lt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  lte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  gt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  gte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[-?\\d+,-?\\d+\\]$', example: null }),
                  ),
                },
                {
                  example: '100',
                  description: 'Total credits applied against this invoice.\n',
                  deprecated: false,
                },
              ),
            ),
            amount_due: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  is_not: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  lt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  lte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  gt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  gte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[-?\\d+,-?\\d+\\]$', example: null }),
                  ),
                },
                {
                  example: '200',
                  description:
                    'The unpaid amount that is due on the invoice. This is calculated as: [total](/docs/api/invoices/invoice-object#total)\n\n* [amount_paid](/docs/api/invoices/invoice-object#amount_paid)\n* sum of [applied_credits](/docs/api/invoices/invoice-object#applied_credits)`.applied_amount`\n* sum of [adjustment_credit_notes](/docs/api/invoices/invoice-object#adjustment_credit_notes)`.cn_total`\n* sum of [linked_taxes_withheld](/docs/api/invoices/invoice-object#linked_taxes_withheld)`.amount`.\n',
                  deprecated: false,
                },
              ),
            ),
            dunning_status: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['in_progress', 'exhausted', 'stopped', 'success'], {
                      example: null,
                      description:
                        '* `in_progress` - Dunning is still in progress.\n* `exhausted` - Maximum number of attempts have been made.\n* `stopped` - Dunning has stopped for this invoice.\n* `success` - Payment successfully collected during dunning process.',
                      default: undefined,
                    }),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(['in_progress', 'exhausted', 'stopped', 'success'], {
                      example: null,
                      description:
                        '* `in_progress` - Dunning is still in progress.\n* `exhausted` - Maximum number of attempts have been made.\n* `stopped` - Dunning has stopped for this invoice.\n* `success` - Payment successfully collected during dunning process.',
                      default: undefined,
                    }),
                  ),
                  in: t.Optional(
                    t.UnionEnum(['in_progress', 'exhausted', 'stopped', 'success'], {
                      example: null,
                      description:
                        '* `in_progress` - Dunning is still in progress.\n* `exhausted` - Maximum number of attempts have been made.\n* `stopped` - Dunning has stopped for this invoice.\n* `success` - Payment successfully collected during dunning process.',
                      default: undefined,
                    }),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(['in_progress', 'exhausted', 'stopped', 'success'], {
                      example: null,
                      description:
                        '* `in_progress` - Dunning is still in progress.\n* `exhausted` - Maximum number of attempts have been made.\n* `stopped` - Dunning has stopped for this invoice.\n* `success` - Payment successfully collected during dunning process.',
                      default: undefined,
                    }),
                  ),
                  is_present: t.Optional(
                    t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
                  ),
                },
                {
                  example: 'in_progress',
                  description: 'Current dunning status of the invoice.\n',
                  deprecated: false,
                },
              ),
            ),
            updated_at: t.Optional(
              t.Object(
                {
                  after: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  before: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  on: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', example: null }),
                  ),
                },
                {
                  example: '1243545465',
                  description:
                    'To filter based on `updated_at`.\nThis attribute will be present only if the resource has been updated after 2016-09-28. It is advisable when using this filter, to pass the `sort_by`\ninput parameter as `updated_at`\nfor a faster response.\n',
                  deprecated: false,
                },
              ),
            ),
            channel: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['web', 'app_store', 'play_store'], {
                      example: null,
                      description:
                        '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                      default: undefined,
                    }),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(['web', 'app_store', 'play_store'], {
                      example: null,
                      description:
                        '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                      default: undefined,
                    }),
                  ),
                  in: t.Optional(
                    t.UnionEnum(['web', 'app_store', 'play_store'], {
                      example: null,
                      description:
                        '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                      default: undefined,
                    }),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(['web', 'app_store', 'play_store'], {
                      example: null,
                      description:
                        '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                      default: undefined,
                    }),
                  ),
                },
                {
                  example: 'APP STORE',
                  description:
                    'The subscription channel this object originated from and is maintained in.\n',
                  deprecated: false,
                },
              ),
            ),
          },
          { example: null, description: 'Parameters for invoice\n', deprecated: false },
        ),
      ),
      subscription: t.Optional(
        t.Object(
          {
            id: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                  not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                },
                {
                  example: '8gsnbYfsMLds',
                  description:
                    'A unique and immutable identifier for the subscription. If not provided, it is autogenerated.\n',
                  deprecated: false,
                },
              ),
            ),
            customer_id: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                  not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                },
                {
                  example: '8gsnbYfsMLds',
                  description:
                    'Identifier of the customer with whom this subscription is associated.\n',
                  deprecated: false,
                },
              ),
            ),
            status: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(
                      [
                        'future',
                        'in_trial',
                        'active',
                        'non_renewing',
                        'paused',
                        'cancelled',
                        'transferred',
                      ],
                      {
                        example: null,
                        description:
                          '* `future` - The subscription is scheduled to start at a future date.\n* `in_trial` - The subscription is in trial.\n* `active` - The subscription is active and will be charged for automatically based on the items in it.\n* `non_renewing` - The subscription will be canceled at the end of the current term.\n* `paused` - The subscription is [paused](https://www.chargebee.com/docs/2.0/pause-subscription.html). The subscription will not renew while in this state.\n* `cancelled` - The subscription has been canceled and is no longer in service.\n* `transferred` - The subscription has been transferred to another business entity within the organization.\n',
                        default: undefined,
                      },
                    ),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(
                      [
                        'future',
                        'in_trial',
                        'active',
                        'non_renewing',
                        'paused',
                        'cancelled',
                        'transferred',
                      ],
                      {
                        example: null,
                        description:
                          '* `future` - The subscription is scheduled to start at a future date.\n* `in_trial` - The subscription is in trial.\n* `active` - The subscription is active and will be charged for automatically based on the items in it.\n* `non_renewing` - The subscription will be canceled at the end of the current term.\n* `paused` - The subscription is [paused](https://www.chargebee.com/docs/2.0/pause-subscription.html). The subscription will not renew while in this state.\n* `cancelled` - The subscription has been canceled and is no longer in service.\n* `transferred` - The subscription has been transferred to another business entity within the organization.\n',
                        default: undefined,
                      },
                    ),
                  ),
                  in: t.Optional(
                    t.UnionEnum(
                      [
                        'future',
                        'in_trial',
                        'active',
                        'non_renewing',
                        'paused',
                        'cancelled',
                        'transferred',
                      ],
                      {
                        example: null,
                        description:
                          '* `future` - The subscription is scheduled to start at a future date.\n* `in_trial` - The subscription is in trial.\n* `active` - The subscription is active and will be charged for automatically based on the items in it.\n* `non_renewing` - The subscription will be canceled at the end of the current term.\n* `paused` - The subscription is [paused](https://www.chargebee.com/docs/2.0/pause-subscription.html). The subscription will not renew while in this state.\n* `cancelled` - The subscription has been canceled and is no longer in service.\n* `transferred` - The subscription has been transferred to another business entity within the organization.\n',
                        default: undefined,
                      },
                    ),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(
                      [
                        'future',
                        'in_trial',
                        'active',
                        'non_renewing',
                        'paused',
                        'cancelled',
                        'transferred',
                      ],
                      {
                        example: null,
                        description:
                          '* `future` - The subscription is scheduled to start at a future date.\n* `in_trial` - The subscription is in trial.\n* `active` - The subscription is active and will be charged for automatically based on the items in it.\n* `non_renewing` - The subscription will be canceled at the end of the current term.\n* `paused` - The subscription is [paused](https://www.chargebee.com/docs/2.0/pause-subscription.html). The subscription will not renew while in this state.\n* `cancelled` - The subscription has been canceled and is no longer in service.\n* `transferred` - The subscription has been transferred to another business entity within the organization.\n',
                        default: undefined,
                      },
                    ),
                  ),
                },
                {
                  example: 'active',
                  description: 'Current state of the subscription\n',
                  deprecated: false,
                },
              ),
            ),
            cancel_reason: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(
                      [
                        'not_paid',
                        'no_card',
                        'fraud_review_failed',
                        'non_compliant_eu_customer',
                        'tax_calculation_failed',
                        'currency_incompatible_with_gateway',
                        'non_compliant_customer',
                      ],
                      {
                        example: null,
                        description:
                          '* `not_paid` - Not Paid\n* `no_card` - No Card\n* `fraud_review_failed` - Fraud Review Failed\n* `non_compliant_eu_customer` - Non Compliant EU Customer\n* `tax_calculation_failed` - Tax Calculation Failed\n* `currency_incompatible_with_gateway` - Currency incompatible with Gateway\n* `non_compliant_customer` - Non Compliant Customer',
                        default: undefined,
                      },
                    ),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(
                      [
                        'not_paid',
                        'no_card',
                        'fraud_review_failed',
                        'non_compliant_eu_customer',
                        'tax_calculation_failed',
                        'currency_incompatible_with_gateway',
                        'non_compliant_customer',
                      ],
                      {
                        example: null,
                        description:
                          '* `not_paid` - Not Paid\n* `no_card` - No Card\n* `fraud_review_failed` - Fraud Review Failed\n* `non_compliant_eu_customer` - Non Compliant EU Customer\n* `tax_calculation_failed` - Tax Calculation Failed\n* `currency_incompatible_with_gateway` - Currency incompatible with Gateway\n* `non_compliant_customer` - Non Compliant Customer',
                        default: undefined,
                      },
                    ),
                  ),
                  in: t.Optional(
                    t.UnionEnum(
                      [
                        'not_paid',
                        'no_card',
                        'fraud_review_failed',
                        'non_compliant_eu_customer',
                        'tax_calculation_failed',
                        'currency_incompatible_with_gateway',
                        'non_compliant_customer',
                      ],
                      {
                        example: null,
                        description:
                          '* `not_paid` - Not Paid\n* `no_card` - No Card\n* `fraud_review_failed` - Fraud Review Failed\n* `non_compliant_eu_customer` - Non Compliant EU Customer\n* `tax_calculation_failed` - Tax Calculation Failed\n* `currency_incompatible_with_gateway` - Currency incompatible with Gateway\n* `non_compliant_customer` - Non Compliant Customer',
                        default: undefined,
                      },
                    ),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(
                      [
                        'not_paid',
                        'no_card',
                        'fraud_review_failed',
                        'non_compliant_eu_customer',
                        'tax_calculation_failed',
                        'currency_incompatible_with_gateway',
                        'non_compliant_customer',
                      ],
                      {
                        example: null,
                        description:
                          '* `not_paid` - Not Paid\n* `no_card` - No Card\n* `fraud_review_failed` - Fraud Review Failed\n* `non_compliant_eu_customer` - Non Compliant EU Customer\n* `tax_calculation_failed` - Tax Calculation Failed\n* `currency_incompatible_with_gateway` - Currency incompatible with Gateway\n* `non_compliant_customer` - Non Compliant Customer',
                        default: undefined,
                      },
                    ),
                  ),
                  is_present: t.Optional(
                    t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
                  ),
                },
                {
                  example: 'not_paid',
                  description:
                    'The reason for canceling the subscription. Set by Chargebee automatically.\n',
                  deprecated: false,
                },
              ),
            ),
            remaining_billing_cycles: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  is_not: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  lt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  lte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  gt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  gte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[-?\\d+,-?\\d+\\]$', example: null }),
                  ),
                  is_present: t.Optional(
                    t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
                  ),
                },
                {
                  example: '3',
                  description:
                    '* When the subscription is not on a contract term: this value is the number of billing cycles remaining after the current cycle, at the end of which, the subscription cancels.\n* When the subscription is on a [contract term](/docs/api/contract_terms): this value is the number of billing cycles remaining in the contract term after the current billing cycle.\n',
                  deprecated: false,
                },
              ),
            ),
            created_at: t.Optional(
              t.Object(
                {
                  after: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  before: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  on: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', example: null }),
                  ),
                },
                {
                  example: '1435054328',
                  description: 'The time at which the subscription was created.\n',
                  deprecated: false,
                },
              ),
            ),
            activated_at: t.Optional(
              t.Object(
                {
                  after: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  before: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  on: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', example: null }),
                  ),
                  is_present: t.Optional(
                    t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
                  ),
                },
                {
                  example: '1435054328',
                  description:
                    'Time at which the subscription `status`\nlast changed to\n`active`.\nFor example, this value is updated when an `in_trial`\nor\n`cancelled`\nsubscription activates.\n',
                  deprecated: false,
                },
              ),
            ),
            next_billing_at: t.Optional(
              t.Object(
                {
                  after: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  before: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  on: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', example: null }),
                  ),
                },
                {
                  example: '1435054328',
                  description:
                    'The date/time at which the next billing for the subscription happens. This is usually right after `current_term_end`\nunless multiple subscription terms were invoiced in advance using the `terms_to_charge`\nparameter.\n',
                  deprecated: false,
                },
              ),
            ),
            cancelled_at: t.Optional(
              t.Object(
                {
                  after: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  before: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  on: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', example: null }),
                  ),
                },
                {
                  example: '1435054328',
                  description:
                    'Time at which subscription was cancelled or is set to be cancelled.\n',
                  deprecated: false,
                },
              ),
            ),
            has_scheduled_changes: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
                  ),
                },
                {
                  example: 'true',
                  description:
                    'If `true`\n, there are subscription changes scheduled on next renewal.\n',
                  deprecated: false,
                },
              ),
            ),
            updated_at: t.Optional(
              t.Object(
                {
                  after: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  before: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  on: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', example: null }),
                  ),
                },
                {
                  example: '1243545465',
                  description:
                    'To filter based on `updated_at`.\nThis attribute will be present only if the resource has been updated after 2016-09-28. It is advisable when using this filter, to pass the `sort_by`\ninput parameter as `updated_at`\nfor a faster response.\n',
                  deprecated: false,
                },
              ),
            ),
            offline_payment_method: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(
                      [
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
                      ],
                      {
                        example: null,
                        description:
                          '* `no_preference` - No Preference\n* `cash` - Cash\n* `check` - Check\n* `bank_transfer` - Bank Transfer\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `boleto` - Boleto\n* `us_automated_bank_transfer` - US Automated Bank Transfer\n* `eu_automated_bank_transfer` - EU Automated Bank Transfer\n* `uk_automated_bank_transfer` - UK Automated Bank Transfer\n* `jp_automated_bank_transfer` - JP Automated Bank Transfer\n* `mx_automated_bank_transfer` - MX Automated Bank Transfer\n* `custom` - Custom',
                        default: undefined,
                      },
                    ),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(
                      [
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
                      ],
                      {
                        example: null,
                        description:
                          '* `no_preference` - No Preference\n* `cash` - Cash\n* `check` - Check\n* `bank_transfer` - Bank Transfer\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `boleto` - Boleto\n* `us_automated_bank_transfer` - US Automated Bank Transfer\n* `eu_automated_bank_transfer` - EU Automated Bank Transfer\n* `uk_automated_bank_transfer` - UK Automated Bank Transfer\n* `jp_automated_bank_transfer` - JP Automated Bank Transfer\n* `mx_automated_bank_transfer` - MX Automated Bank Transfer\n* `custom` - Custom',
                        default: undefined,
                      },
                    ),
                  ),
                  in: t.Optional(
                    t.UnionEnum(
                      [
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
                      ],
                      {
                        example: null,
                        description:
                          '* `no_preference` - No Preference\n* `cash` - Cash\n* `check` - Check\n* `bank_transfer` - Bank Transfer\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `boleto` - Boleto\n* `us_automated_bank_transfer` - US Automated Bank Transfer\n* `eu_automated_bank_transfer` - EU Automated Bank Transfer\n* `uk_automated_bank_transfer` - UK Automated Bank Transfer\n* `jp_automated_bank_transfer` - JP Automated Bank Transfer\n* `mx_automated_bank_transfer` - MX Automated Bank Transfer\n* `custom` - Custom',
                        default: undefined,
                      },
                    ),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(
                      [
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
                      ],
                      {
                        example: null,
                        description:
                          '* `no_preference` - No Preference\n* `cash` - Cash\n* `check` - Check\n* `bank_transfer` - Bank Transfer\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `boleto` - Boleto\n* `us_automated_bank_transfer` - US Automated Bank Transfer\n* `eu_automated_bank_transfer` - EU Automated Bank Transfer\n* `uk_automated_bank_transfer` - UK Automated Bank Transfer\n* `jp_automated_bank_transfer` - JP Automated Bank Transfer\n* `mx_automated_bank_transfer` - MX Automated Bank Transfer\n* `custom` - Custom',
                        default: undefined,
                      },
                    ),
                  ),
                },
                {
                  example: 'cash',
                  description: 'The preferred offline payment method for the subscription.\n',
                  deprecated: false,
                },
              ),
            ),
            auto_close_invoices: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
                  ),
                },
                {
                  example: 'true',
                  description:
                    'Set to `false`\nto override for this subscription, the [site-level setting](https://www.chargebee.com/docs/billing/2.0/usage-based-billing/metered_billing#configuring-metered-billing)\nfor auto-closing invoices. Only applicable when auto-closing invoices has been enabled for the site. This attribute has a higher precedence than the same attribute at the [customer level](/docs/api/customers/customer-object#auto_close_invoices)\n.\n',
                  deprecated: false,
                },
              ),
            ),
            channel: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['web', 'app_store', 'play_store'], {
                      example: null,
                      description:
                        '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                      default: undefined,
                    }),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(['web', 'app_store', 'play_store'], {
                      example: null,
                      description:
                        '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                      default: undefined,
                    }),
                  ),
                  in: t.Optional(
                    t.UnionEnum(['web', 'app_store', 'play_store'], {
                      example: null,
                      description:
                        '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                      default: undefined,
                    }),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(['web', 'app_store', 'play_store'], {
                      example: null,
                      description:
                        '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                      default: undefined,
                    }),
                  ),
                },
                {
                  example: 'APP STORE',
                  description:
                    'The subscription channel this object originated from and is maintained in.\n',
                  deprecated: false,
                },
              ),
            ),
          },
          { example: null, description: 'Parameters for subscription\n', deprecated: false },
        ),
      ),
      customer: t.Optional(
        t.Object(
          {
            id: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                  not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                },
                {
                  example: '9bsvnHgsvmsI',
                  description: 'Identifier of the customer.\n',
                  deprecated: false,
                },
              ),
            ),
            first_name: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  is_present: t.Optional(
                    t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
                  ),
                },
                { example: 'John', description: 'First name of the customer\n', deprecated: false },
              ),
            ),
            last_name: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  is_present: t.Optional(
                    t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
                  ),
                },
                { example: 'Clint', description: 'Last name of the customer\n', deprecated: false },
              ),
            ),
            email: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  is_present: t.Optional(
                    t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
                  ),
                },
                {
                  example: 'john@test.com',
                  description:
                    'Email of the customer. Configured email notifications will be sent to this email.\n',
                  deprecated: false,
                },
              ),
            ),
            company: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  is_present: t.Optional(
                    t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
                  ),
                },
                {
                  example: 'Globex Corp',
                  description: 'Company name of the customer.\n',
                  deprecated: false,
                },
              ),
            ),
            phone: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  is_present: t.Optional(
                    t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
                  ),
                },
                {
                  example: '(541) 754-3010',
                  description: 'Phone number of the customer\n',
                  deprecated: false,
                },
              ),
            ),
            auto_collection: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['on', 'off'], {
                      example: null,
                      description:
                        "* `on` - Whenever an invoice is created, an automatic attempt to charge the customer's payment method is made.\n* `off` - Automatic collection of charges will not be made. All payments must be recorded offline.",
                      default: undefined,
                    }),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(['on', 'off'], {
                      example: null,
                      description:
                        "* `on` - Whenever an invoice is created, an automatic attempt to charge the customer's payment method is made.\n* `off` - Automatic collection of charges will not be made. All payments must be recorded offline.",
                      default: undefined,
                    }),
                  ),
                  in: t.Optional(
                    t.UnionEnum(['on', 'off'], {
                      example: null,
                      description:
                        "* `on` - Whenever an invoice is created, an automatic attempt to charge the customer's payment method is made.\n* `off` - Automatic collection of charges will not be made. All payments must be recorded offline.",
                      default: undefined,
                    }),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(['on', 'off'], {
                      example: null,
                      description:
                        "* `on` - Whenever an invoice is created, an automatic attempt to charge the customer's payment method is made.\n* `off` - Automatic collection of charges will not be made. All payments must be recorded offline.",
                      default: undefined,
                    }),
                  ),
                },
                {
                  example: 'on',
                  description:
                    'Whether payments needs to be collected automatically for this customer\n',
                  deprecated: false,
                },
              ),
            ),
            taxability: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['taxable', 'exempt', 'zero_rated'], {
                      example: null,
                      description:
                        "* `taxable` - Computes tax for the customer based on the [site configuration](https://www.chargebee.com/docs/tax.html). In some cases, depending on the region, shipping_address is needed. If not provided, then billing_address is used to compute tax. If that's not available either, the tax is taken as zero.\n* `exempt` -\n  * Customer is exempted from tax. When using Chargebee's native [Taxes](https://www.chargebee.com/docs/tax.html) feature or when using the [TaxJar integration](https://www.chargebee.com/docs/taxjar.html), no other action is needed.\n  * However, when using our [Avalara integration](https://www.chargebee.com/docs/avalara.html), optionally, specify `entity_code` or `exempt_number` attributes if you use Chargebee's [AvaTax for Sales](https://www.chargebee.com/docs/avalara.html#configuring-tax-exemption) or specify `exemption_details` attribute if you use [Chargebee's AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html) integration. Tax may still be applied by Avalara for certain values of `entity_code`/`exempt_number`/`exemption_details` based on the state/region/province of the taxable address.\n* `zero_rated` - With [Chargebee Taxes](https://www.chargebee.com/docs/tax.html), otherwise taxable line items for the customer are taxed at 0%. These line items have `is_taxed` set to `true`, the tax rate and tax amount set to `0`, and `tax_exempt_reason` set to `zero_rated`. Unlike `exempt`, this option follows the taxable tax path at a zero rate.\n",
                      default: undefined,
                    }),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(['taxable', 'exempt', 'zero_rated'], {
                      example: null,
                      description:
                        "* `taxable` - Computes tax for the customer based on the [site configuration](https://www.chargebee.com/docs/tax.html). In some cases, depending on the region, shipping_address is needed. If not provided, then billing_address is used to compute tax. If that's not available either, the tax is taken as zero.\n* `exempt` -\n  * Customer is exempted from tax. When using Chargebee's native [Taxes](https://www.chargebee.com/docs/tax.html) feature or when using the [TaxJar integration](https://www.chargebee.com/docs/taxjar.html), no other action is needed.\n  * However, when using our [Avalara integration](https://www.chargebee.com/docs/avalara.html), optionally, specify `entity_code` or `exempt_number` attributes if you use Chargebee's [AvaTax for Sales](https://www.chargebee.com/docs/avalara.html#configuring-tax-exemption) or specify `exemption_details` attribute if you use [Chargebee's AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html) integration. Tax may still be applied by Avalara for certain values of `entity_code`/`exempt_number`/`exemption_details` based on the state/region/province of the taxable address.\n* `zero_rated` - With [Chargebee Taxes](https://www.chargebee.com/docs/tax.html), otherwise taxable line items for the customer are taxed at 0%. These line items have `is_taxed` set to `true`, the tax rate and tax amount set to `0`, and `tax_exempt_reason` set to `zero_rated`. Unlike `exempt`, this option follows the taxable tax path at a zero rate.\n",
                      default: undefined,
                    }),
                  ),
                  in: t.Optional(
                    t.UnionEnum(['taxable', 'exempt', 'zero_rated'], {
                      example: null,
                      description:
                        "* `taxable` - Computes tax for the customer based on the [site configuration](https://www.chargebee.com/docs/tax.html). In some cases, depending on the region, shipping_address is needed. If not provided, then billing_address is used to compute tax. If that's not available either, the tax is taken as zero.\n* `exempt` -\n  * Customer is exempted from tax. When using Chargebee's native [Taxes](https://www.chargebee.com/docs/tax.html) feature or when using the [TaxJar integration](https://www.chargebee.com/docs/taxjar.html), no other action is needed.\n  * However, when using our [Avalara integration](https://www.chargebee.com/docs/avalara.html), optionally, specify `entity_code` or `exempt_number` attributes if you use Chargebee's [AvaTax for Sales](https://www.chargebee.com/docs/avalara.html#configuring-tax-exemption) or specify `exemption_details` attribute if you use [Chargebee's AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html) integration. Tax may still be applied by Avalara for certain values of `entity_code`/`exempt_number`/`exemption_details` based on the state/region/province of the taxable address.\n* `zero_rated` - With [Chargebee Taxes](https://www.chargebee.com/docs/tax.html), otherwise taxable line items for the customer are taxed at 0%. These line items have `is_taxed` set to `true`, the tax rate and tax amount set to `0`, and `tax_exempt_reason` set to `zero_rated`. Unlike `exempt`, this option follows the taxable tax path at a zero rate.\n",
                      default: undefined,
                    }),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(['taxable', 'exempt', 'zero_rated'], {
                      example: null,
                      description:
                        "* `taxable` - Computes tax for the customer based on the [site configuration](https://www.chargebee.com/docs/tax.html). In some cases, depending on the region, shipping_address is needed. If not provided, then billing_address is used to compute tax. If that's not available either, the tax is taken as zero.\n* `exempt` -\n  * Customer is exempted from tax. When using Chargebee's native [Taxes](https://www.chargebee.com/docs/tax.html) feature or when using the [TaxJar integration](https://www.chargebee.com/docs/taxjar.html), no other action is needed.\n  * However, when using our [Avalara integration](https://www.chargebee.com/docs/avalara.html), optionally, specify `entity_code` or `exempt_number` attributes if you use Chargebee's [AvaTax for Sales](https://www.chargebee.com/docs/avalara.html#configuring-tax-exemption) or specify `exemption_details` attribute if you use [Chargebee's AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html) integration. Tax may still be applied by Avalara for certain values of `entity_code`/`exempt_number`/`exemption_details` based on the state/region/province of the taxable address.\n* `zero_rated` - With [Chargebee Taxes](https://www.chargebee.com/docs/tax.html), otherwise taxable line items for the customer are taxed at 0%. These line items have `is_taxed` set to `true`, the tax rate and tax amount set to `0`, and `tax_exempt_reason` set to `zero_rated`. Unlike `exempt`, this option follows the taxable tax path at a zero rate.\n",
                      default: undefined,
                    }),
                  ),
                },
                {
                  example: 'taxable',
                  description:
                    'Specifies if the customer is liable for tax. Possible values are : taxable, exempt, zero_rated.\n',
                  deprecated: false,
                },
              ),
            ),
            created_at: t.Optional(
              t.Object(
                {
                  after: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  before: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  on: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', example: null }),
                  ),
                },
                {
                  example: '1435054328',
                  description: 'Timestamp indicating when this customer resource is created.\n',
                  deprecated: false,
                },
              ),
            ),
            updated_at: t.Optional(
              t.Object(
                {
                  after: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  before: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  on: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', example: null }),
                  ),
                },
                {
                  example: '1243545465',
                  description:
                    'To filter based on `updated_at`.\nThis attribute will be present only if the resource has been updated after 2016-09-28. It is advisable when using this filter, to pass the `sort_by`\ninput parameter as `updated_at`\nfor a faster response.\n',
                  deprecated: false,
                },
              ),
            ),
            offline_payment_method: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(
                      [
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
                      ],
                      {
                        example: null,
                        description:
                          '* `no_preference` - No Preference\n* `cash` - Cash\n* `check` - Check\n* `bank_transfer` - Bank Transfer\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `boleto` - Boleto\n* `us_automated_bank_transfer` - US Automated Bank Transfer\n* `eu_automated_bank_transfer` - EU Automated Bank Transfer\n* `uk_automated_bank_transfer` - UK Automated Bank Transfer\n* `jp_automated_bank_transfer` - JP Automated Bank Transfer\n* `mx_automated_bank_transfer` - MX Automated Bank Transfer\n* `custom` - Custom',
                        default: undefined,
                      },
                    ),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(
                      [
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
                      ],
                      {
                        example: null,
                        description:
                          '* `no_preference` - No Preference\n* `cash` - Cash\n* `check` - Check\n* `bank_transfer` - Bank Transfer\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `boleto` - Boleto\n* `us_automated_bank_transfer` - US Automated Bank Transfer\n* `eu_automated_bank_transfer` - EU Automated Bank Transfer\n* `uk_automated_bank_transfer` - UK Automated Bank Transfer\n* `jp_automated_bank_transfer` - JP Automated Bank Transfer\n* `mx_automated_bank_transfer` - MX Automated Bank Transfer\n* `custom` - Custom',
                        default: undefined,
                      },
                    ),
                  ),
                  in: t.Optional(
                    t.UnionEnum(
                      [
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
                      ],
                      {
                        example: null,
                        description:
                          '* `no_preference` - No Preference\n* `cash` - Cash\n* `check` - Check\n* `bank_transfer` - Bank Transfer\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `boleto` - Boleto\n* `us_automated_bank_transfer` - US Automated Bank Transfer\n* `eu_automated_bank_transfer` - EU Automated Bank Transfer\n* `uk_automated_bank_transfer` - UK Automated Bank Transfer\n* `jp_automated_bank_transfer` - JP Automated Bank Transfer\n* `mx_automated_bank_transfer` - MX Automated Bank Transfer\n* `custom` - Custom',
                        default: undefined,
                      },
                    ),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(
                      [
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
                      ],
                      {
                        example: null,
                        description:
                          '* `no_preference` - No Preference\n* `cash` - Cash\n* `check` - Check\n* `bank_transfer` - Bank Transfer\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `boleto` - Boleto\n* `us_automated_bank_transfer` - US Automated Bank Transfer\n* `eu_automated_bank_transfer` - EU Automated Bank Transfer\n* `uk_automated_bank_transfer` - UK Automated Bank Transfer\n* `jp_automated_bank_transfer` - JP Automated Bank Transfer\n* `mx_automated_bank_transfer` - MX Automated Bank Transfer\n* `custom` - Custom',
                        default: undefined,
                      },
                    ),
                  ),
                },
                {
                  example: 'cash',
                  description: 'The preferred offline payment method for the customer.\n',
                  deprecated: false,
                },
              ),
            ),
            auto_close_invoices: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
                  ),
                },
                {
                  example: 'true',
                  description:
                    'Override for this customer, the [site-level setting](https://www.chargebee.com/docs/billing/2.0/usage-based-billing/metered_billing#configuring-metered-billing)\nfor auto-closing invoices. Only applicable when auto-closing invoices has been enabled for the site. This attribute is also available at the [subscription level](/docs/api/subscriptions/subscription-object#auto_close_invoices)\nwhich takes precedence.\n',
                  deprecated: false,
                },
              ),
            ),
            channel: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['web', 'app_store', 'play_store'], {
                      example: null,
                      description:
                        '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                      default: undefined,
                    }),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(['web', 'app_store', 'play_store'], {
                      example: null,
                      description:
                        '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                      default: undefined,
                    }),
                  ),
                  in: t.Optional(
                    t.UnionEnum(['web', 'app_store', 'play_store'], {
                      example: null,
                      description:
                        '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                      default: undefined,
                    }),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(['web', 'app_store', 'play_store'], {
                      example: null,
                      description:
                        '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                      default: undefined,
                    }),
                  ),
                },
                {
                  example: 'APP STORE',
                  description:
                    'The subscription channel this object originated from and is maintained in.\n',
                  deprecated: false,
                },
              ),
            ),
          },
          { example: null, description: 'Parameters for customer\n', deprecated: false },
        ),
      ),
      relationship: t.Optional(
        t.Object(
          {
            parent_id: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                },
                {
                  example: 'future_billing',
                  description: 'Immediate parent with whom we will link our new customer(child)\n',
                  deprecated: false,
                },
              ),
            ),
            payment_owner_id: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                },
                {
                  example: 'active1',
                  description: 'Parent who is going to pay\n',
                  deprecated: false,
                },
              ),
            ),
            invoice_owner_id: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                },
                {
                  example: 'future_billing',
                  description: 'Parent who is going to handle invoices\n',
                  deprecated: false,
                },
              ),
            ),
          },
          { example: null, description: 'Parameters for relationship\n', deprecated: false },
        ),
      ),
    },
    { example: null },
  ),
  export_revenue_recognition_reportsResponse200: t.Object(
    { export: ExportSchema },
    { example: null },
  ),
  export_credit_notesHeaders: t.Object({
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
  export_credit_notesBody: t.Object(
    {
      credit_note: t.Optional(
        t.Object(
          {
            id: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                  not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                },
                { example: 'CN_123', description: 'Credit-note id.\n', deprecated: false },
              ),
            ),
            customer_id: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                  not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                },
                {
                  example: '4gmiXbsjdm',
                  description: 'The identifier of the customer this Credit Note belongs to.\n',
                  deprecated: false,
                },
              ),
            ),
            subscription_id: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  is_present: t.Optional(
                    t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
                  ),
                  in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                  not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                },
                {
                  example: '4gmiXbsjdm',
                  description:
                    'To filter based on subscription_id.\nNOTE: Not to be used if *consolidated invoicing*\nfeature is enabled.\n',
                  deprecated: false,
                },
              ),
            ),
            reference_invoice_id: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  is_present: t.Optional(
                    t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
                  ),
                  in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                  not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                },
                {
                  example: 'INVOICE_876',
                  description:
                    'The identifier of the invoice against which this Credit Note is issued\n',
                  deprecated: false,
                },
              ),
            ),
            type: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['adjustment', 'refundable', 'store'], {
                      example: null,
                      description:
                        '* `adjustment` - Adjustment Credit Note\n* `refundable` - Refundable Credit Note\n* `store` - Store Credit Note',
                      default: undefined,
                    }),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(['adjustment', 'refundable', 'store'], {
                      example: null,
                      description:
                        '* `adjustment` - Adjustment Credit Note\n* `refundable` - Refundable Credit Note\n* `store` - Store Credit Note',
                      default: undefined,
                    }),
                  ),
                  in: t.Optional(
                    t.UnionEnum(['adjustment', 'refundable', 'store'], {
                      example: null,
                      description:
                        '* `adjustment` - Adjustment Credit Note\n* `refundable` - Refundable Credit Note\n* `store` - Store Credit Note',
                      default: undefined,
                    }),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(['adjustment', 'refundable', 'store'], {
                      example: null,
                      description:
                        '* `adjustment` - Adjustment Credit Note\n* `refundable` - Refundable Credit Note\n* `store` - Store Credit Note',
                      default: undefined,
                    }),
                  ),
                },
                {
                  example: 'adjustment',
                  description:
                    'The credit note type. [Learn more](/docs/api/credit_notes/credit-note-object)\nabout credit note types.\n',
                  deprecated: false,
                },
              ),
            ),
            reason_code: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(
                      [
                        'write_off',
                        'subscription_change',
                        'subscription_cancellation',
                        'subscription_pause',
                        'chargeback',
                        'product_unsatisfactory',
                        'service_unsatisfactory',
                        'order_change',
                        'order_cancellation',
                        'waiver',
                        'other',
                        'fraudulent',
                      ],
                      {
                        example: null,
                        description:
                          '* `write_off` - This reason will be set automatically for the Credit Notes created during invoice [Write Off](https://www.chargebee.com/docs/invoice-operations.html#write-off) operation.\n* `subscription_change` - This reason will be set automatically for Credit Notes created during Change Subscription operation when [proration](https://www.chargebee.com/docs/proration.html) is enabled\n* `subscription_cancellation` - This reason will be set automatically for Credit Notes created during cancel subscription operation\n* `subscription_pause` - This reason will be automatically set to credit notes created during pause/resume subscription operation.\n* `chargeback` - Can be set when you are recording your customer Chargebacks\n* `product_unsatisfactory` - Product Unsatisfactory\n* `service_unsatisfactory` - Service Unsatisfactory\n* `order_change` - Order Change\n* `order_cancellation` - Order Cancellation\n* `waiver` - Waiver\n* `other` - Can be set when none of the above reason codes are applicable\n* `fraudulent` - FRAUDULENT\n',
                        default: undefined,
                      },
                    ),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(
                      [
                        'write_off',
                        'subscription_change',
                        'subscription_cancellation',
                        'subscription_pause',
                        'chargeback',
                        'product_unsatisfactory',
                        'service_unsatisfactory',
                        'order_change',
                        'order_cancellation',
                        'waiver',
                        'other',
                        'fraudulent',
                      ],
                      {
                        example: null,
                        description:
                          '* `write_off` - This reason will be set automatically for the Credit Notes created during invoice [Write Off](https://www.chargebee.com/docs/invoice-operations.html#write-off) operation.\n* `subscription_change` - This reason will be set automatically for Credit Notes created during Change Subscription operation when [proration](https://www.chargebee.com/docs/proration.html) is enabled\n* `subscription_cancellation` - This reason will be set automatically for Credit Notes created during cancel subscription operation\n* `subscription_pause` - This reason will be automatically set to credit notes created during pause/resume subscription operation.\n* `chargeback` - Can be set when you are recording your customer Chargebacks\n* `product_unsatisfactory` - Product Unsatisfactory\n* `service_unsatisfactory` - Service Unsatisfactory\n* `order_change` - Order Change\n* `order_cancellation` - Order Cancellation\n* `waiver` - Waiver\n* `other` - Can be set when none of the above reason codes are applicable\n* `fraudulent` - FRAUDULENT\n',
                        default: undefined,
                      },
                    ),
                  ),
                  in: t.Optional(
                    t.UnionEnum(
                      [
                        'write_off',
                        'subscription_change',
                        'subscription_cancellation',
                        'subscription_pause',
                        'chargeback',
                        'product_unsatisfactory',
                        'service_unsatisfactory',
                        'order_change',
                        'order_cancellation',
                        'waiver',
                        'other',
                        'fraudulent',
                      ],
                      {
                        example: null,
                        description:
                          '* `write_off` - This reason will be set automatically for the Credit Notes created during invoice [Write Off](https://www.chargebee.com/docs/invoice-operations.html#write-off) operation.\n* `subscription_change` - This reason will be set automatically for Credit Notes created during Change Subscription operation when [proration](https://www.chargebee.com/docs/proration.html) is enabled\n* `subscription_cancellation` - This reason will be set automatically for Credit Notes created during cancel subscription operation\n* `subscription_pause` - This reason will be automatically set to credit notes created during pause/resume subscription operation.\n* `chargeback` - Can be set when you are recording your customer Chargebacks\n* `product_unsatisfactory` - Product Unsatisfactory\n* `service_unsatisfactory` - Service Unsatisfactory\n* `order_change` - Order Change\n* `order_cancellation` - Order Cancellation\n* `waiver` - Waiver\n* `other` - Can be set when none of the above reason codes are applicable\n* `fraudulent` - FRAUDULENT\n',
                        default: undefined,
                      },
                    ),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(
                      [
                        'write_off',
                        'subscription_change',
                        'subscription_cancellation',
                        'subscription_pause',
                        'chargeback',
                        'product_unsatisfactory',
                        'service_unsatisfactory',
                        'order_change',
                        'order_cancellation',
                        'waiver',
                        'other',
                        'fraudulent',
                      ],
                      {
                        example: null,
                        description:
                          '* `write_off` - This reason will be set automatically for the Credit Notes created during invoice [Write Off](https://www.chargebee.com/docs/invoice-operations.html#write-off) operation.\n* `subscription_change` - This reason will be set automatically for Credit Notes created during Change Subscription operation when [proration](https://www.chargebee.com/docs/proration.html) is enabled\n* `subscription_cancellation` - This reason will be set automatically for Credit Notes created during cancel subscription operation\n* `subscription_pause` - This reason will be automatically set to credit notes created during pause/resume subscription operation.\n* `chargeback` - Can be set when you are recording your customer Chargebacks\n* `product_unsatisfactory` - Product Unsatisfactory\n* `service_unsatisfactory` - Service Unsatisfactory\n* `order_change` - Order Change\n* `order_cancellation` - Order Cancellation\n* `waiver` - Waiver\n* `other` - Can be set when none of the above reason codes are applicable\n* `fraudulent` - FRAUDULENT\n',
                        default: undefined,
                      },
                    ),
                  ),
                },
                {
                  example: 'waiver',
                  description:
                    'The reason for issuing this Credit Note. The following reason codes are supported now\\[Deprecated; use the [create_reason_code](/docs/api/credit_notes/credit_note-object#create_reason_code)\nparameter instead\\]\n',
                  deprecated: false,
                },
              ),
            ),
            create_reason_code: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                  not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                },
                {
                  example: 'Other',
                  description:
                    'Reason code for creating the credit note. Must be one from a list of reason codes set in the Chargebee app in **Settings \\> Configure Chargebee \\> Reason Codes \\> Credit Notes \\> Create Credit Note**.\nMust be passed if set as mandatory in the app. The codes are case-sensitive\n',
                  deprecated: false,
                },
              ),
            ),
            status: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['adjusted', 'refunded', 'refund_due', 'voided'], {
                      example: null,
                      description:
                        '* `adjusted` - When the Credit Note has been adjusted against an invoice.\n* `refunded` - When the entire credits (Credit Note amount) have been used (i.e either allocated to invoices or refunded).\n* `refund_due` - When the credits are yet to be used, or have been partially used.\n* `voided` - When the Credit Note has been cancelled.',
                      default: undefined,
                    }),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(['adjusted', 'refunded', 'refund_due', 'voided'], {
                      example: null,
                      description:
                        '* `adjusted` - When the Credit Note has been adjusted against an invoice.\n* `refunded` - When the entire credits (Credit Note amount) have been used (i.e either allocated to invoices or refunded).\n* `refund_due` - When the credits are yet to be used, or have been partially used.\n* `voided` - When the Credit Note has been cancelled.',
                      default: undefined,
                    }),
                  ),
                  in: t.Optional(
                    t.UnionEnum(['adjusted', 'refunded', 'refund_due', 'voided'], {
                      example: null,
                      description:
                        '* `adjusted` - When the Credit Note has been adjusted against an invoice.\n* `refunded` - When the entire credits (Credit Note amount) have been used (i.e either allocated to invoices or refunded).\n* `refund_due` - When the credits are yet to be used, or have been partially used.\n* `voided` - When the Credit Note has been cancelled.',
                      default: undefined,
                    }),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(['adjusted', 'refunded', 'refund_due', 'voided'], {
                      example: null,
                      description:
                        '* `adjusted` - When the Credit Note has been adjusted against an invoice.\n* `refunded` - When the entire credits (Credit Note amount) have been used (i.e either allocated to invoices or refunded).\n* `refund_due` - When the credits are yet to be used, or have been partially used.\n* `voided` - When the Credit Note has been cancelled.',
                      default: undefined,
                    }),
                  ),
                },
                {
                  example: 'adjusted',
                  description: 'The credit note status.\n',
                  deprecated: false,
                },
              ),
            ),
            date: t.Optional(
              t.Object(
                {
                  after: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  before: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  on: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', example: null }),
                  ),
                },
                {
                  example: '1435054328',
                  description: 'The date the Credit Note is issued.\n',
                  deprecated: false,
                },
              ),
            ),
            total: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  is_not: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  lt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  lte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  gt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  gte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[-?\\d+,-?\\d+\\]$', example: null }),
                  ),
                },
                {
                  example: '1200',
                  description: 'Credit Note amount in cents.\n',
                  deprecated: false,
                },
              ),
            ),
            price_type: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['tax_exclusive', 'tax_inclusive'], {
                      example: null,
                      description:
                        '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
                      default: undefined,
                    }),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(['tax_exclusive', 'tax_inclusive'], {
                      example: null,
                      description:
                        '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
                      default: undefined,
                    }),
                  ),
                  in: t.Optional(
                    t.UnionEnum(['tax_exclusive', 'tax_inclusive'], {
                      example: null,
                      description:
                        '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
                      default: undefined,
                    }),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(['tax_exclusive', 'tax_inclusive'], {
                      example: null,
                      description:
                        '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
                      default: undefined,
                    }),
                  ),
                },
                {
                  example: 'tax_exclusive',
                  description: 'The price type of the Credit Note.\n',
                  deprecated: false,
                },
              ),
            ),
            amount_allocated: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  is_not: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  lt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  lte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  gt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  gte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[-?\\d+,-?\\d+\\]$', example: null }),
                  ),
                },
                {
                  example: '1200',
                  description: 'The amount allocated to the invoices.\n',
                  deprecated: false,
                },
              ),
            ),
            amount_refunded: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  is_not: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  lt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  lte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  gt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  gte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[-?\\d+,-?\\d+\\]$', example: null }),
                  ),
                },
                {
                  example: '130',
                  description: 'The refunds issued from this Credit Note.\n',
                  deprecated: false,
                },
              ),
            ),
            amount_available: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  is_not: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  lt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  lte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  gt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  gte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[-?\\d+,-?\\d+\\]$', example: null }),
                  ),
                },
                {
                  example: '1400',
                  description: 'The yet to be used credits of this Credit Note.\n',
                  deprecated: false,
                },
              ),
            ),
            voided_at: t.Optional(
              t.Object(
                {
                  after: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  before: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  on: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', example: null }),
                  ),
                },
                {
                  example: '1435054328',
                  description:
                    'Timestamp indicating the date and time this Credit Note gets voided.\n',
                  deprecated: false,
                },
              ),
            ),
            updated_at: t.Optional(
              t.Object(
                {
                  after: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  before: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  on: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', example: null }),
                  ),
                },
                {
                  example: '1243545465',
                  description:
                    'To filter based on updated at. This attribute will be present only if the resource has been updated after 2016-09-28.\n',
                  deprecated: false,
                },
              ),
            ),
            channel: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['web', 'app_store', 'play_store'], {
                      example: null,
                      description:
                        '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                      default: undefined,
                    }),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(['web', 'app_store', 'play_store'], {
                      example: null,
                      description:
                        '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                      default: undefined,
                    }),
                  ),
                  in: t.Optional(
                    t.UnionEnum(['web', 'app_store', 'play_store'], {
                      example: null,
                      description:
                        '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                      default: undefined,
                    }),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(['web', 'app_store', 'play_store'], {
                      example: null,
                      description:
                        '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                      default: undefined,
                    }),
                  ),
                },
                {
                  example: 'APP STORE',
                  description:
                    'The subscription channel this object originated from and is maintained in.\n',
                  deprecated: false,
                },
              ),
            ),
          },
          { example: null, description: 'Parameters for credit_note\n', deprecated: false },
        ),
      ),
    },
    { example: null },
  ),
  export_credit_notesResponse200: t.Object({ export: ExportSchema }, { example: null }),
  export_couponsHeaders: t.Object({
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
  export_couponsBody: t.Object(
    {
      currency_code: t.Optional(
        t.Object(
          {
            is: t.Optional(t.String({ minLength: 1, example: null })),
            is_not: t.Optional(t.String({ minLength: 1, example: null })),
            starts_with: t.Optional(t.String({ minLength: 1, example: null })),
            in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
            not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
          },
          {
            example: 'USD',
            description:
              'optional, string filter\n\nThe currency code ([ISO 4217 format](https://www.chargebee.com/docs/supported-currencies.html)\n) of the coupon. Applicable for *fixed_amount*\ncoupons alone.\n**Supported operators :**\nis, is_not, starts_with, in, not_in\n\n**Example →**\n*currency_code\\[is\\] = "USD"*\n',
            deprecated: false,
          },
        ),
      ),
      applicable_item_price_ids: t.Optional(
        t.Object(
          {
            is: t.Optional(t.String({ minLength: 1, example: null })),
            in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
          },
          {
            example: 'day-pass-USD',
            description:
              'optional, string filter\n\nList of itemPrice ids for which these coupons are applicable.\n\n**Supported operators :**\nin, is\n\n**Example →**\n*applicable_item_price_ids\\[in\\] = "day-pass-USD"*\n',
            deprecated: false,
          },
        ),
      ),
      coupon: t.Optional(
        t.Object(
          {
            id: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                  not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                },
                {
                  example: 'OFF2008',
                  description:
                    'Used to uniquely identify the coupon in your website/application and to integrate with Chargebee.  \n**Note:**\n\nWhen the coupon ID contains a special character; for example: `#`, the API returns an error. Make sure that you [encode](https://www.urlencoder.org/) the coupon ID in the path parameter before making an API call.\n',
                  deprecated: false,
                },
              ),
            ),
            name: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                  not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                },
                {
                  example: 'Offer 10',
                  description:
                    'The display name used in web interface for identifying the coupon.  \n**Note:**\n\nWhen the name of the coupon set contains a special character; for example: `#`, the API returns an error. Make sure that you [encode](https://www.urlencoder.org/) the name of the coupon set in the path parameter before making an API call.\n',
                  deprecated: false,
                },
              ),
            ),
            discount_type: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['fixed_amount', 'percentage', 'offer_quantity'], {
                      example: null,
                      description:
                        '* `fixed_amount` - The specified amount will be deducted.\n* `percentage` - The specified percentage will be deducted.\n* `offer_quantity` - The specified units will be offered without any deduction.',
                      default: undefined,
                    }),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(['fixed_amount', 'percentage', 'offer_quantity'], {
                      example: null,
                      description:
                        '* `fixed_amount` - The specified amount will be deducted.\n* `percentage` - The specified percentage will be deducted.\n* `offer_quantity` - The specified units will be offered without any deduction.',
                      default: undefined,
                    }),
                  ),
                  in: t.Optional(
                    t.UnionEnum(['fixed_amount', 'percentage', 'offer_quantity'], {
                      example: null,
                      description:
                        '* `fixed_amount` - The specified amount will be deducted.\n* `percentage` - The specified percentage will be deducted.\n* `offer_quantity` - The specified units will be offered without any deduction.',
                      default: undefined,
                    }),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(['fixed_amount', 'percentage', 'offer_quantity'], {
                      example: null,
                      description:
                        '* `fixed_amount` - The specified amount will be deducted.\n* `percentage` - The specified percentage will be deducted.\n* `offer_quantity` - The specified units will be offered without any deduction.',
                      default: undefined,
                    }),
                  ),
                },
                {
                  example: 'fixed_amount',
                  description: 'The type of deduction\n',
                  deprecated: false,
                },
              ),
            ),
            duration_type: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['one_time', 'forever', 'limited_period'], {
                      example: null,
                      description:
                        '* `one_time` - The coupon stays attached to the subscription till it is applied on an invoice **once**. It is removed after that from the subscription.\n* `forever` - The coupon is attached to the subscription and applied on the invoices until explicitly removed.\n* `limited_period` - The discount is attached to the subscription and applied on the invoices for a limited duration. This duration starts from the point it is applied to an invoice for the first time and expires after a period specified by `period` and `period_unit`.\n',
                      default: undefined,
                    }),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(['one_time', 'forever', 'limited_period'], {
                      example: null,
                      description:
                        '* `one_time` - The coupon stays attached to the subscription till it is applied on an invoice **once**. It is removed after that from the subscription.\n* `forever` - The coupon is attached to the subscription and applied on the invoices until explicitly removed.\n* `limited_period` - The discount is attached to the subscription and applied on the invoices for a limited duration. This duration starts from the point it is applied to an invoice for the first time and expires after a period specified by `period` and `period_unit`.\n',
                      default: undefined,
                    }),
                  ),
                  in: t.Optional(
                    t.UnionEnum(['one_time', 'forever', 'limited_period'], {
                      example: null,
                      description:
                        '* `one_time` - The coupon stays attached to the subscription till it is applied on an invoice **once**. It is removed after that from the subscription.\n* `forever` - The coupon is attached to the subscription and applied on the invoices until explicitly removed.\n* `limited_period` - The discount is attached to the subscription and applied on the invoices for a limited duration. This duration starts from the point it is applied to an invoice for the first time and expires after a period specified by `period` and `period_unit`.\n',
                      default: undefined,
                    }),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(['one_time', 'forever', 'limited_period'], {
                      example: null,
                      description:
                        '* `one_time` - The coupon stays attached to the subscription till it is applied on an invoice **once**. It is removed after that from the subscription.\n* `forever` - The coupon is attached to the subscription and applied on the invoices until explicitly removed.\n* `limited_period` - The discount is attached to the subscription and applied on the invoices for a limited duration. This duration starts from the point it is applied to an invoice for the first time and expires after a period specified by `period` and `period_unit`.\n',
                      default: undefined,
                    }),
                  ),
                },
                {
                  example: 'forever',
                  description:
                    'Specifies the time duration for which this coupon is attached to the subscription.\n',
                  deprecated: false,
                },
              ),
            ),
            status: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['active', 'expired', 'archived', 'deleted', 'future'], {
                      example: null,
                      description:
                        '* `active` - Can be applied to a subscription.\n* `expired` - Cannot be applied to a subscription. A coupon may expire due to exceeding [max_redemptions](/docs/api/coupons?#coupon_max_redemptions) or [valid_till](/docs/api/coupons?#coupon_valid_till) date is past. Existing associations remain unaffected.\n* `archived` - Cannot be applied to a subscription. Existing associations remain unaffected.\n* `deleted` - Indicates the coupon has been deleted.\n* `future` - The coupon is scheduled to start at a future date and cannot be applied to a subscription. From the valid_from date, the status changes to active.\n',
                      default: undefined,
                    }),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(['active', 'expired', 'archived', 'deleted', 'future'], {
                      example: null,
                      description:
                        '* `active` - Can be applied to a subscription.\n* `expired` - Cannot be applied to a subscription. A coupon may expire due to exceeding [max_redemptions](/docs/api/coupons?#coupon_max_redemptions) or [valid_till](/docs/api/coupons?#coupon_valid_till) date is past. Existing associations remain unaffected.\n* `archived` - Cannot be applied to a subscription. Existing associations remain unaffected.\n* `deleted` - Indicates the coupon has been deleted.\n* `future` - The coupon is scheduled to start at a future date and cannot be applied to a subscription. From the valid_from date, the status changes to active.\n',
                      default: undefined,
                    }),
                  ),
                  in: t.Optional(
                    t.UnionEnum(['active', 'expired', 'archived', 'deleted', 'future'], {
                      example: null,
                      description:
                        '* `active` - Can be applied to a subscription.\n* `expired` - Cannot be applied to a subscription. A coupon may expire due to exceeding [max_redemptions](/docs/api/coupons?#coupon_max_redemptions) or [valid_till](/docs/api/coupons?#coupon_valid_till) date is past. Existing associations remain unaffected.\n* `archived` - Cannot be applied to a subscription. Existing associations remain unaffected.\n* `deleted` - Indicates the coupon has been deleted.\n* `future` - The coupon is scheduled to start at a future date and cannot be applied to a subscription. From the valid_from date, the status changes to active.\n',
                      default: undefined,
                    }),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(['active', 'expired', 'archived', 'deleted', 'future'], {
                      example: null,
                      description:
                        '* `active` - Can be applied to a subscription.\n* `expired` - Cannot be applied to a subscription. A coupon may expire due to exceeding [max_redemptions](/docs/api/coupons?#coupon_max_redemptions) or [valid_till](/docs/api/coupons?#coupon_valid_till) date is past. Existing associations remain unaffected.\n* `archived` - Cannot be applied to a subscription. Existing associations remain unaffected.\n* `deleted` - Indicates the coupon has been deleted.\n* `future` - The coupon is scheduled to start at a future date and cannot be applied to a subscription. From the valid_from date, the status changes to active.\n',
                      default: undefined,
                    }),
                  ),
                },
                { example: 'active', description: 'Status of the coupon.\n', deprecated: false },
              ),
            ),
            apply_on: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['invoice_amount', 'each_specified_item'], {
                      example: null,
                      description:
                        '* `invoice_amount` - The coupon is applied to the invoice `sub_total`.\n* `specified_items_total` - **(Deprecated)** Discount will be applied to the total of plan and addon items specified.\n* `each_specified_item` -\n  The coupon is applied to the `invoice.line_item.amount` that corresponds to the item price specified by `item_price_id`.  \n  The coupon is applied to the `invoice.line_item.amount` that corresponds to the plan or addon specified by `plan_ids` and `addon_ids`.\n* `each_unit_of_specified_items` - **(Deprecated)** Discount will be applied to each unit of plan and addon items specified.\n',
                      default: undefined,
                    }),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(['invoice_amount', 'each_specified_item'], {
                      example: null,
                      description:
                        '* `invoice_amount` - The coupon is applied to the invoice `sub_total`.\n* `specified_items_total` - **(Deprecated)** Discount will be applied to the total of plan and addon items specified.\n* `each_specified_item` -\n  The coupon is applied to the `invoice.line_item.amount` that corresponds to the item price specified by `item_price_id`.  \n  The coupon is applied to the `invoice.line_item.amount` that corresponds to the plan or addon specified by `plan_ids` and `addon_ids`.\n* `each_unit_of_specified_items` - **(Deprecated)** Discount will be applied to each unit of plan and addon items specified.\n',
                      default: undefined,
                    }),
                  ),
                  in: t.Optional(
                    t.UnionEnum(['invoice_amount', 'each_specified_item'], {
                      example: null,
                      description:
                        '* `invoice_amount` - The coupon is applied to the invoice `sub_total`.\n* `specified_items_total` - **(Deprecated)** Discount will be applied to the total of plan and addon items specified.\n* `each_specified_item` -\n  The coupon is applied to the `invoice.line_item.amount` that corresponds to the item price specified by `item_price_id`.  \n  The coupon is applied to the `invoice.line_item.amount` that corresponds to the plan or addon specified by `plan_ids` and `addon_ids`.\n* `each_unit_of_specified_items` - **(Deprecated)** Discount will be applied to each unit of plan and addon items specified.\n',
                      default: undefined,
                    }),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(['invoice_amount', 'each_specified_item'], {
                      example: null,
                      description:
                        '* `invoice_amount` - The coupon is applied to the invoice `sub_total`.\n* `specified_items_total` - **(Deprecated)** Discount will be applied to the total of plan and addon items specified.\n* `each_specified_item` -\n  The coupon is applied to the `invoice.line_item.amount` that corresponds to the item price specified by `item_price_id`.  \n  The coupon is applied to the `invoice.line_item.amount` that corresponds to the plan or addon specified by `plan_ids` and `addon_ids`.\n* `each_unit_of_specified_items` - **(Deprecated)** Discount will be applied to each unit of plan and addon items specified.\n',
                      default: undefined,
                    }),
                  ),
                },
                {
                  example: 'invoice_amount',
                  description: 'The amount on the invoice to which the coupon is applied.\n',
                  deprecated: false,
                },
              ),
            ),
            created_at: t.Optional(
              t.Object(
                {
                  after: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  before: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  on: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', example: null }),
                  ),
                },
                {
                  example: '145222875',
                  description: 'Timestamp indicating when this coupon is created.\n',
                  deprecated: false,
                },
              ),
            ),
            updated_at: t.Optional(
              t.Object(
                {
                  after: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  before: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  on: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', example: null }),
                  ),
                },
                {
                  example: '1243545465',
                  description:
                    'To filter based on updated at. This attribute will be present only if the resource has been updated after 2016-11-09.\n',
                  deprecated: false,
                },
              ),
            ),
          },
          { example: null, description: 'Parameters for coupon\n', deprecated: false },
        ),
      ),
    },
    { example: null },
  ),
  export_couponsResponse200: t.Object({ export: ExportSchema }, { example: null }),
  export_ordersHeaders: t.Object({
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
  export_ordersBody: t.Object(
    {
      total: t.Optional(
        t.Object(
          {
            is: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
            is_not: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
            lt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
            lte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
            gt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
            gte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
            between: t.Optional(t.String({ pattern: '^\\[-?\\d+,-?\\d+\\]$', example: null })),
          },
          {
            example: '1394532759',
            description:
              'optional, in cents filter\n\nTotal amount charged for the order.\n**Supported operators :**\nis, is_not, lt, lte, gt, gte, between\n\n**Example →**\n*total\\[is\\] = "1394532759"*\n',
            deprecated: false,
          },
        ),
      ),
      order: t.Optional(
        t.Object(
          {
            id: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                  not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                },
                {
                  example: '3',
                  description:
                    'Uniquely identifies the order. It is the api identifier for the order\n',
                  deprecated: false,
                },
              ),
            ),
            subscription_id: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  is_present: t.Optional(
                    t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
                  ),
                  in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                  not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                },
                {
                  example: '3bdjnDnsdQn',
                  description: 'To filter based on subscription_id.\n',
                  deprecated: false,
                },
              ),
            ),
            customer_id: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                  not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                },
                {
                  example: '3bdjnDnsdQn',
                  description: 'The customer for which the order is created\n',
                  deprecated: false,
                },
              ),
            ),
            status: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(
                      [
                        'new',
                        'processing',
                        'complete',
                        'cancelled',
                        'voided',
                        'queued',
                        'awaiting_shipment',
                        'on_hold',
                        'delivered',
                        'shipped',
                        'partially_delivered',
                        'returned',
                      ],
                      {
                        example: null,
                        description:
                          "* `new` - Order has been created. Applicable only if you are using Chargebee's legacy order management system.\n* `processing` - Order is being processed. Applicable only if you are using Chargebee's legacy order management system\n* `complete` - Order has been processed successfully. Applicable only if you are using Chargebee's legacy order management system\n* `cancelled` - Order has been cancelled. Applicable only if you are using Chargebee's legacy order management system\n* `voided` - Order has been voided. Applicable only if you are using Chargebee's legacy order management system\n* `queued` - Order is yet to be processed by any system, these are scheduled orders created by Chargebee\n* `awaiting_shipment` - The order has been picked up by an integration system, and synced to a shipping management platform\n* `on_hold` - The order is paused from being processed.\n* `delivered` - The order has been delivered to the customer.\n* `shipped` - The order has moved from order management system to a shipping system.\n* `partially_delivered` - The order has been partially delivered to the customer.\n* `returned` - The order has been returned after delivery.",
                        default: undefined,
                      },
                    ),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(
                      [
                        'new',
                        'processing',
                        'complete',
                        'cancelled',
                        'voided',
                        'queued',
                        'awaiting_shipment',
                        'on_hold',
                        'delivered',
                        'shipped',
                        'partially_delivered',
                        'returned',
                      ],
                      {
                        example: null,
                        description:
                          "* `new` - Order has been created. Applicable only if you are using Chargebee's legacy order management system.\n* `processing` - Order is being processed. Applicable only if you are using Chargebee's legacy order management system\n* `complete` - Order has been processed successfully. Applicable only if you are using Chargebee's legacy order management system\n* `cancelled` - Order has been cancelled. Applicable only if you are using Chargebee's legacy order management system\n* `voided` - Order has been voided. Applicable only if you are using Chargebee's legacy order management system\n* `queued` - Order is yet to be processed by any system, these are scheduled orders created by Chargebee\n* `awaiting_shipment` - The order has been picked up by an integration system, and synced to a shipping management platform\n* `on_hold` - The order is paused from being processed.\n* `delivered` - The order has been delivered to the customer.\n* `shipped` - The order has moved from order management system to a shipping system.\n* `partially_delivered` - The order has been partially delivered to the customer.\n* `returned` - The order has been returned after delivery.",
                        default: undefined,
                      },
                    ),
                  ),
                  in: t.Optional(
                    t.UnionEnum(
                      [
                        'new',
                        'processing',
                        'complete',
                        'cancelled',
                        'voided',
                        'queued',
                        'awaiting_shipment',
                        'on_hold',
                        'delivered',
                        'shipped',
                        'partially_delivered',
                        'returned',
                      ],
                      {
                        example: null,
                        description:
                          "* `new` - Order has been created. Applicable only if you are using Chargebee's legacy order management system.\n* `processing` - Order is being processed. Applicable only if you are using Chargebee's legacy order management system\n* `complete` - Order has been processed successfully. Applicable only if you are using Chargebee's legacy order management system\n* `cancelled` - Order has been cancelled. Applicable only if you are using Chargebee's legacy order management system\n* `voided` - Order has been voided. Applicable only if you are using Chargebee's legacy order management system\n* `queued` - Order is yet to be processed by any system, these are scheduled orders created by Chargebee\n* `awaiting_shipment` - The order has been picked up by an integration system, and synced to a shipping management platform\n* `on_hold` - The order is paused from being processed.\n* `delivered` - The order has been delivered to the customer.\n* `shipped` - The order has moved from order management system to a shipping system.\n* `partially_delivered` - The order has been partially delivered to the customer.\n* `returned` - The order has been returned after delivery.",
                        default: undefined,
                      },
                    ),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(
                      [
                        'new',
                        'processing',
                        'complete',
                        'cancelled',
                        'voided',
                        'queued',
                        'awaiting_shipment',
                        'on_hold',
                        'delivered',
                        'shipped',
                        'partially_delivered',
                        'returned',
                      ],
                      {
                        example: null,
                        description:
                          "* `new` - Order has been created. Applicable only if you are using Chargebee's legacy order management system.\n* `processing` - Order is being processed. Applicable only if you are using Chargebee's legacy order management system\n* `complete` - Order has been processed successfully. Applicable only if you are using Chargebee's legacy order management system\n* `cancelled` - Order has been cancelled. Applicable only if you are using Chargebee's legacy order management system\n* `voided` - Order has been voided. Applicable only if you are using Chargebee's legacy order management system\n* `queued` - Order is yet to be processed by any system, these are scheduled orders created by Chargebee\n* `awaiting_shipment` - The order has been picked up by an integration system, and synced to a shipping management platform\n* `on_hold` - The order is paused from being processed.\n* `delivered` - The order has been delivered to the customer.\n* `shipped` - The order has moved from order management system to a shipping system.\n* `partially_delivered` - The order has been partially delivered to the customer.\n* `returned` - The order has been returned after delivery.",
                        default: undefined,
                      },
                    ),
                  ),
                },
                { example: 'paid', description: 'The status of this order.\n', deprecated: false },
              ),
            ),
            price_type: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['tax_exclusive', 'tax_inclusive'], {
                      example: null,
                      description:
                        '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
                      default: undefined,
                    }),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(['tax_exclusive', 'tax_inclusive'], {
                      example: null,
                      description:
                        '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
                      default: undefined,
                    }),
                  ),
                  in: t.Optional(
                    t.UnionEnum(['tax_exclusive', 'tax_inclusive'], {
                      example: null,
                      description:
                        '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
                      default: undefined,
                    }),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(['tax_exclusive', 'tax_inclusive'], {
                      example: null,
                      description:
                        '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
                      default: undefined,
                    }),
                  ),
                },
                {
                  example: 'tax_exclusive',
                  description: 'The price type of the order\n',
                  deprecated: false,
                },
              ),
            ),
            order_date: t.Optional(
              t.Object(
                {
                  after: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  before: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  on: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', example: null }),
                  ),
                },
                {
                  example: '1394532759',
                  description: 'The date on which the order will start getting processed.\n',
                  deprecated: false,
                },
              ),
            ),
            shipping_date: t.Optional(
              t.Object(
                {
                  after: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  before: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  on: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', example: null }),
                  ),
                },
                {
                  example: '1394532759',
                  description:
                    'This is the date on which the order will be delivered to the customer.\n',
                  deprecated: false,
                },
              ),
            ),
            shipped_at: t.Optional(
              t.Object(
                {
                  after: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  before: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  on: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', example: null }),
                  ),
                },
                {
                  example: '1394532759',
                  description: 'The time at which the order was shipped.\n',
                  deprecated: false,
                },
              ),
            ),
            delivered_at: t.Optional(
              t.Object(
                {
                  after: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  before: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  on: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', example: null }),
                  ),
                },
                {
                  example: '1394532759',
                  description: 'The time at which the order was delivered\n',
                  deprecated: false,
                },
              ),
            ),
            cancelled_at: t.Optional(
              t.Object(
                {
                  after: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  before: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  on: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', example: null }),
                  ),
                },
                {
                  example: '1394532759',
                  description: 'The time at which the order was cancelled.\n',
                  deprecated: false,
                },
              ),
            ),
            amount_paid: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  is_not: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  lt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  lte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  gt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  gte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[-?\\d+,-?\\d+\\]$', example: null }),
                  ),
                },
                {
                  example: '1000',
                  description: 'Total amount paid for the order.\n',
                  deprecated: false,
                },
              ),
            ),
            refundable_credits: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  is_not: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  lt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  lte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  gt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  gte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[-?\\d+,-?\\d+\\]$', example: null }),
                  ),
                },
                {
                  example: '1000',
                  description: 'The total amount that can be issued as credits for this order.\n',
                  deprecated: false,
                },
              ),
            ),
            refundable_credits_issued: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  is_not: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  lt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  lte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  gt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  gte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[-?\\d+,-?\\d+\\]$', example: null }),
                  ),
                },
                {
                  example: '1000',
                  description: 'The total amount issued as credits on behalf of this order.\n',
                  deprecated: false,
                },
              ),
            ),
            updated_at: t.Optional(
              t.Object(
                {
                  after: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  before: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  on: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', example: null }),
                  ),
                },
                {
                  example: '1243545465',
                  description: 'Filter based on the time at which order has been updated.\n',
                  deprecated: false,
                },
              ),
            ),
            resent_status: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['fully_resent', 'partially_resent'], {
                      example: null,
                      description:
                        '* `fully_resent` - Order is Fully resent\n* `partially_resent` - Order is Partially resent',
                      default: undefined,
                    }),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(['fully_resent', 'partially_resent'], {
                      example: null,
                      description:
                        '* `fully_resent` - Order is Fully resent\n* `partially_resent` - Order is Partially resent',
                      default: undefined,
                    }),
                  ),
                  in: t.Optional(
                    t.UnionEnum(['fully_resent', 'partially_resent'], {
                      example: null,
                      description:
                        '* `fully_resent` - Order is Fully resent\n* `partially_resent` - Order is Partially resent',
                      default: undefined,
                    }),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(['fully_resent', 'partially_resent'], {
                      example: null,
                      description:
                        '* `fully_resent` - Order is Fully resent\n* `partially_resent` - Order is Partially resent',
                      default: undefined,
                    }),
                  ),
                },
                {
                  example: 'fully_resent',
                  description: 'Resent order status.\n',
                  deprecated: false,
                },
              ),
            ),
            is_resent: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
                  ),
                },
                {
                  example: 'false',
                  description: 'Order is resent order or not.\n',
                  deprecated: false,
                },
              ),
            ),
            original_order_id: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                },
                {
                  example: '1243545465',
                  description: 'If resent order what is the parent order id.\n',
                  deprecated: false,
                },
              ),
            ),
          },
          { example: null, description: 'Parameters for order\n', deprecated: false },
        ),
      ),
    },
    { example: null },
  ),
  export_ordersResponse200: t.Object({ export: ExportSchema }, { example: null }),
  export_item_pricesHeaders: t.Object({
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
  export_item_pricesBody: t.Object(
    {
      item_family_id: t.Optional(
        t.Object(
          {
            is: t.Optional(t.String({ minLength: 1, example: null })),
            is_not: t.Optional(t.String({ minLength: 1, example: null })),
            starts_with: t.Optional(t.String({ minLength: 1, example: null })),
            in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
            not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
          },
          {
            example: 'Acme',
            description:
              'optional, string filter\n\nFilter item prices based on `item_family_id`\n.\n**Supported operators :**\nis, is_not, starts_with, in, not_in\n\n**Example →**\n*item_family_id\\[is\\] = "Acme"*\n',
            deprecated: false,
          },
        ),
      ),
      item_type: t.Optional(
        t.Object(
          {
            is: t.Optional(
              t.UnionEnum(['plan', 'addon', 'charge'], {
                example: null,
                description:
                  '* `plan` - An essential component of a subscription. Every subscription has exactly one plan. It has a recurring charge and its period defines the billing period of the subscription.\n* `addon` - A recurring component that can be added to a subscription in addition to its plan.\n* `charge` - A non-recurring component that can be added to a subscription in addition to its plan. An charge can also be applied to a customer [directly](./invoices?prod_cat_ver=2#create_invoice_for_a_charge-item) without being applied to a subscription.\n',
                default: undefined,
              }),
            ),
            is_not: t.Optional(
              t.UnionEnum(['plan', 'addon', 'charge'], {
                example: null,
                description:
                  '* `plan` - An essential component of a subscription. Every subscription has exactly one plan. It has a recurring charge and its period defines the billing period of the subscription.\n* `addon` - A recurring component that can be added to a subscription in addition to its plan.\n* `charge` - A non-recurring component that can be added to a subscription in addition to its plan. An charge can also be applied to a customer [directly](./invoices?prod_cat_ver=2#create_invoice_for_a_charge-item) without being applied to a subscription.\n',
                default: undefined,
              }),
            ),
            in: t.Optional(
              t.UnionEnum(['plan', 'addon', 'charge'], {
                example: null,
                description:
                  '* `plan` - An essential component of a subscription. Every subscription has exactly one plan. It has a recurring charge and its period defines the billing period of the subscription.\n* `addon` - A recurring component that can be added to a subscription in addition to its plan.\n* `charge` - A non-recurring component that can be added to a subscription in addition to its plan. An charge can also be applied to a customer [directly](./invoices?prod_cat_ver=2#create_invoice_for_a_charge-item) without being applied to a subscription.\n',
                default: undefined,
              }),
            ),
            not_in: t.Optional(
              t.UnionEnum(['plan', 'addon', 'charge'], {
                example: null,
                description:
                  '* `plan` - An essential component of a subscription. Every subscription has exactly one plan. It has a recurring charge and its period defines the billing period of the subscription.\n* `addon` - A recurring component that can be added to a subscription in addition to its plan.\n* `charge` - A non-recurring component that can be added to a subscription in addition to its plan. An charge can also be applied to a customer [directly](./invoices?prod_cat_ver=2#create_invoice_for_a_charge-item) without being applied to a subscription.\n',
                default: undefined,
              }),
            ),
          },
          {
            example: 'plan',
            description:
              'optional, enumerated string filter\n\nFilter item prices based on `item_type`.\nPossible values are : plan, addon, charge.\n\n**Supported operators :**\nis, is_not, in, not_in\n\n**Example →**\n*item_type\\[is_not\\] = "plan"*\n',
            deprecated: false,
          },
        ),
      ),
      currency_code: t.Optional(
        t.Object(
          {
            is: t.Optional(t.String({ minLength: 1, example: null })),
            is_not: t.Optional(t.String({ minLength: 1, example: null })),
            starts_with: t.Optional(t.String({ minLength: 1, example: null })),
            in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
            not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
          },
          {
            example: 'USD',
            description:
              'optional, string filter\n\nFilter item prices based on their `currency_code`\n.\n**Supported operators :**\nis, is_not, starts_with, in, not_in\n\n**Example →**\n*currency_code\\[is\\] = "USD"*\n',
            deprecated: false,
          },
        ),
      ),
      business_entity_id: t.Optional(
        t.Object(
          {
            is: t.Optional(t.String({ minLength: 1, example: null })),
            is_present: t.Optional(
              t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
            ),
          },
          {
            example: 'business_entity_id',
            description:
              'optional, string filter\n\nThe unique ID of the\n[business entity](/docs/api/business_entities)\nof this `item_price`.\n[Learn more](/docs/api/using_business_entity_filters_in_product_catalog_list_apis)\nabout all the scenarios before using this filter.\n\n**Supported operators :**\nis, is_present\n\n**Example →**\n*business_entity_id\\[is_present\\] = "true"*\n',
            deprecated: false,
          },
        ),
      ),
      include_site_level_resources: t.Optional(
        t.Object(
          { is: t.Optional(t.UnionEnum(['true', 'false'], { example: null, default: undefined })) },
          {
            example: null,
            description:
              'optional, boolean filter\n\nDefault value is `true` . To exclude site-level resources in [specific cases](), set this parameter to `false`.\nPossible values are : *true, false*\n\n**Supported operators :**\nis\n\n**Example →**\n*include_site_level_resources\\[is\\] = "null"*\n',
            deprecated: false,
          },
        ),
      ),
      item_price: t.Optional(
        t.Object(
          {
            id: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                  not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                },
                {
                  example: 'basic_USD',
                  description: 'Filter item prices based on their [id](/docs/api/exports)\n.\n',
                  deprecated: false,
                },
              ),
            ),
            name: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                  not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                },
                {
                  example: 'basic USD',
                  description: 'Filter item prices based on their `name`\ns.\n',
                  deprecated: false,
                },
              ),
            ),
            pricing_model: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['flat_fee', 'per_unit', 'tiered', 'volume', 'stairstep'], {
                      example: null,
                      description:
                        '* `flat_fee` - A fixed price that is not quantity-based.\n* `per_unit` - A fixed price per unit quantity.\n* `tiered` - The per unit price is based on the tier that the total quantity falls in.\n* `volume` - There are quantity tiers for which per unit prices are set. Quantities are purchased from successive tiers.\n* `stairstep` - A quantity-based pricing scheme. The item is charged a fixed price based on the tier that the total quantity falls in.',
                      default: undefined,
                    }),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(['flat_fee', 'per_unit', 'tiered', 'volume', 'stairstep'], {
                      example: null,
                      description:
                        '* `flat_fee` - A fixed price that is not quantity-based.\n* `per_unit` - A fixed price per unit quantity.\n* `tiered` - The per unit price is based on the tier that the total quantity falls in.\n* `volume` - There are quantity tiers for which per unit prices are set. Quantities are purchased from successive tiers.\n* `stairstep` - A quantity-based pricing scheme. The item is charged a fixed price based on the tier that the total quantity falls in.',
                      default: undefined,
                    }),
                  ),
                  in: t.Optional(
                    t.UnionEnum(['flat_fee', 'per_unit', 'tiered', 'volume', 'stairstep'], {
                      example: null,
                      description:
                        '* `flat_fee` - A fixed price that is not quantity-based.\n* `per_unit` - A fixed price per unit quantity.\n* `tiered` - The per unit price is based on the tier that the total quantity falls in.\n* `volume` - There are quantity tiers for which per unit prices are set. Quantities are purchased from successive tiers.\n* `stairstep` - A quantity-based pricing scheme. The item is charged a fixed price based on the tier that the total quantity falls in.',
                      default: undefined,
                    }),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(['flat_fee', 'per_unit', 'tiered', 'volume', 'stairstep'], {
                      example: null,
                      description:
                        '* `flat_fee` - A fixed price that is not quantity-based.\n* `per_unit` - A fixed price per unit quantity.\n* `tiered` - The per unit price is based on the tier that the total quantity falls in.\n* `volume` - There are quantity tiers for which per unit prices are set. Quantities are purchased from successive tiers.\n* `stairstep` - A quantity-based pricing scheme. The item is charged a fixed price based on the tier that the total quantity falls in.',
                      default: undefined,
                    }),
                  ),
                },
                {
                  example: 'flat_fee',
                  description: 'Filter item prices based on their `pricing_model`\n.\n',
                  deprecated: false,
                },
              ),
            ),
            item_id: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                  not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                },
                {
                  example: 'basic',
                  description: 'Filter item prices based on their `item_id`\n.\n',
                  deprecated: false,
                },
              ),
            ),
            price_variant_id: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                  not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                },
                {
                  example: 'tamilNadu-India',
                  description:
                    'Filter item prices based on their [price_variant_id](/docs/api/price_variants/price_variant-object#id)\n.\n',
                  deprecated: false,
                },
              ),
            ),
            trial_period: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  is_not: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  lt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  lte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  gt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  gte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[-?\\d+,-?\\d+\\]$', example: null }),
                  ),
                },
                {
                  example: '14',
                  description: 'Filter item prices based on their `trial_period`\n.\n',
                  deprecated: false,
                },
              ),
            ),
            trial_period_unit: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['day', 'month'], {
                      example: null,
                      description:
                        '* `day` - A period of 24 hours.\n* `month` - A period of 1 calendar month.',
                      default: undefined,
                    }),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(['day', 'month'], {
                      example: null,
                      description:
                        '* `day` - A period of 24 hours.\n* `month` - A period of 1 calendar month.',
                      default: undefined,
                    }),
                  ),
                  in: t.Optional(
                    t.UnionEnum(['day', 'month'], {
                      example: null,
                      description:
                        '* `day` - A period of 24 hours.\n* `month` - A period of 1 calendar month.',
                      default: undefined,
                    }),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(['day', 'month'], {
                      example: null,
                      description:
                        '* `day` - A period of 24 hours.\n* `month` - A period of 1 calendar month.',
                      default: undefined,
                    }),
                  ),
                },
                {
                  example: 'day',
                  description: 'Filter item prices based on their `trial_period_unit`\n.\n',
                  deprecated: false,
                },
              ),
            ),
            status: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['active', 'archived', 'deleted'], {
                      example: null,
                      description:
                        '* `active` - The item price can be used in subscriptions.\n* `archived` - The item price is no longer active and cannot be used in new subscriptions or added to existing ones. Existing subscriptions that already have this item price will continue to renew with the item price.\n* `deleted` - Indicates that the item price has been deleted. The `id` and `name` can be reused.\n',
                      default: undefined,
                    }),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(['active', 'archived', 'deleted'], {
                      example: null,
                      description:
                        '* `active` - The item price can be used in subscriptions.\n* `archived` - The item price is no longer active and cannot be used in new subscriptions or added to existing ones. Existing subscriptions that already have this item price will continue to renew with the item price.\n* `deleted` - Indicates that the item price has been deleted. The `id` and `name` can be reused.\n',
                      default: undefined,
                    }),
                  ),
                  in: t.Optional(
                    t.UnionEnum(['active', 'archived', 'deleted'], {
                      example: null,
                      description:
                        '* `active` - The item price can be used in subscriptions.\n* `archived` - The item price is no longer active and cannot be used in new subscriptions or added to existing ones. Existing subscriptions that already have this item price will continue to renew with the item price.\n* `deleted` - Indicates that the item price has been deleted. The `id` and `name` can be reused.\n',
                      default: undefined,
                    }),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(['active', 'archived', 'deleted'], {
                      example: null,
                      description:
                        '* `active` - The item price can be used in subscriptions.\n* `archived` - The item price is no longer active and cannot be used in new subscriptions or added to existing ones. Existing subscriptions that already have this item price will continue to renew with the item price.\n* `deleted` - Indicates that the item price has been deleted. The `id` and `name` can be reused.\n',
                      default: undefined,
                    }),
                  ),
                },
                {
                  example: 'active',
                  description: 'Filter item prices based on their `status`\n.\n',
                  deprecated: false,
                },
              ),
            ),
            updated_at: t.Optional(
              t.Object(
                {
                  after: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  before: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  on: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', example: null }),
                  ),
                },
                {
                  example: '1243545465',
                  description: 'Filter item prices based on their `updated_at`\n.\n',
                  deprecated: false,
                },
              ),
            ),
            period_unit: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['day', 'week', 'month', 'year'], {
                      example: null,
                      description:
                        '* `day` - A period of 24 hours.\n* `week` - A period of 7 days.\n* `month` - A period of 1 calendar month.\n* `year` - A period of 1 calendar year.',
                      default: undefined,
                    }),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(['day', 'week', 'month', 'year'], {
                      example: null,
                      description:
                        '* `day` - A period of 24 hours.\n* `week` - A period of 7 days.\n* `month` - A period of 1 calendar month.\n* `year` - A period of 1 calendar year.',
                      default: undefined,
                    }),
                  ),
                  in: t.Optional(
                    t.UnionEnum(['day', 'week', 'month', 'year'], {
                      example: null,
                      description:
                        '* `day` - A period of 24 hours.\n* `week` - A period of 7 days.\n* `month` - A period of 1 calendar month.\n* `year` - A period of 1 calendar year.',
                      default: undefined,
                    }),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(['day', 'week', 'month', 'year'], {
                      example: null,
                      description:
                        '* `day` - A period of 24 hours.\n* `week` - A period of 7 days.\n* `month` - A period of 1 calendar month.\n* `year` - A period of 1 calendar year.',
                      default: undefined,
                    }),
                  ),
                },
                {
                  example: 'month',
                  description: 'Filter item prices based on their `period_unit`\n.\n',
                  deprecated: false,
                },
              ),
            ),
            period: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  is_not: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  lt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  lte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  gt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  gte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[-?\\d+,-?\\d+\\]$', example: null }),
                  ),
                },
                {
                  example: '3',
                  description: 'Filter item prices based on their `period`\n.\n',
                  deprecated: false,
                },
              ),
            ),
            channel: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['web', 'app_store', 'play_store'], {
                      example: null,
                      description:
                        '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                      default: undefined,
                    }),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(['web', 'app_store', 'play_store'], {
                      example: null,
                      description:
                        '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                      default: undefined,
                    }),
                  ),
                  in: t.Optional(
                    t.UnionEnum(['web', 'app_store', 'play_store'], {
                      example: null,
                      description:
                        '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                      default: undefined,
                    }),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(['web', 'app_store', 'play_store'], {
                      example: null,
                      description:
                        '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                      default: undefined,
                    }),
                  ),
                },
                {
                  example: 'APP STORE',
                  description:
                    'The subscription channel this object originated from and is maintained in.\n',
                  deprecated: false,
                },
              ),
            ),
          },
          { example: null, description: 'Parameters for item_price\n', deprecated: false },
        ),
      ),
    },
    { example: null },
  ),
  export_item_pricesResponse200: t.Object({ export: ExportSchema }, { example: null }),
  export_subscriptionsHeaders: t.Object({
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
  export_subscriptionsBody: t.Object(
    {
      export_type: t.Optional(
        t.UnionEnum(['data', 'import_friendly_data'], {
          example: null,
          description:
            'Determines the format of the data. Returns the export type based on the selected value.\n\n* data - Provides the full set of data for the subscriptions in multiple `.csv` files.\n* import_friendly_data - Provides a `.csv` file whose columns match the [`subscription`](/docs/api/subscriptions/subscription-object) schema. This file format can be readily imported through the UI by using [Bulk Operations](https://www.chargebee.com/docs/bulk-operations.html).\n',
          default: 'data',
          deprecated: false,
        }),
      ),
      item_id: t.Optional(
        t.Object(
          {
            is: t.Optional(t.String({ minLength: 1, example: null })),
            is_not: t.Optional(t.String({ minLength: 1, example: null })),
            starts_with: t.Optional(t.String({ minLength: 1, example: null })),
            in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
            not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
          },
          {
            example: 'silver',
            description:
              'optional, string filter\n\nThe plan item code.\n**Supported operators :**\nis, is_not, starts_with, in, not_in\n\n**Example →**\n*item_id\\[is\\] = "silver"*\n',
            deprecated: false,
          },
        ),
      ),
      item_price_id: t.Optional(
        t.Object(
          {
            is: t.Optional(t.String({ minLength: 1, example: null })),
            is_not: t.Optional(t.String({ minLength: 1, example: null })),
            starts_with: t.Optional(t.String({ minLength: 1, example: null })),
            in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
            not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
          },
          {
            example: 'silver-USD-monthly',
            description:
              'optional, string filter\n\nThe plan item price code.\n**Supported operators :**\nis, is_not, starts_with, in, not_in\n\n**Example →**\n*item_price_id\\[is\\] = "silver-USD-monthly"*\n',
            deprecated: false,
          },
        ),
      ),
      cancel_reason_code: t.Optional(
        t.Object(
          {
            is: t.Optional(t.String({ minLength: 1, example: null })),
            is_not: t.Optional(t.String({ minLength: 1, example: null })),
            starts_with: t.Optional(t.String({ minLength: 1, example: null })),
            in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
            not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
          },
          {
            example: 'Not Paid',
            description:
              'optional, string filter\n\nReason code for canceling the subscription. Must be one from a list of reason codes set in the Chargebee app in **Settings \\> Configure Chargebee \\> Reason Codes \\> Subscriptions \\> Subscription Cancellation** .\nMust be passed if set as mandatory in the app. The codes are case-sensitive.\n**Supported operators :**\nis, is_not, starts_with, in, not_in\n\n**Example →**\n*cancel_reason_code\\[is\\] = "Not Paid"*\n',
            deprecated: false,
          },
        ),
      ),
      subscription: t.Optional(
        t.Object(
          {
            id: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                  not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                },
                {
                  example: '8gsnbYfsMLds',
                  description:
                    'A unique and immutable identifier for the subscription. If not provided, it is autogenerated.\n',
                  deprecated: false,
                },
              ),
            ),
            customer_id: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ minLength: 1, example: null })),
                  is_not: t.Optional(t.String({ minLength: 1, example: null })),
                  starts_with: t.Optional(t.String({ minLength: 1, example: null })),
                  in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                  not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
                },
                {
                  example: '8gsnbYfsMLds',
                  description:
                    'Identifier of the customer with whom this subscription is associated.\n',
                  deprecated: false,
                },
              ),
            ),
            status: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(
                      [
                        'future',
                        'in_trial',
                        'active',
                        'non_renewing',
                        'paused',
                        'cancelled',
                        'transferred',
                      ],
                      {
                        example: null,
                        description:
                          '* `future` - The subscription is scheduled to start at a future date.\n* `in_trial` - The subscription is in trial.\n* `active` - The subscription is active and will be charged for automatically based on the items in it.\n* `non_renewing` - The subscription will be canceled at the end of the current term.\n* `paused` - The subscription is [paused](https://www.chargebee.com/docs/2.0/pause-subscription.html). The subscription will not renew while in this state.\n* `cancelled` - The subscription has been canceled and is no longer in service.\n* `transferred` - The subscription has been transferred to another business entity within the organization.\n',
                        default: undefined,
                      },
                    ),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(
                      [
                        'future',
                        'in_trial',
                        'active',
                        'non_renewing',
                        'paused',
                        'cancelled',
                        'transferred',
                      ],
                      {
                        example: null,
                        description:
                          '* `future` - The subscription is scheduled to start at a future date.\n* `in_trial` - The subscription is in trial.\n* `active` - The subscription is active and will be charged for automatically based on the items in it.\n* `non_renewing` - The subscription will be canceled at the end of the current term.\n* `paused` - The subscription is [paused](https://www.chargebee.com/docs/2.0/pause-subscription.html). The subscription will not renew while in this state.\n* `cancelled` - The subscription has been canceled and is no longer in service.\n* `transferred` - The subscription has been transferred to another business entity within the organization.\n',
                        default: undefined,
                      },
                    ),
                  ),
                  in: t.Optional(
                    t.UnionEnum(
                      [
                        'future',
                        'in_trial',
                        'active',
                        'non_renewing',
                        'paused',
                        'cancelled',
                        'transferred',
                      ],
                      {
                        example: null,
                        description:
                          '* `future` - The subscription is scheduled to start at a future date.\n* `in_trial` - The subscription is in trial.\n* `active` - The subscription is active and will be charged for automatically based on the items in it.\n* `non_renewing` - The subscription will be canceled at the end of the current term.\n* `paused` - The subscription is [paused](https://www.chargebee.com/docs/2.0/pause-subscription.html). The subscription will not renew while in this state.\n* `cancelled` - The subscription has been canceled and is no longer in service.\n* `transferred` - The subscription has been transferred to another business entity within the organization.\n',
                        default: undefined,
                      },
                    ),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(
                      [
                        'future',
                        'in_trial',
                        'active',
                        'non_renewing',
                        'paused',
                        'cancelled',
                        'transferred',
                      ],
                      {
                        example: null,
                        description:
                          '* `future` - The subscription is scheduled to start at a future date.\n* `in_trial` - The subscription is in trial.\n* `active` - The subscription is active and will be charged for automatically based on the items in it.\n* `non_renewing` - The subscription will be canceled at the end of the current term.\n* `paused` - The subscription is [paused](https://www.chargebee.com/docs/2.0/pause-subscription.html). The subscription will not renew while in this state.\n* `cancelled` - The subscription has been canceled and is no longer in service.\n* `transferred` - The subscription has been transferred to another business entity within the organization.\n',
                        default: undefined,
                      },
                    ),
                  ),
                },
                {
                  example: 'active',
                  description: 'Current state of the subscription\n',
                  deprecated: false,
                },
              ),
            ),
            cancel_reason: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(
                      [
                        'not_paid',
                        'no_card',
                        'fraud_review_failed',
                        'non_compliant_eu_customer',
                        'tax_calculation_failed',
                        'currency_incompatible_with_gateway',
                        'non_compliant_customer',
                      ],
                      {
                        example: null,
                        description:
                          '* `not_paid` - Not Paid\n* `no_card` - No Card\n* `fraud_review_failed` - Fraud Review Failed\n* `non_compliant_eu_customer` - Non Compliant EU Customer\n* `tax_calculation_failed` - Tax Calculation Failed\n* `currency_incompatible_with_gateway` - Currency incompatible with Gateway\n* `non_compliant_customer` - Non Compliant Customer',
                        default: undefined,
                      },
                    ),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(
                      [
                        'not_paid',
                        'no_card',
                        'fraud_review_failed',
                        'non_compliant_eu_customer',
                        'tax_calculation_failed',
                        'currency_incompatible_with_gateway',
                        'non_compliant_customer',
                      ],
                      {
                        example: null,
                        description:
                          '* `not_paid` - Not Paid\n* `no_card` - No Card\n* `fraud_review_failed` - Fraud Review Failed\n* `non_compliant_eu_customer` - Non Compliant EU Customer\n* `tax_calculation_failed` - Tax Calculation Failed\n* `currency_incompatible_with_gateway` - Currency incompatible with Gateway\n* `non_compliant_customer` - Non Compliant Customer',
                        default: undefined,
                      },
                    ),
                  ),
                  in: t.Optional(
                    t.UnionEnum(
                      [
                        'not_paid',
                        'no_card',
                        'fraud_review_failed',
                        'non_compliant_eu_customer',
                        'tax_calculation_failed',
                        'currency_incompatible_with_gateway',
                        'non_compliant_customer',
                      ],
                      {
                        example: null,
                        description:
                          '* `not_paid` - Not Paid\n* `no_card` - No Card\n* `fraud_review_failed` - Fraud Review Failed\n* `non_compliant_eu_customer` - Non Compliant EU Customer\n* `tax_calculation_failed` - Tax Calculation Failed\n* `currency_incompatible_with_gateway` - Currency incompatible with Gateway\n* `non_compliant_customer` - Non Compliant Customer',
                        default: undefined,
                      },
                    ),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(
                      [
                        'not_paid',
                        'no_card',
                        'fraud_review_failed',
                        'non_compliant_eu_customer',
                        'tax_calculation_failed',
                        'currency_incompatible_with_gateway',
                        'non_compliant_customer',
                      ],
                      {
                        example: null,
                        description:
                          '* `not_paid` - Not Paid\n* `no_card` - No Card\n* `fraud_review_failed` - Fraud Review Failed\n* `non_compliant_eu_customer` - Non Compliant EU Customer\n* `tax_calculation_failed` - Tax Calculation Failed\n* `currency_incompatible_with_gateway` - Currency incompatible with Gateway\n* `non_compliant_customer` - Non Compliant Customer',
                        default: undefined,
                      },
                    ),
                  ),
                  is_present: t.Optional(
                    t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
                  ),
                },
                {
                  example: 'not_paid',
                  description:
                    'The reason for canceling the subscription. Set by Chargebee automatically.\n',
                  deprecated: false,
                },
              ),
            ),
            remaining_billing_cycles: t.Optional(
              t.Object(
                {
                  is: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  is_not: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  lt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  lte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  gt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  gte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[-?\\d+,-?\\d+\\]$', example: null }),
                  ),
                  is_present: t.Optional(
                    t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
                  ),
                },
                {
                  example: '3',
                  description:
                    '* When the subscription is not on a contract term: this value is the number of billing cycles remaining after the current cycle, at the end of which, the subscription cancels.\n* When the subscription is on a [contract term](/docs/api/contract_terms): this value is the number of billing cycles remaining in the contract term after the current billing cycle.\n',
                  deprecated: false,
                },
              ),
            ),
            created_at: t.Optional(
              t.Object(
                {
                  after: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  before: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  on: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', example: null }),
                  ),
                },
                {
                  example: '1435054328',
                  description: 'The time at which the subscription was created.\n',
                  deprecated: false,
                },
              ),
            ),
            activated_at: t.Optional(
              t.Object(
                {
                  after: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  before: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  on: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', example: null }),
                  ),
                  is_present: t.Optional(
                    t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
                  ),
                },
                {
                  example: '1435054328',
                  description:
                    'Time at which the subscription `status`\nlast changed to\n`active`.\nFor example, this value is updated when an `in_trial`\nor\n`cancelled`\nsubscription activates.\n',
                  deprecated: false,
                },
              ),
            ),
            next_billing_at: t.Optional(
              t.Object(
                {
                  after: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  before: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  on: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', example: null }),
                  ),
                },
                {
                  example: '1435054328',
                  description:
                    'The date/time at which the next billing for the subscription happens. This is usually right after `current_term_end`\nunless multiple subscription terms were invoiced in advance using the `terms_to_charge`\nparameter.\n',
                  deprecated: false,
                },
              ),
            ),
            cancelled_at: t.Optional(
              t.Object(
                {
                  after: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  before: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  on: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', example: null }),
                  ),
                },
                {
                  example: '1435054328',
                  description:
                    'Time at which subscription was cancelled or is set to be cancelled.\n',
                  deprecated: false,
                },
              ),
            ),
            has_scheduled_changes: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
                  ),
                },
                {
                  example: 'true',
                  description:
                    'If `true`\n, there are subscription changes scheduled on next renewal.\n',
                  deprecated: false,
                },
              ),
            ),
            updated_at: t.Optional(
              t.Object(
                {
                  after: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  before: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  on: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
                  between: t.Optional(
                    t.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', example: null }),
                  ),
                },
                {
                  example: '1243545465',
                  description:
                    'To filter based on `updated_at`.\nThis attribute will be present only if the resource has been updated after 2016-09-28. It is advisable when using this filter, to pass the `sort_by`\ninput parameter as `updated_at`\nfor a faster response.\n',
                  deprecated: false,
                },
              ),
            ),
            offline_payment_method: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(
                      [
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
                      ],
                      {
                        example: null,
                        description:
                          '* `no_preference` - No Preference\n* `cash` - Cash\n* `check` - Check\n* `bank_transfer` - Bank Transfer\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `boleto` - Boleto\n* `us_automated_bank_transfer` - US Automated Bank Transfer\n* `eu_automated_bank_transfer` - EU Automated Bank Transfer\n* `uk_automated_bank_transfer` - UK Automated Bank Transfer\n* `jp_automated_bank_transfer` - JP Automated Bank Transfer\n* `mx_automated_bank_transfer` - MX Automated Bank Transfer\n* `custom` - Custom',
                        default: undefined,
                      },
                    ),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(
                      [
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
                      ],
                      {
                        example: null,
                        description:
                          '* `no_preference` - No Preference\n* `cash` - Cash\n* `check` - Check\n* `bank_transfer` - Bank Transfer\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `boleto` - Boleto\n* `us_automated_bank_transfer` - US Automated Bank Transfer\n* `eu_automated_bank_transfer` - EU Automated Bank Transfer\n* `uk_automated_bank_transfer` - UK Automated Bank Transfer\n* `jp_automated_bank_transfer` - JP Automated Bank Transfer\n* `mx_automated_bank_transfer` - MX Automated Bank Transfer\n* `custom` - Custom',
                        default: undefined,
                      },
                    ),
                  ),
                  in: t.Optional(
                    t.UnionEnum(
                      [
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
                      ],
                      {
                        example: null,
                        description:
                          '* `no_preference` - No Preference\n* `cash` - Cash\n* `check` - Check\n* `bank_transfer` - Bank Transfer\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `boleto` - Boleto\n* `us_automated_bank_transfer` - US Automated Bank Transfer\n* `eu_automated_bank_transfer` - EU Automated Bank Transfer\n* `uk_automated_bank_transfer` - UK Automated Bank Transfer\n* `jp_automated_bank_transfer` - JP Automated Bank Transfer\n* `mx_automated_bank_transfer` - MX Automated Bank Transfer\n* `custom` - Custom',
                        default: undefined,
                      },
                    ),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(
                      [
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
                      ],
                      {
                        example: null,
                        description:
                          '* `no_preference` - No Preference\n* `cash` - Cash\n* `check` - Check\n* `bank_transfer` - Bank Transfer\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `boleto` - Boleto\n* `us_automated_bank_transfer` - US Automated Bank Transfer\n* `eu_automated_bank_transfer` - EU Automated Bank Transfer\n* `uk_automated_bank_transfer` - UK Automated Bank Transfer\n* `jp_automated_bank_transfer` - JP Automated Bank Transfer\n* `mx_automated_bank_transfer` - MX Automated Bank Transfer\n* `custom` - Custom',
                        default: undefined,
                      },
                    ),
                  ),
                },
                {
                  example: 'cash',
                  description: 'The preferred offline payment method for the subscription.\n',
                  deprecated: false,
                },
              ),
            ),
            auto_close_invoices: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
                  ),
                },
                {
                  example: 'true',
                  description:
                    'Set to `false`\nto override for this subscription, the [site-level setting](https://www.chargebee.com/docs/billing/2.0/usage-based-billing/metered_billing#configuring-metered-billing)\nfor auto-closing invoices. Only applicable when auto-closing invoices has been enabled for the site. This attribute has a higher precedence than the same attribute at the [customer level](/docs/api/customers/customer-object#auto_close_invoices)\n.\n',
                  deprecated: false,
                },
              ),
            ),
            channel: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['web', 'app_store', 'play_store'], {
                      example: null,
                      description:
                        '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                      default: undefined,
                    }),
                  ),
                  is_not: t.Optional(
                    t.UnionEnum(['web', 'app_store', 'play_store'], {
                      example: null,
                      description:
                        '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                      default: undefined,
                    }),
                  ),
                  in: t.Optional(
                    t.UnionEnum(['web', 'app_store', 'play_store'], {
                      example: null,
                      description:
                        '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                      default: undefined,
                    }),
                  ),
                  not_in: t.Optional(
                    t.UnionEnum(['web', 'app_store', 'play_store'], {
                      example: null,
                      description:
                        '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                      default: undefined,
                    }),
                  ),
                },
                {
                  example: 'APP STORE',
                  description:
                    'The subscription channel this object originated from and is maintained in.\n',
                  deprecated: false,
                },
              ),
            ),
            decommissioned: t.Optional(
              t.Object(
                {
                  is: t.Optional(
                    t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
                  ),
                },
                {
                  example: 'true',
                  description:
                    'Specifies whether a cancelled subscription is decommissioned or not',
                  deprecated: false,
                },
              ),
            ),
          },
          { example: null, description: 'Parameters for subscription\n', deprecated: false },
        ),
      ),
    },
    { example: null },
  ),
  export_subscriptionsResponse200: t.Object({ export: ExportSchema }, { example: null }),
} as const

export type ExportsModel = {
  [k in keyof typeof ExportsModel]: UnwrapSchema<(typeof ExportsModel)[k]>
}
