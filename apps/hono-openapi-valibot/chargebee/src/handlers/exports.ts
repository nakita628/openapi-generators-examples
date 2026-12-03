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
  ExportSchema,
} from '../components'

export const exportsHandler = new Hono()
  .post(
    '/exports/customers',
    describeRoute({
      tags: ['exports'],
      summary: 'Export customers',
      description:
        'This API triggers export of customer data. The exported zip file contains CSV files with customer-related data.\n',
      operationId: 'export_customers',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    export: v.pipe(
                      ExportSchema,
                      v.description('Resource object representing export\n'),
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
          export_type: v.pipe(
            v.optional(v.picklist(['data', 'import_friendly_data']), 'data'),
            v.description(
              'Determines the format of the data. Returns the export type based on the selected value.\n\n* data - Provides the full set of data for the customers in multiple `.csv` files.\n* import_friendly_data - Provides a `.csv` file whose columns match the [`customer`](/docs/api/customers/customer-object) schema. This file format can be readily imported through the UI by using [Bulk Operations](https://www.chargebee.com/docs/bulk-operations.html).\n',
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
          business_entity_id: v.optional(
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
                }),
              ),
              v.description(
                'optional, string filter\n\nThe unique ID of the\n[business entity](/docs/api/getting-started)\nof this subscription. This is always the same as the\n[business entity](/docs/api/subscriptions/subscription-object#customer_id)\nof the customer.\n\n**Supported operators :**\nis, is_not, starts_with\n\n**Example →**\n*business_entity_id\\[is\\] = "business_entity_id"*\n',
              ),
              v.metadata({ examples: ['business_entity_id'], deprecated: false }),
            ),
          ),
          customer: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(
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
                    v.description('Identifier of the customer.\n'),
                    v.metadata({ examples: ['9bsvnHgsvmsI'], deprecated: false }),
                  ),
                  first_name: v.pipe(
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
                        is_present: v.pipe(
                          v.picklist(['true', 'false']),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description('First name of the customer\n'),
                    v.metadata({ examples: ['John'], deprecated: false }),
                  ),
                  last_name: v.pipe(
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
                        is_present: v.pipe(
                          v.picklist(['true', 'false']),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description('Last name of the customer\n'),
                    v.metadata({ examples: ['Clint'], deprecated: false }),
                  ),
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
                        is_present: v.pipe(
                          v.picklist(['true', 'false']),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description(
                      'Email of the customer. Configured email notifications will be sent to this email.\n',
                    ),
                    v.metadata({ examples: ['john@test.com'], deprecated: false }),
                  ),
                  company: v.pipe(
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
                        is_present: v.pipe(
                          v.picklist(['true', 'false']),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description('Company name of the customer.\n'),
                    v.metadata({ examples: ['Globex Corp'], deprecated: false }),
                  ),
                  phone: v.pipe(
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
                        is_present: v.pipe(
                          v.picklist(['true', 'false']),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description('Phone number of the customer\n'),
                    v.metadata({ examples: ['(541) 754-3010'], deprecated: false }),
                  ),
                  auto_collection: v.pipe(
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
                    v.description(
                      'Whether payments needs to be collected automatically for this customer\n',
                    ),
                    v.metadata({ examples: ['on'], deprecated: false }),
                  ),
                  taxability: v.pipe(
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
                    v.description(
                      'Specifies if the customer is liable for tax. Possible values are : taxable, exempt, zero_rated.\n',
                    ),
                    v.metadata({ examples: ['taxable'], deprecated: false }),
                  ),
                  created_at: v.pipe(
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
                    v.description('Timestamp indicating when this customer resource is created.\n'),
                    v.metadata({ examples: ['1435054328'], deprecated: false }),
                  ),
                  updated_at: v.pipe(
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
                    v.description(
                      'To filter based on `updated_at`.\nThis attribute will be present only if the resource has been updated after 2016-09-28. It is advisable when using this filter, to pass the `sort_by`\ninput parameter as `updated_at`\nfor a faster response.\n',
                    ),
                    v.metadata({ examples: ['1243545465'], deprecated: false }),
                  ),
                  offline_payment_method: v.pipe(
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
                    v.description('The preferred offline payment method for the customer.\n'),
                    v.metadata({ examples: ['cash'], deprecated: false }),
                  ),
                  auto_close_invoices: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: [null] })),
                      }),
                    ),
                    v.description(
                      'Override for this customer, the [site-level setting](https://www.chargebee.com/docs/billing/2.0/usage-based-billing/metered_billing#configuring-metered-billing)\nfor auto-closing invoices. Only applicable when auto-closing invoices has been enabled for the site. This attribute is also available at the [subscription level](/docs/api/subscriptions/subscription-object#auto_close_invoices)\nwhich takes precedence.\n',
                    ),
                    v.metadata({ examples: ['true'], deprecated: false }),
                  ),
                  channel: v.pipe(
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
                    v.description(
                      'The subscription channel this object originated from and is maintained in.\n',
                    ),
                    v.metadata({ examples: ['APP STORE'], deprecated: false }),
                  ),
                }),
              ),
              v.description('Parameters for customer\n'),
              v.metadata({ examples: [null], deprecated: false }),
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
              v.description('Parameters for relationship\n'),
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
    '/exports/attached_items',
    describeRoute({
      tags: ['exports'],
      summary: 'Export attached items',
      description:
        'This API triggers export of attached item data. The exported zip file contains CSV files with attached item-related data.\n',
      operationId: 'export_attached_items',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    export: v.pipe(
                      ExportSchema,
                      v.description('Resource object representing export\n'),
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
        v.partial(
          v.object({
            item_type: v.pipe(
              v.partial(
                v.object({
                  is: v.pipe(
                    v.picklist(['plan', 'addon', 'charge']),
                    v.description(
                      '* `plan` - An essential component of a subscription. Every subscription has exactly one plan. It has a recurring charge and its period defines the billing period of the subscription.\n* `addon` - A recurring component that can be added to a subscription in addition to its plan.\n* `charge` - A non-recurring component that can be added to a subscription in addition to its plan. An charge can also be applied to a customer [directly](./invoices?prod_cat_ver=2#create_invoice_for_a_charge-item) without being applied to a subscription.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                  is_not: v.pipe(
                    v.picklist(['plan', 'addon', 'charge']),
                    v.description(
                      '* `plan` - An essential component of a subscription. Every subscription has exactly one plan. It has a recurring charge and its period defines the billing period of the subscription.\n* `addon` - A recurring component that can be added to a subscription in addition to its plan.\n* `charge` - A non-recurring component that can be added to a subscription in addition to its plan. An charge can also be applied to a customer [directly](./invoices?prod_cat_ver=2#create_invoice_for_a_charge-item) without being applied to a subscription.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                  in: v.pipe(
                    v.picklist(['plan', 'addon', 'charge']),
                    v.description(
                      '* `plan` - An essential component of a subscription. Every subscription has exactly one plan. It has a recurring charge and its period defines the billing period of the subscription.\n* `addon` - A recurring component that can be added to a subscription in addition to its plan.\n* `charge` - A non-recurring component that can be added to a subscription in addition to its plan. An charge can also be applied to a customer [directly](./invoices?prod_cat_ver=2#create_invoice_for_a_charge-item) without being applied to a subscription.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                  not_in: v.pipe(
                    v.picklist(['plan', 'addon', 'charge']),
                    v.description(
                      '* `plan` - An essential component of a subscription. Every subscription has exactly one plan. It has a recurring charge and its period defines the billing period of the subscription.\n* `addon` - A recurring component that can be added to a subscription in addition to its plan.\n* `charge` - A non-recurring component that can be added to a subscription in addition to its plan. An charge can also be applied to a customer [directly](./invoices?prod_cat_ver=2#create_invoice_for_a_charge-item) without being applied to a subscription.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                }),
              ),
              v.description(
                'optional, enumerated string filter\n\nTo filter based on the type of of the attached item. Possible values are : `addon`\n, `charge`.\nPossible values are : plan, addon, charge.\n\n**Supported operators :**\nis, is_not, in, not_in\n\n**Example →**\n*item_type\\[is_not\\] = "plan"*\n',
              ),
              v.metadata({ examples: ['plan'], deprecated: false }),
            ),
            attached_item: v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(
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
                    v.description('Filter attached items based on their id.\n'),
                    v.metadata({
                      examples: ['bec0c324-adb6-44d3-ad4f-694f449be97c'],
                      deprecated: false,
                    }),
                  ),
                  item_id: v.pipe(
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
                    v.description(
                      'Filter attached items based on the `item_id`\nof the item being attached.\n',
                    ),
                    v.metadata({ examples: ['basic'], deprecated: false }),
                  ),
                  type: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.picklist(['recommended', 'mandatory', 'optional']),
                          v.description(
                            '* `recommended` - The addon is recommended to go with the plan-item when using [Checkout](https://www.chargebee.com/docs/2.0/configure-inapp.html#fundamental-settings_recommending-addons-in-checkout) or [Portal](https://www.chargebee.com/docs/2.0/inapp-self-serve-portal.html#allow-change-subscription).\n* `mandatory` - The addon is attached automatically to the subscription for the plan-item unless [explicitly removed](./subscriptions?prod_cat_ver=2) via API.\n* `optional` - The addon is neither mandatory, nor recommended. This allows you to attach an addon so you can specify a `quantity` and `billing_cycles` for the addon, for when it is applied to subscriptions with the plan.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.picklist(['recommended', 'mandatory', 'optional']),
                          v.description(
                            '* `recommended` - The addon is recommended to go with the plan-item when using [Checkout](https://www.chargebee.com/docs/2.0/configure-inapp.html#fundamental-settings_recommending-addons-in-checkout) or [Portal](https://www.chargebee.com/docs/2.0/inapp-self-serve-portal.html#allow-change-subscription).\n* `mandatory` - The addon is attached automatically to the subscription for the plan-item unless [explicitly removed](./subscriptions?prod_cat_ver=2) via API.\n* `optional` - The addon is neither mandatory, nor recommended. This allows you to attach an addon so you can specify a `quantity` and `billing_cycles` for the addon, for when it is applied to subscriptions with the plan.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        in: v.pipe(
                          v.picklist(['recommended', 'mandatory', 'optional']),
                          v.description(
                            '* `recommended` - The addon is recommended to go with the plan-item when using [Checkout](https://www.chargebee.com/docs/2.0/configure-inapp.html#fundamental-settings_recommending-addons-in-checkout) or [Portal](https://www.chargebee.com/docs/2.0/inapp-self-serve-portal.html#allow-change-subscription).\n* `mandatory` - The addon is attached automatically to the subscription for the plan-item unless [explicitly removed](./subscriptions?prod_cat_ver=2) via API.\n* `optional` - The addon is neither mandatory, nor recommended. This allows you to attach an addon so you can specify a `quantity` and `billing_cycles` for the addon, for when it is applied to subscriptions with the plan.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        not_in: v.pipe(
                          v.picklist(['recommended', 'mandatory', 'optional']),
                          v.description(
                            '* `recommended` - The addon is recommended to go with the plan-item when using [Checkout](https://www.chargebee.com/docs/2.0/configure-inapp.html#fundamental-settings_recommending-addons-in-checkout) or [Portal](https://www.chargebee.com/docs/2.0/inapp-self-serve-portal.html#allow-change-subscription).\n* `mandatory` - The addon is attached automatically to the subscription for the plan-item unless [explicitly removed](./subscriptions?prod_cat_ver=2) via API.\n* `optional` - The addon is neither mandatory, nor recommended. This allows you to attach an addon so you can specify a `quantity` and `billing_cycles` for the addon, for when it is applied to subscriptions with the plan.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description(
                      'Filter attached items based on the `type`\nof attached item. Possible values are : `recommended`\n, `mandatory`\n, `optional`\n.\n',
                    ),
                    v.metadata({ examples: ['mandatory'], deprecated: false }),
                  ),
                  charge_on_event: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.picklist([
                            'subscription_creation',
                            'subscription_trial_start',
                            'plan_activation',
                            'subscription_activation',
                            'contract_termination',
                            'on_demand',
                          ]),
                          v.description(
                            '* `subscription_creation` - the time of creation of the subscription.\n* `subscription_trial_start` - the time when the trial period of the subscription begins.\n* `plan_activation` - same as subscription activation, but also includes the case when the plan-item of the subscription is changed.\n* `subscription_activation` - the moment a subscription enters an `active` or `non-renewing` state. Also includes reactivations of canceled subscriptions.\n* `contract_termination` - when a contract term is [terminated](./subscriptions?prod_cat_ver=2#cancel_subscription_for_items_contract_term_cancel_option).\n* `on_demand` - Item can be charged on demand\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.picklist([
                            'subscription_creation',
                            'subscription_trial_start',
                            'plan_activation',
                            'subscription_activation',
                            'contract_termination',
                            'on_demand',
                          ]),
                          v.description(
                            '* `subscription_creation` - the time of creation of the subscription.\n* `subscription_trial_start` - the time when the trial period of the subscription begins.\n* `plan_activation` - same as subscription activation, but also includes the case when the plan-item of the subscription is changed.\n* `subscription_activation` - the moment a subscription enters an `active` or `non-renewing` state. Also includes reactivations of canceled subscriptions.\n* `contract_termination` - when a contract term is [terminated](./subscriptions?prod_cat_ver=2#cancel_subscription_for_items_contract_term_cancel_option).\n* `on_demand` - Item can be charged on demand\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        in: v.pipe(
                          v.picklist([
                            'subscription_creation',
                            'subscription_trial_start',
                            'plan_activation',
                            'subscription_activation',
                            'contract_termination',
                            'on_demand',
                          ]),
                          v.description(
                            '* `subscription_creation` - the time of creation of the subscription.\n* `subscription_trial_start` - the time when the trial period of the subscription begins.\n* `plan_activation` - same as subscription activation, but also includes the case when the plan-item of the subscription is changed.\n* `subscription_activation` - the moment a subscription enters an `active` or `non-renewing` state. Also includes reactivations of canceled subscriptions.\n* `contract_termination` - when a contract term is [terminated](./subscriptions?prod_cat_ver=2#cancel_subscription_for_items_contract_term_cancel_option).\n* `on_demand` - Item can be charged on demand\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        not_in: v.pipe(
                          v.picklist([
                            'subscription_creation',
                            'subscription_trial_start',
                            'plan_activation',
                            'subscription_activation',
                            'contract_termination',
                            'on_demand',
                          ]),
                          v.description(
                            '* `subscription_creation` - the time of creation of the subscription.\n* `subscription_trial_start` - the time when the trial period of the subscription begins.\n* `plan_activation` - same as subscription activation, but also includes the case when the plan-item of the subscription is changed.\n* `subscription_activation` - the moment a subscription enters an `active` or `non-renewing` state. Also includes reactivations of canceled subscriptions.\n* `contract_termination` - when a contract term is [terminated](./subscriptions?prod_cat_ver=2#cancel_subscription_for_items_contract_term_cancel_option).\n* `on_demand` - Item can be charged on demand\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description(
                      'Indicates when the item is charged. This attribute only applies to charge-items.\n',
                    ),
                    v.metadata({ examples: ['subscription_creation'], deprecated: false }),
                  ),
                  updated_at: v.pipe(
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
                    v.description(
                      'Filter attached items based on when the attached items were last updated.\n',
                    ),
                    v.metadata({ examples: ['1243545465'], deprecated: false }),
                  ),
                  parent_item_id: v.pipe(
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
                    v.description('The id of the plan-item to which the item is attached.\n'),
                    v.metadata({ examples: ['silver'], deprecated: false }),
                  ),
                }),
              ),
              v.description('Parameters for attached_item\n'),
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
    '/exports/transactions',
    describeRoute({
      tags: ['exports'],
      summary: 'Export transactions',
      description:
        'This API triggers export of transaction data. The exported zip file contains CSV files with transaction-related data.\n',
      operationId: 'export_transactions',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    export: v.pipe(
                      ExportSchema,
                      v.description('Resource object representing export\n'),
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
        v.partial(
          v.object({
            transaction: v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(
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
                    v.description('Uniquely identifies the transaction.\n'),
                    v.metadata({ examples: ['txn_88ybdbsnvf2'], deprecated: false }),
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
                        is_present: v.pipe(
                          v.picklist(['true', 'false']),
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
                    v.description(
                      'Identifier of the customer for which this transaction is made\n',
                    ),
                    v.metadata({ examples: ['5hjdk8nOpd'], deprecated: false }),
                  ),
                  subscription_id: v.pipe(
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
                        is_present: v.pipe(
                          v.picklist(['true', 'false']),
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
                    v.description(
                      'Identifier of the subscription for which this transaction is made.\n',
                    ),
                    v.metadata({ examples: ['5hjdk8nOpd'], deprecated: false }),
                  ),
                  payment_source_id: v.pipe(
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
                        is_present: v.pipe(
                          v.picklist(['true', 'false']),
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
                    v.description('To filter based on Transaction payment source id.\n'),
                    v.metadata({ examples: ['pm_3Nl8XXUQUXDVFa2'], deprecated: false }),
                  ),
                  payment_method: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.picklist([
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
                          ]),
                          v.description(
                            "* `card` - Card\n* `cash` - Cash\n* `check` - Check\n* `chargeback` - Only applicable for a transaction of [type](transactions#transaction_type) = `refund`. This value is set by Chargebee when an automated [chargeback](https://www.chargebee.com/docs/chargeback.html#chargeback-process) occurs. You can also set this explicitly when [recording a refund](transactions#record_an_offline_refund).\n* `bank_transfer` - Bank Transfer\n* `amazon_payments` - Amazon Payments\n* `paypal_express_checkout` - Paypal Express Checkout\n* `direct_debit` - Direct Debit\n* `alipay` - Alipay\n* `unionpay` - Unionpay\n* `apple_pay` - Apple Pay\n* `wechat_pay` - WeChat Pay\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `ideal` - IDEAL\n* `google_pay` - Google Pay\n* `sofort` - Sofort\n* `bancontact` - Bancontact\n* `giropay` - giropay\n* `dotpay` - Dotpay\n* `other` - Payment Methods other than the above types\n* `app_store` - **(Deprecated)** App Store\n* `upi` - upi\n* `netbanking_emandates` - netbanking_emandates\n* `play_store` - **(Deprecated)** Play Store\n* `custom` - Custom\n* `boleto` - boleto\n* `venmo` - Venmo\n* `pay_to` - PayTo\n* `faster_payments` - Faster Payments\n* `sepa_instant_transfer` - Sepa Instant Transfer\n* `automated_bank_transfer` - Automated Bank Transfer\n* `klarna_pay_now` - Klarna Pay Now\n* `online_banking_poland` - Online Banking Poland\n* `payconiq_by_bancontact` - Payconiq by Bancontact\n* `electronic_payment_standard` - Payments made via Electronic Payment Standard.\n* `kbc_payment_button` - Payments made via KBC Payment Button.\n* `pay_by_bank` - Payments made via Pay By Bank.\n* `trustly` - Payments made via Trustly.\n* `stablecoin` - Stablecoin\n* `kakao_pay` - Kakao Pay\n* `naver_pay` - Naver Pay\n* `revolut_pay` - Revolut Pay\n* `cash_app_pay` - Cash App Pay\n* `pix` - Payments made via Pix\n* `twint` - Twint\n* `go_pay` - Go Pay\n* `grab_pay` - Grab Pay\n* `pay_co` - Pay Co\n* `after_pay` - After Pay\n* `swish` - Swish\n* `payme` - PayMe\n* `klarna` - Payments made via Klarna\n* `alipay_hk` - Alipay HK\n* `paypay` - PayPay\n* `gcash` - GCash\n* `south_korean_cards` - Payments made via South Korean Cards\n* `paynow` - Payments made via PayNow\n* `bizum` - Payments made via Bizum\n* `promptpay` - Payments made via PromptPay\n* `dana` - Dana\n* `touch_n_go` - Touch 'n Go\n* `tamara` - Tamara\n* `qpay` - Qpay\n* `ovo` - OVO\n* `momo` - MoMo\n* `mercado_pago` - Mercado Pago\n* `nequi` - Nequi\n* `nupay` - NuPay\n* `picpay` - PicPay\n* `thai_qr` - Thai QR\n* `blik` - BLIK\n* `fpx` - FPX\n* `wero` - Wero\n* `p24` - Przelewy24 (P24)\n* `affirm_pay` - Affirm Pay\n* `rakuten_pay` - Rakuten Pay\n",
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.picklist([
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
                          ]),
                          v.description(
                            "* `card` - Card\n* `cash` - Cash\n* `check` - Check\n* `chargeback` - Only applicable for a transaction of [type](transactions#transaction_type) = `refund`. This value is set by Chargebee when an automated [chargeback](https://www.chargebee.com/docs/chargeback.html#chargeback-process) occurs. You can also set this explicitly when [recording a refund](transactions#record_an_offline_refund).\n* `bank_transfer` - Bank Transfer\n* `amazon_payments` - Amazon Payments\n* `paypal_express_checkout` - Paypal Express Checkout\n* `direct_debit` - Direct Debit\n* `alipay` - Alipay\n* `unionpay` - Unionpay\n* `apple_pay` - Apple Pay\n* `wechat_pay` - WeChat Pay\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `ideal` - IDEAL\n* `google_pay` - Google Pay\n* `sofort` - Sofort\n* `bancontact` - Bancontact\n* `giropay` - giropay\n* `dotpay` - Dotpay\n* `other` - Payment Methods other than the above types\n* `app_store` - **(Deprecated)** App Store\n* `upi` - upi\n* `netbanking_emandates` - netbanking_emandates\n* `play_store` - **(Deprecated)** Play Store\n* `custom` - Custom\n* `boleto` - boleto\n* `venmo` - Venmo\n* `pay_to` - PayTo\n* `faster_payments` - Faster Payments\n* `sepa_instant_transfer` - Sepa Instant Transfer\n* `automated_bank_transfer` - Automated Bank Transfer\n* `klarna_pay_now` - Klarna Pay Now\n* `online_banking_poland` - Online Banking Poland\n* `payconiq_by_bancontact` - Payconiq by Bancontact\n* `electronic_payment_standard` - Payments made via Electronic Payment Standard.\n* `kbc_payment_button` - Payments made via KBC Payment Button.\n* `pay_by_bank` - Payments made via Pay By Bank.\n* `trustly` - Payments made via Trustly.\n* `stablecoin` - Stablecoin\n* `kakao_pay` - Kakao Pay\n* `naver_pay` - Naver Pay\n* `revolut_pay` - Revolut Pay\n* `cash_app_pay` - Cash App Pay\n* `pix` - Payments made via Pix\n* `twint` - Twint\n* `go_pay` - Go Pay\n* `grab_pay` - Grab Pay\n* `pay_co` - Pay Co\n* `after_pay` - After Pay\n* `swish` - Swish\n* `payme` - PayMe\n* `klarna` - Payments made via Klarna\n* `alipay_hk` - Alipay HK\n* `paypay` - PayPay\n* `gcash` - GCash\n* `south_korean_cards` - Payments made via South Korean Cards\n* `paynow` - Payments made via PayNow\n* `bizum` - Payments made via Bizum\n* `promptpay` - Payments made via PromptPay\n* `dana` - Dana\n* `touch_n_go` - Touch 'n Go\n* `tamara` - Tamara\n* `qpay` - Qpay\n* `ovo` - OVO\n* `momo` - MoMo\n* `mercado_pago` - Mercado Pago\n* `nequi` - Nequi\n* `nupay` - NuPay\n* `picpay` - PicPay\n* `thai_qr` - Thai QR\n* `blik` - BLIK\n* `fpx` - FPX\n* `wero` - Wero\n* `p24` - Przelewy24 (P24)\n* `affirm_pay` - Affirm Pay\n* `rakuten_pay` - Rakuten Pay\n",
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        in: v.pipe(
                          v.picklist([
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
                          ]),
                          v.description(
                            "* `card` - Card\n* `cash` - Cash\n* `check` - Check\n* `chargeback` - Only applicable for a transaction of [type](transactions#transaction_type) = `refund`. This value is set by Chargebee when an automated [chargeback](https://www.chargebee.com/docs/chargeback.html#chargeback-process) occurs. You can also set this explicitly when [recording a refund](transactions#record_an_offline_refund).\n* `bank_transfer` - Bank Transfer\n* `amazon_payments` - Amazon Payments\n* `paypal_express_checkout` - Paypal Express Checkout\n* `direct_debit` - Direct Debit\n* `alipay` - Alipay\n* `unionpay` - Unionpay\n* `apple_pay` - Apple Pay\n* `wechat_pay` - WeChat Pay\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `ideal` - IDEAL\n* `google_pay` - Google Pay\n* `sofort` - Sofort\n* `bancontact` - Bancontact\n* `giropay` - giropay\n* `dotpay` - Dotpay\n* `other` - Payment Methods other than the above types\n* `app_store` - **(Deprecated)** App Store\n* `upi` - upi\n* `netbanking_emandates` - netbanking_emandates\n* `play_store` - **(Deprecated)** Play Store\n* `custom` - Custom\n* `boleto` - boleto\n* `venmo` - Venmo\n* `pay_to` - PayTo\n* `faster_payments` - Faster Payments\n* `sepa_instant_transfer` - Sepa Instant Transfer\n* `automated_bank_transfer` - Automated Bank Transfer\n* `klarna_pay_now` - Klarna Pay Now\n* `online_banking_poland` - Online Banking Poland\n* `payconiq_by_bancontact` - Payconiq by Bancontact\n* `electronic_payment_standard` - Payments made via Electronic Payment Standard.\n* `kbc_payment_button` - Payments made via KBC Payment Button.\n* `pay_by_bank` - Payments made via Pay By Bank.\n* `trustly` - Payments made via Trustly.\n* `stablecoin` - Stablecoin\n* `kakao_pay` - Kakao Pay\n* `naver_pay` - Naver Pay\n* `revolut_pay` - Revolut Pay\n* `cash_app_pay` - Cash App Pay\n* `pix` - Payments made via Pix\n* `twint` - Twint\n* `go_pay` - Go Pay\n* `grab_pay` - Grab Pay\n* `pay_co` - Pay Co\n* `after_pay` - After Pay\n* `swish` - Swish\n* `payme` - PayMe\n* `klarna` - Payments made via Klarna\n* `alipay_hk` - Alipay HK\n* `paypay` - PayPay\n* `gcash` - GCash\n* `south_korean_cards` - Payments made via South Korean Cards\n* `paynow` - Payments made via PayNow\n* `bizum` - Payments made via Bizum\n* `promptpay` - Payments made via PromptPay\n* `dana` - Dana\n* `touch_n_go` - Touch 'n Go\n* `tamara` - Tamara\n* `qpay` - Qpay\n* `ovo` - OVO\n* `momo` - MoMo\n* `mercado_pago` - Mercado Pago\n* `nequi` - Nequi\n* `nupay` - NuPay\n* `picpay` - PicPay\n* `thai_qr` - Thai QR\n* `blik` - BLIK\n* `fpx` - FPX\n* `wero` - Wero\n* `p24` - Przelewy24 (P24)\n* `affirm_pay` - Affirm Pay\n* `rakuten_pay` - Rakuten Pay\n",
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        not_in: v.pipe(
                          v.picklist([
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
                          ]),
                          v.description(
                            "* `card` - Card\n* `cash` - Cash\n* `check` - Check\n* `chargeback` - Only applicable for a transaction of [type](transactions#transaction_type) = `refund`. This value is set by Chargebee when an automated [chargeback](https://www.chargebee.com/docs/chargeback.html#chargeback-process) occurs. You can also set this explicitly when [recording a refund](transactions#record_an_offline_refund).\n* `bank_transfer` - Bank Transfer\n* `amazon_payments` - Amazon Payments\n* `paypal_express_checkout` - Paypal Express Checkout\n* `direct_debit` - Direct Debit\n* `alipay` - Alipay\n* `unionpay` - Unionpay\n* `apple_pay` - Apple Pay\n* `wechat_pay` - WeChat Pay\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `ideal` - IDEAL\n* `google_pay` - Google Pay\n* `sofort` - Sofort\n* `bancontact` - Bancontact\n* `giropay` - giropay\n* `dotpay` - Dotpay\n* `other` - Payment Methods other than the above types\n* `app_store` - **(Deprecated)** App Store\n* `upi` - upi\n* `netbanking_emandates` - netbanking_emandates\n* `play_store` - **(Deprecated)** Play Store\n* `custom` - Custom\n* `boleto` - boleto\n* `venmo` - Venmo\n* `pay_to` - PayTo\n* `faster_payments` - Faster Payments\n* `sepa_instant_transfer` - Sepa Instant Transfer\n* `automated_bank_transfer` - Automated Bank Transfer\n* `klarna_pay_now` - Klarna Pay Now\n* `online_banking_poland` - Online Banking Poland\n* `payconiq_by_bancontact` - Payconiq by Bancontact\n* `electronic_payment_standard` - Payments made via Electronic Payment Standard.\n* `kbc_payment_button` - Payments made via KBC Payment Button.\n* `pay_by_bank` - Payments made via Pay By Bank.\n* `trustly` - Payments made via Trustly.\n* `stablecoin` - Stablecoin\n* `kakao_pay` - Kakao Pay\n* `naver_pay` - Naver Pay\n* `revolut_pay` - Revolut Pay\n* `cash_app_pay` - Cash App Pay\n* `pix` - Payments made via Pix\n* `twint` - Twint\n* `go_pay` - Go Pay\n* `grab_pay` - Grab Pay\n* `pay_co` - Pay Co\n* `after_pay` - After Pay\n* `swish` - Swish\n* `payme` - PayMe\n* `klarna` - Payments made via Klarna\n* `alipay_hk` - Alipay HK\n* `paypay` - PayPay\n* `gcash` - GCash\n* `south_korean_cards` - Payments made via South Korean Cards\n* `paynow` - Payments made via PayNow\n* `bizum` - Payments made via Bizum\n* `promptpay` - Payments made via PromptPay\n* `dana` - Dana\n* `touch_n_go` - Touch 'n Go\n* `tamara` - Tamara\n* `qpay` - Qpay\n* `ovo` - OVO\n* `momo` - MoMo\n* `mercado_pago` - Mercado Pago\n* `nequi` - Nequi\n* `nupay` - NuPay\n* `picpay` - PicPay\n* `thai_qr` - Thai QR\n* `blik` - BLIK\n* `fpx` - FPX\n* `wero` - Wero\n* `p24` - Przelewy24 (P24)\n* `affirm_pay` - Affirm Pay\n* `rakuten_pay` - Rakuten Pay\n",
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description('The payment method of this transaction\n'),
                    v.metadata({ examples: ['card'], deprecated: false }),
                  ),
                  gateway: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.picklist([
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
                          ]),
                          v.description(
                            '* `chargebee` - Chargebee test gateway.\n* `chargebee_payments` - Chargebee Pay gateway\n* `adyen` - Adyen is a payment gateway.\n* `stripe` - Stripe is a payment gateway.\n* `wepay` - WePay is a payment gateway.\n* `braintree` - Braintree is a payment gateway.\n* `authorize_net` - Authorize.net is a payment gateway\n* `paypal_pro` - PayPal Pro Account is a payment gateway.\n* `pin` - Pin is a payment gateway\n* `eway` - eWAY Account is a payment gateway.\n* `eway_rapid` - eWAY Rapid is a payment gateway.\n* `worldpay` - WorldPay is a payment gateway\n* `balanced_payments` - Balanced is a payment gateway\n* `beanstream` - Bambora(formerly known as Beanstream) is a payment gateway.\n* `bluepay` - BluePay is a payment gateway.\n* `elavon` - Elavon Virtual Merchant is a payment solution.\n* `first_data_global` - First Data Global Gateway Virtual Terminal Account\n* `hdfc` - HDFC Account is a payment gateway.\n* `migs` - MasterCard Internet Gateway Service payment gateway.\n* `nmi` - NMI is a payment gateway.\n* `ogone` - Ingenico ePayments (formerly known as Ogone) is a payment gateway.\n* `paymill` - PAYMILL is a payment gateway.\n* `paypal_payflow_pro` - PayPal Payflow Pro is a payment gateway.\n* `sage_pay` - Sage Pay is a payment gateway.\n* `tco` - 2Checkout is a payment gateway.\n* `wirecard` - WireCard Account is a payment service provider.\n* `amazon_payments` - Amazon Payments is a payment service provider.\n* `paypal_express_checkout` - PayPal Express Checkout is a payment gateway.\n* `gocardless` - GoCardless is a payment service provider.\n* `orbital` - Chase Paymentech(Orbital) is a payment gateway.\n* `moneris_us` - Moneris USA is a payment gateway.\n* `moneris` - Moneris is a payment gateway.\n* `bluesnap` - BlueSnap is a payment gateway.\n* `cybersource` - CyberSource is a payment gateway.\n* `vantiv` - Vantiv is a payment gateway.\n* `checkout_com` - Checkout.com is a payment gateway.\n* `paypal` - PayPal Commerce is a payment gateway.\n* `ingenico_direct` - Worldline Online Payments is a payment gateway.\n* `exact` - Exact Payments is a payment gateway.\n* `mollie` - Mollie is a payment gateway.\n* `quickbooks` - Intuit QuickBooks Payments gateway\n* `razorpay` - Razorpay is a fast growing payment service provider in India working with all leading banks and support for major local payment methods including Netbanking, UPI etc.\n* `global_payments` - Global Payments is a payment service provider.\n* `bank_of_america` - Bank of America Gateway\n* `ecentric` - Ecentric provides a seamless payment processing service in South Africa specializing on omnichannel capabilities.\n* `metrics_global` - Metrics global is a leading payment service provider providing unified payment services in the US.\n* `windcave` - Windcave provides an end to end payment processing solution in ANZ and other leading global markets.\n* `pay_com` - Pay.com provides payment services focused on simplicity and hassle-free operations for businesses of all sizes.\n* `ebanx` - EBANX is a payment gateway, enabling businesses to accept diverse local payment methods from various countries for increased market reach and conversion.\n* `dlocal` - Dlocal provides payment solutions for global commerce by accepting local payment methods.\n* `nuvei` - Nuvei is a secure and reliable payment processing solution that allows you to accept payments from customers and suitable for various types of businesses.\n* `solidgate` - Solidgate is a secure and reliable payment processing solution that allows you to accept payments from customers and suitable for various types of businesses.\n* `paystack` - Paystack is a payment gateway for businesses in Africa. It enables secure payment acceptance both online and offline.\n* `jp_morgan` - J.P. Morgan Mobility Payment Solutions is a payment gateway that enables you to securely accept and manage digital payments across different `payment_source_type`.\n* `deutsche_bank` - Deutsche Bank is the leading German bank with strong European roots and a global network.\n* `ezidebit` -\n  Ezidebit is a payment gateway integration based in Australia that supports automated direct debit, BPAY, and card payments for businesses.  \n  Ezidebit is in beta.\n* `twikey` - Twikey is a payment gateway that provides automated payment collection and mandate management solutions.\n* `tempus` - Tempus Technologies is a payment gateway and payments technology provider offering secure payment processing with end-to-end encryption (P2PE) and tokenization.\n* `moyasar` - Moyasar is a fully integrated online payment services that makes accepting payments simple and secure\n* `payway` - Payway is a payment gateway that enables secure card and payment acceptance.\n* `payu` - PayU is a payment gateway that enables secure card payment acceptance via PaymentsOS.\n* `not_applicable` - Indicates that payment gateway is not applicable for this resource.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.picklist([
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
                          ]),
                          v.description(
                            '* `chargebee` - Chargebee test gateway.\n* `chargebee_payments` - Chargebee Pay gateway\n* `adyen` - Adyen is a payment gateway.\n* `stripe` - Stripe is a payment gateway.\n* `wepay` - WePay is a payment gateway.\n* `braintree` - Braintree is a payment gateway.\n* `authorize_net` - Authorize.net is a payment gateway\n* `paypal_pro` - PayPal Pro Account is a payment gateway.\n* `pin` - Pin is a payment gateway\n* `eway` - eWAY Account is a payment gateway.\n* `eway_rapid` - eWAY Rapid is a payment gateway.\n* `worldpay` - WorldPay is a payment gateway\n* `balanced_payments` - Balanced is a payment gateway\n* `beanstream` - Bambora(formerly known as Beanstream) is a payment gateway.\n* `bluepay` - BluePay is a payment gateway.\n* `elavon` - Elavon Virtual Merchant is a payment solution.\n* `first_data_global` - First Data Global Gateway Virtual Terminal Account\n* `hdfc` - HDFC Account is a payment gateway.\n* `migs` - MasterCard Internet Gateway Service payment gateway.\n* `nmi` - NMI is a payment gateway.\n* `ogone` - Ingenico ePayments (formerly known as Ogone) is a payment gateway.\n* `paymill` - PAYMILL is a payment gateway.\n* `paypal_payflow_pro` - PayPal Payflow Pro is a payment gateway.\n* `sage_pay` - Sage Pay is a payment gateway.\n* `tco` - 2Checkout is a payment gateway.\n* `wirecard` - WireCard Account is a payment service provider.\n* `amazon_payments` - Amazon Payments is a payment service provider.\n* `paypal_express_checkout` - PayPal Express Checkout is a payment gateway.\n* `gocardless` - GoCardless is a payment service provider.\n* `orbital` - Chase Paymentech(Orbital) is a payment gateway.\n* `moneris_us` - Moneris USA is a payment gateway.\n* `moneris` - Moneris is a payment gateway.\n* `bluesnap` - BlueSnap is a payment gateway.\n* `cybersource` - CyberSource is a payment gateway.\n* `vantiv` - Vantiv is a payment gateway.\n* `checkout_com` - Checkout.com is a payment gateway.\n* `paypal` - PayPal Commerce is a payment gateway.\n* `ingenico_direct` - Worldline Online Payments is a payment gateway.\n* `exact` - Exact Payments is a payment gateway.\n* `mollie` - Mollie is a payment gateway.\n* `quickbooks` - Intuit QuickBooks Payments gateway\n* `razorpay` - Razorpay is a fast growing payment service provider in India working with all leading banks and support for major local payment methods including Netbanking, UPI etc.\n* `global_payments` - Global Payments is a payment service provider.\n* `bank_of_america` - Bank of America Gateway\n* `ecentric` - Ecentric provides a seamless payment processing service in South Africa specializing on omnichannel capabilities.\n* `metrics_global` - Metrics global is a leading payment service provider providing unified payment services in the US.\n* `windcave` - Windcave provides an end to end payment processing solution in ANZ and other leading global markets.\n* `pay_com` - Pay.com provides payment services focused on simplicity and hassle-free operations for businesses of all sizes.\n* `ebanx` - EBANX is a payment gateway, enabling businesses to accept diverse local payment methods from various countries for increased market reach and conversion.\n* `dlocal` - Dlocal provides payment solutions for global commerce by accepting local payment methods.\n* `nuvei` - Nuvei is a secure and reliable payment processing solution that allows you to accept payments from customers and suitable for various types of businesses.\n* `solidgate` - Solidgate is a secure and reliable payment processing solution that allows you to accept payments from customers and suitable for various types of businesses.\n* `paystack` - Paystack is a payment gateway for businesses in Africa. It enables secure payment acceptance both online and offline.\n* `jp_morgan` - J.P. Morgan Mobility Payment Solutions is a payment gateway that enables you to securely accept and manage digital payments across different `payment_source_type`.\n* `deutsche_bank` - Deutsche Bank is the leading German bank with strong European roots and a global network.\n* `ezidebit` -\n  Ezidebit is a payment gateway integration based in Australia that supports automated direct debit, BPAY, and card payments for businesses.  \n  Ezidebit is in beta.\n* `twikey` - Twikey is a payment gateway that provides automated payment collection and mandate management solutions.\n* `tempus` - Tempus Technologies is a payment gateway and payments technology provider offering secure payment processing with end-to-end encryption (P2PE) and tokenization.\n* `moyasar` - Moyasar is a fully integrated online payment services that makes accepting payments simple and secure\n* `payway` - Payway is a payment gateway that enables secure card and payment acceptance.\n* `payu` - PayU is a payment gateway that enables secure card payment acceptance via PaymentsOS.\n* `not_applicable` - Indicates that payment gateway is not applicable for this resource.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        in: v.pipe(
                          v.picklist([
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
                          ]),
                          v.description(
                            '* `chargebee` - Chargebee test gateway.\n* `chargebee_payments` - Chargebee Pay gateway\n* `adyen` - Adyen is a payment gateway.\n* `stripe` - Stripe is a payment gateway.\n* `wepay` - WePay is a payment gateway.\n* `braintree` - Braintree is a payment gateway.\n* `authorize_net` - Authorize.net is a payment gateway\n* `paypal_pro` - PayPal Pro Account is a payment gateway.\n* `pin` - Pin is a payment gateway\n* `eway` - eWAY Account is a payment gateway.\n* `eway_rapid` - eWAY Rapid is a payment gateway.\n* `worldpay` - WorldPay is a payment gateway\n* `balanced_payments` - Balanced is a payment gateway\n* `beanstream` - Bambora(formerly known as Beanstream) is a payment gateway.\n* `bluepay` - BluePay is a payment gateway.\n* `elavon` - Elavon Virtual Merchant is a payment solution.\n* `first_data_global` - First Data Global Gateway Virtual Terminal Account\n* `hdfc` - HDFC Account is a payment gateway.\n* `migs` - MasterCard Internet Gateway Service payment gateway.\n* `nmi` - NMI is a payment gateway.\n* `ogone` - Ingenico ePayments (formerly known as Ogone) is a payment gateway.\n* `paymill` - PAYMILL is a payment gateway.\n* `paypal_payflow_pro` - PayPal Payflow Pro is a payment gateway.\n* `sage_pay` - Sage Pay is a payment gateway.\n* `tco` - 2Checkout is a payment gateway.\n* `wirecard` - WireCard Account is a payment service provider.\n* `amazon_payments` - Amazon Payments is a payment service provider.\n* `paypal_express_checkout` - PayPal Express Checkout is a payment gateway.\n* `gocardless` - GoCardless is a payment service provider.\n* `orbital` - Chase Paymentech(Orbital) is a payment gateway.\n* `moneris_us` - Moneris USA is a payment gateway.\n* `moneris` - Moneris is a payment gateway.\n* `bluesnap` - BlueSnap is a payment gateway.\n* `cybersource` - CyberSource is a payment gateway.\n* `vantiv` - Vantiv is a payment gateway.\n* `checkout_com` - Checkout.com is a payment gateway.\n* `paypal` - PayPal Commerce is a payment gateway.\n* `ingenico_direct` - Worldline Online Payments is a payment gateway.\n* `exact` - Exact Payments is a payment gateway.\n* `mollie` - Mollie is a payment gateway.\n* `quickbooks` - Intuit QuickBooks Payments gateway\n* `razorpay` - Razorpay is a fast growing payment service provider in India working with all leading banks and support for major local payment methods including Netbanking, UPI etc.\n* `global_payments` - Global Payments is a payment service provider.\n* `bank_of_america` - Bank of America Gateway\n* `ecentric` - Ecentric provides a seamless payment processing service in South Africa specializing on omnichannel capabilities.\n* `metrics_global` - Metrics global is a leading payment service provider providing unified payment services in the US.\n* `windcave` - Windcave provides an end to end payment processing solution in ANZ and other leading global markets.\n* `pay_com` - Pay.com provides payment services focused on simplicity and hassle-free operations for businesses of all sizes.\n* `ebanx` - EBANX is a payment gateway, enabling businesses to accept diverse local payment methods from various countries for increased market reach and conversion.\n* `dlocal` - Dlocal provides payment solutions for global commerce by accepting local payment methods.\n* `nuvei` - Nuvei is a secure and reliable payment processing solution that allows you to accept payments from customers and suitable for various types of businesses.\n* `solidgate` - Solidgate is a secure and reliable payment processing solution that allows you to accept payments from customers and suitable for various types of businesses.\n* `paystack` - Paystack is a payment gateway for businesses in Africa. It enables secure payment acceptance both online and offline.\n* `jp_morgan` - J.P. Morgan Mobility Payment Solutions is a payment gateway that enables you to securely accept and manage digital payments across different `payment_source_type`.\n* `deutsche_bank` - Deutsche Bank is the leading German bank with strong European roots and a global network.\n* `ezidebit` -\n  Ezidebit is a payment gateway integration based in Australia that supports automated direct debit, BPAY, and card payments for businesses.  \n  Ezidebit is in beta.\n* `twikey` - Twikey is a payment gateway that provides automated payment collection and mandate management solutions.\n* `tempus` - Tempus Technologies is a payment gateway and payments technology provider offering secure payment processing with end-to-end encryption (P2PE) and tokenization.\n* `moyasar` - Moyasar is a fully integrated online payment services that makes accepting payments simple and secure\n* `payway` - Payway is a payment gateway that enables secure card and payment acceptance.\n* `payu` - PayU is a payment gateway that enables secure card payment acceptance via PaymentsOS.\n* `not_applicable` - Indicates that payment gateway is not applicable for this resource.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        not_in: v.pipe(
                          v.picklist([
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
                          ]),
                          v.description(
                            '* `chargebee` - Chargebee test gateway.\n* `chargebee_payments` - Chargebee Pay gateway\n* `adyen` - Adyen is a payment gateway.\n* `stripe` - Stripe is a payment gateway.\n* `wepay` - WePay is a payment gateway.\n* `braintree` - Braintree is a payment gateway.\n* `authorize_net` - Authorize.net is a payment gateway\n* `paypal_pro` - PayPal Pro Account is a payment gateway.\n* `pin` - Pin is a payment gateway\n* `eway` - eWAY Account is a payment gateway.\n* `eway_rapid` - eWAY Rapid is a payment gateway.\n* `worldpay` - WorldPay is a payment gateway\n* `balanced_payments` - Balanced is a payment gateway\n* `beanstream` - Bambora(formerly known as Beanstream) is a payment gateway.\n* `bluepay` - BluePay is a payment gateway.\n* `elavon` - Elavon Virtual Merchant is a payment solution.\n* `first_data_global` - First Data Global Gateway Virtual Terminal Account\n* `hdfc` - HDFC Account is a payment gateway.\n* `migs` - MasterCard Internet Gateway Service payment gateway.\n* `nmi` - NMI is a payment gateway.\n* `ogone` - Ingenico ePayments (formerly known as Ogone) is a payment gateway.\n* `paymill` - PAYMILL is a payment gateway.\n* `paypal_payflow_pro` - PayPal Payflow Pro is a payment gateway.\n* `sage_pay` - Sage Pay is a payment gateway.\n* `tco` - 2Checkout is a payment gateway.\n* `wirecard` - WireCard Account is a payment service provider.\n* `amazon_payments` - Amazon Payments is a payment service provider.\n* `paypal_express_checkout` - PayPal Express Checkout is a payment gateway.\n* `gocardless` - GoCardless is a payment service provider.\n* `orbital` - Chase Paymentech(Orbital) is a payment gateway.\n* `moneris_us` - Moneris USA is a payment gateway.\n* `moneris` - Moneris is a payment gateway.\n* `bluesnap` - BlueSnap is a payment gateway.\n* `cybersource` - CyberSource is a payment gateway.\n* `vantiv` - Vantiv is a payment gateway.\n* `checkout_com` - Checkout.com is a payment gateway.\n* `paypal` - PayPal Commerce is a payment gateway.\n* `ingenico_direct` - Worldline Online Payments is a payment gateway.\n* `exact` - Exact Payments is a payment gateway.\n* `mollie` - Mollie is a payment gateway.\n* `quickbooks` - Intuit QuickBooks Payments gateway\n* `razorpay` - Razorpay is a fast growing payment service provider in India working with all leading banks and support for major local payment methods including Netbanking, UPI etc.\n* `global_payments` - Global Payments is a payment service provider.\n* `bank_of_america` - Bank of America Gateway\n* `ecentric` - Ecentric provides a seamless payment processing service in South Africa specializing on omnichannel capabilities.\n* `metrics_global` - Metrics global is a leading payment service provider providing unified payment services in the US.\n* `windcave` - Windcave provides an end to end payment processing solution in ANZ and other leading global markets.\n* `pay_com` - Pay.com provides payment services focused on simplicity and hassle-free operations for businesses of all sizes.\n* `ebanx` - EBANX is a payment gateway, enabling businesses to accept diverse local payment methods from various countries for increased market reach and conversion.\n* `dlocal` - Dlocal provides payment solutions for global commerce by accepting local payment methods.\n* `nuvei` - Nuvei is a secure and reliable payment processing solution that allows you to accept payments from customers and suitable for various types of businesses.\n* `solidgate` - Solidgate is a secure and reliable payment processing solution that allows you to accept payments from customers and suitable for various types of businesses.\n* `paystack` - Paystack is a payment gateway for businesses in Africa. It enables secure payment acceptance both online and offline.\n* `jp_morgan` - J.P. Morgan Mobility Payment Solutions is a payment gateway that enables you to securely accept and manage digital payments across different `payment_source_type`.\n* `deutsche_bank` - Deutsche Bank is the leading German bank with strong European roots and a global network.\n* `ezidebit` -\n  Ezidebit is a payment gateway integration based in Australia that supports automated direct debit, BPAY, and card payments for businesses.  \n  Ezidebit is in beta.\n* `twikey` - Twikey is a payment gateway that provides automated payment collection and mandate management solutions.\n* `tempus` - Tempus Technologies is a payment gateway and payments technology provider offering secure payment processing with end-to-end encryption (P2PE) and tokenization.\n* `moyasar` - Moyasar is a fully integrated online payment services that makes accepting payments simple and secure\n* `payway` - Payway is a payment gateway that enables secure card and payment acceptance.\n* `payu` - PayU is a payment gateway that enables secure card payment acceptance via PaymentsOS.\n* `not_applicable` - Indicates that payment gateway is not applicable for this resource.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description(
                      "Gateway through which this transaction was done. Applicable only for 'Card' Payment Method\n",
                    ),
                    v.metadata({ examples: ['stripe'], deprecated: false }),
                  ),
                  gateway_account_id: v.pipe(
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
                    v.description('The gateway account used for this transaction\n'),
                    v.metadata({ examples: ['gw_3Nl9BNeQ7438Ks1'], deprecated: false }),
                  ),
                  id_at_gateway: v.pipe(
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
                    v.description('The id with which this transaction is referred in gateway.\n'),
                    v.metadata({ examples: ['txn_5678HJS89900'], deprecated: false }),
                  ),
                  reference_number: v.pipe(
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
                        is_present: v.pipe(
                          v.picklist(['true', 'false']),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description(
                      'The reference number for this transaction. For example, the check number when [payment_method](/docs/api/transactions/transaction-object#payment_method)\n= `check`\n.\n',
                    ),
                    v.metadata({ examples: ['cus_u239732'], deprecated: false }),
                  ),
                  type: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.picklist(['authorization', 'payment', 'refund', 'payment_reversal']),
                          v.description(
                            "* `authorization` - The transaction represents an authorization for capturing the [amount](transactions#transaction_amount) from the customer's [payment_source](payment_sources).\n* `payment` - The transaction represents capture of [amount](transactions#transaction_amount) from the customer's [payment_source](payment_sources).\n* `refund` - The transaction represents a refund of [amount](transactions#transaction_amount) to the customer's [payment_source](payment_sources).\n* `payment_reversal` - Indicates a reversal transaction.\n",
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.picklist(['authorization', 'payment', 'refund', 'payment_reversal']),
                          v.description(
                            "* `authorization` - The transaction represents an authorization for capturing the [amount](transactions#transaction_amount) from the customer's [payment_source](payment_sources).\n* `payment` - The transaction represents capture of [amount](transactions#transaction_amount) from the customer's [payment_source](payment_sources).\n* `refund` - The transaction represents a refund of [amount](transactions#transaction_amount) to the customer's [payment_source](payment_sources).\n* `payment_reversal` - Indicates a reversal transaction.\n",
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        in: v.pipe(
                          v.picklist(['authorization', 'payment', 'refund', 'payment_reversal']),
                          v.description(
                            "* `authorization` - The transaction represents an authorization for capturing the [amount](transactions#transaction_amount) from the customer's [payment_source](payment_sources).\n* `payment` - The transaction represents capture of [amount](transactions#transaction_amount) from the customer's [payment_source](payment_sources).\n* `refund` - The transaction represents a refund of [amount](transactions#transaction_amount) to the customer's [payment_source](payment_sources).\n* `payment_reversal` - Indicates a reversal transaction.\n",
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        not_in: v.pipe(
                          v.picklist(['authorization', 'payment', 'refund', 'payment_reversal']),
                          v.description(
                            "* `authorization` - The transaction represents an authorization for capturing the [amount](transactions#transaction_amount) from the customer's [payment_source](payment_sources).\n* `payment` - The transaction represents capture of [amount](transactions#transaction_amount) from the customer's [payment_source](payment_sources).\n* `refund` - The transaction represents a refund of [amount](transactions#transaction_amount) to the customer's [payment_source](payment_sources).\n* `payment_reversal` - Indicates a reversal transaction.\n",
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description('Type of the transaction.\n'),
                    v.metadata({ examples: ['payment'], deprecated: false }),
                  ),
                  date: v.pipe(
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
                    v.description('Indicates when this transaction occurred.\n'),
                    v.metadata({ examples: ['1435054328'], deprecated: false }),
                  ),
                  amount: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        lt: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        lte: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        gt: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        gte: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        between: v.pipe(
                          v.pipe(v.string(), v.regex(/^\[-?\d+,-?\d+\]$/)),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description('Amount for this transaction.\n'),
                    v.metadata({ examples: ['1200'], deprecated: false }),
                  ),
                  amount_capturable: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        lt: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        lte: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        gt: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        gte: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        between: v.pipe(
                          v.pipe(v.string(), v.regex(/^\[-?\d+,-?\d+\]$/)),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description(
                      "To filter based on transaction's unused authorized/blocked amount.\n",
                    ),
                    v.metadata({ examples: ['1200'], deprecated: false }),
                  ),
                  status: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.picklist([
                            'in_progress',
                            'success',
                            'voided',
                            'failure',
                            'timeout',
                            'needs_attention',
                            'late_failure',
                          ]),
                          v.description(
                            "* `in_progress` - Transaction is being processed by the gateway. This typically happens for [direct debit transactions](https://www.chargebee.com/docs/direct-debit-payments.html) or, in case of cards, refund transactions. Such transactions can take 2-7 days to complete, depending on the gateway and payment method.\n* `success` - The transaction is successful.\n* `voided` - The transaction got voided or authorization expired at gateway.\n* `failure` - Transaction failed. Refer the 'error_code' and 'error_text' fields to know the reason for failure\n* `timeout` - Transaction failed because of Gateway not accepting the connection.\n* `needs_attention` - Connection with Gateway got terminated abruptly. So, status of this transaction needs to be resolved manually\n* `late_failure` - This status indicates that late failure has been recorded for the transaction that has encountered success state in the previous stage.\n",
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.picklist([
                            'in_progress',
                            'success',
                            'voided',
                            'failure',
                            'timeout',
                            'needs_attention',
                            'late_failure',
                          ]),
                          v.description(
                            "* `in_progress` - Transaction is being processed by the gateway. This typically happens for [direct debit transactions](https://www.chargebee.com/docs/direct-debit-payments.html) or, in case of cards, refund transactions. Such transactions can take 2-7 days to complete, depending on the gateway and payment method.\n* `success` - The transaction is successful.\n* `voided` - The transaction got voided or authorization expired at gateway.\n* `failure` - Transaction failed. Refer the 'error_code' and 'error_text' fields to know the reason for failure\n* `timeout` - Transaction failed because of Gateway not accepting the connection.\n* `needs_attention` - Connection with Gateway got terminated abruptly. So, status of this transaction needs to be resolved manually\n* `late_failure` - This status indicates that late failure has been recorded for the transaction that has encountered success state in the previous stage.\n",
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        in: v.pipe(
                          v.picklist([
                            'in_progress',
                            'success',
                            'voided',
                            'failure',
                            'timeout',
                            'needs_attention',
                            'late_failure',
                          ]),
                          v.description(
                            "* `in_progress` - Transaction is being processed by the gateway. This typically happens for [direct debit transactions](https://www.chargebee.com/docs/direct-debit-payments.html) or, in case of cards, refund transactions. Such transactions can take 2-7 days to complete, depending on the gateway and payment method.\n* `success` - The transaction is successful.\n* `voided` - The transaction got voided or authorization expired at gateway.\n* `failure` - Transaction failed. Refer the 'error_code' and 'error_text' fields to know the reason for failure\n* `timeout` - Transaction failed because of Gateway not accepting the connection.\n* `needs_attention` - Connection with Gateway got terminated abruptly. So, status of this transaction needs to be resolved manually\n* `late_failure` - This status indicates that late failure has been recorded for the transaction that has encountered success state in the previous stage.\n",
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        not_in: v.pipe(
                          v.picklist([
                            'in_progress',
                            'success',
                            'voided',
                            'failure',
                            'timeout',
                            'needs_attention',
                            'late_failure',
                          ]),
                          v.description(
                            "* `in_progress` - Transaction is being processed by the gateway. This typically happens for [direct debit transactions](https://www.chargebee.com/docs/direct-debit-payments.html) or, in case of cards, refund transactions. Such transactions can take 2-7 days to complete, depending on the gateway and payment method.\n* `success` - The transaction is successful.\n* `voided` - The transaction got voided or authorization expired at gateway.\n* `failure` - Transaction failed. Refer the 'error_code' and 'error_text' fields to know the reason for failure\n* `timeout` - Transaction failed because of Gateway not accepting the connection.\n* `needs_attention` - Connection with Gateway got terminated abruptly. So, status of this transaction needs to be resolved manually\n* `late_failure` - This status indicates that late failure has been recorded for the transaction that has encountered success state in the previous stage.\n",
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description('The status of this transaction.\n'),
                    v.metadata({ examples: ['success'], deprecated: false }),
                  ),
                  updated_at: v.pipe(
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
                    v.description(
                      'To filter based on `updated_at`.\nThis attribute will be present only if the resource has been updated after 2016-09-28. It is advisable when using this filter, to pass the `sort_by`\ninput parameter as `updated_at`\nfor a faster response.\n',
                    ),
                    v.metadata({ examples: ['1243545465'], deprecated: false }),
                  ),
                }),
              ),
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
    '/exports/ramps',
    describeRoute({
      tags: ['exports'],
      summary: 'Export Subscription Ramps',
      description:
        'Starts an export job for [subscription ramps](/docs/api/ramps) data. The exported zip file contains CSV files with ramp-related data.  \n\n### Best practice\n\nFor a full data export, use filters to export in batches, as suggested in the samples below.\n',
      operationId: 'export_subscription_ramps',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    export: v.pipe(
                      ExportSchema,
                      v.description('Resource object representing export\n'),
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
          export_type: v.pipe(
            v.optional(v.picklist(['data', 'import_friendly_data']), 'data'),
            v.description(
              'Determines the format of the data. Returns the export type based on the selected value.\n\n* data - Provides the full set of data for the subscription ramps in multiple `.csv` files.\n* import_friendly_data - Provides a `.csv` file whose columns match the [`ramp`](/docs/api/ramps/ramp-object) schema. This file format can be readily imported through the UI by using [Bulk Operations](https://www.chargebee.com/docs/bulk-operations.html).\n',
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
          ramp: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  status: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.picklist(['scheduled', 'succeeded', 'failed', 'draft']),
                          v.description(
                            '* `scheduled` - Status of the subscription schedule on creation. \n* `succeeded` - The execution status of the schedule if success. \n* `failed` - The execution status of the schedule if failed. \n* `draft` - Status of the subscription schedule considering as draft',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        in: v.pipe(
                          v.picklist(['scheduled', 'succeeded', 'failed', 'draft']),
                          v.description(
                            '* `scheduled` - Status of the subscription schedule on creation. \n* `succeeded` - The execution status of the schedule if success. \n* `failed` - The execution status of the schedule if failed. \n* `draft` - Status of the subscription schedule considering as draft',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description(
                      'The execution status of the ramp. Use this filter to export ramps in a specific status, such as `scheduled`\n, `succeeded`\n, `failed`\n, or `draft`.\n',
                    ),
                    v.metadata({ examples: ['SCHEDULED'], deprecated: false }),
                  ),
                  subscription_id: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.pipe(v.string(), v.minCodePoints(1)),
                          v.metadata({ examples: [null] }),
                        ),
                        in: v.pipe(
                          v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description(
                      'The ID of the subscription for which the ramp was created. Use this filter to export ramps that belong to specific subscriptions.\n',
                    ),
                    v.metadata({ examples: ['8gsnbYfsMLds'], deprecated: false }),
                  ),
                  effective_from: v.pipe(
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
                    v.description(
                      'To filter based on `effective_from`\n, the time when the changes defined in the ramp are applied to the subscription by executing the ramp.\n',
                    ),
                    v.metadata({ examples: ['1435054328'], deprecated: false }),
                  ),
                  updated_at: v.pipe(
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
                    v.description(
                      'To filter based on `updated_at`.\nThis attribute will be present only if the resource has been updated after 2016-09-28. It is advisable when using this filter, to pass the `sort_by`\ninput parameter as `updated_at`\nfor a faster response. [Learn more](/docs/api/exports) about the best practice before performing full export.\n',
                    ),
                    v.metadata({ examples: ['1435052328'], deprecated: false }),
                  ),
                }),
              ),
              v.description('Parameters for ramp\n'),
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
    '/exports/differential_prices',
    describeRoute({
      tags: ['exports'],
      summary: 'Export differential price',
      description:
        'This API triggers export of differential price data. The exported zip file contains CSV files with differential price-related data.\n',
      operationId: 'export_differential_price',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    export: v.pipe(
                      ExportSchema,
                      v.description('Resource object representing export\n'),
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
        v.partial(
          v.object({
            item_id: v.pipe(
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
              v.description(
                'optional, string filter\n\nItem Id of Addon / Charge item price for which differential pricing is applied to.\n**Supported operators :**\nis, is_not, starts_with, in, not_in\n\n**Example →**\n*item_id\\[is\\] = "day-pass"*\n',
              ),
              v.metadata({ examples: ['day-pass'], deprecated: false }),
            ),
            differential_price: v.pipe(
              v.partial(
                v.object({
                  item_price_id: v.pipe(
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
                    v.description(
                      'The id of the item price (`addon`\nor `charge`\n) whose price should change according to the plan-item it is applied to.\n',
                    ),
                    v.metadata({ examples: ['day-pass-USD'], deprecated: false }),
                  ),
                  id: v.pipe(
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
                    v.description(
                      'A unique and immutable id for the differential price. It is auto-generated when the differential price is created.\n',
                    ),
                    v.metadata({
                      examples: ['defcc4f1-f21f-47f4-8019-beddb9beab5f'],
                      deprecated: false,
                    }),
                  ),
                  parent_item_id: v.pipe(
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
                    v.description(
                      'The id of the plan-item, in relation to which, the differential pricing for the addon or charge is defined. For example, this would be the id of the *Standard*\nor *Enterprise*\nplans-items mentioned in the [examples above](/docs/api/differential_prices)\n.\n',
                    ),
                    v.metadata({ examples: ['basic'], deprecated: false }),
                  ),
                }),
              ),
              v.description('Parameters for differential_price\n'),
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
    '/exports/item_families',
    describeRoute({
      tags: ['exports'],
      summary: 'Export item families',
      description:
        'This API triggers export of item family data. The exported zip file contains CSV files with item family-related data.\n',
      operationId: 'export_item_families',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    export: v.pipe(
                      ExportSchema,
                      v.description('Resource object representing export\n'),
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
        v.partial(
          v.object({
            business_entity_id: v.pipe(
              v.partial(
                v.object({
                  is: v.pipe(
                    v.pipe(v.string(), v.minCodePoints(1)),
                    v.metadata({ examples: [null] }),
                  ),
                  is_present: v.pipe(
                    v.picklist(['true', 'false']),
                    v.metadata({ examples: [null] }),
                  ),
                }),
              ),
              v.description(
                'optional, string filter\n\nThe unique ID of the\n[business entity](/docs/api/business_entities)\nof this `item_family`.\n[Learn more](/docs/api/using_business_entity_filters_in_product_catalog_list_apis)\nabout all the scenarios before using this filter.\n\n**Supported operators :**\nis, is_present\n\n**Example →**\n*business_entity_id\\[is_present\\] = "true"*\n',
              ),
              v.metadata({ examples: ['business_entity_id'], deprecated: false }),
            ),
            include_site_level_resources: v.pipe(
              v.partial(
                v.object({
                  is: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: [null] })),
                }),
              ),
              v.description(
                'optional, boolean filter\n\nDefault value is `true` . To exclude site-level resources in [specific cases](/docs/api/using_business_entity_filters_in_product_catalog_list_apis), set this parameter to `false`.\nPossible values are : *true, false*\n\n**Supported operators :**\nis\n\n**Example →**\n*include_site_level_resources\\[is\\] = "null"*\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
            item_family: v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(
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
                    v.description(
                      'The identifier for the item family. It is unique and immutable.\n',
                    ),
                    v.metadata({ examples: ['family-id'], deprecated: false }),
                  ),
                  name: v.pipe(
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
                      'A unique display name for the item family. This is visible only in Chargebee and not to customers.\n',
                    ),
                    v.metadata({ examples: ['family-name'], deprecated: false }),
                  ),
                  updated_at: v.pipe(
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
                    v.description('When the item family was last updated.\n'),
                    v.metadata({ examples: ['1243545465'], deprecated: false }),
                  ),
                }),
              ),
              v.description('Parameters for item_family\n'),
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
    '/exports/invoices',
    describeRoute({
      tags: ['exports'],
      summary: 'Export invoices',
      description:
        'This API triggers export of invoice data. The exported zip file contains CSV files with invoice-related data.\n\n### Invoice Export Best Practice\n\nFor a full export, Chargebee recommends exporting data in batches by using date filters. The table below provides examples of how to set the filters:  \n\n|                 **Scenario**                  |                        **Filter Example**                        |                **Description**                |\n|-----------------------------------------------|------------------------------------------------------------------|-----------------------------------------------|\n| Export invoices updated after January 1, 2024 | *invoice\\[updated_at\\]\\[after\\] = "1704067200"*                  | Export invoices from January 1, 2024 onwards. |\n| Export invoices for 2023                      | *invoice\\[updated_at\\]\\[between\\] = "\\[1672531200,1704067199\\]"* | Export all invoices for the year 2023.        |\n| Export invoices for 2022                      | *invoice\\[updated_at\\]\\[between\\] = "\\[1640995200,1672531199\\]"* | Export all invoices for the year 2022.        |\n\nIf the export still fails, further reduce the date range, for example:  \n\n|            **Scenario**            |                        **Filter Example**                        |                           **Description**                            |\n|------------------------------------|------------------------------------------------------------------|----------------------------------------------------------------------|\n| Export for the second half of 2024 | *invoice\\[updated_at\\]\\[after\\] = "1717200000"*                  | Export invoices are updated after June 1, 2024.                      |\n| Export for the first half of 2024  | *invoice\\[updated_at\\]\\[between\\] = "\\[1704067200,1717199999\\]"* | Export invoices updated between January 1, 2024, and May 31, 2024.   |\n| Export for the second half of 2023 | *invoice\\[updated_at\\]\\[between\\] = "\\[1685577600,1704067199\\]"* | Export invoices updated between June 1, 2023, and December 31, 2023. |\n| Export for the first half of 2023  | *invoice\\[updated_at\\]\\[between\\] = "\\[1672531200,1685577599\\]"* | Export invoices updated between January 1, 2023, and May 31, 2023.   |\n\n**Note**\n\nThe date ranges in the examples above are just suggestions; you can adjust the date window to fit your specific needs. If an export fails due to large data volume, reduce the date window further and retry the export.\n',
      operationId: 'export_invoices',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    export: v.pipe(
                      ExportSchema,
                      v.description('Resource object representing export\n'),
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
        v.partial(
          v.object({
            payment_owner: v.pipe(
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
              v.description(
                'optional, string filter\n\nPayment owner of an invoice.\n**Supported operators :**\nis, is_not, starts_with, in, not_in\n\n**Example →**\n*payment_owner\\[is\\] = "payment_customer"*\n',
              ),
              v.metadata({ examples: ['payment_customer'], deprecated: false }),
            ),
            invoice: v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(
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
                    v.description(
                      'The invoice number. Acts as a identifier for invoice and typically generated sequentially.\n',
                    ),
                    v.metadata({ examples: ['INVOICE_654'], deprecated: false }),
                  ),
                  subscription_id: v.pipe(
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
                        is_present: v.pipe(
                          v.picklist(['true', 'false']),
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
                    v.description(
                      'To filter based on subscription_id.\nNOTE: Not to be used if *consolidated invoicing*\nis enabled.\n',
                    ),
                    v.metadata({ examples: ['3bdjnDnsdQn'], deprecated: false }),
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
                    v.description('The identifier of the customer this invoice belongs to.\n'),
                    v.metadata({ examples: ['3bdjnDnsdQn'], deprecated: false }),
                  ),
                  recurring: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: [null] })),
                      }),
                    ),
                    v.description(
                      'Boolean indicating whether this invoice belongs to a subscription\n',
                    ),
                    v.metadata({ examples: ['true'], deprecated: false }),
                  ),
                  status: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.picklist([
                            'paid',
                            'posted',
                            'payment_due',
                            'not_paid',
                            'voided',
                            'pending',
                          ]),
                          v.description(
                            '* `paid` - Indicates a paid invoice.\n* `posted` - Indicates the payment is not yet collected and will be in this state till the due date to indicate the due period\n* `payment_due` - Indicates the payment is not yet collected and is being retried as per retry settings.\n* `not_paid` - Indicates the payment is not made and all attempts to collect is failed.\n* `voided` - Indicates a voided invoice.\n* `pending` -\n  The [invoice](/docs/api/invoices?prod_cat_ver=2#invoice_status) is yet to be closed (sent for payment collection). An invoice is generated with this `status` when it has line items that belong to items that are `metered` or when the `subscription.create_pending_invoices`attribute is set to `true`.  \n  The [invoice](/docs/api/invoices?prod_cat_ver=1#invoice_status) is yet to be closed (sent for payment collection). All invoices are generated with this `status` when [Metered Billing](https://www.chargebee.com/docs/1.0/metered_billing.html) is enabled for the site.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.picklist([
                            'paid',
                            'posted',
                            'payment_due',
                            'not_paid',
                            'voided',
                            'pending',
                          ]),
                          v.description(
                            '* `paid` - Indicates a paid invoice.\n* `posted` - Indicates the payment is not yet collected and will be in this state till the due date to indicate the due period\n* `payment_due` - Indicates the payment is not yet collected and is being retried as per retry settings.\n* `not_paid` - Indicates the payment is not made and all attempts to collect is failed.\n* `voided` - Indicates a voided invoice.\n* `pending` -\n  The [invoice](/docs/api/invoices?prod_cat_ver=2#invoice_status) is yet to be closed (sent for payment collection). An invoice is generated with this `status` when it has line items that belong to items that are `metered` or when the `subscription.create_pending_invoices`attribute is set to `true`.  \n  The [invoice](/docs/api/invoices?prod_cat_ver=1#invoice_status) is yet to be closed (sent for payment collection). All invoices are generated with this `status` when [Metered Billing](https://www.chargebee.com/docs/1.0/metered_billing.html) is enabled for the site.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        in: v.pipe(
                          v.picklist([
                            'paid',
                            'posted',
                            'payment_due',
                            'not_paid',
                            'voided',
                            'pending',
                          ]),
                          v.description(
                            '* `paid` - Indicates a paid invoice.\n* `posted` - Indicates the payment is not yet collected and will be in this state till the due date to indicate the due period\n* `payment_due` - Indicates the payment is not yet collected and is being retried as per retry settings.\n* `not_paid` - Indicates the payment is not made and all attempts to collect is failed.\n* `voided` - Indicates a voided invoice.\n* `pending` -\n  The [invoice](/docs/api/invoices?prod_cat_ver=2#invoice_status) is yet to be closed (sent for payment collection). An invoice is generated with this `status` when it has line items that belong to items that are `metered` or when the `subscription.create_pending_invoices`attribute is set to `true`.  \n  The [invoice](/docs/api/invoices?prod_cat_ver=1#invoice_status) is yet to be closed (sent for payment collection). All invoices are generated with this `status` when [Metered Billing](https://www.chargebee.com/docs/1.0/metered_billing.html) is enabled for the site.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        not_in: v.pipe(
                          v.picklist([
                            'paid',
                            'posted',
                            'payment_due',
                            'not_paid',
                            'voided',
                            'pending',
                          ]),
                          v.description(
                            '* `paid` - Indicates a paid invoice.\n* `posted` - Indicates the payment is not yet collected and will be in this state till the due date to indicate the due period\n* `payment_due` - Indicates the payment is not yet collected and is being retried as per retry settings.\n* `not_paid` - Indicates the payment is not made and all attempts to collect is failed.\n* `voided` - Indicates a voided invoice.\n* `pending` -\n  The [invoice](/docs/api/invoices?prod_cat_ver=2#invoice_status) is yet to be closed (sent for payment collection). An invoice is generated with this `status` when it has line items that belong to items that are `metered` or when the `subscription.create_pending_invoices`attribute is set to `true`.  \n  The [invoice](/docs/api/invoices?prod_cat_ver=1#invoice_status) is yet to be closed (sent for payment collection). All invoices are generated with this `status` when [Metered Billing](https://www.chargebee.com/docs/1.0/metered_billing.html) is enabled for the site.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description('Current status of this invoice.\n'),
                    v.metadata({ examples: ['paid'], deprecated: false }),
                  ),
                  price_type: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.picklist(['tax_exclusive', 'tax_inclusive']),
                          v.description(
                            '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.picklist(['tax_exclusive', 'tax_inclusive']),
                          v.description(
                            '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        in: v.pipe(
                          v.picklist(['tax_exclusive', 'tax_inclusive']),
                          v.description(
                            '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        not_in: v.pipe(
                          v.picklist(['tax_exclusive', 'tax_inclusive']),
                          v.description(
                            '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description('The price type of the invoice.\n'),
                    v.metadata({ examples: ['tax_exclusive'], deprecated: false }),
                  ),
                  date: v.pipe(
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
                    v.description('The document date displayed on the invoice PDF.\n'),
                    v.metadata({ examples: ['1394532759'], deprecated: false }),
                  ),
                  paid_at: v.pipe(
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
                    v.description(
                      'Timestamp indicating the date \\& time this invoice got paid.\n',
                    ),
                    v.metadata({ examples: ['1394532759'], deprecated: false }),
                  ),
                  total: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        lt: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        lte: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        gt: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        gte: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        between: v.pipe(
                          v.pipe(v.string(), v.regex(/^\[-?\d+,-?\d+\]$/)),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description(
                      'Invoiced amount displayed in cents; that is, a decimal point is not present between the whole number and the decimal part. For example, $499.99 is displayed as 49999, and so on.\n',
                    ),
                    v.metadata({ examples: ['1000'], deprecated: false }),
                  ),
                  amount_paid: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        lt: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        lte: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        gt: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        gte: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        between: v.pipe(
                          v.pipe(v.string(), v.regex(/^\[-?\d+,-?\d+\]$/)),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description(
                      'Payments collected successfully for the invoice. This is the sum of [linked_payments[]](/docs/api/invoices/invoice-object#linked_payments)`.txn_amount`\nfor all `linked_payments[]`\nthat have `txn_status`\nas `success`.\n',
                    ),
                    v.metadata({ examples: ['800'], deprecated: false }),
                  ),
                  amount_adjusted: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        lt: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        lte: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        gt: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        gte: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        between: v.pipe(
                          v.pipe(v.string(), v.regex(/^\[-?\d+,-?\d+\]$/)),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description('Total adjustments made against this invoice.\n'),
                    v.metadata({ examples: ['100'], deprecated: false }),
                  ),
                  credits_applied: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        lt: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        lte: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        gt: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        gte: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        between: v.pipe(
                          v.pipe(v.string(), v.regex(/^\[-?\d+,-?\d+\]$/)),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description('Total credits applied against this invoice.\n'),
                    v.metadata({ examples: ['100'], deprecated: false }),
                  ),
                  amount_due: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        lt: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        lte: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        gt: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        gte: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        between: v.pipe(
                          v.pipe(v.string(), v.regex(/^\[-?\d+,-?\d+\]$/)),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description(
                      'The unpaid amount that is due on the invoice. This is calculated as: [total](/docs/api/invoices/invoice-object#total)\n\n* [amount_paid](/docs/api/invoices/invoice-object#amount_paid)\n* sum of [applied_credits](/docs/api/invoices/invoice-object#applied_credits)`.applied_amount`\n* sum of [adjustment_credit_notes](/docs/api/invoices/invoice-object#adjustment_credit_notes)`.cn_total`\n* sum of [linked_taxes_withheld](/docs/api/invoices/invoice-object#linked_taxes_withheld)`.amount`.\n',
                    ),
                    v.metadata({ examples: ['200'], deprecated: false }),
                  ),
                  dunning_status: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.picklist(['in_progress', 'exhausted', 'stopped', 'success']),
                          v.description(
                            '* `in_progress` - Dunning is still in progress.\n* `exhausted` - Maximum number of attempts have been made.\n* `stopped` - Dunning has stopped for this invoice.\n* `success` - Payment successfully collected during dunning process.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.picklist(['in_progress', 'exhausted', 'stopped', 'success']),
                          v.description(
                            '* `in_progress` - Dunning is still in progress.\n* `exhausted` - Maximum number of attempts have been made.\n* `stopped` - Dunning has stopped for this invoice.\n* `success` - Payment successfully collected during dunning process.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        in: v.pipe(
                          v.picklist(['in_progress', 'exhausted', 'stopped', 'success']),
                          v.description(
                            '* `in_progress` - Dunning is still in progress.\n* `exhausted` - Maximum number of attempts have been made.\n* `stopped` - Dunning has stopped for this invoice.\n* `success` - Payment successfully collected during dunning process.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        not_in: v.pipe(
                          v.picklist(['in_progress', 'exhausted', 'stopped', 'success']),
                          v.description(
                            '* `in_progress` - Dunning is still in progress.\n* `exhausted` - Maximum number of attempts have been made.\n* `stopped` - Dunning has stopped for this invoice.\n* `success` - Payment successfully collected during dunning process.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        is_present: v.pipe(
                          v.picklist(['true', 'false']),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description('Current dunning status of the invoice.\n'),
                    v.metadata({ examples: ['in_progress'], deprecated: false }),
                  ),
                  updated_at: v.pipe(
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
                    v.description(
                      'To filter based on `updated_at`.\nThis attribute will be present only if the resource has been updated after 2016-09-28. It is advisable when using this filter, to pass the `sort_by`\ninput parameter as `updated_at`\nfor a faster response. [Learn more](/docs/api/exports) about the best practice before performing full export.\n',
                    ),
                    v.metadata({ examples: ['1243545465'], deprecated: false }),
                  ),
                  channel: v.pipe(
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
                    v.description(
                      'The subscription channel this object originated from and is maintained in.\n',
                    ),
                    v.metadata({ examples: ['APP STORE'], deprecated: false }),
                  ),
                }),
              ),
              v.description('Parameters for invoice\n'),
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
    '/exports/:export-id',
    describeRoute({
      tags: ['exports'],
      summary: 'Retrieve an export',
      description:
        "This API gets the status of the export job initiated by the Exports API. If the export job is completed, the downloads resource will also be obtained in the API response. The returned URL in the downloads resource is secure and can be downloaded. The URL expires after 4 hours. Please note that this is a public URL, and can be downloaded by anyone with whom it's shared.\n\n**Note:** In case the export is in Failed or In-process state, then the downloads resource will not be available.\n",
      operationId: 'retrieve_an_export',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    export: v.pipe(
                      ExportSchema,
                      v.description('Resource object representing export\n'),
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
    validator('param', v.object({ 'export-id': v.string() })),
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
    '/exports/price_variants',
    describeRoute({
      tags: ['exports'],
      summary: 'Export price variants',
      description:
        'This API triggers export of price variant data. The exported zip file contains CSV files with price variant-related data.\n',
      operationId: 'export_price_variants',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    export: v.pipe(
                      ExportSchema,
                      v.description('Resource object representing export\n'),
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
        v.partial(
          v.object({
            business_entity_id: v.pipe(
              v.partial(
                v.object({
                  is: v.pipe(
                    v.pipe(v.string(), v.minCodePoints(1)),
                    v.metadata({ examples: [null] }),
                  ),
                  is_present: v.pipe(
                    v.picklist(['true', 'false']),
                    v.metadata({ examples: [null] }),
                  ),
                }),
              ),
              v.description(
                'optional, string filter\n\nThe unique ID of the\n[business entity](/docs/api/business_entities)\nof this `price_variant`.\n[Learn more](/docs/api/using_business_entity_filters_in_product_catalog_list_apis)\nabout all the scenarios before using this filter.\n\n**Supported operators :**\nis, is_present\n\n**Example →**\n*business_entity_id\\[is_present\\] = "true"*\n',
              ),
              v.metadata({ examples: ['business_entity_id'], deprecated: false }),
            ),
            include_site_level_resources: v.pipe(
              v.partial(
                v.object({
                  is: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: [null] })),
                }),
              ),
              v.description(
                'optional, boolean filter\n\nDefault value is `true` . To exclude site-level resources in [specific cases](), set this parameter to `false`.\nPossible values are : *true, false*\n\n**Supported operators :**\nis\n\n**Example →**\n*include_site_level_resources\\[is\\] = "null"*\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
            price_variant: v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(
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
                    v.description('Filter variant based on their [id](/docs/api/exports)\n.\n'),
                    v.metadata({ examples: ['basic'], deprecated: false }),
                  ),
                  name: v.pipe(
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
                    v.description('Filter variant based on their `name`\ns.\n'),
                    v.metadata({ examples: ['basic'], deprecated: false }),
                  ),
                  status: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.picklist(['active', 'archived']),
                          v.description('* `active` - Active\n* `archived` - Archived'),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.picklist(['active', 'archived']),
                          v.description('* `active` - Active\n* `archived` - Archived'),
                          v.metadata({ examples: [null] }),
                        ),
                        in: v.pipe(
                          v.picklist(['active', 'archived']),
                          v.description('* `active` - Active\n* `archived` - Archived'),
                          v.metadata({ examples: [null] }),
                        ),
                        not_in: v.pipe(
                          v.picklist(['active', 'archived']),
                          v.description('* `active` - Active\n* `archived` - Archived'),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description('Filter variant based on their `status`\n.\n'),
                    v.metadata({ examples: ['active'], deprecated: false }),
                  ),
                  updated_at: v.pipe(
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
                    v.description('Filter product based on their `updated time`\n.\n'),
                    v.metadata({ examples: ['1243545465'], deprecated: false }),
                  ),
                  created_at: v.pipe(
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
                    v.description('Filter product based on their `created time`\n.\n'),
                    v.metadata({ examples: ['1243545465'], deprecated: false }),
                  ),
                }),
              ),
              v.description('Parameters for price_variant\n'),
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
    '/exports/items',
    describeRoute({
      tags: ['exports'],
      summary: 'Export items',
      description:
        'This API triggers export of item data. The exported zip file contains CSV files with item-related data.\n',
      operationId: 'export_items',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    export: v.pipe(
                      ExportSchema,
                      v.description('Resource object representing export\n'),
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
        v.partial(
          v.object({
            business_entity_id: v.pipe(
              v.partial(
                v.object({
                  is: v.pipe(
                    v.pipe(v.string(), v.minCodePoints(1)),
                    v.metadata({ examples: [null] }),
                  ),
                  is_present: v.pipe(
                    v.picklist(['true', 'false']),
                    v.metadata({ examples: [null] }),
                  ),
                }),
              ),
              v.description(
                'optional, string filter\n\nThe unique ID of the\n[business entity](/docs/api/business_entities)\nof this `item`.\n[Learn more](/docs/api/using_business_entity_filters_in_product_catalog_list_apis)\nabout all the scenarios before using this filter.\n\n**Supported operators :**\nis, is_present\n\n**Example →**\n*business_entity_id\\[is_present\\] = "true"*\n',
              ),
              v.metadata({ examples: ['business_entity_id'], deprecated: false }),
            ),
            include_site_level_resources: v.pipe(
              v.partial(
                v.object({
                  is: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: [null] })),
                }),
              ),
              v.description(
                'optional, boolean filter\n\nDefault value is `true` . To exclude site-level resources in [specific cases](), set this parameter to `false`.\nPossible values are : *true, false*\n\n**Supported operators :**\nis\n\n**Example →**\n*include_site_level_resources\\[is\\] = "null"*\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
            item: v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(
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
                    v.description('Filter items based on item id.\n'),
                    v.metadata({ examples: ['basic'], deprecated: false }),
                  ),
                  item_family_id: v.pipe(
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
                    v.description('Filter items based on `item_family_id`\n.\n'),
                    v.metadata({ examples: ['acme'], deprecated: false }),
                  ),
                  type: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.picklist(['plan', 'addon', 'charge']),
                          v.description(
                            '* `plan` - An essential component of a subscription. Every subscription has exactly one plan. It has a recurring charge and its period defines the billing period of the subscription.\n* `addon` - A recurring component that can be added to a subscription in addition to its plan.\n* `charge` - A non-recurring component that can be added to a subscription in addition to its plan. An charge can also be applied to a customer [directly](./invoices?prod_cat_ver=2#create_invoice_for_a_charge-item) without being applied to a subscription.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.picklist(['plan', 'addon', 'charge']),
                          v.description(
                            '* `plan` - An essential component of a subscription. Every subscription has exactly one plan. It has a recurring charge and its period defines the billing period of the subscription.\n* `addon` - A recurring component that can be added to a subscription in addition to its plan.\n* `charge` - A non-recurring component that can be added to a subscription in addition to its plan. An charge can also be applied to a customer [directly](./invoices?prod_cat_ver=2#create_invoice_for_a_charge-item) without being applied to a subscription.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        in: v.pipe(
                          v.picklist(['plan', 'addon', 'charge']),
                          v.description(
                            '* `plan` - An essential component of a subscription. Every subscription has exactly one plan. It has a recurring charge and its period defines the billing period of the subscription.\n* `addon` - A recurring component that can be added to a subscription in addition to its plan.\n* `charge` - A non-recurring component that can be added to a subscription in addition to its plan. An charge can also be applied to a customer [directly](./invoices?prod_cat_ver=2#create_invoice_for_a_charge-item) without being applied to a subscription.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        not_in: v.pipe(
                          v.picklist(['plan', 'addon', 'charge']),
                          v.description(
                            '* `plan` - An essential component of a subscription. Every subscription has exactly one plan. It has a recurring charge and its period defines the billing period of the subscription.\n* `addon` - A recurring component that can be added to a subscription in addition to its plan.\n* `charge` - A non-recurring component that can be added to a subscription in addition to its plan. An charge can also be applied to a customer [directly](./invoices?prod_cat_ver=2#create_invoice_for_a_charge-item) without being applied to a subscription.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description('Filter items based on item `type`\n.\n'),
                    v.metadata({ examples: ['plan'], deprecated: false }),
                  ),
                  name: v.pipe(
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
                    v.description('Filter items based on item `name`\n.\n'),
                    v.metadata({ examples: ['basic'], deprecated: false }),
                  ),
                  item_applicability: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.picklist(['all', 'restricted']),
                          v.description(
                            '* `all` - all addon-items and charge-items are applicable to this plan-item.\n* `restricted` - only the addon-items or charge-items provided in `applicable_items` can be applied to this plan-item.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.picklist(['all', 'restricted']),
                          v.description(
                            '* `all` - all addon-items and charge-items are applicable to this plan-item.\n* `restricted` - only the addon-items or charge-items provided in `applicable_items` can be applied to this plan-item.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        in: v.pipe(
                          v.picklist(['all', 'restricted']),
                          v.description(
                            '* `all` - all addon-items and charge-items are applicable to this plan-item.\n* `restricted` - only the addon-items or charge-items provided in `applicable_items` can be applied to this plan-item.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        not_in: v.pipe(
                          v.picklist(['all', 'restricted']),
                          v.description(
                            '* `all` - all addon-items and charge-items are applicable to this plan-item.\n* `restricted` - only the addon-items or charge-items provided in `applicable_items` can be applied to this plan-item.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description('Filter items based on `item_applicability`\n.\n'),
                    v.metadata({ examples: ['all'], deprecated: false }),
                  ),
                  status: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.picklist(['active', 'archived', 'deleted']),
                          v.description(
                            '* `active` - The item can be used to create new item prices.\n* `archived` - The item is no longer active and no new item prices can be created\n* `deleted` - Indicates that the item has been [deleted](./items?prod_cat_ver=2#delete_an_item). The `id` and `name` can be reused. Deleted items can be retrieved using [List items](./items?prod_cat_ver=2#list_items).\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.picklist(['active', 'archived', 'deleted']),
                          v.description(
                            '* `active` - The item can be used to create new item prices.\n* `archived` - The item is no longer active and no new item prices can be created\n* `deleted` - Indicates that the item has been [deleted](./items?prod_cat_ver=2#delete_an_item). The `id` and `name` can be reused. Deleted items can be retrieved using [List items](./items?prod_cat_ver=2#list_items).\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        in: v.pipe(
                          v.picklist(['active', 'archived', 'deleted']),
                          v.description(
                            '* `active` - The item can be used to create new item prices.\n* `archived` - The item is no longer active and no new item prices can be created\n* `deleted` - Indicates that the item has been [deleted](./items?prod_cat_ver=2#delete_an_item). The `id` and `name` can be reused. Deleted items can be retrieved using [List items](./items?prod_cat_ver=2#list_items).\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        not_in: v.pipe(
                          v.picklist(['active', 'archived', 'deleted']),
                          v.description(
                            '* `active` - The item can be used to create new item prices.\n* `archived` - The item is no longer active and no new item prices can be created\n* `deleted` - Indicates that the item has been [deleted](./items?prod_cat_ver=2#delete_an_item). The `id` and `name` can be reused. Deleted items can be retrieved using [List items](./items?prod_cat_ver=2#list_items).\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description('Filter items based on item `status`\n.\n'),
                    v.metadata({ examples: ['active'], deprecated: false }),
                  ),
                  is_giftable: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: [null] })),
                      }),
                    ),
                    v.description(
                      'Specifies if gift subscriptions can be created for this item.\n',
                    ),
                    v.metadata({ examples: ['true'], deprecated: false }),
                  ),
                  updated_at: v.pipe(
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
                    v.description('Filter items based on when the items were last updated.\n'),
                    v.metadata({ examples: ['1243545465'], deprecated: false }),
                  ),
                  enabled_for_checkout: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: [null] })),
                      }),
                    ),
                    v.description(
                      'Allow the plan to subscribed to via Checkout. Applies only for plan-items.\n**Note:**\nOnly the in-app layout of Checkout is supported.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  enabled_in_portal: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: [null] })),
                      }),
                    ),
                    v.description(
                      'Allow customers to change their subscription to this plan via the [Self-Serve Portal](https://www.chargebee.com/docs/2.0/inapp-self-serve-portal.html).\nApplies only for plan-items. This requires the Portal configuration to [allow changing subscriptions](https://www.chargebee.com/docs/2.0/inapp-self-serve-portal.html#allow-change-subscription)\n.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  metered: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: [null] })),
                      }),
                    ),
                    v.description(
                      'Specifies whether the item undergoes metered billing. When `true`, the quantity is calculated from [usage records](/docs/api/usages). When `false`, the `quantity` is as determined while adding an item price to the subscription. Applicable only for items of `type` `plan` or `addon` and when [Metered Billing](https://www.chargebee.com/docs/billing/2.0/usage-based-billing/metered_billing) is enabled. The value of this attribute cannot be changed.\n',
                    ),
                    v.metadata({ examples: ['true'], deprecated: false }),
                  ),
                  usage_calculation: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.picklist(['sum_of_usages', 'last_usage', 'max_usage']),
                          v.description(
                            '* `sum_of_usages` - the net quantity is the sum of the `quantity` of all usages for the current term.\n* `last_usage` - from among the usage records for the [item price](/docs/api/subscriptions?prod_cat_ver=2#subscription_subscription_items_item_price_id) with `usage_date` within the relevant billing period, the `quantity` of the usage record with the most recent `usage_date` is taken as the net quantity consumed.\n* `max_usage` - from among the usage records for the [item price](/docs/api/subscriptions?prod_cat_ver=2#subscription_subscription_items_item_price_id) with `usage_date` within the relevant billing period, the `quantity` of the usage record with the maximum value is taken as the net quantity consumed.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.picklist(['sum_of_usages', 'last_usage', 'max_usage']),
                          v.description(
                            '* `sum_of_usages` - the net quantity is the sum of the `quantity` of all usages for the current term.\n* `last_usage` - from among the usage records for the [item price](/docs/api/subscriptions?prod_cat_ver=2#subscription_subscription_items_item_price_id) with `usage_date` within the relevant billing period, the `quantity` of the usage record with the most recent `usage_date` is taken as the net quantity consumed.\n* `max_usage` - from among the usage records for the [item price](/docs/api/subscriptions?prod_cat_ver=2#subscription_subscription_items_item_price_id) with `usage_date` within the relevant billing period, the `quantity` of the usage record with the maximum value is taken as the net quantity consumed.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        in: v.pipe(
                          v.picklist(['sum_of_usages', 'last_usage', 'max_usage']),
                          v.description(
                            '* `sum_of_usages` - the net quantity is the sum of the `quantity` of all usages for the current term.\n* `last_usage` - from among the usage records for the [item price](/docs/api/subscriptions?prod_cat_ver=2#subscription_subscription_items_item_price_id) with `usage_date` within the relevant billing period, the `quantity` of the usage record with the most recent `usage_date` is taken as the net quantity consumed.\n* `max_usage` - from among the usage records for the [item price](/docs/api/subscriptions?prod_cat_ver=2#subscription_subscription_items_item_price_id) with `usage_date` within the relevant billing period, the `quantity` of the usage record with the maximum value is taken as the net quantity consumed.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        not_in: v.pipe(
                          v.picklist(['sum_of_usages', 'last_usage', 'max_usage']),
                          v.description(
                            '* `sum_of_usages` - the net quantity is the sum of the `quantity` of all usages for the current term.\n* `last_usage` - from among the usage records for the [item price](/docs/api/subscriptions?prod_cat_ver=2#subscription_subscription_items_item_price_id) with `usage_date` within the relevant billing period, the `quantity` of the usage record with the most recent `usage_date` is taken as the net quantity consumed.\n* `max_usage` - from among the usage records for the [item price](/docs/api/subscriptions?prod_cat_ver=2#subscription_subscription_items_item_price_id) with `usage_date` within the relevant billing period, the `quantity` of the usage record with the maximum value is taken as the net quantity consumed.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description(
                      'How the quantity is calculated from usage data for the item prices belonging to this item. Only applicable when the item is `metered`.\nThis value overrides the one [set at the site level](https://www.chargebee.com/docs/billing/2.0/usage-based-billing/metered_billing#configuring-metered-billing)\n.\n',
                    ),
                    v.metadata({ examples: ['SUM_OF_USAGES'], deprecated: false }),
                  ),
                  channel: v.pipe(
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
                    v.description(
                      'The subscription channel this object originated from and is maintained in.\n',
                    ),
                    v.metadata({ examples: ['APP STORE'], deprecated: false }),
                  ),
                }),
              ),
              v.description('Parameters for item\n'),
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
    '/exports/deferred_revenue',
    describeRoute({
      tags: ['exports'],
      summary: 'Export deferred revenue reports',
      description:
        '**Important:**\nThis report is deprecated. Therefore, the endpoint is also deprecated.\n\nThis API triggers export for the Deferred Revenue Report.\n\n**Note:**\nThis API call is asynchronous.\nYou need to check if this operation has completed by checking if the export status is **completed**\n. You can do this by retrieving the export in a loop with a minimum delay of 10 secs between two retrieve requests. In case you are using any of the client libraries, use the **wait for export completion**\nfunction provided as an instance method in the library.\nYou need to check if this operation has completed by checking if the export status is **completed** . You can do this by retrieving the export in a loop with a minimum delay of 10 secs between two retrieve requests. Use the method **waitForExportCompletion()** on the returned **Export** resource which will wait until the export status changes. You need to check if this operation has completed by checking if the export status is **completed** . You can do this by retrieving the export in a loop with a minimum delay of 10 secs between two retrieve requests. Use the method **waitForExportCompletion()** on the returned **Export** resource which will wait until the export status changes. You need to check if this operation has completed by checking if the export status is **completed** . You can do this by retrieving the export in a loop with a minimum delay of 10 secs between two retrieve requests. Use the method **wait_for_export_completion** on the returned **export** resource which will wait until the export status changes. You need to check if this operation has completed by checking if the export status is **completed** . You can do this by retrieving the export in a loop with a minimum delay of 10 secs between two retrieve requests. Use the method **wait_for_export_completion** on the returned **export** resource which will wait until the export status changes. You need to check if this operation has completed by checking if the export status is **completed** . You can do this by retrieving the export in a loop with a minimum delay of 10 secs between two retrieve requests. Use the method **WaitForExportCompletion** on the returned **Export** resource which will wait until the export status changes. You need to check if this operation has completed by checking if the export status is **completed** . You can do this by retrieving the export in a loop with a minimum delay of 10 secs between two retrieve requests. Use the method **wait_for_export_completion** on the returned **export** resource which wait until the export status changes. You need to check if this operation has completed by checking if the export status is **completed** . You can do this by retrieving the export in a loop with a minimum delay of 10 secs between two retrieve requests. Use the method **wait_for_export_completion** on the returned **export** resource which wait until the export status changes.\n',
      operationId: 'export_deferred_revenue_reports',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    export: v.pipe(
                      ExportSchema,
                      v.description('Resource object representing export\n'),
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
          report_by: v.pipe(
            v.picklist(['customer', 'invoice', 'product', 'subscription']),
            v.description(
              'Determines the scope of the report. Returns the report based on the value specified.\n\n* subscription - Subscription\n* invoice - Invoice\n* product - Product (Includes Plan, Addon and Adhoc)\n* customer - Customer\n',
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
          currency_code: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(3)),
              v.description(
                'Value must be in ISO 4217 format. Generates the report based on the value specified. If no currency_code value is specified, then consolidated report based on base currency is returned.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          report_from_month: v.pipe(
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
              'Obtains report data from the specified month, combined with the value specified for report_from_year.Values must be between 1 and 12, where 1 is January and 12 is December.\n',
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
          report_from_year: v.pipe(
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
              'Obtains report data from the specified year, combined with the value specified for report_from_month.\n',
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
          report_to_month: v.pipe(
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
              'Obtains report data from the specified month, combined with the value specified for report_to_year.Values must be between 1 and 12, where 1 is January and 12 is December.\n',
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
          report_to_year: v.pipe(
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
              'Obtains report data until the specified year, combined with the value specified for report_to_month.\n',
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
          include_discounts: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'true',
            ),
            v.description(
              'Returns amount with discount in the report. If value specified is false, it returns amount without discount.\n',
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
          payment_owner: v.optional(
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
              v.description(
                'optional, string filter\n\nPayment owner of an invoice.\n**Supported operators :**\nis, is_not, starts_with, in, not_in\n\n**Example →**\n*payment_owner\\[is\\] = "payment_customer"*\n',
              ),
              v.metadata({ examples: ['payment_customer'], deprecated: false }),
            ),
          ),
          item_id: v.optional(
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
              v.description(
                'optional, string filter\n\nThe plan item code.\n**Supported operators :**\nis, is_not, starts_with, in, not_in\n\n**Example →**\n*item_id\\[is\\] = "silver"*\n',
              ),
              v.metadata({ examples: ['silver'], deprecated: false }),
            ),
          ),
          item_price_id: v.optional(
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
              v.description(
                'optional, string filter\n\nThe plan item price code.\n**Supported operators :**\nis, is_not, starts_with, in, not_in\n\n**Example →**\n*item_price_id\\[is\\] = "silver-USD-monthly"*\n',
              ),
              v.metadata({ examples: ['silver-USD-monthly'], deprecated: false }),
            ),
          ),
          cancel_reason_code: v.optional(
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
              v.description(
                'optional, string filter\n\nReason code for canceling the subscription. Must be one from a list of reason codes set in the Chargebee app in **Settings \\> Configure Chargebee \\> Reason Codes \\> Subscriptions \\> Subscription Cancellation** .\nMust be passed if set as mandatory in the app. The codes are case-sensitive.\n**Supported operators :**\nis, is_not, starts_with, in, not_in\n\n**Example →**\n*cancel_reason_code\\[is\\] = "Not Paid"*\n',
              ),
              v.metadata({ examples: ['Not Paid'], deprecated: false }),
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
                'optional, string filter\n\nThe unique ID of the\n[business entity](/docs/api/getting-started)\nof this subscription. This is always the same as the\n[business entity](/docs/api/subscriptions/subscription-object#customer_id)\nof the customer.\n\n**Supported operators :**\nis, is_not, starts_with\n\n**Example →**\n*business_entity_id\\[is_not\\] = "business_entity_id"*\n',
              ),
              v.metadata({ examples: ['business_entity_id'], deprecated: false }),
            ),
          ),
          invoice: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(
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
                    v.description(
                      'The invoice number. Acts as a identifier for invoice and typically generated sequentially.\n',
                    ),
                    v.metadata({ examples: ['INVOICE_654'], deprecated: false }),
                  ),
                  recurring: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: [null] })),
                      }),
                    ),
                    v.description(
                      'Boolean indicating whether this invoice belongs to a subscription\n',
                    ),
                    v.metadata({ examples: ['true'], deprecated: false }),
                  ),
                  status: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.picklist([
                            'paid',
                            'posted',
                            'payment_due',
                            'not_paid',
                            'voided',
                            'pending',
                          ]),
                          v.description(
                            '* `paid` - Indicates a paid invoice.\n* `posted` - Indicates the payment is not yet collected and will be in this state till the due date to indicate the due period\n* `payment_due` - Indicates the payment is not yet collected and is being retried as per retry settings.\n* `not_paid` - Indicates the payment is not made and all attempts to collect is failed.\n* `voided` - Indicates a voided invoice.\n* `pending` -\n  The [invoice](/docs/api/invoices?prod_cat_ver=2#invoice_status) is yet to be closed (sent for payment collection). An invoice is generated with this `status` when it has line items that belong to items that are `metered` or when the `subscription.create_pending_invoices`attribute is set to `true`.  \n  The [invoice](/docs/api/invoices?prod_cat_ver=1#invoice_status) is yet to be closed (sent for payment collection). All invoices are generated with this `status` when [Metered Billing](https://www.chargebee.com/docs/1.0/metered_billing.html) is enabled for the site.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.picklist([
                            'paid',
                            'posted',
                            'payment_due',
                            'not_paid',
                            'voided',
                            'pending',
                          ]),
                          v.description(
                            '* `paid` - Indicates a paid invoice.\n* `posted` - Indicates the payment is not yet collected and will be in this state till the due date to indicate the due period\n* `payment_due` - Indicates the payment is not yet collected and is being retried as per retry settings.\n* `not_paid` - Indicates the payment is not made and all attempts to collect is failed.\n* `voided` - Indicates a voided invoice.\n* `pending` -\n  The [invoice](/docs/api/invoices?prod_cat_ver=2#invoice_status) is yet to be closed (sent for payment collection). An invoice is generated with this `status` when it has line items that belong to items that are `metered` or when the `subscription.create_pending_invoices`attribute is set to `true`.  \n  The [invoice](/docs/api/invoices?prod_cat_ver=1#invoice_status) is yet to be closed (sent for payment collection). All invoices are generated with this `status` when [Metered Billing](https://www.chargebee.com/docs/1.0/metered_billing.html) is enabled for the site.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        in: v.pipe(
                          v.picklist([
                            'paid',
                            'posted',
                            'payment_due',
                            'not_paid',
                            'voided',
                            'pending',
                          ]),
                          v.description(
                            '* `paid` - Indicates a paid invoice.\n* `posted` - Indicates the payment is not yet collected and will be in this state till the due date to indicate the due period\n* `payment_due` - Indicates the payment is not yet collected and is being retried as per retry settings.\n* `not_paid` - Indicates the payment is not made and all attempts to collect is failed.\n* `voided` - Indicates a voided invoice.\n* `pending` -\n  The [invoice](/docs/api/invoices?prod_cat_ver=2#invoice_status) is yet to be closed (sent for payment collection). An invoice is generated with this `status` when it has line items that belong to items that are `metered` or when the `subscription.create_pending_invoices`attribute is set to `true`.  \n  The [invoice](/docs/api/invoices?prod_cat_ver=1#invoice_status) is yet to be closed (sent for payment collection). All invoices are generated with this `status` when [Metered Billing](https://www.chargebee.com/docs/1.0/metered_billing.html) is enabled for the site.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        not_in: v.pipe(
                          v.picklist([
                            'paid',
                            'posted',
                            'payment_due',
                            'not_paid',
                            'voided',
                            'pending',
                          ]),
                          v.description(
                            '* `paid` - Indicates a paid invoice.\n* `posted` - Indicates the payment is not yet collected and will be in this state till the due date to indicate the due period\n* `payment_due` - Indicates the payment is not yet collected and is being retried as per retry settings.\n* `not_paid` - Indicates the payment is not made and all attempts to collect is failed.\n* `voided` - Indicates a voided invoice.\n* `pending` -\n  The [invoice](/docs/api/invoices?prod_cat_ver=2#invoice_status) is yet to be closed (sent for payment collection). An invoice is generated with this `status` when it has line items that belong to items that are `metered` or when the `subscription.create_pending_invoices`attribute is set to `true`.  \n  The [invoice](/docs/api/invoices?prod_cat_ver=1#invoice_status) is yet to be closed (sent for payment collection). All invoices are generated with this `status` when [Metered Billing](https://www.chargebee.com/docs/1.0/metered_billing.html) is enabled for the site.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description('Current status of this invoice.\n'),
                    v.metadata({ examples: ['paid'], deprecated: false }),
                  ),
                  price_type: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.picklist(['tax_exclusive', 'tax_inclusive']),
                          v.description(
                            '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.picklist(['tax_exclusive', 'tax_inclusive']),
                          v.description(
                            '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        in: v.pipe(
                          v.picklist(['tax_exclusive', 'tax_inclusive']),
                          v.description(
                            '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        not_in: v.pipe(
                          v.picklist(['tax_exclusive', 'tax_inclusive']),
                          v.description(
                            '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description('The price type of the invoice.\n'),
                    v.metadata({ examples: ['tax_exclusive'], deprecated: false }),
                  ),
                  date: v.pipe(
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
                    v.description('The document date displayed on the invoice PDF.\n'),
                    v.metadata({ examples: ['1394532759'], deprecated: false }),
                  ),
                  paid_at: v.pipe(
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
                    v.description(
                      'Timestamp indicating the date \\& time this invoice got paid.\n',
                    ),
                    v.metadata({ examples: ['1394532759'], deprecated: false }),
                  ),
                  total: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        lt: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        lte: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        gt: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        gte: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        between: v.pipe(
                          v.pipe(v.string(), v.regex(/^\[-?\d+,-?\d+\]$/)),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description(
                      'Invoiced amount displayed in cents; that is, a decimal point is not present between the whole number and the decimal part. For example, $499.99 is displayed as 49999, and so on.\n',
                    ),
                    v.metadata({ examples: ['1000'], deprecated: false }),
                  ),
                  amount_paid: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        lt: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        lte: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        gt: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        gte: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        between: v.pipe(
                          v.pipe(v.string(), v.regex(/^\[-?\d+,-?\d+\]$/)),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description(
                      'Payments collected successfully for the invoice. This is the sum of [linked_payments[]](/docs/api/invoices/invoice-object#linked_payments)`.txn_amount`\nfor all `linked_payments[]`\nthat have `txn_status`\nas `success`.\n',
                    ),
                    v.metadata({ examples: ['800'], deprecated: false }),
                  ),
                  amount_adjusted: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        lt: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        lte: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        gt: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        gte: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        between: v.pipe(
                          v.pipe(v.string(), v.regex(/^\[-?\d+,-?\d+\]$/)),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description('Total adjustments made against this invoice.\n'),
                    v.metadata({ examples: ['100'], deprecated: false }),
                  ),
                  credits_applied: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        lt: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        lte: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        gt: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        gte: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        between: v.pipe(
                          v.pipe(v.string(), v.regex(/^\[-?\d+,-?\d+\]$/)),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description('Total credits applied against this invoice.\n'),
                    v.metadata({ examples: ['100'], deprecated: false }),
                  ),
                  amount_due: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        lt: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        lte: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        gt: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        gte: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        between: v.pipe(
                          v.pipe(v.string(), v.regex(/^\[-?\d+,-?\d+\]$/)),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description(
                      'The unpaid amount that is due on the invoice. This is calculated as: [total](/docs/api/invoices/invoice-object#total)\n\n* [amount_paid](/docs/api/invoices/invoice-object#amount_paid)\n* sum of [applied_credits](/docs/api/invoices/invoice-object#applied_credits)`.applied_amount`\n* sum of [adjustment_credit_notes](/docs/api/invoices/invoice-object#adjustment_credit_notes)`.cn_total`\n* sum of [linked_taxes_withheld](/docs/api/invoices/invoice-object#linked_taxes_withheld)`.amount`.\n',
                    ),
                    v.metadata({ examples: ['200'], deprecated: false }),
                  ),
                  dunning_status: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.picklist(['in_progress', 'exhausted', 'stopped', 'success']),
                          v.description(
                            '* `in_progress` - Dunning is still in progress.\n* `exhausted` - Maximum number of attempts have been made.\n* `stopped` - Dunning has stopped for this invoice.\n* `success` - Payment successfully collected during dunning process.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.picklist(['in_progress', 'exhausted', 'stopped', 'success']),
                          v.description(
                            '* `in_progress` - Dunning is still in progress.\n* `exhausted` - Maximum number of attempts have been made.\n* `stopped` - Dunning has stopped for this invoice.\n* `success` - Payment successfully collected during dunning process.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        in: v.pipe(
                          v.picklist(['in_progress', 'exhausted', 'stopped', 'success']),
                          v.description(
                            '* `in_progress` - Dunning is still in progress.\n* `exhausted` - Maximum number of attempts have been made.\n* `stopped` - Dunning has stopped for this invoice.\n* `success` - Payment successfully collected during dunning process.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        not_in: v.pipe(
                          v.picklist(['in_progress', 'exhausted', 'stopped', 'success']),
                          v.description(
                            '* `in_progress` - Dunning is still in progress.\n* `exhausted` - Maximum number of attempts have been made.\n* `stopped` - Dunning has stopped for this invoice.\n* `success` - Payment successfully collected during dunning process.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        is_present: v.pipe(
                          v.picklist(['true', 'false']),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description('Current dunning status of the invoice.\n'),
                    v.metadata({ examples: ['in_progress'], deprecated: false }),
                  ),
                  updated_at: v.pipe(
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
                    v.description(
                      'To filter based on `updated_at`.\nThis attribute will be present only if the resource has been updated after 2016-09-28. It is advisable when using this filter, to pass the `sort_by`\ninput parameter as `updated_at`\nfor a faster response.\n',
                    ),
                    v.metadata({ examples: ['1243545465'], deprecated: false }),
                  ),
                  channel: v.pipe(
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
                    v.description(
                      'The subscription channel this object originated from and is maintained in.\n',
                    ),
                    v.metadata({ examples: ['APP STORE'], deprecated: false }),
                  ),
                }),
              ),
              v.description('Parameters for invoice\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          subscription: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(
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
                    v.description(
                      'A unique and immutable identifier for the subscription. If not provided, it is autogenerated.\n',
                    ),
                    v.metadata({ examples: ['8gsnbYfsMLds'], deprecated: false }),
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
                    v.description(
                      'Identifier of the customer with whom this subscription is associated.\n',
                    ),
                    v.metadata({ examples: ['8gsnbYfsMLds'], deprecated: false }),
                  ),
                  status: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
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
                            '* `future` - The subscription is scheduled to start at a future date.\n* `in_trial` - The subscription is in trial.\n* `active` - The subscription is active and will be charged for automatically based on the items in it.\n* `non_renewing` - The subscription will be canceled at the end of the current term.\n* `paused` - The subscription is [paused](https://www.chargebee.com/docs/2.0/pause-subscription.html). The subscription will not renew while in this state.\n* `cancelled` - The subscription has been canceled and is no longer in service.\n* `transferred` - The subscription has been transferred to another business entity within the organization.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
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
                            '* `future` - The subscription is scheduled to start at a future date.\n* `in_trial` - The subscription is in trial.\n* `active` - The subscription is active and will be charged for automatically based on the items in it.\n* `non_renewing` - The subscription will be canceled at the end of the current term.\n* `paused` - The subscription is [paused](https://www.chargebee.com/docs/2.0/pause-subscription.html). The subscription will not renew while in this state.\n* `cancelled` - The subscription has been canceled and is no longer in service.\n* `transferred` - The subscription has been transferred to another business entity within the organization.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        in: v.pipe(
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
                            '* `future` - The subscription is scheduled to start at a future date.\n* `in_trial` - The subscription is in trial.\n* `active` - The subscription is active and will be charged for automatically based on the items in it.\n* `non_renewing` - The subscription will be canceled at the end of the current term.\n* `paused` - The subscription is [paused](https://www.chargebee.com/docs/2.0/pause-subscription.html). The subscription will not renew while in this state.\n* `cancelled` - The subscription has been canceled and is no longer in service.\n* `transferred` - The subscription has been transferred to another business entity within the organization.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        not_in: v.pipe(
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
                            '* `future` - The subscription is scheduled to start at a future date.\n* `in_trial` - The subscription is in trial.\n* `active` - The subscription is active and will be charged for automatically based on the items in it.\n* `non_renewing` - The subscription will be canceled at the end of the current term.\n* `paused` - The subscription is [paused](https://www.chargebee.com/docs/2.0/pause-subscription.html). The subscription will not renew while in this state.\n* `cancelled` - The subscription has been canceled and is no longer in service.\n* `transferred` - The subscription has been transferred to another business entity within the organization.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description('Current state of the subscription\n'),
                    v.metadata({ examples: ['active'], deprecated: false }),
                  ),
                  cancel_reason: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.picklist([
                            'not_paid',
                            'no_card',
                            'fraud_review_failed',
                            'non_compliant_eu_customer',
                            'tax_calculation_failed',
                            'currency_incompatible_with_gateway',
                            'non_compliant_customer',
                          ]),
                          v.description(
                            '* `not_paid` - Not Paid\n* `no_card` - No Card\n* `fraud_review_failed` - Fraud Review Failed\n* `non_compliant_eu_customer` - Non Compliant EU Customer\n* `tax_calculation_failed` - Tax Calculation Failed\n* `currency_incompatible_with_gateway` - Currency incompatible with Gateway\n* `non_compliant_customer` - Non Compliant Customer',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.picklist([
                            'not_paid',
                            'no_card',
                            'fraud_review_failed',
                            'non_compliant_eu_customer',
                            'tax_calculation_failed',
                            'currency_incompatible_with_gateway',
                            'non_compliant_customer',
                          ]),
                          v.description(
                            '* `not_paid` - Not Paid\n* `no_card` - No Card\n* `fraud_review_failed` - Fraud Review Failed\n* `non_compliant_eu_customer` - Non Compliant EU Customer\n* `tax_calculation_failed` - Tax Calculation Failed\n* `currency_incompatible_with_gateway` - Currency incompatible with Gateway\n* `non_compliant_customer` - Non Compliant Customer',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        in: v.pipe(
                          v.picklist([
                            'not_paid',
                            'no_card',
                            'fraud_review_failed',
                            'non_compliant_eu_customer',
                            'tax_calculation_failed',
                            'currency_incompatible_with_gateway',
                            'non_compliant_customer',
                          ]),
                          v.description(
                            '* `not_paid` - Not Paid\n* `no_card` - No Card\n* `fraud_review_failed` - Fraud Review Failed\n* `non_compliant_eu_customer` - Non Compliant EU Customer\n* `tax_calculation_failed` - Tax Calculation Failed\n* `currency_incompatible_with_gateway` - Currency incompatible with Gateway\n* `non_compliant_customer` - Non Compliant Customer',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        not_in: v.pipe(
                          v.picklist([
                            'not_paid',
                            'no_card',
                            'fraud_review_failed',
                            'non_compliant_eu_customer',
                            'tax_calculation_failed',
                            'currency_incompatible_with_gateway',
                            'non_compliant_customer',
                          ]),
                          v.description(
                            '* `not_paid` - Not Paid\n* `no_card` - No Card\n* `fraud_review_failed` - Fraud Review Failed\n* `non_compliant_eu_customer` - Non Compliant EU Customer\n* `tax_calculation_failed` - Tax Calculation Failed\n* `currency_incompatible_with_gateway` - Currency incompatible with Gateway\n* `non_compliant_customer` - Non Compliant Customer',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        is_present: v.pipe(
                          v.picklist(['true', 'false']),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description(
                      'The reason for canceling the subscription. Set by Chargebee automatically.\n',
                    ),
                    v.metadata({ examples: ['not_paid'], deprecated: false }),
                  ),
                  remaining_billing_cycles: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        lt: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        lte: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        gt: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        gte: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        between: v.pipe(
                          v.pipe(v.string(), v.regex(/^\[-?\d+,-?\d+\]$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        is_present: v.pipe(
                          v.picklist(['true', 'false']),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description(
                      '* When the subscription is not on a contract term: this value is the number of billing cycles remaining after the current cycle, at the end of which, the subscription cancels.\n* When the subscription is on a [contract term](/docs/api/contract_terms): this value is the number of billing cycles remaining in the contract term after the current billing cycle.\n',
                    ),
                    v.metadata({ examples: ['3'], deprecated: false }),
                  ),
                  created_at: v.pipe(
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
                    v.description('The time at which the subscription was created.\n'),
                    v.metadata({ examples: ['1435054328'], deprecated: false }),
                  ),
                  activated_at: v.pipe(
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
                        is_present: v.pipe(
                          v.picklist(['true', 'false']),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description(
                      'Time at which the subscription `status`\nlast changed to\n`active`.\nFor example, this value is updated when an `in_trial`\nor\n`cancelled`\nsubscription activates.\n',
                    ),
                    v.metadata({ examples: ['1435054328'], deprecated: false }),
                  ),
                  next_billing_at: v.pipe(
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
                    v.description(
                      'The date/time at which the next billing for the subscription happens. This is usually right after `current_term_end`\nunless multiple subscription terms were invoiced in advance using the `terms_to_charge`\nparameter.\n',
                    ),
                    v.metadata({ examples: ['1435054328'], deprecated: false }),
                  ),
                  cancelled_at: v.pipe(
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
                    v.description(
                      'Time at which subscription was cancelled or is set to be cancelled.\n',
                    ),
                    v.metadata({ examples: ['1435054328'], deprecated: false }),
                  ),
                  has_scheduled_changes: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: [null] })),
                      }),
                    ),
                    v.description(
                      'If `true`\n, there are subscription changes scheduled on next renewal.\n',
                    ),
                    v.metadata({ examples: ['true'], deprecated: false }),
                  ),
                  updated_at: v.pipe(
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
                    v.description(
                      'To filter based on `updated_at`.\nThis attribute will be present only if the resource has been updated after 2016-09-28. It is advisable when using this filter, to pass the `sort_by`\ninput parameter as `updated_at`\nfor a faster response.\n',
                    ),
                    v.metadata({ examples: ['1243545465'], deprecated: false }),
                  ),
                  offline_payment_method: v.pipe(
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
                    v.description('The preferred offline payment method for the subscription.\n'),
                    v.metadata({ examples: ['cash'], deprecated: false }),
                  ),
                  auto_close_invoices: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: [null] })),
                      }),
                    ),
                    v.description(
                      'Set to `false`\nto override for this subscription, the [site-level setting](https://www.chargebee.com/docs/billing/2.0/usage-based-billing/metered_billing#configuring-metered-billing)\nfor auto-closing invoices. Only applicable when auto-closing invoices has been enabled for the site. This attribute has a higher precedence than the same attribute at the [customer level](/docs/api/customers/customer-object#auto_close_invoices)\n.\n',
                    ),
                    v.metadata({ examples: ['true'], deprecated: false }),
                  ),
                  channel: v.pipe(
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
                    v.description(
                      'The subscription channel this object originated from and is maintained in.\n',
                    ),
                    v.metadata({ examples: ['APP STORE'], deprecated: false }),
                  ),
                }),
              ),
              v.description('Parameters for subscription\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          customer: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(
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
                    v.description('Identifier of the customer.\n'),
                    v.metadata({ examples: ['9bsvnHgsvmsI'], deprecated: false }),
                  ),
                  first_name: v.pipe(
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
                        is_present: v.pipe(
                          v.picklist(['true', 'false']),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description('First name of the customer\n'),
                    v.metadata({ examples: ['John'], deprecated: false }),
                  ),
                  last_name: v.pipe(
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
                        is_present: v.pipe(
                          v.picklist(['true', 'false']),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description('Last name of the customer\n'),
                    v.metadata({ examples: ['Clint'], deprecated: false }),
                  ),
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
                        is_present: v.pipe(
                          v.picklist(['true', 'false']),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description(
                      'Email of the customer. Configured email notifications will be sent to this email.\n',
                    ),
                    v.metadata({ examples: ['john@test.com'], deprecated: false }),
                  ),
                  company: v.pipe(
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
                        is_present: v.pipe(
                          v.picklist(['true', 'false']),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description('Company name of the customer.\n'),
                    v.metadata({ examples: ['Globex Corp'], deprecated: false }),
                  ),
                  phone: v.pipe(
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
                        is_present: v.pipe(
                          v.picklist(['true', 'false']),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description('Phone number of the customer\n'),
                    v.metadata({ examples: ['(541) 754-3010'], deprecated: false }),
                  ),
                  auto_collection: v.pipe(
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
                    v.description(
                      'Whether payments needs to be collected automatically for this customer\n',
                    ),
                    v.metadata({ examples: ['on'], deprecated: false }),
                  ),
                  taxability: v.pipe(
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
                    v.description(
                      'Specifies if the customer is liable for tax. Possible values are : taxable, exempt, zero_rated.\n',
                    ),
                    v.metadata({ examples: ['taxable'], deprecated: false }),
                  ),
                  created_at: v.pipe(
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
                    v.description('Timestamp indicating when this customer resource is created.\n'),
                    v.metadata({ examples: ['1435054328'], deprecated: false }),
                  ),
                  updated_at: v.pipe(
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
                    v.description(
                      'To filter based on `updated_at`.\nThis attribute will be present only if the resource has been updated after 2016-09-28. It is advisable when using this filter, to pass the `sort_by`\ninput parameter as `updated_at`\nfor a faster response.\n',
                    ),
                    v.metadata({ examples: ['1243545465'], deprecated: false }),
                  ),
                  offline_payment_method: v.pipe(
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
                    v.description('The preferred offline payment method for the customer.\n'),
                    v.metadata({ examples: ['cash'], deprecated: false }),
                  ),
                  auto_close_invoices: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: [null] })),
                      }),
                    ),
                    v.description(
                      'Override for this customer, the [site-level setting](https://www.chargebee.com/docs/billing/2.0/usage-based-billing/metered_billing#configuring-metered-billing)\nfor auto-closing invoices. Only applicable when auto-closing invoices has been enabled for the site. This attribute is also available at the [subscription level](/docs/api/subscriptions/subscription-object#auto_close_invoices)\nwhich takes precedence.\n',
                    ),
                    v.metadata({ examples: ['true'], deprecated: false }),
                  ),
                  channel: v.pipe(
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
                    v.description(
                      'The subscription channel this object originated from and is maintained in.\n',
                    ),
                    v.metadata({ examples: ['APP STORE'], deprecated: false }),
                  ),
                }),
              ),
              v.description('Parameters for customer\n'),
              v.metadata({ examples: [null], deprecated: false }),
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
              v.description('Parameters for relationship\n'),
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
    '/exports/revenue_recognition',
    describeRoute({
      tags: ['exports'],
      summary: 'Export revenue recognition reports',
      description:
        '**Important:**\nThis report is deprecated. Therefore, the endpoint is also deprecated.\n\nThis API triggers export for the revenue recognition report.\n\n**Note:**\nThis API call is asynchronous.\nYou need to check if this operation has completed by checking if the export status is **completed**\n. You can do this by retrieving the export in a loop with a minimum delay of 10 secs between two retrieve requests. In case you are using any of the client libraries, use the **wait for export completion**\nfunction provided as an instance method in the library.\nYou need to check if this operation has completed by checking if the export status is **completed** . You can do this by retrieving the export in a loop with a minimum delay of 10 secs between two retrieve requests. Use the method **waitForExportCompletion()** on the returned **Export** resource which will wait until the export status changes. You need to check if this operation has completed by checking if the export status is **completed** . You can do this by retrieving the export in a loop with a minimum delay of 10 secs between two retrieve requests. Use the method **waitForExportCompletion()** on the returned **Export** resource which will wait until the export status changes. You need to check if this operation has completed by checking if the export status is **completed** . You can do this by retrieving the export in a loop with a minimum delay of 10 secs between two retrieve requests. Use the method **wait_for_export_completion** on the returned **export** resource which will wait until the export status changes. You need to check if this operation has completed by checking if the export status is **completed** . You can do this by retrieving the export in a loop with a minimum delay of 10 secs between two retrieve requests. Use the method **wait_for_export_completion** on the returned **export** resource which will wait until the export status changes. You need to check if this operation has completed by checking if the export status is **completed** . You can do this by retrieving the export in a loop with a minimum delay of 10 secs between two retrieve requests. Use the method **WaitForExportCompletion** on the returned **Export** resource which will wait until the export status changes. You need to check if this operation has completed by checking if the export status is **completed** . You can do this by retrieving the export in a loop with a minimum delay of 10 secs between two retrieve requests. Use the method **wait_for_export_completion** on the returned **export** resource which wait until the export status changes. You need to check if this operation has completed by checking if the export status is **completed** . You can do this by retrieving the export in a loop with a minimum delay of 10 secs between two retrieve requests. Use the method **wait_for_export_completion** on the returned **export** resource which wait until the export status changes.\n',
      operationId: 'export_revenue_recognition_reports',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    export: v.pipe(
                      ExportSchema,
                      v.description('Resource object representing export\n'),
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
          report_by: v.pipe(
            v.picklist(['customer', 'invoice', 'product', 'subscription']),
            v.description(
              'Determines the scope of the report. Returns the report based on the value specified.\n\n* subscription - Subscription\n* invoice - Invoice\n* product - Product (Includes Plan, Addon and Adhoc)\n* customer - Customer\n',
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
          currency_code: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(3)),
              v.description(
                'Value must be in [ISO 4217](https://www.iso.org/iso-4217-currency-codes.html)\nformat. Generates the report based on the value specified. If no currency_code value is specified, then consolidated report based on base currency is returned.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          report_from_month: v.pipe(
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
              'Obtains report data from the specified month, combined with the value specified for report_from_year. Values must be between 1 and 12, where 1 is January and 12 is December.\n',
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
          report_from_year: v.pipe(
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
              'Obtains report data from the specified year, combined with the value specified for report_from_month.\n',
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
          report_to_month: v.pipe(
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
              'Obtains report data from the specified month, combined with the value specified for report_to_year. Values must be between 1 and 12, where 1 is January and 12 is December.\n',
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
          report_to_year: v.pipe(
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
              'Obtains report data until the specified year, combined with the value specified for report_to_month.\n',
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
          include_discounts: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'true',
            ),
            v.description(
              'Returns amount with discount in the report. If value specified is false, it returns amount without discount.\n',
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
          payment_owner: v.optional(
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
              v.description(
                'optional, string filter\n\nPayment owner of an invoice.\n**Supported operators :**\nis, is_not, starts_with, in, not_in\n\n**Example →**\n*payment_owner\\[is\\] = "payment_customer"*\n',
              ),
              v.metadata({ examples: ['payment_customer'], deprecated: false }),
            ),
          ),
          item_id: v.optional(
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
              v.description(
                'optional, string filter\n\nThe plan item code.\n**Supported operators :**\nis, is_not, starts_with, in, not_in\n\n**Example →**\n*item_id\\[is\\] = "silver"*\n',
              ),
              v.metadata({ examples: ['silver'], deprecated: false }),
            ),
          ),
          item_price_id: v.optional(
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
              v.description(
                'optional, string filter\n\nThe plan item price code.\n**Supported operators :**\nis, is_not, starts_with, in, not_in\n\n**Example →**\n*item_price_id\\[is\\] = "silver-USD-monthly"*\n',
              ),
              v.metadata({ examples: ['silver-USD-monthly'], deprecated: false }),
            ),
          ),
          cancel_reason_code: v.optional(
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
              v.description(
                'optional, string filter\n\nReason code for canceling the subscription. Must be one from a list of reason codes set in the Chargebee app in **Settings \\> Configure Chargebee \\> Reason Codes \\> Subscriptions \\> Subscription Cancellation** .\nMust be passed if set as mandatory in the app. The codes are case-sensitive.\n**Supported operators :**\nis, is_not, starts_with, in, not_in\n\n**Example →**\n*cancel_reason_code\\[is\\] = "Not Paid"*\n',
              ),
              v.metadata({ examples: ['Not Paid'], deprecated: false }),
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
                'optional, string filter\n\nThe unique ID of the\n[business entity](/docs/api/getting-started)\nof this subscription. This is always the same as the\n[business entity](/docs/api/subscriptions/subscription-object#customer_id)\nof the customer.\n\n**Supported operators :**\nis, is_not, starts_with\n\n**Example →**\n*business_entity_id\\[is_not\\] = "business_entity_id"*\n',
              ),
              v.metadata({ examples: ['business_entity_id'], deprecated: false }),
            ),
          ),
          invoice: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(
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
                    v.description(
                      'The invoice number. Acts as a identifier for invoice and typically generated sequentially.\n',
                    ),
                    v.metadata({ examples: ['INVOICE_654'], deprecated: false }),
                  ),
                  recurring: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: [null] })),
                      }),
                    ),
                    v.description(
                      'Boolean indicating whether this invoice belongs to a subscription\n',
                    ),
                    v.metadata({ examples: ['true'], deprecated: false }),
                  ),
                  status: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.picklist([
                            'paid',
                            'posted',
                            'payment_due',
                            'not_paid',
                            'voided',
                            'pending',
                          ]),
                          v.description(
                            '* `paid` - Indicates a paid invoice.\n* `posted` - Indicates the payment is not yet collected and will be in this state till the due date to indicate the due period\n* `payment_due` - Indicates the payment is not yet collected and is being retried as per retry settings.\n* `not_paid` - Indicates the payment is not made and all attempts to collect is failed.\n* `voided` - Indicates a voided invoice.\n* `pending` -\n  The [invoice](/docs/api/invoices?prod_cat_ver=2#invoice_status) is yet to be closed (sent for payment collection). An invoice is generated with this `status` when it has line items that belong to items that are `metered` or when the `subscription.create_pending_invoices`attribute is set to `true`.  \n  The [invoice](/docs/api/invoices?prod_cat_ver=1#invoice_status) is yet to be closed (sent for payment collection). All invoices are generated with this `status` when [Metered Billing](https://www.chargebee.com/docs/1.0/metered_billing.html) is enabled for the site.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.picklist([
                            'paid',
                            'posted',
                            'payment_due',
                            'not_paid',
                            'voided',
                            'pending',
                          ]),
                          v.description(
                            '* `paid` - Indicates a paid invoice.\n* `posted` - Indicates the payment is not yet collected and will be in this state till the due date to indicate the due period\n* `payment_due` - Indicates the payment is not yet collected and is being retried as per retry settings.\n* `not_paid` - Indicates the payment is not made and all attempts to collect is failed.\n* `voided` - Indicates a voided invoice.\n* `pending` -\n  The [invoice](/docs/api/invoices?prod_cat_ver=2#invoice_status) is yet to be closed (sent for payment collection). An invoice is generated with this `status` when it has line items that belong to items that are `metered` or when the `subscription.create_pending_invoices`attribute is set to `true`.  \n  The [invoice](/docs/api/invoices?prod_cat_ver=1#invoice_status) is yet to be closed (sent for payment collection). All invoices are generated with this `status` when [Metered Billing](https://www.chargebee.com/docs/1.0/metered_billing.html) is enabled for the site.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        in: v.pipe(
                          v.picklist([
                            'paid',
                            'posted',
                            'payment_due',
                            'not_paid',
                            'voided',
                            'pending',
                          ]),
                          v.description(
                            '* `paid` - Indicates a paid invoice.\n* `posted` - Indicates the payment is not yet collected and will be in this state till the due date to indicate the due period\n* `payment_due` - Indicates the payment is not yet collected and is being retried as per retry settings.\n* `not_paid` - Indicates the payment is not made and all attempts to collect is failed.\n* `voided` - Indicates a voided invoice.\n* `pending` -\n  The [invoice](/docs/api/invoices?prod_cat_ver=2#invoice_status) is yet to be closed (sent for payment collection). An invoice is generated with this `status` when it has line items that belong to items that are `metered` or when the `subscription.create_pending_invoices`attribute is set to `true`.  \n  The [invoice](/docs/api/invoices?prod_cat_ver=1#invoice_status) is yet to be closed (sent for payment collection). All invoices are generated with this `status` when [Metered Billing](https://www.chargebee.com/docs/1.0/metered_billing.html) is enabled for the site.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        not_in: v.pipe(
                          v.picklist([
                            'paid',
                            'posted',
                            'payment_due',
                            'not_paid',
                            'voided',
                            'pending',
                          ]),
                          v.description(
                            '* `paid` - Indicates a paid invoice.\n* `posted` - Indicates the payment is not yet collected and will be in this state till the due date to indicate the due period\n* `payment_due` - Indicates the payment is not yet collected and is being retried as per retry settings.\n* `not_paid` - Indicates the payment is not made and all attempts to collect is failed.\n* `voided` - Indicates a voided invoice.\n* `pending` -\n  The [invoice](/docs/api/invoices?prod_cat_ver=2#invoice_status) is yet to be closed (sent for payment collection). An invoice is generated with this `status` when it has line items that belong to items that are `metered` or when the `subscription.create_pending_invoices`attribute is set to `true`.  \n  The [invoice](/docs/api/invoices?prod_cat_ver=1#invoice_status) is yet to be closed (sent for payment collection). All invoices are generated with this `status` when [Metered Billing](https://www.chargebee.com/docs/1.0/metered_billing.html) is enabled for the site.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description('Current status of this invoice.\n'),
                    v.metadata({ examples: ['paid'], deprecated: false }),
                  ),
                  price_type: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.picklist(['tax_exclusive', 'tax_inclusive']),
                          v.description(
                            '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.picklist(['tax_exclusive', 'tax_inclusive']),
                          v.description(
                            '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        in: v.pipe(
                          v.picklist(['tax_exclusive', 'tax_inclusive']),
                          v.description(
                            '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        not_in: v.pipe(
                          v.picklist(['tax_exclusive', 'tax_inclusive']),
                          v.description(
                            '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description('The price type of the invoice.\n'),
                    v.metadata({ examples: ['tax_exclusive'], deprecated: false }),
                  ),
                  date: v.pipe(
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
                    v.description('The document date displayed on the invoice PDF.\n'),
                    v.metadata({ examples: ['1394532759'], deprecated: false }),
                  ),
                  paid_at: v.pipe(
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
                    v.description(
                      'Timestamp indicating the date \\& time this invoice got paid.\n',
                    ),
                    v.metadata({ examples: ['1394532759'], deprecated: false }),
                  ),
                  total: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        lt: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        lte: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        gt: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        gte: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        between: v.pipe(
                          v.pipe(v.string(), v.regex(/^\[-?\d+,-?\d+\]$/)),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description(
                      'Invoiced amount displayed in cents; that is, a decimal point is not present between the whole number and the decimal part. For example, $499.99 is displayed as 49999, and so on.\n',
                    ),
                    v.metadata({ examples: ['1000'], deprecated: false }),
                  ),
                  amount_paid: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        lt: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        lte: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        gt: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        gte: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        between: v.pipe(
                          v.pipe(v.string(), v.regex(/^\[-?\d+,-?\d+\]$/)),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description(
                      'Payments collected successfully for the invoice. This is the sum of [linked_payments[]](/docs/api/invoices/invoice-object#linked_payments)`.txn_amount`\nfor all `linked_payments[]`\nthat have `txn_status`\nas `success`.\n',
                    ),
                    v.metadata({ examples: ['800'], deprecated: false }),
                  ),
                  amount_adjusted: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        lt: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        lte: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        gt: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        gte: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        between: v.pipe(
                          v.pipe(v.string(), v.regex(/^\[-?\d+,-?\d+\]$/)),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description('Total adjustments made against this invoice.\n'),
                    v.metadata({ examples: ['100'], deprecated: false }),
                  ),
                  credits_applied: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        lt: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        lte: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        gt: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        gte: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        between: v.pipe(
                          v.pipe(v.string(), v.regex(/^\[-?\d+,-?\d+\]$/)),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description('Total credits applied against this invoice.\n'),
                    v.metadata({ examples: ['100'], deprecated: false }),
                  ),
                  amount_due: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        lt: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        lte: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        gt: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        gte: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        between: v.pipe(
                          v.pipe(v.string(), v.regex(/^\[-?\d+,-?\d+\]$/)),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description(
                      'The unpaid amount that is due on the invoice. This is calculated as: [total](/docs/api/invoices/invoice-object#total)\n\n* [amount_paid](/docs/api/invoices/invoice-object#amount_paid)\n* sum of [applied_credits](/docs/api/invoices/invoice-object#applied_credits)`.applied_amount`\n* sum of [adjustment_credit_notes](/docs/api/invoices/invoice-object#adjustment_credit_notes)`.cn_total`\n* sum of [linked_taxes_withheld](/docs/api/invoices/invoice-object#linked_taxes_withheld)`.amount`.\n',
                    ),
                    v.metadata({ examples: ['200'], deprecated: false }),
                  ),
                  dunning_status: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.picklist(['in_progress', 'exhausted', 'stopped', 'success']),
                          v.description(
                            '* `in_progress` - Dunning is still in progress.\n* `exhausted` - Maximum number of attempts have been made.\n* `stopped` - Dunning has stopped for this invoice.\n* `success` - Payment successfully collected during dunning process.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.picklist(['in_progress', 'exhausted', 'stopped', 'success']),
                          v.description(
                            '* `in_progress` - Dunning is still in progress.\n* `exhausted` - Maximum number of attempts have been made.\n* `stopped` - Dunning has stopped for this invoice.\n* `success` - Payment successfully collected during dunning process.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        in: v.pipe(
                          v.picklist(['in_progress', 'exhausted', 'stopped', 'success']),
                          v.description(
                            '* `in_progress` - Dunning is still in progress.\n* `exhausted` - Maximum number of attempts have been made.\n* `stopped` - Dunning has stopped for this invoice.\n* `success` - Payment successfully collected during dunning process.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        not_in: v.pipe(
                          v.picklist(['in_progress', 'exhausted', 'stopped', 'success']),
                          v.description(
                            '* `in_progress` - Dunning is still in progress.\n* `exhausted` - Maximum number of attempts have been made.\n* `stopped` - Dunning has stopped for this invoice.\n* `success` - Payment successfully collected during dunning process.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        is_present: v.pipe(
                          v.picklist(['true', 'false']),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description('Current dunning status of the invoice.\n'),
                    v.metadata({ examples: ['in_progress'], deprecated: false }),
                  ),
                  updated_at: v.pipe(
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
                    v.description(
                      'To filter based on `updated_at`.\nThis attribute will be present only if the resource has been updated after 2016-09-28. It is advisable when using this filter, to pass the `sort_by`\ninput parameter as `updated_at`\nfor a faster response.\n',
                    ),
                    v.metadata({ examples: ['1243545465'], deprecated: false }),
                  ),
                  channel: v.pipe(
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
                    v.description(
                      'The subscription channel this object originated from and is maintained in.\n',
                    ),
                    v.metadata({ examples: ['APP STORE'], deprecated: false }),
                  ),
                }),
              ),
              v.description('Parameters for invoice\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          subscription: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(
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
                    v.description(
                      'A unique and immutable identifier for the subscription. If not provided, it is autogenerated.\n',
                    ),
                    v.metadata({ examples: ['8gsnbYfsMLds'], deprecated: false }),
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
                    v.description(
                      'Identifier of the customer with whom this subscription is associated.\n',
                    ),
                    v.metadata({ examples: ['8gsnbYfsMLds'], deprecated: false }),
                  ),
                  status: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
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
                            '* `future` - The subscription is scheduled to start at a future date.\n* `in_trial` - The subscription is in trial.\n* `active` - The subscription is active and will be charged for automatically based on the items in it.\n* `non_renewing` - The subscription will be canceled at the end of the current term.\n* `paused` - The subscription is [paused](https://www.chargebee.com/docs/2.0/pause-subscription.html). The subscription will not renew while in this state.\n* `cancelled` - The subscription has been canceled and is no longer in service.\n* `transferred` - The subscription has been transferred to another business entity within the organization.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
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
                            '* `future` - The subscription is scheduled to start at a future date.\n* `in_trial` - The subscription is in trial.\n* `active` - The subscription is active and will be charged for automatically based on the items in it.\n* `non_renewing` - The subscription will be canceled at the end of the current term.\n* `paused` - The subscription is [paused](https://www.chargebee.com/docs/2.0/pause-subscription.html). The subscription will not renew while in this state.\n* `cancelled` - The subscription has been canceled and is no longer in service.\n* `transferred` - The subscription has been transferred to another business entity within the organization.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        in: v.pipe(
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
                            '* `future` - The subscription is scheduled to start at a future date.\n* `in_trial` - The subscription is in trial.\n* `active` - The subscription is active and will be charged for automatically based on the items in it.\n* `non_renewing` - The subscription will be canceled at the end of the current term.\n* `paused` - The subscription is [paused](https://www.chargebee.com/docs/2.0/pause-subscription.html). The subscription will not renew while in this state.\n* `cancelled` - The subscription has been canceled and is no longer in service.\n* `transferred` - The subscription has been transferred to another business entity within the organization.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        not_in: v.pipe(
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
                            '* `future` - The subscription is scheduled to start at a future date.\n* `in_trial` - The subscription is in trial.\n* `active` - The subscription is active and will be charged for automatically based on the items in it.\n* `non_renewing` - The subscription will be canceled at the end of the current term.\n* `paused` - The subscription is [paused](https://www.chargebee.com/docs/2.0/pause-subscription.html). The subscription will not renew while in this state.\n* `cancelled` - The subscription has been canceled and is no longer in service.\n* `transferred` - The subscription has been transferred to another business entity within the organization.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description('Current state of the subscription\n'),
                    v.metadata({ examples: ['active'], deprecated: false }),
                  ),
                  cancel_reason: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.picklist([
                            'not_paid',
                            'no_card',
                            'fraud_review_failed',
                            'non_compliant_eu_customer',
                            'tax_calculation_failed',
                            'currency_incompatible_with_gateway',
                            'non_compliant_customer',
                          ]),
                          v.description(
                            '* `not_paid` - Not Paid\n* `no_card` - No Card\n* `fraud_review_failed` - Fraud Review Failed\n* `non_compliant_eu_customer` - Non Compliant EU Customer\n* `tax_calculation_failed` - Tax Calculation Failed\n* `currency_incompatible_with_gateway` - Currency incompatible with Gateway\n* `non_compliant_customer` - Non Compliant Customer',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.picklist([
                            'not_paid',
                            'no_card',
                            'fraud_review_failed',
                            'non_compliant_eu_customer',
                            'tax_calculation_failed',
                            'currency_incompatible_with_gateway',
                            'non_compliant_customer',
                          ]),
                          v.description(
                            '* `not_paid` - Not Paid\n* `no_card` - No Card\n* `fraud_review_failed` - Fraud Review Failed\n* `non_compliant_eu_customer` - Non Compliant EU Customer\n* `tax_calculation_failed` - Tax Calculation Failed\n* `currency_incompatible_with_gateway` - Currency incompatible with Gateway\n* `non_compliant_customer` - Non Compliant Customer',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        in: v.pipe(
                          v.picklist([
                            'not_paid',
                            'no_card',
                            'fraud_review_failed',
                            'non_compliant_eu_customer',
                            'tax_calculation_failed',
                            'currency_incompatible_with_gateway',
                            'non_compliant_customer',
                          ]),
                          v.description(
                            '* `not_paid` - Not Paid\n* `no_card` - No Card\n* `fraud_review_failed` - Fraud Review Failed\n* `non_compliant_eu_customer` - Non Compliant EU Customer\n* `tax_calculation_failed` - Tax Calculation Failed\n* `currency_incompatible_with_gateway` - Currency incompatible with Gateway\n* `non_compliant_customer` - Non Compliant Customer',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        not_in: v.pipe(
                          v.picklist([
                            'not_paid',
                            'no_card',
                            'fraud_review_failed',
                            'non_compliant_eu_customer',
                            'tax_calculation_failed',
                            'currency_incompatible_with_gateway',
                            'non_compliant_customer',
                          ]),
                          v.description(
                            '* `not_paid` - Not Paid\n* `no_card` - No Card\n* `fraud_review_failed` - Fraud Review Failed\n* `non_compliant_eu_customer` - Non Compliant EU Customer\n* `tax_calculation_failed` - Tax Calculation Failed\n* `currency_incompatible_with_gateway` - Currency incompatible with Gateway\n* `non_compliant_customer` - Non Compliant Customer',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        is_present: v.pipe(
                          v.picklist(['true', 'false']),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description(
                      'The reason for canceling the subscription. Set by Chargebee automatically.\n',
                    ),
                    v.metadata({ examples: ['not_paid'], deprecated: false }),
                  ),
                  remaining_billing_cycles: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        lt: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        lte: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        gt: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        gte: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        between: v.pipe(
                          v.pipe(v.string(), v.regex(/^\[-?\d+,-?\d+\]$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        is_present: v.pipe(
                          v.picklist(['true', 'false']),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description(
                      '* When the subscription is not on a contract term: this value is the number of billing cycles remaining after the current cycle, at the end of which, the subscription cancels.\n* When the subscription is on a [contract term](/docs/api/contract_terms): this value is the number of billing cycles remaining in the contract term after the current billing cycle.\n',
                    ),
                    v.metadata({ examples: ['3'], deprecated: false }),
                  ),
                  created_at: v.pipe(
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
                    v.description('The time at which the subscription was created.\n'),
                    v.metadata({ examples: ['1435054328'], deprecated: false }),
                  ),
                  activated_at: v.pipe(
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
                        is_present: v.pipe(
                          v.picklist(['true', 'false']),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description(
                      'Time at which the subscription `status`\nlast changed to\n`active`.\nFor example, this value is updated when an `in_trial`\nor\n`cancelled`\nsubscription activates.\n',
                    ),
                    v.metadata({ examples: ['1435054328'], deprecated: false }),
                  ),
                  next_billing_at: v.pipe(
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
                    v.description(
                      'The date/time at which the next billing for the subscription happens. This is usually right after `current_term_end`\nunless multiple subscription terms were invoiced in advance using the `terms_to_charge`\nparameter.\n',
                    ),
                    v.metadata({ examples: ['1435054328'], deprecated: false }),
                  ),
                  cancelled_at: v.pipe(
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
                    v.description(
                      'Time at which subscription was cancelled or is set to be cancelled.\n',
                    ),
                    v.metadata({ examples: ['1435054328'], deprecated: false }),
                  ),
                  has_scheduled_changes: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: [null] })),
                      }),
                    ),
                    v.description(
                      'If `true`\n, there are subscription changes scheduled on next renewal.\n',
                    ),
                    v.metadata({ examples: ['true'], deprecated: false }),
                  ),
                  updated_at: v.pipe(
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
                    v.description(
                      'To filter based on `updated_at`.\nThis attribute will be present only if the resource has been updated after 2016-09-28. It is advisable when using this filter, to pass the `sort_by`\ninput parameter as `updated_at`\nfor a faster response.\n',
                    ),
                    v.metadata({ examples: ['1243545465'], deprecated: false }),
                  ),
                  offline_payment_method: v.pipe(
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
                    v.description('The preferred offline payment method for the subscription.\n'),
                    v.metadata({ examples: ['cash'], deprecated: false }),
                  ),
                  auto_close_invoices: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: [null] })),
                      }),
                    ),
                    v.description(
                      'Set to `false`\nto override for this subscription, the [site-level setting](https://www.chargebee.com/docs/billing/2.0/usage-based-billing/metered_billing#configuring-metered-billing)\nfor auto-closing invoices. Only applicable when auto-closing invoices has been enabled for the site. This attribute has a higher precedence than the same attribute at the [customer level](/docs/api/customers/customer-object#auto_close_invoices)\n.\n',
                    ),
                    v.metadata({ examples: ['true'], deprecated: false }),
                  ),
                  channel: v.pipe(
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
                    v.description(
                      'The subscription channel this object originated from and is maintained in.\n',
                    ),
                    v.metadata({ examples: ['APP STORE'], deprecated: false }),
                  ),
                }),
              ),
              v.description('Parameters for subscription\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          customer: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(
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
                    v.description('Identifier of the customer.\n'),
                    v.metadata({ examples: ['9bsvnHgsvmsI'], deprecated: false }),
                  ),
                  first_name: v.pipe(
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
                        is_present: v.pipe(
                          v.picklist(['true', 'false']),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description('First name of the customer\n'),
                    v.metadata({ examples: ['John'], deprecated: false }),
                  ),
                  last_name: v.pipe(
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
                        is_present: v.pipe(
                          v.picklist(['true', 'false']),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description('Last name of the customer\n'),
                    v.metadata({ examples: ['Clint'], deprecated: false }),
                  ),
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
                        is_present: v.pipe(
                          v.picklist(['true', 'false']),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description(
                      'Email of the customer. Configured email notifications will be sent to this email.\n',
                    ),
                    v.metadata({ examples: ['john@test.com'], deprecated: false }),
                  ),
                  company: v.pipe(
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
                        is_present: v.pipe(
                          v.picklist(['true', 'false']),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description('Company name of the customer.\n'),
                    v.metadata({ examples: ['Globex Corp'], deprecated: false }),
                  ),
                  phone: v.pipe(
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
                        is_present: v.pipe(
                          v.picklist(['true', 'false']),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description('Phone number of the customer\n'),
                    v.metadata({ examples: ['(541) 754-3010'], deprecated: false }),
                  ),
                  auto_collection: v.pipe(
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
                    v.description(
                      'Whether payments needs to be collected automatically for this customer\n',
                    ),
                    v.metadata({ examples: ['on'], deprecated: false }),
                  ),
                  taxability: v.pipe(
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
                    v.description(
                      'Specifies if the customer is liable for tax. Possible values are : taxable, exempt, zero_rated.\n',
                    ),
                    v.metadata({ examples: ['taxable'], deprecated: false }),
                  ),
                  created_at: v.pipe(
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
                    v.description('Timestamp indicating when this customer resource is created.\n'),
                    v.metadata({ examples: ['1435054328'], deprecated: false }),
                  ),
                  updated_at: v.pipe(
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
                    v.description(
                      'To filter based on `updated_at`.\nThis attribute will be present only if the resource has been updated after 2016-09-28. It is advisable when using this filter, to pass the `sort_by`\ninput parameter as `updated_at`\nfor a faster response.\n',
                    ),
                    v.metadata({ examples: ['1243545465'], deprecated: false }),
                  ),
                  offline_payment_method: v.pipe(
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
                    v.description('The preferred offline payment method for the customer.\n'),
                    v.metadata({ examples: ['cash'], deprecated: false }),
                  ),
                  auto_close_invoices: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: [null] })),
                      }),
                    ),
                    v.description(
                      'Override for this customer, the [site-level setting](https://www.chargebee.com/docs/billing/2.0/usage-based-billing/metered_billing#configuring-metered-billing)\nfor auto-closing invoices. Only applicable when auto-closing invoices has been enabled for the site. This attribute is also available at the [subscription level](/docs/api/subscriptions/subscription-object#auto_close_invoices)\nwhich takes precedence.\n',
                    ),
                    v.metadata({ examples: ['true'], deprecated: false }),
                  ),
                  channel: v.pipe(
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
                    v.description(
                      'The subscription channel this object originated from and is maintained in.\n',
                    ),
                    v.metadata({ examples: ['APP STORE'], deprecated: false }),
                  ),
                }),
              ),
              v.description('Parameters for customer\n'),
              v.metadata({ examples: [null], deprecated: false }),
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
              v.description('Parameters for relationship\n'),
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
    '/exports/credit_notes',
    describeRoute({
      tags: ['exports'],
      summary: 'Export credit notes',
      description:
        'This API triggers export of credit note data. The exported zip file contains CSV files with credit note-related data.\n',
      operationId: 'export_credit_notes',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    export: v.pipe(
                      ExportSchema,
                      v.description('Resource object representing export\n'),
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
        v.partial(
          v.object({
            credit_note: v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(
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
                    v.description('Credit-note id.\n'),
                    v.metadata({ examples: ['CN_123'], deprecated: false }),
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
                    v.description('The identifier of the customer this Credit Note belongs to.\n'),
                    v.metadata({ examples: ['4gmiXbsjdm'], deprecated: false }),
                  ),
                  subscription_id: v.pipe(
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
                        is_present: v.pipe(
                          v.picklist(['true', 'false']),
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
                    v.description(
                      'To filter based on subscription_id.\nNOTE: Not to be used if *consolidated invoicing*\nfeature is enabled.\n',
                    ),
                    v.metadata({ examples: ['4gmiXbsjdm'], deprecated: false }),
                  ),
                  reference_invoice_id: v.pipe(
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
                        is_present: v.pipe(
                          v.picklist(['true', 'false']),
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
                    v.description(
                      'The identifier of the invoice against which this Credit Note is issued\n',
                    ),
                    v.metadata({ examples: ['INVOICE_876'], deprecated: false }),
                  ),
                  type: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.picklist(['adjustment', 'refundable', 'store']),
                          v.description(
                            '* `adjustment` - Adjustment Credit Note\n* `refundable` - Refundable Credit Note\n* `store` - Store Credit Note',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.picklist(['adjustment', 'refundable', 'store']),
                          v.description(
                            '* `adjustment` - Adjustment Credit Note\n* `refundable` - Refundable Credit Note\n* `store` - Store Credit Note',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        in: v.pipe(
                          v.picklist(['adjustment', 'refundable', 'store']),
                          v.description(
                            '* `adjustment` - Adjustment Credit Note\n* `refundable` - Refundable Credit Note\n* `store` - Store Credit Note',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        not_in: v.pipe(
                          v.picklist(['adjustment', 'refundable', 'store']),
                          v.description(
                            '* `adjustment` - Adjustment Credit Note\n* `refundable` - Refundable Credit Note\n* `store` - Store Credit Note',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description(
                      'The credit note type. [Learn more](/docs/api/credit_notes/credit-note-object)\nabout credit note types.\n',
                    ),
                    v.metadata({ examples: ['adjustment'], deprecated: false }),
                  ),
                  reason_code: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.picklist([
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
                          ]),
                          v.description(
                            '* `write_off` - This reason will be set automatically for the Credit Notes created during invoice [Write Off](https://www.chargebee.com/docs/invoice-operations.html#write-off) operation.\n* `subscription_change` - This reason will be set automatically for Credit Notes created during Change Subscription operation when [proration](https://www.chargebee.com/docs/proration.html) is enabled\n* `subscription_cancellation` - This reason will be set automatically for Credit Notes created during cancel subscription operation\n* `subscription_pause` - This reason will be automatically set to credit notes created during pause/resume subscription operation.\n* `chargeback` - Can be set when you are recording your customer Chargebacks\n* `product_unsatisfactory` - Product Unsatisfactory\n* `service_unsatisfactory` - Service Unsatisfactory\n* `order_change` - Order Change\n* `order_cancellation` - Order Cancellation\n* `waiver` - Waiver\n* `other` - Can be set when none of the above reason codes are applicable\n* `fraudulent` - FRAUDULENT\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.picklist([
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
                          ]),
                          v.description(
                            '* `write_off` - This reason will be set automatically for the Credit Notes created during invoice [Write Off](https://www.chargebee.com/docs/invoice-operations.html#write-off) operation.\n* `subscription_change` - This reason will be set automatically for Credit Notes created during Change Subscription operation when [proration](https://www.chargebee.com/docs/proration.html) is enabled\n* `subscription_cancellation` - This reason will be set automatically for Credit Notes created during cancel subscription operation\n* `subscription_pause` - This reason will be automatically set to credit notes created during pause/resume subscription operation.\n* `chargeback` - Can be set when you are recording your customer Chargebacks\n* `product_unsatisfactory` - Product Unsatisfactory\n* `service_unsatisfactory` - Service Unsatisfactory\n* `order_change` - Order Change\n* `order_cancellation` - Order Cancellation\n* `waiver` - Waiver\n* `other` - Can be set when none of the above reason codes are applicable\n* `fraudulent` - FRAUDULENT\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        in: v.pipe(
                          v.picklist([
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
                          ]),
                          v.description(
                            '* `write_off` - This reason will be set automatically for the Credit Notes created during invoice [Write Off](https://www.chargebee.com/docs/invoice-operations.html#write-off) operation.\n* `subscription_change` - This reason will be set automatically for Credit Notes created during Change Subscription operation when [proration](https://www.chargebee.com/docs/proration.html) is enabled\n* `subscription_cancellation` - This reason will be set automatically for Credit Notes created during cancel subscription operation\n* `subscription_pause` - This reason will be automatically set to credit notes created during pause/resume subscription operation.\n* `chargeback` - Can be set when you are recording your customer Chargebacks\n* `product_unsatisfactory` - Product Unsatisfactory\n* `service_unsatisfactory` - Service Unsatisfactory\n* `order_change` - Order Change\n* `order_cancellation` - Order Cancellation\n* `waiver` - Waiver\n* `other` - Can be set when none of the above reason codes are applicable\n* `fraudulent` - FRAUDULENT\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        not_in: v.pipe(
                          v.picklist([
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
                          ]),
                          v.description(
                            '* `write_off` - This reason will be set automatically for the Credit Notes created during invoice [Write Off](https://www.chargebee.com/docs/invoice-operations.html#write-off) operation.\n* `subscription_change` - This reason will be set automatically for Credit Notes created during Change Subscription operation when [proration](https://www.chargebee.com/docs/proration.html) is enabled\n* `subscription_cancellation` - This reason will be set automatically for Credit Notes created during cancel subscription operation\n* `subscription_pause` - This reason will be automatically set to credit notes created during pause/resume subscription operation.\n* `chargeback` - Can be set when you are recording your customer Chargebacks\n* `product_unsatisfactory` - Product Unsatisfactory\n* `service_unsatisfactory` - Service Unsatisfactory\n* `order_change` - Order Change\n* `order_cancellation` - Order Cancellation\n* `waiver` - Waiver\n* `other` - Can be set when none of the above reason codes are applicable\n* `fraudulent` - FRAUDULENT\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description(
                      'The reason for issuing this Credit Note. The following reason codes are supported now\\[Deprecated; use the [create_reason_code](/docs/api/credit_notes/credit_note-object#create_reason_code)\nparameter instead\\]\n',
                    ),
                    v.metadata({ examples: ['waiver'], deprecated: false }),
                  ),
                  create_reason_code: v.pipe(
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
                    v.description(
                      'Reason code for creating the credit note. Must be one from a list of reason codes set in the Chargebee app in **Settings \\> Configure Chargebee \\> Reason Codes \\> Credit Notes \\> Create Credit Note**.\nMust be passed if set as mandatory in the app. The codes are case-sensitive\n',
                    ),
                    v.metadata({ examples: ['Other'], deprecated: false }),
                  ),
                  status: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.picklist(['adjusted', 'refunded', 'refund_due', 'voided']),
                          v.description(
                            '* `adjusted` - When the Credit Note has been adjusted against an invoice.\n* `refunded` - When the entire credits (Credit Note amount) have been used (i.e either allocated to invoices or refunded).\n* `refund_due` - When the credits are yet to be used, or have been partially used.\n* `voided` - When the Credit Note has been cancelled.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.picklist(['adjusted', 'refunded', 'refund_due', 'voided']),
                          v.description(
                            '* `adjusted` - When the Credit Note has been adjusted against an invoice.\n* `refunded` - When the entire credits (Credit Note amount) have been used (i.e either allocated to invoices or refunded).\n* `refund_due` - When the credits are yet to be used, or have been partially used.\n* `voided` - When the Credit Note has been cancelled.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        in: v.pipe(
                          v.picklist(['adjusted', 'refunded', 'refund_due', 'voided']),
                          v.description(
                            '* `adjusted` - When the Credit Note has been adjusted against an invoice.\n* `refunded` - When the entire credits (Credit Note amount) have been used (i.e either allocated to invoices or refunded).\n* `refund_due` - When the credits are yet to be used, or have been partially used.\n* `voided` - When the Credit Note has been cancelled.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        not_in: v.pipe(
                          v.picklist(['adjusted', 'refunded', 'refund_due', 'voided']),
                          v.description(
                            '* `adjusted` - When the Credit Note has been adjusted against an invoice.\n* `refunded` - When the entire credits (Credit Note amount) have been used (i.e either allocated to invoices or refunded).\n* `refund_due` - When the credits are yet to be used, or have been partially used.\n* `voided` - When the Credit Note has been cancelled.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description('The credit note status.\n'),
                    v.metadata({ examples: ['adjusted'], deprecated: false }),
                  ),
                  date: v.pipe(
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
                    v.description('The date the Credit Note is issued.\n'),
                    v.metadata({ examples: ['1435054328'], deprecated: false }),
                  ),
                  total: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        lt: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        lte: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        gt: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        gte: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        between: v.pipe(
                          v.pipe(v.string(), v.regex(/^\[-?\d+,-?\d+\]$/)),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description('Credit Note amount in cents.\n'),
                    v.metadata({ examples: ['1200'], deprecated: false }),
                  ),
                  price_type: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.picklist(['tax_exclusive', 'tax_inclusive']),
                          v.description(
                            '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.picklist(['tax_exclusive', 'tax_inclusive']),
                          v.description(
                            '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        in: v.pipe(
                          v.picklist(['tax_exclusive', 'tax_inclusive']),
                          v.description(
                            '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        not_in: v.pipe(
                          v.picklist(['tax_exclusive', 'tax_inclusive']),
                          v.description(
                            '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description('The price type of the Credit Note.\n'),
                    v.metadata({ examples: ['tax_exclusive'], deprecated: false }),
                  ),
                  amount_allocated: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        lt: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        lte: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        gt: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        gte: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        between: v.pipe(
                          v.pipe(v.string(), v.regex(/^\[-?\d+,-?\d+\]$/)),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description('The amount allocated to the invoices.\n'),
                    v.metadata({ examples: ['1200'], deprecated: false }),
                  ),
                  amount_refunded: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        lt: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        lte: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        gt: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        gte: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        between: v.pipe(
                          v.pipe(v.string(), v.regex(/^\[-?\d+,-?\d+\]$/)),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description('The refunds issued from this Credit Note.\n'),
                    v.metadata({ examples: ['130'], deprecated: false }),
                  ),
                  amount_available: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        lt: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        lte: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        gt: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        gte: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        between: v.pipe(
                          v.pipe(v.string(), v.regex(/^\[-?\d+,-?\d+\]$/)),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description('The yet to be used credits of this Credit Note.\n'),
                    v.metadata({ examples: ['1400'], deprecated: false }),
                  ),
                  voided_at: v.pipe(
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
                    v.description(
                      'Timestamp indicating the date and time this Credit Note gets voided.\n',
                    ),
                    v.metadata({ examples: ['1435054328'], deprecated: false }),
                  ),
                  updated_at: v.pipe(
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
                    v.description(
                      'To filter based on updated at. This attribute will be present only if the resource has been updated after 2016-09-28.\n',
                    ),
                    v.metadata({ examples: ['1243545465'], deprecated: false }),
                  ),
                  channel: v.pipe(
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
                    v.description(
                      'The subscription channel this object originated from and is maintained in.\n',
                    ),
                    v.metadata({ examples: ['APP STORE'], deprecated: false }),
                  ),
                }),
              ),
              v.description('Parameters for credit_note\n'),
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
    '/exports/coupons',
    describeRoute({
      tags: ['exports'],
      summary: 'Export coupons',
      description:
        'This API triggers export of coupon data. The exported zip file contains CSV files with coupon-related data.\n',
      operationId: 'export_coupons',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    export: v.pipe(
                      ExportSchema,
                      v.description('Resource object representing export\n'),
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
        v.partial(
          v.object({
            currency_code: v.pipe(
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
              v.description(
                'optional, string filter\n\nThe currency code ([ISO 4217 format](https://www.chargebee.com/docs/supported-currencies.html)\n) of the coupon. Applicable for *fixed_amount*\ncoupons alone.\n**Supported operators :**\nis, is_not, starts_with, in, not_in\n\n**Example →**\n*currency_code\\[is\\] = "USD"*\n',
              ),
              v.metadata({ examples: ['USD'], deprecated: false }),
            ),
            applicable_item_price_ids: v.pipe(
              v.partial(
                v.object({
                  is: v.pipe(
                    v.pipe(v.string(), v.minCodePoints(1)),
                    v.metadata({ examples: [null] }),
                  ),
                  in: v.pipe(
                    v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                    v.metadata({ examples: [null] }),
                  ),
                }),
              ),
              v.description(
                'optional, string filter\n\nList of itemPrice ids for which these coupons are applicable.\n\n**Supported operators :**\nin, is\n\n**Example →**\n*applicable_item_price_ids\\[in\\] = "day-pass-USD"*\n',
              ),
              v.metadata({ examples: ['day-pass-USD'], deprecated: false }),
            ),
            coupon: v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(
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
                    v.description(
                      'Used to uniquely identify the coupon in your website/application and to integrate with Chargebee.  \n**Note:**\n\nWhen the coupon ID contains a special character; for example: `#`, the API returns an error. Make sure that you [encode](https://www.urlencoder.org/) the coupon ID in the path parameter before making an API call.\n',
                    ),
                    v.metadata({ examples: ['OFF2008'], deprecated: false }),
                  ),
                  name: v.pipe(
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
                    v.description(
                      'The display name used in web interface for identifying the coupon.  \n**Note:**\n\nWhen the name of the coupon set contains a special character; for example: `#`, the API returns an error. Make sure that you [encode](https://www.urlencoder.org/) the name of the coupon set in the path parameter before making an API call.\n',
                    ),
                    v.metadata({ examples: ['Offer 10'], deprecated: false }),
                  ),
                  discount_type: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.picklist(['fixed_amount', 'percentage', 'offer_quantity']),
                          v.description(
                            '* `fixed_amount` - The specified amount will be deducted.\n* `percentage` - The specified percentage will be deducted.\n* `offer_quantity` - The specified units will be offered without any deduction.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.picklist(['fixed_amount', 'percentage', 'offer_quantity']),
                          v.description(
                            '* `fixed_amount` - The specified amount will be deducted.\n* `percentage` - The specified percentage will be deducted.\n* `offer_quantity` - The specified units will be offered without any deduction.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        in: v.pipe(
                          v.picklist(['fixed_amount', 'percentage', 'offer_quantity']),
                          v.description(
                            '* `fixed_amount` - The specified amount will be deducted.\n* `percentage` - The specified percentage will be deducted.\n* `offer_quantity` - The specified units will be offered without any deduction.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        not_in: v.pipe(
                          v.picklist(['fixed_amount', 'percentage', 'offer_quantity']),
                          v.description(
                            '* `fixed_amount` - The specified amount will be deducted.\n* `percentage` - The specified percentage will be deducted.\n* `offer_quantity` - The specified units will be offered without any deduction.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description('The type of deduction\n'),
                    v.metadata({ examples: ['fixed_amount'], deprecated: false }),
                  ),
                  duration_type: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.picklist(['one_time', 'forever', 'limited_period']),
                          v.description(
                            '* `one_time` - The coupon stays attached to the subscription till it is applied on an invoice **once**. It is removed after that from the subscription.\n* `forever` - The coupon is attached to the subscription and applied on the invoices until explicitly removed.\n* `limited_period` - The discount is attached to the subscription and applied on the invoices for a limited duration. This duration starts from the point it is applied to an invoice for the first time and expires after a period specified by `period` and `period_unit`.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.picklist(['one_time', 'forever', 'limited_period']),
                          v.description(
                            '* `one_time` - The coupon stays attached to the subscription till it is applied on an invoice **once**. It is removed after that from the subscription.\n* `forever` - The coupon is attached to the subscription and applied on the invoices until explicitly removed.\n* `limited_period` - The discount is attached to the subscription and applied on the invoices for a limited duration. This duration starts from the point it is applied to an invoice for the first time and expires after a period specified by `period` and `period_unit`.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        in: v.pipe(
                          v.picklist(['one_time', 'forever', 'limited_period']),
                          v.description(
                            '* `one_time` - The coupon stays attached to the subscription till it is applied on an invoice **once**. It is removed after that from the subscription.\n* `forever` - The coupon is attached to the subscription and applied on the invoices until explicitly removed.\n* `limited_period` - The discount is attached to the subscription and applied on the invoices for a limited duration. This duration starts from the point it is applied to an invoice for the first time and expires after a period specified by `period` and `period_unit`.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        not_in: v.pipe(
                          v.picklist(['one_time', 'forever', 'limited_period']),
                          v.description(
                            '* `one_time` - The coupon stays attached to the subscription till it is applied on an invoice **once**. It is removed after that from the subscription.\n* `forever` - The coupon is attached to the subscription and applied on the invoices until explicitly removed.\n* `limited_period` - The discount is attached to the subscription and applied on the invoices for a limited duration. This duration starts from the point it is applied to an invoice for the first time and expires after a period specified by `period` and `period_unit`.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description(
                      'Specifies the time duration for which this coupon is attached to the subscription.\n',
                    ),
                    v.metadata({ examples: ['forever'], deprecated: false }),
                  ),
                  status: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.picklist(['active', 'expired', 'archived', 'deleted', 'future']),
                          v.description(
                            '* `active` - Can be applied to a subscription.\n* `expired` - Cannot be applied to a subscription. A coupon may expire due to exceeding [max_redemptions](/docs/api/coupons?#coupon_max_redemptions) or [valid_till](/docs/api/coupons?#coupon_valid_till) date is past. Existing associations remain unaffected.\n* `archived` - Cannot be applied to a subscription. Existing associations remain unaffected.\n* `deleted` - Indicates the coupon has been deleted.\n* `future` - The coupon is scheduled to start at a future date and cannot be applied to a subscription. From the valid_from date, the status changes to active.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.picklist(['active', 'expired', 'archived', 'deleted', 'future']),
                          v.description(
                            '* `active` - Can be applied to a subscription.\n* `expired` - Cannot be applied to a subscription. A coupon may expire due to exceeding [max_redemptions](/docs/api/coupons?#coupon_max_redemptions) or [valid_till](/docs/api/coupons?#coupon_valid_till) date is past. Existing associations remain unaffected.\n* `archived` - Cannot be applied to a subscription. Existing associations remain unaffected.\n* `deleted` - Indicates the coupon has been deleted.\n* `future` - The coupon is scheduled to start at a future date and cannot be applied to a subscription. From the valid_from date, the status changes to active.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        in: v.pipe(
                          v.picklist(['active', 'expired', 'archived', 'deleted', 'future']),
                          v.description(
                            '* `active` - Can be applied to a subscription.\n* `expired` - Cannot be applied to a subscription. A coupon may expire due to exceeding [max_redemptions](/docs/api/coupons?#coupon_max_redemptions) or [valid_till](/docs/api/coupons?#coupon_valid_till) date is past. Existing associations remain unaffected.\n* `archived` - Cannot be applied to a subscription. Existing associations remain unaffected.\n* `deleted` - Indicates the coupon has been deleted.\n* `future` - The coupon is scheduled to start at a future date and cannot be applied to a subscription. From the valid_from date, the status changes to active.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        not_in: v.pipe(
                          v.picklist(['active', 'expired', 'archived', 'deleted', 'future']),
                          v.description(
                            '* `active` - Can be applied to a subscription.\n* `expired` - Cannot be applied to a subscription. A coupon may expire due to exceeding [max_redemptions](/docs/api/coupons?#coupon_max_redemptions) or [valid_till](/docs/api/coupons?#coupon_valid_till) date is past. Existing associations remain unaffected.\n* `archived` - Cannot be applied to a subscription. Existing associations remain unaffected.\n* `deleted` - Indicates the coupon has been deleted.\n* `future` - The coupon is scheduled to start at a future date and cannot be applied to a subscription. From the valid_from date, the status changes to active.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description('Status of the coupon.\n'),
                    v.metadata({ examples: ['active'], deprecated: false }),
                  ),
                  apply_on: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.picklist(['invoice_amount', 'each_specified_item']),
                          v.description(
                            '* `invoice_amount` - The coupon is applied to the invoice `sub_total`.\n* `specified_items_total` - **(Deprecated)** Discount will be applied to the total of plan and addon items specified.\n* `each_specified_item` -\n  The coupon is applied to the `invoice.line_item.amount` that corresponds to the item price specified by `item_price_id`.  \n  The coupon is applied to the `invoice.line_item.amount` that corresponds to the plan or addon specified by `plan_ids` and `addon_ids`.\n* `each_unit_of_specified_items` - **(Deprecated)** Discount will be applied to each unit of plan and addon items specified.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.picklist(['invoice_amount', 'each_specified_item']),
                          v.description(
                            '* `invoice_amount` - The coupon is applied to the invoice `sub_total`.\n* `specified_items_total` - **(Deprecated)** Discount will be applied to the total of plan and addon items specified.\n* `each_specified_item` -\n  The coupon is applied to the `invoice.line_item.amount` that corresponds to the item price specified by `item_price_id`.  \n  The coupon is applied to the `invoice.line_item.amount` that corresponds to the plan or addon specified by `plan_ids` and `addon_ids`.\n* `each_unit_of_specified_items` - **(Deprecated)** Discount will be applied to each unit of plan and addon items specified.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        in: v.pipe(
                          v.picklist(['invoice_amount', 'each_specified_item']),
                          v.description(
                            '* `invoice_amount` - The coupon is applied to the invoice `sub_total`.\n* `specified_items_total` - **(Deprecated)** Discount will be applied to the total of plan and addon items specified.\n* `each_specified_item` -\n  The coupon is applied to the `invoice.line_item.amount` that corresponds to the item price specified by `item_price_id`.  \n  The coupon is applied to the `invoice.line_item.amount` that corresponds to the plan or addon specified by `plan_ids` and `addon_ids`.\n* `each_unit_of_specified_items` - **(Deprecated)** Discount will be applied to each unit of plan and addon items specified.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        not_in: v.pipe(
                          v.picklist(['invoice_amount', 'each_specified_item']),
                          v.description(
                            '* `invoice_amount` - The coupon is applied to the invoice `sub_total`.\n* `specified_items_total` - **(Deprecated)** Discount will be applied to the total of plan and addon items specified.\n* `each_specified_item` -\n  The coupon is applied to the `invoice.line_item.amount` that corresponds to the item price specified by `item_price_id`.  \n  The coupon is applied to the `invoice.line_item.amount` that corresponds to the plan or addon specified by `plan_ids` and `addon_ids`.\n* `each_unit_of_specified_items` - **(Deprecated)** Discount will be applied to each unit of plan and addon items specified.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description('The amount on the invoice to which the coupon is applied.\n'),
                    v.metadata({ examples: ['invoice_amount'], deprecated: false }),
                  ),
                  created_at: v.pipe(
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
                    v.description('Timestamp indicating when this coupon is created.\n'),
                    v.metadata({ examples: ['145222875'], deprecated: false }),
                  ),
                  updated_at: v.pipe(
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
                    v.description(
                      'To filter based on updated at. This attribute will be present only if the resource has been updated after 2016-11-09.\n',
                    ),
                    v.metadata({ examples: ['1243545465'], deprecated: false }),
                  ),
                }),
              ),
              v.description('Parameters for coupon\n'),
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
    '/exports/orders',
    describeRoute({
      tags: ['exports'],
      summary: 'Export orders',
      description:
        'This API triggers export of order data. The exported zip file contains CSV files with order-related data.\n',
      operationId: 'export_orders',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    export: v.pipe(
                      ExportSchema,
                      v.description('Resource object representing export\n'),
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
        v.partial(
          v.object({
            total: v.pipe(
              v.partial(
                v.object({
                  is: v.pipe(
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    v.metadata({ examples: [null] }),
                  ),
                  is_not: v.pipe(
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    v.metadata({ examples: [null] }),
                  ),
                  lt: v.pipe(
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    v.metadata({ examples: [null] }),
                  ),
                  lte: v.pipe(
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    v.metadata({ examples: [null] }),
                  ),
                  gt: v.pipe(
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    v.metadata({ examples: [null] }),
                  ),
                  gte: v.pipe(
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    v.metadata({ examples: [null] }),
                  ),
                  between: v.pipe(
                    v.pipe(v.string(), v.regex(/^\[-?\d+,-?\d+\]$/)),
                    v.metadata({ examples: [null] }),
                  ),
                }),
              ),
              v.description(
                'optional, in cents filter\n\nTotal amount charged for the order.\n**Supported operators :**\nis, is_not, lt, lte, gt, gte, between\n\n**Example →**\n*total\\[is\\] = "1394532759"*\n',
              ),
              v.metadata({ examples: ['1394532759'], deprecated: false }),
            ),
            order: v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(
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
                    v.description(
                      'Uniquely identifies the order. It is the api identifier for the order\n',
                    ),
                    v.metadata({ examples: ['3'], deprecated: false }),
                  ),
                  subscription_id: v.pipe(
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
                        is_present: v.pipe(
                          v.picklist(['true', 'false']),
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
                    v.description('To filter based on subscription_id.\n'),
                    v.metadata({ examples: ['3bdjnDnsdQn'], deprecated: false }),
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
                    v.description('The customer for which the order is created\n'),
                    v.metadata({ examples: ['3bdjnDnsdQn'], deprecated: false }),
                  ),
                  status: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.picklist([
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
                          ]),
                          v.description(
                            "* `new` - Order has been created. Applicable only if you are using Chargebee's legacy order management system.\n* `processing` - Order is being processed. Applicable only if you are using Chargebee's legacy order management system\n* `complete` - Order has been processed successfully. Applicable only if you are using Chargebee's legacy order management system\n* `cancelled` - Order has been cancelled. Applicable only if you are using Chargebee's legacy order management system\n* `voided` - Order has been voided. Applicable only if you are using Chargebee's legacy order management system\n* `queued` - Order is yet to be processed by any system, these are scheduled orders created by Chargebee\n* `awaiting_shipment` - The order has been picked up by an integration system, and synced to a shipping management platform\n* `on_hold` - The order is paused from being processed.\n* `delivered` - The order has been delivered to the customer.\n* `shipped` - The order has moved from order management system to a shipping system.\n* `partially_delivered` - The order has been partially delivered to the customer.\n* `returned` - The order has been returned after delivery.",
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.picklist([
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
                          ]),
                          v.description(
                            "* `new` - Order has been created. Applicable only if you are using Chargebee's legacy order management system.\n* `processing` - Order is being processed. Applicable only if you are using Chargebee's legacy order management system\n* `complete` - Order has been processed successfully. Applicable only if you are using Chargebee's legacy order management system\n* `cancelled` - Order has been cancelled. Applicable only if you are using Chargebee's legacy order management system\n* `voided` - Order has been voided. Applicable only if you are using Chargebee's legacy order management system\n* `queued` - Order is yet to be processed by any system, these are scheduled orders created by Chargebee\n* `awaiting_shipment` - The order has been picked up by an integration system, and synced to a shipping management platform\n* `on_hold` - The order is paused from being processed.\n* `delivered` - The order has been delivered to the customer.\n* `shipped` - The order has moved from order management system to a shipping system.\n* `partially_delivered` - The order has been partially delivered to the customer.\n* `returned` - The order has been returned after delivery.",
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        in: v.pipe(
                          v.picklist([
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
                          ]),
                          v.description(
                            "* `new` - Order has been created. Applicable only if you are using Chargebee's legacy order management system.\n* `processing` - Order is being processed. Applicable only if you are using Chargebee's legacy order management system\n* `complete` - Order has been processed successfully. Applicable only if you are using Chargebee's legacy order management system\n* `cancelled` - Order has been cancelled. Applicable only if you are using Chargebee's legacy order management system\n* `voided` - Order has been voided. Applicable only if you are using Chargebee's legacy order management system\n* `queued` - Order is yet to be processed by any system, these are scheduled orders created by Chargebee\n* `awaiting_shipment` - The order has been picked up by an integration system, and synced to a shipping management platform\n* `on_hold` - The order is paused from being processed.\n* `delivered` - The order has been delivered to the customer.\n* `shipped` - The order has moved from order management system to a shipping system.\n* `partially_delivered` - The order has been partially delivered to the customer.\n* `returned` - The order has been returned after delivery.",
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        not_in: v.pipe(
                          v.picklist([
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
                          ]),
                          v.description(
                            "* `new` - Order has been created. Applicable only if you are using Chargebee's legacy order management system.\n* `processing` - Order is being processed. Applicable only if you are using Chargebee's legacy order management system\n* `complete` - Order has been processed successfully. Applicable only if you are using Chargebee's legacy order management system\n* `cancelled` - Order has been cancelled. Applicable only if you are using Chargebee's legacy order management system\n* `voided` - Order has been voided. Applicable only if you are using Chargebee's legacy order management system\n* `queued` - Order is yet to be processed by any system, these are scheduled orders created by Chargebee\n* `awaiting_shipment` - The order has been picked up by an integration system, and synced to a shipping management platform\n* `on_hold` - The order is paused from being processed.\n* `delivered` - The order has been delivered to the customer.\n* `shipped` - The order has moved from order management system to a shipping system.\n* `partially_delivered` - The order has been partially delivered to the customer.\n* `returned` - The order has been returned after delivery.",
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description('The status of this order.\n'),
                    v.metadata({ examples: ['paid'], deprecated: false }),
                  ),
                  price_type: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.picklist(['tax_exclusive', 'tax_inclusive']),
                          v.description(
                            '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.picklist(['tax_exclusive', 'tax_inclusive']),
                          v.description(
                            '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        in: v.pipe(
                          v.picklist(['tax_exclusive', 'tax_inclusive']),
                          v.description(
                            '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        not_in: v.pipe(
                          v.picklist(['tax_exclusive', 'tax_inclusive']),
                          v.description(
                            '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description('The price type of the order\n'),
                    v.metadata({ examples: ['tax_exclusive'], deprecated: false }),
                  ),
                  order_date: v.pipe(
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
                    v.description('The date on which the order will start getting processed.\n'),
                    v.metadata({ examples: ['1394532759'], deprecated: false }),
                  ),
                  shipping_date: v.pipe(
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
                    v.description(
                      'This is the date on which the order will be delivered to the customer.\n',
                    ),
                    v.metadata({ examples: ['1394532759'], deprecated: false }),
                  ),
                  shipped_at: v.pipe(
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
                    v.description('The time at which the order was shipped.\n'),
                    v.metadata({ examples: ['1394532759'], deprecated: false }),
                  ),
                  delivered_at: v.pipe(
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
                    v.description('The time at which the order was delivered\n'),
                    v.metadata({ examples: ['1394532759'], deprecated: false }),
                  ),
                  cancelled_at: v.pipe(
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
                    v.description('The time at which the order was cancelled.\n'),
                    v.metadata({ examples: ['1394532759'], deprecated: false }),
                  ),
                  amount_paid: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        lt: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        lte: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        gt: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        gte: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        between: v.pipe(
                          v.pipe(v.string(), v.regex(/^\[-?\d+,-?\d+\]$/)),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description('Total amount paid for the order.\n'),
                    v.metadata({ examples: ['1000'], deprecated: false }),
                  ),
                  refundable_credits: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        lt: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        lte: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        gt: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        gte: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        between: v.pipe(
                          v.pipe(v.string(), v.regex(/^\[-?\d+,-?\d+\]$/)),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description(
                      'The total amount that can be issued as credits for this order.\n',
                    ),
                    v.metadata({ examples: ['1000'], deprecated: false }),
                  ),
                  refundable_credits_issued: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        lt: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        lte: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        gt: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        gte: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        between: v.pipe(
                          v.pipe(v.string(), v.regex(/^\[-?\d+,-?\d+\]$/)),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description('The total amount issued as credits on behalf of this order.\n'),
                    v.metadata({ examples: ['1000'], deprecated: false }),
                  ),
                  updated_at: v.pipe(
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
                    v.description('Filter based on the time at which order has been updated.\n'),
                    v.metadata({ examples: ['1243545465'], deprecated: false }),
                  ),
                  resent_status: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.picklist(['fully_resent', 'partially_resent']),
                          v.description(
                            '* `fully_resent` - Order is Fully resent\n* `partially_resent` - Order is Partially resent',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.picklist(['fully_resent', 'partially_resent']),
                          v.description(
                            '* `fully_resent` - Order is Fully resent\n* `partially_resent` - Order is Partially resent',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        in: v.pipe(
                          v.picklist(['fully_resent', 'partially_resent']),
                          v.description(
                            '* `fully_resent` - Order is Fully resent\n* `partially_resent` - Order is Partially resent',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        not_in: v.pipe(
                          v.picklist(['fully_resent', 'partially_resent']),
                          v.description(
                            '* `fully_resent` - Order is Fully resent\n* `partially_resent` - Order is Partially resent',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description('Resent order status.\n'),
                    v.metadata({ examples: ['fully_resent'], deprecated: false }),
                  ),
                  is_resent: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: [null] })),
                      }),
                    ),
                    v.description('Order is resent order or not.\n'),
                    v.metadata({ examples: ['false'], deprecated: false }),
                  ),
                  original_order_id: v.pipe(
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
                    v.description('If resent order what is the parent order id.\n'),
                    v.metadata({ examples: ['1243545465'], deprecated: false }),
                  ),
                }),
              ),
              v.description('Parameters for order\n'),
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
    '/exports/item_prices',
    describeRoute({
      tags: ['exports'],
      summary: 'Export item prices',
      description:
        'This API triggers export of item price data. The exported zip file contains CSV files with item price-related data.\n',
      operationId: 'export_item_prices',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    export: v.pipe(
                      ExportSchema,
                      v.description('Resource object representing export\n'),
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
        v.partial(
          v.object({
            item_family_id: v.pipe(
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
              v.description(
                'optional, string filter\n\nFilter item prices based on `item_family_id`\n.\n**Supported operators :**\nis, is_not, starts_with, in, not_in\n\n**Example →**\n*item_family_id\\[is\\] = "Acme"*\n',
              ),
              v.metadata({ examples: ['Acme'], deprecated: false }),
            ),
            item_type: v.pipe(
              v.partial(
                v.object({
                  is: v.pipe(
                    v.picklist(['plan', 'addon', 'charge']),
                    v.description(
                      '* `plan` - An essential component of a subscription. Every subscription has exactly one plan. It has a recurring charge and its period defines the billing period of the subscription.\n* `addon` - A recurring component that can be added to a subscription in addition to its plan.\n* `charge` - A non-recurring component that can be added to a subscription in addition to its plan. An charge can also be applied to a customer [directly](./invoices?prod_cat_ver=2#create_invoice_for_a_charge-item) without being applied to a subscription.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                  is_not: v.pipe(
                    v.picklist(['plan', 'addon', 'charge']),
                    v.description(
                      '* `plan` - An essential component of a subscription. Every subscription has exactly one plan. It has a recurring charge and its period defines the billing period of the subscription.\n* `addon` - A recurring component that can be added to a subscription in addition to its plan.\n* `charge` - A non-recurring component that can be added to a subscription in addition to its plan. An charge can also be applied to a customer [directly](./invoices?prod_cat_ver=2#create_invoice_for_a_charge-item) without being applied to a subscription.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                  in: v.pipe(
                    v.picklist(['plan', 'addon', 'charge']),
                    v.description(
                      '* `plan` - An essential component of a subscription. Every subscription has exactly one plan. It has a recurring charge and its period defines the billing period of the subscription.\n* `addon` - A recurring component that can be added to a subscription in addition to its plan.\n* `charge` - A non-recurring component that can be added to a subscription in addition to its plan. An charge can also be applied to a customer [directly](./invoices?prod_cat_ver=2#create_invoice_for_a_charge-item) without being applied to a subscription.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                  not_in: v.pipe(
                    v.picklist(['plan', 'addon', 'charge']),
                    v.description(
                      '* `plan` - An essential component of a subscription. Every subscription has exactly one plan. It has a recurring charge and its period defines the billing period of the subscription.\n* `addon` - A recurring component that can be added to a subscription in addition to its plan.\n* `charge` - A non-recurring component that can be added to a subscription in addition to its plan. An charge can also be applied to a customer [directly](./invoices?prod_cat_ver=2#create_invoice_for_a_charge-item) without being applied to a subscription.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                }),
              ),
              v.description(
                'optional, enumerated string filter\n\nFilter item prices based on `item_type`.\nPossible values are : plan, addon, charge.\n\n**Supported operators :**\nis, is_not, in, not_in\n\n**Example →**\n*item_type\\[is_not\\] = "plan"*\n',
              ),
              v.metadata({ examples: ['plan'], deprecated: false }),
            ),
            currency_code: v.pipe(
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
              v.description(
                'optional, string filter\n\nFilter item prices based on their `currency_code`\n.\n**Supported operators :**\nis, is_not, starts_with, in, not_in\n\n**Example →**\n*currency_code\\[is\\] = "USD"*\n',
              ),
              v.metadata({ examples: ['USD'], deprecated: false }),
            ),
            business_entity_id: v.pipe(
              v.partial(
                v.object({
                  is: v.pipe(
                    v.pipe(v.string(), v.minCodePoints(1)),
                    v.metadata({ examples: [null] }),
                  ),
                  is_present: v.pipe(
                    v.picklist(['true', 'false']),
                    v.metadata({ examples: [null] }),
                  ),
                }),
              ),
              v.description(
                'optional, string filter\n\nThe unique ID of the\n[business entity](/docs/api/business_entities)\nof this `item_price`.\n[Learn more](/docs/api/using_business_entity_filters_in_product_catalog_list_apis)\nabout all the scenarios before using this filter.\n\n**Supported operators :**\nis, is_present\n\n**Example →**\n*business_entity_id\\[is_present\\] = "true"*\n',
              ),
              v.metadata({ examples: ['business_entity_id'], deprecated: false }),
            ),
            include_site_level_resources: v.pipe(
              v.partial(
                v.object({
                  is: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: [null] })),
                }),
              ),
              v.description(
                'optional, boolean filter\n\nDefault value is `true` . To exclude site-level resources in [specific cases](), set this parameter to `false`.\nPossible values are : *true, false*\n\n**Supported operators :**\nis\n\n**Example →**\n*include_site_level_resources\\[is\\] = "null"*\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
            item_price: v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(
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
                    v.description('Filter item prices based on their [id](/docs/api/exports)\n.\n'),
                    v.metadata({ examples: ['basic_USD'], deprecated: false }),
                  ),
                  name: v.pipe(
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
                    v.description('Filter item prices based on their `name`\ns.\n'),
                    v.metadata({ examples: ['basic USD'], deprecated: false }),
                  ),
                  pricing_model: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.picklist(['flat_fee', 'per_unit', 'tiered', 'volume', 'stairstep']),
                          v.description(
                            '* `flat_fee` - A fixed price that is not quantity-based.\n* `per_unit` - A fixed price per unit quantity.\n* `tiered` - The per unit price is based on the tier that the total quantity falls in.\n* `volume` - There are quantity tiers for which per unit prices are set. Quantities are purchased from successive tiers.\n* `stairstep` - A quantity-based pricing scheme. The item is charged a fixed price based on the tier that the total quantity falls in.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.picklist(['flat_fee', 'per_unit', 'tiered', 'volume', 'stairstep']),
                          v.description(
                            '* `flat_fee` - A fixed price that is not quantity-based.\n* `per_unit` - A fixed price per unit quantity.\n* `tiered` - The per unit price is based on the tier that the total quantity falls in.\n* `volume` - There are quantity tiers for which per unit prices are set. Quantities are purchased from successive tiers.\n* `stairstep` - A quantity-based pricing scheme. The item is charged a fixed price based on the tier that the total quantity falls in.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        in: v.pipe(
                          v.picklist(['flat_fee', 'per_unit', 'tiered', 'volume', 'stairstep']),
                          v.description(
                            '* `flat_fee` - A fixed price that is not quantity-based.\n* `per_unit` - A fixed price per unit quantity.\n* `tiered` - The per unit price is based on the tier that the total quantity falls in.\n* `volume` - There are quantity tiers for which per unit prices are set. Quantities are purchased from successive tiers.\n* `stairstep` - A quantity-based pricing scheme. The item is charged a fixed price based on the tier that the total quantity falls in.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        not_in: v.pipe(
                          v.picklist(['flat_fee', 'per_unit', 'tiered', 'volume', 'stairstep']),
                          v.description(
                            '* `flat_fee` - A fixed price that is not quantity-based.\n* `per_unit` - A fixed price per unit quantity.\n* `tiered` - The per unit price is based on the tier that the total quantity falls in.\n* `volume` - There are quantity tiers for which per unit prices are set. Quantities are purchased from successive tiers.\n* `stairstep` - A quantity-based pricing scheme. The item is charged a fixed price based on the tier that the total quantity falls in.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description('Filter item prices based on their `pricing_model`\n.\n'),
                    v.metadata({ examples: ['flat_fee'], deprecated: false }),
                  ),
                  item_id: v.pipe(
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
                    v.description('Filter item prices based on their `item_id`\n.\n'),
                    v.metadata({ examples: ['basic'], deprecated: false }),
                  ),
                  price_variant_id: v.pipe(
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
                    v.description(
                      'Filter item prices based on their [price_variant_id](/docs/api/price_variants/price_variant-object#id)\n.\n',
                    ),
                    v.metadata({ examples: ['tamilNadu-India'], deprecated: false }),
                  ),
                  trial_period: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        lt: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        lte: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        gt: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        gte: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        between: v.pipe(
                          v.pipe(v.string(), v.regex(/^\[-?\d+,-?\d+\]$/)),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description('Filter item prices based on their `trial_period`\n.\n'),
                    v.metadata({ examples: ['14'], deprecated: false }),
                  ),
                  trial_period_unit: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.picklist(['day', 'month']),
                          v.description(
                            '* `day` - A period of 24 hours.\n* `month` - A period of 1 calendar month.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.picklist(['day', 'month']),
                          v.description(
                            '* `day` - A period of 24 hours.\n* `month` - A period of 1 calendar month.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        in: v.pipe(
                          v.picklist(['day', 'month']),
                          v.description(
                            '* `day` - A period of 24 hours.\n* `month` - A period of 1 calendar month.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        not_in: v.pipe(
                          v.picklist(['day', 'month']),
                          v.description(
                            '* `day` - A period of 24 hours.\n* `month` - A period of 1 calendar month.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description('Filter item prices based on their `trial_period_unit`\n.\n'),
                    v.metadata({ examples: ['day'], deprecated: false }),
                  ),
                  status: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.picklist(['active', 'archived', 'deleted']),
                          v.description(
                            '* `active` - The item price can be used in subscriptions.\n* `archived` - The item price is no longer active and cannot be used in new subscriptions or added to existing ones. Existing subscriptions that already have this item price will continue to renew with the item price.\n* `deleted` - Indicates that the item price has been deleted. The `id` and `name` can be reused.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.picklist(['active', 'archived', 'deleted']),
                          v.description(
                            '* `active` - The item price can be used in subscriptions.\n* `archived` - The item price is no longer active and cannot be used in new subscriptions or added to existing ones. Existing subscriptions that already have this item price will continue to renew with the item price.\n* `deleted` - Indicates that the item price has been deleted. The `id` and `name` can be reused.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        in: v.pipe(
                          v.picklist(['active', 'archived', 'deleted']),
                          v.description(
                            '* `active` - The item price can be used in subscriptions.\n* `archived` - The item price is no longer active and cannot be used in new subscriptions or added to existing ones. Existing subscriptions that already have this item price will continue to renew with the item price.\n* `deleted` - Indicates that the item price has been deleted. The `id` and `name` can be reused.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        not_in: v.pipe(
                          v.picklist(['active', 'archived', 'deleted']),
                          v.description(
                            '* `active` - The item price can be used in subscriptions.\n* `archived` - The item price is no longer active and cannot be used in new subscriptions or added to existing ones. Existing subscriptions that already have this item price will continue to renew with the item price.\n* `deleted` - Indicates that the item price has been deleted. The `id` and `name` can be reused.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description('Filter item prices based on their `status`\n.\n'),
                    v.metadata({ examples: ['active'], deprecated: false }),
                  ),
                  updated_at: v.pipe(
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
                    v.description('Filter item prices based on their `updated_at`\n.\n'),
                    v.metadata({ examples: ['1243545465'], deprecated: false }),
                  ),
                  period_unit: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.picklist(['day', 'week', 'month', 'year']),
                          v.description(
                            '* `day` - A period of 24 hours.\n* `week` - A period of 7 days.\n* `month` - A period of 1 calendar month.\n* `year` - A period of 1 calendar year.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.picklist(['day', 'week', 'month', 'year']),
                          v.description(
                            '* `day` - A period of 24 hours.\n* `week` - A period of 7 days.\n* `month` - A period of 1 calendar month.\n* `year` - A period of 1 calendar year.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        in: v.pipe(
                          v.picklist(['day', 'week', 'month', 'year']),
                          v.description(
                            '* `day` - A period of 24 hours.\n* `week` - A period of 7 days.\n* `month` - A period of 1 calendar month.\n* `year` - A period of 1 calendar year.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        not_in: v.pipe(
                          v.picklist(['day', 'week', 'month', 'year']),
                          v.description(
                            '* `day` - A period of 24 hours.\n* `week` - A period of 7 days.\n* `month` - A period of 1 calendar month.\n* `year` - A period of 1 calendar year.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description('Filter item prices based on their `period_unit`\n.\n'),
                    v.metadata({ examples: ['month'], deprecated: false }),
                  ),
                  period: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        lt: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        lte: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        gt: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        gte: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        between: v.pipe(
                          v.pipe(v.string(), v.regex(/^\[-?\d+,-?\d+\]$/)),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description('Filter item prices based on their `period`\n.\n'),
                    v.metadata({ examples: ['3'], deprecated: false }),
                  ),
                  channel: v.pipe(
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
                    v.description(
                      'The subscription channel this object originated from and is maintained in.\n',
                    ),
                    v.metadata({ examples: ['APP STORE'], deprecated: false }),
                  ),
                }),
              ),
              v.description('Parameters for item_price\n'),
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
    '/exports/subscriptions',
    describeRoute({
      tags: ['exports'],
      summary: 'Export subscriptions',
      description:
        'This API triggers export of subscription data. The exported zip file contains CSV files with subscription-related data.\n',
      operationId: 'export_subscriptions',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    export: v.pipe(
                      ExportSchema,
                      v.description('Resource object representing export\n'),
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
          export_type: v.pipe(
            v.optional(v.picklist(['data', 'import_friendly_data']), 'data'),
            v.description(
              'Determines the format of the data. Returns the export type based on the selected value.\n\n* data - Provides the full set of data for the subscriptions in multiple `.csv` files.\n* import_friendly_data - Provides a `.csv` file whose columns match the [`subscription`](/docs/api/subscriptions/subscription-object) schema. This file format can be readily imported through the UI by using [Bulk Operations](https://www.chargebee.com/docs/bulk-operations.html).\n',
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
          item_id: v.optional(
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
              v.description(
                'optional, string filter\n\nThe plan item code.\n**Supported operators :**\nis, is_not, starts_with, in, not_in\n\n**Example →**\n*item_id\\[is\\] = "silver"*\n',
              ),
              v.metadata({ examples: ['silver'], deprecated: false }),
            ),
          ),
          item_price_id: v.optional(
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
              v.description(
                'optional, string filter\n\nThe plan item price code.\n**Supported operators :**\nis, is_not, starts_with, in, not_in\n\n**Example →**\n*item_price_id\\[is\\] = "silver-USD-monthly"*\n',
              ),
              v.metadata({ examples: ['silver-USD-monthly'], deprecated: false }),
            ),
          ),
          cancel_reason_code: v.optional(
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
              v.description(
                'optional, string filter\n\nReason code for canceling the subscription. Must be one from a list of reason codes set in the Chargebee app in **Settings \\> Configure Chargebee \\> Reason Codes \\> Subscriptions \\> Subscription Cancellation** .\nMust be passed if set as mandatory in the app. The codes are case-sensitive.\n**Supported operators :**\nis, is_not, starts_with, in, not_in\n\n**Example →**\n*cancel_reason_code\\[is\\] = "Not Paid"*\n',
              ),
              v.metadata({ examples: ['Not Paid'], deprecated: false }),
            ),
          ),
          subscription: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(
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
                    v.description(
                      'A unique and immutable identifier for the subscription. If not provided, it is autogenerated.\n',
                    ),
                    v.metadata({ examples: ['8gsnbYfsMLds'], deprecated: false }),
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
                    v.description(
                      'Identifier of the customer with whom this subscription is associated.\n',
                    ),
                    v.metadata({ examples: ['8gsnbYfsMLds'], deprecated: false }),
                  ),
                  status: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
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
                            '* `future` - The subscription is scheduled to start at a future date.\n* `in_trial` - The subscription is in trial.\n* `active` - The subscription is active and will be charged for automatically based on the items in it.\n* `non_renewing` - The subscription will be canceled at the end of the current term.\n* `paused` - The subscription is [paused](https://www.chargebee.com/docs/2.0/pause-subscription.html). The subscription will not renew while in this state.\n* `cancelled` - The subscription has been canceled and is no longer in service.\n* `transferred` - The subscription has been transferred to another business entity within the organization.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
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
                            '* `future` - The subscription is scheduled to start at a future date.\n* `in_trial` - The subscription is in trial.\n* `active` - The subscription is active and will be charged for automatically based on the items in it.\n* `non_renewing` - The subscription will be canceled at the end of the current term.\n* `paused` - The subscription is [paused](https://www.chargebee.com/docs/2.0/pause-subscription.html). The subscription will not renew while in this state.\n* `cancelled` - The subscription has been canceled and is no longer in service.\n* `transferred` - The subscription has been transferred to another business entity within the organization.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        in: v.pipe(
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
                            '* `future` - The subscription is scheduled to start at a future date.\n* `in_trial` - The subscription is in trial.\n* `active` - The subscription is active and will be charged for automatically based on the items in it.\n* `non_renewing` - The subscription will be canceled at the end of the current term.\n* `paused` - The subscription is [paused](https://www.chargebee.com/docs/2.0/pause-subscription.html). The subscription will not renew while in this state.\n* `cancelled` - The subscription has been canceled and is no longer in service.\n* `transferred` - The subscription has been transferred to another business entity within the organization.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        not_in: v.pipe(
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
                            '* `future` - The subscription is scheduled to start at a future date.\n* `in_trial` - The subscription is in trial.\n* `active` - The subscription is active and will be charged for automatically based on the items in it.\n* `non_renewing` - The subscription will be canceled at the end of the current term.\n* `paused` - The subscription is [paused](https://www.chargebee.com/docs/2.0/pause-subscription.html). The subscription will not renew while in this state.\n* `cancelled` - The subscription has been canceled and is no longer in service.\n* `transferred` - The subscription has been transferred to another business entity within the organization.\n',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description('Current state of the subscription\n'),
                    v.metadata({ examples: ['active'], deprecated: false }),
                  ),
                  cancel_reason: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.picklist([
                            'not_paid',
                            'no_card',
                            'fraud_review_failed',
                            'non_compliant_eu_customer',
                            'tax_calculation_failed',
                            'currency_incompatible_with_gateway',
                            'non_compliant_customer',
                          ]),
                          v.description(
                            '* `not_paid` - Not Paid\n* `no_card` - No Card\n* `fraud_review_failed` - Fraud Review Failed\n* `non_compliant_eu_customer` - Non Compliant EU Customer\n* `tax_calculation_failed` - Tax Calculation Failed\n* `currency_incompatible_with_gateway` - Currency incompatible with Gateway\n* `non_compliant_customer` - Non Compliant Customer',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.picklist([
                            'not_paid',
                            'no_card',
                            'fraud_review_failed',
                            'non_compliant_eu_customer',
                            'tax_calculation_failed',
                            'currency_incompatible_with_gateway',
                            'non_compliant_customer',
                          ]),
                          v.description(
                            '* `not_paid` - Not Paid\n* `no_card` - No Card\n* `fraud_review_failed` - Fraud Review Failed\n* `non_compliant_eu_customer` - Non Compliant EU Customer\n* `tax_calculation_failed` - Tax Calculation Failed\n* `currency_incompatible_with_gateway` - Currency incompatible with Gateway\n* `non_compliant_customer` - Non Compliant Customer',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        in: v.pipe(
                          v.picklist([
                            'not_paid',
                            'no_card',
                            'fraud_review_failed',
                            'non_compliant_eu_customer',
                            'tax_calculation_failed',
                            'currency_incompatible_with_gateway',
                            'non_compliant_customer',
                          ]),
                          v.description(
                            '* `not_paid` - Not Paid\n* `no_card` - No Card\n* `fraud_review_failed` - Fraud Review Failed\n* `non_compliant_eu_customer` - Non Compliant EU Customer\n* `tax_calculation_failed` - Tax Calculation Failed\n* `currency_incompatible_with_gateway` - Currency incompatible with Gateway\n* `non_compliant_customer` - Non Compliant Customer',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        not_in: v.pipe(
                          v.picklist([
                            'not_paid',
                            'no_card',
                            'fraud_review_failed',
                            'non_compliant_eu_customer',
                            'tax_calculation_failed',
                            'currency_incompatible_with_gateway',
                            'non_compliant_customer',
                          ]),
                          v.description(
                            '* `not_paid` - Not Paid\n* `no_card` - No Card\n* `fraud_review_failed` - Fraud Review Failed\n* `non_compliant_eu_customer` - Non Compliant EU Customer\n* `tax_calculation_failed` - Tax Calculation Failed\n* `currency_incompatible_with_gateway` - Currency incompatible with Gateway\n* `non_compliant_customer` - Non Compliant Customer',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        is_present: v.pipe(
                          v.picklist(['true', 'false']),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description(
                      'The reason for canceling the subscription. Set by Chargebee automatically.\n',
                    ),
                    v.metadata({ examples: ['not_paid'], deprecated: false }),
                  ),
                  remaining_billing_cycles: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        is_not: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        lt: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        lte: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        gt: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        gte: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        between: v.pipe(
                          v.pipe(v.string(), v.regex(/^\[-?\d+,-?\d+\]$/)),
                          v.metadata({ examples: [null] }),
                        ),
                        is_present: v.pipe(
                          v.picklist(['true', 'false']),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description(
                      '* When the subscription is not on a contract term: this value is the number of billing cycles remaining after the current cycle, at the end of which, the subscription cancels.\n* When the subscription is on a [contract term](/docs/api/contract_terms): this value is the number of billing cycles remaining in the contract term after the current billing cycle.\n',
                    ),
                    v.metadata({ examples: ['3'], deprecated: false }),
                  ),
                  created_at: v.pipe(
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
                    v.description('The time at which the subscription was created.\n'),
                    v.metadata({ examples: ['1435054328'], deprecated: false }),
                  ),
                  activated_at: v.pipe(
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
                        is_present: v.pipe(
                          v.picklist(['true', 'false']),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                    ),
                    v.description(
                      'Time at which the subscription `status`\nlast changed to\n`active`.\nFor example, this value is updated when an `in_trial`\nor\n`cancelled`\nsubscription activates.\n',
                    ),
                    v.metadata({ examples: ['1435054328'], deprecated: false }),
                  ),
                  next_billing_at: v.pipe(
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
                    v.description(
                      'The date/time at which the next billing for the subscription happens. This is usually right after `current_term_end`\nunless multiple subscription terms were invoiced in advance using the `terms_to_charge`\nparameter.\n',
                    ),
                    v.metadata({ examples: ['1435054328'], deprecated: false }),
                  ),
                  cancelled_at: v.pipe(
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
                    v.description(
                      'Time at which subscription was cancelled or is set to be cancelled.\n',
                    ),
                    v.metadata({ examples: ['1435054328'], deprecated: false }),
                  ),
                  has_scheduled_changes: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: [null] })),
                      }),
                    ),
                    v.description(
                      'If `true`\n, there are subscription changes scheduled on next renewal.\n',
                    ),
                    v.metadata({ examples: ['true'], deprecated: false }),
                  ),
                  updated_at: v.pipe(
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
                    v.description(
                      'To filter based on `updated_at`.\nThis attribute will be present only if the resource has been updated after 2016-09-28. It is advisable when using this filter, to pass the `sort_by`\ninput parameter as `updated_at`\nfor a faster response.\n',
                    ),
                    v.metadata({ examples: ['1243545465'], deprecated: false }),
                  ),
                  offline_payment_method: v.pipe(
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
                    v.description('The preferred offline payment method for the subscription.\n'),
                    v.metadata({ examples: ['cash'], deprecated: false }),
                  ),
                  auto_close_invoices: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: [null] })),
                      }),
                    ),
                    v.description(
                      'Set to `false`\nto override for this subscription, the [site-level setting](https://www.chargebee.com/docs/billing/2.0/usage-based-billing/metered_billing#configuring-metered-billing)\nfor auto-closing invoices. Only applicable when auto-closing invoices has been enabled for the site. This attribute has a higher precedence than the same attribute at the [customer level](/docs/api/customers/customer-object#auto_close_invoices)\n.\n',
                    ),
                    v.metadata({ examples: ['true'], deprecated: false }),
                  ),
                  channel: v.pipe(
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
                    v.description(
                      'The subscription channel this object originated from and is maintained in.\n',
                    ),
                    v.metadata({ examples: ['APP STORE'], deprecated: false }),
                  ),
                  decommissioned: v.pipe(
                    v.partial(
                      v.object({
                        is: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: [null] })),
                      }),
                    ),
                    v.description(
                      'Specifies whether a cancelled subscription is decommissioned or not',
                    ),
                    v.metadata({ examples: ['true'], deprecated: false }),
                  ),
                }),
              ),
              v.description('Parameters for subscription\n'),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
