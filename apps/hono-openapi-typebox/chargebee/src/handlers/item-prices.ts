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
  DifferentialPriceSchema,
  ItemSchema,
  ItemPriceSchema,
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

export const itemPricesHandler = new Hono()
  .get(
    '/item_prices/:item-price-id',
    describeRoute({
      tags: ['item_prices'],
      summary: 'Retrieve an item price',
      description: 'This API retrieves a specific item price using the id.\n',
      operationId: 'retrieve_an_item_price',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ item_price: ItemPriceSchema }, { examples: [null] }),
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
    validator('param', toStandardSchemaV1(Type.Object({ 'item-price-id': Type.String() }))),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/item_prices/:item-price-id',
    describeRoute({
      tags: ['item_prices'],
      summary: 'Update an item price',
      description:
        'Updates an item price with the changes specified. Unspecified item price attributes are not modified.\n',
      operationId: 'update_an_item_price',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ item_price: ItemPriceSchema }, { examples: [null] }),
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
    validator('param', toStandardSchemaV1(Type.Object({ 'item-price-id': Type.String() }))),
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
            name: Type.Optional(
              Type.String({
                maxLength: 100,
                description:
                  'A unique display name for the item price in the Chargebee UI. If `external_name`\nis not provided, this is also used in customer-facing pages and documents such as [invoices](/docs/api/invoices)\nand [hosted pages](/docs/api/hosted_pages)\n.\n',
                examples: [null],
                deprecated: false,
              }),
            ),
            description: Type.Optional(
              Type.String({
                maxLength: 2000,
                description:
                  "Description of the item price.  \n**Note**:\n\n* The description field supports up to 2000 characters, including HTML tags. The inner text (excluding HTML tags) must not exceed 500 characters. For example: `- testing - desc `. Total with tags: 38 characters, inner text: 'testing desc' (12 characters).\n* If your input includes characters requiring sanitization, such as incomplete HTML tags, the sanitization process may alter the input and increase its length. If the sanitized content exceeds the allowed limit, the request will be rejected.\n",
                examples: [null],
                deprecated: false,
              }),
            ),
            proration_type: Type.Optional(
              Type.Union(
                [
                  Type.Literal('site_default'),
                  Type.Literal('partial_term'),
                  Type.Literal('full_term'),
                ],
                {
                  description:
                    "**Note**\nApplicable only for item prices with:\n\n* [item_type](/docs/api/item_prices/item_price-object#item_type) = `addon`.\n* [pricing_model](/docs/api/item_prices/item_price-object#pricing_model) = `per_unit`.\n\nSpecifies how to manage charges or credits for the addon item price during a [subscription update](/docs/api/subscriptions/update-subscription-for-items)\nor [estimating](/docs/api/estimates/estimate-for-updating-a-subscription)\na subscription update.\n\n* full_term - Charge the full price of the addon item price or give the full credit. Don't apply any proration.\n* site_default -\n  Use the [site-wide proration setting](https://www.chargebee.com/docs/2.0/proration.html#proration-for-subscription-change)\n  .\n* partial_term - Prorate the charges or credits for the rest of the current term.\n",
                  examples: [null],
                  deprecated: false,
                },
              ),
            ),
            price_variant_id: Type.Optional(
              Type.String({
                maxLength: 100,
                description:
                  'An immutable unique identifier of a [price variant](/docs/api/price_variants).\n',
                examples: [null],
                deprecated: false,
              }),
            ),
            status: Type.Optional(
              Type.Union([Type.Literal('active'), Type.Literal('archived')], {
                description:
                  'The status of the item price.\n\n* archived - The item price is no longer active and cannot be used in new subscriptions or added to existing ones. Existing subscriptions that already have this item price will continue to renew with the item price.\n* active - The item price can be used in subscriptions.\n',
                examples: [null],
                deprecated: false,
              }),
            ),
            external_name: Type.Optional(
              Type.String({
                maxLength: 100,
                description:
                  'The name of the item price used in customer-facing pages and documents. These include [invoices](/docs/api/invoices)\nand [hosted pages](/docs/api/hosted_pages).\nIf not provided, then `name`\nis used.\n',
                examples: [null],
                deprecated: false,
              }),
            ),
            usage_accumulation_reset_frequency: Type.Optional(
              Type.Union([Type.Literal('never'), Type.Literal('subscription_billing_frequency')], {
                description:
                  "Specifies the frequency at which the usage counter needs to be reset.  \n**Prerequisites**\n\n* Usage accumulation across the contract period must be enabled for the site before providing `usage_accumulation_reset_frequency`.  \n**Constraints**\n\n* Applicable only to metered item prices that use the `tiered` pricing model.  \n**Note:**\nChanges to the `usage_accumulation_reset_frequency` parameter are not allowed when the item price is already linked to a subscription.\n\n* never - Accumulates usage without ever resetting it.\n* subscription_billing_frequency - Accumulates usage until the subscription's billing frequency ends.\n",
                examples: [null],
                deprecated: false,
              }),
            ),
            currency_code: Type.Optional(
              Type.String({
                maxLength: 3,
                description:
                  'The currency code ([ISO 4217 format](https://www.chargebee.com/docs/2.0/supported-currencies.html)\n) for the item price. If subscriptions, invoices or [differential prices](/docs/api/differential_prices)\nexist for this item price, `currency_code`\ncannot be changed.\n',
                examples: [null],
                deprecated: false,
              }),
            ),
            invoice_notes: Type.Optional(
              Type.String({
                maxLength: 2000,
                description:
                  'A customer-facing note added to all invoices associated with this API resource. This note becomes one among [all the notes](/docs/api/invoices/invoice-object#notes)\ndisplayed on the invoice PDF.\n',
                examples: [null],
                deprecated: false,
              }),
            ),
            is_taxable: Type.Optional(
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
            free_quantity: Type.Optional(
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
            free_quantity_in_decimal: Type.Optional(
              Type.String({
                maxLength: 33,
                description:
                  'The quantity of the item that is available free-of-charge, represented in decimal. When a subscription is created for this plan or when the plan of a subscription is changed to this one, only the quantity above this number is charged for. Applicable for quantity-based plans and only when [multi-decimal pricing](/docs/api/currencies)\nis enabled.\n',
                examples: [null],
                deprecated: false,
              }),
            ),
            metadata: Type.Optional(
              Type.Any({
                description:
                  "A collection of key-value pairs that provides extra information about the item price.  \n**Note:**\nThere's a character limit of 65,535.\n\n[Learn more](/docs/api/advanced-features#metadata)\n.\n",
                examples: [null],
                deprecated: false,
              }),
            ),
            pricing_model: Type.Optional(
              Type.Union(
                [
                  Type.Literal('flat_fee'),
                  Type.Literal('per_unit'),
                  Type.Literal('tiered'),
                  Type.Literal('volume'),
                  Type.Literal('stairstep'),
                ],
                {
                  description:
                    'The [pricing scheme](https://www.chargebee.com/docs/2.0/plans.html#pricing-models) for this item price. If subscriptions, invoices or [differential prices](/docs/api/differential_prices) exist for this item price, `pricing_model` cannot be changed.\n\n* tiered - There are quantity tiers for which per unit prices are set. Quantities are purchased from successive tiers.\n* per_unit - A fixed price per unit quantity.\n* flat_fee - A fixed price that is not quantity-based.\n* volume - The per unit price is based on the tier that the total quantity falls in.\n* stairstep - A quantity-based pricing scheme. The item is charged a fixed price based on the tier that the total quantity falls in.\n',
                  examples: [null],
                  deprecated: false,
                  default: 'flat_fee',
                },
              ),
            ),
            price: Type.Optional(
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
            price_in_decimal: Type.Optional(
              Type.String({
                maxLength: 39,
                description:
                  'The price of the item when the pricing_model is `flat_fee`.\nWhen the pricing model is `per_unit`\n, it is the price per unit quantity of the item. Not applicable for the other pricing models. The value is in decimal and in major units of the currency. Also, this is only applicable when [multi-decimal pricing](/docs/api/currencies)\nis enabled.\n',
                examples: [null],
                deprecated: false,
              }),
            ),
            period_unit: Type.Optional(
              Type.Union(
                [
                  Type.Literal('day'),
                  Type.Literal('week'),
                  Type.Literal('month'),
                  Type.Literal('year'),
                ],
                {
                  description:
                    'The unit of time for `period`.\nIf subscriptions or invoices exist for this item price, `period_unit`\ncannot be changed. The `period_unit`\nis mandatory when the item `type`\nis `plan`\nor `addon`\n.  \n**Important:**\nThe `period` + `period_unit` pair must match a *configured billing frequency* on your site. The API does not create new frequencies. To use a new frequency (for example, 3 months or 2 weeks), add it in the site settings first. Requests with non-configured combinations fail validation.\n\n* Monthly: `period=1`, `period_unit=month` (available by default)\n* Quarterly: `period=3`, `period_unit=month` (*enable 3-month frequency in settings*)\n* Weekly: `period=1`, `period_unit=week` (available by default) See [how billing periods apply](https://www.chargebee.com/docs/billing/2.0/subscriptions/addons-billingcycle) .\n\n* month - A period of 1 calendar month.\n* week - A period of 7 days.\n* year - A period of 1 calendar year.\n* day - A period of 24 hours.\n',
                  examples: [null],
                  deprecated: false,
                },
              ),
            ),
            period: Type.Optional(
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
            ),
            trial_period_unit: Type.Optional(
              Type.Union([Type.Literal('day'), Type.Literal('month')], {
                description:
                  'The unit of time for `trial_period`\n.\n\n* month - A period of 1 calendar month.\n* day - A period of 24 hours.\n',
                examples: [null],
                deprecated: false,
              }),
            ),
            trial_period: Type.Optional(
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
            shipping_period: Type.Optional(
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
            ),
            shipping_period_unit: Type.Optional(
              Type.Union(
                [
                  Type.Literal('day'),
                  Type.Literal('week'),
                  Type.Literal('month'),
                  Type.Literal('year'),
                ],
                {
                  description:
                    'Defines the shipping frequency in association with shipping period.\n\n* day - A period of 24 hours.\n* week - A period of 7 days.\n* year - A period of 1 calendar year.\n* month - A period of 1 calendar month.\n',
                  examples: [null],
                  deprecated: false,
                },
              ),
            ),
            billing_cycles: Type.Optional(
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
            ),
            trial_end_action: Type.Optional(
              Type.Union(
                [
                  Type.Literal('site_default'),
                  Type.Literal('activate_subscription'),
                  Type.Literal('cancel_subscription'),
                ],
                {
                  description:
                    'Applicable only when [End-of-trial Action](https://www.chargebee.com/docs/2.0/trial_periods_hidden.html#how-to-define-the-end-of-trial-actions-for-subscriptions)\nhas been enabled for the site. Specifies the operation to be carried out for the subscription once the trial ends. Whenever the `item.type`\nis `plan`\nand a trial period is defined for this item price, this attribute (parameter) is returned (required). This can be overridden at the [subscription-level](/docs/api/subscriptions/subscription-object#trial_end_action)\n.\n\n* cancel_subscription - The subscription cancels.\n* activate_subscription - The subscription activates and charges are raised for non-metered items.\n* site_default -\n  The action [configured for the site](https://www.chargebee.com/docs/2.0/trial_periods_hidden.html#how-to-define-the-end-of-trial-actions-for-subscriptions)\n  at the time when the trial ends, takes effect.\n',
                  examples: [null],
                  deprecated: false,
                },
              ),
            ),
            show_description_in_invoices: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            show_description_in_quotes: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            tax_detail: Type.Optional(
              Type.Object(
                {
                  tax_profile_id: Type.Optional(
                    Type.String({
                      maxLength: 50,
                      description: 'The tax profile of the item price.\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  avalara_tax_code: Type.Optional(
                    Type.String({
                      maxLength: 50,
                      description:
                        'The [Avalara tax codes](https://taxcode.avatax.avalara.com)\nfor the item price. Applicable only if you use [AvaTax for Sales integration](https://www.chargebee.com/docs/2.0/avatax-for-sales.html)\n.\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  hsn_code: Type.Optional(
                    Type.String({
                      maxLength: 50,
                      description:
                        "The [HSN code](https://cbic-gst.gov.in/gst-goods-services-rates.html)\nto which the item is mapped for calculating the customer's tax in India. Applicable only when both of the following conditions are true:\n\n* [**India**](https://www.chargebee.com/docs/indian-gst.html#configuring-indian-gst) has been enabled as a **Tax Region**. (An error is returned when this condition is not true.)\n* The [**AvaTax for Sales** integration](https://www.chargebee.com/docs/avalara.html) has been enabled in Chargebee.\n",
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  avalara_sale_type: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('wholesale'),
                        Type.Literal('retail'),
                        Type.Literal('consumed'),
                        Type.Literal('vendor_use'),
                      ],
                      {
                        description:
                          'Indicates the [Avalara sale type](https://developer.avalara.com/communications/dev-guide_rest_v2/customizing-transactions/sample-transactions/transaction-information/#lineitem)\nfor the item price. Applicable only if you use the [AvaTax for Communications integration](https://www.chargebee.com/docs/2.0/avatax-for-communication.html)\n.\n\n* vendor_use - Transaction is for an item that is subject to vendor use tax\n* consumed - Transaction is for an item that is consumed directly\n* wholesale - Transaction is a sale to another company that will resell your product or service to another consumer\n* retail - Transaction is a sale to an end user\n',
                        examples: [null],
                        deprecated: false,
                      },
                    ),
                  ),
                  avalara_transaction_type: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  avalara_service_type: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  taxjar_product_code: Type.Optional(
                    Type.String({
                      maxLength: 50,
                      description:
                        'The [TaxJar product code](https://developers.taxjar.com/api/reference/#get-list-tax-categories)\nfor the item price. Applicable only if you use [TaxJar integration](https://www.chargebee.com/docs/2.0/taxjar.html)\n.\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                },
                { description: 'Parameters for tax_detail\n', examples: [null], deprecated: false },
              ),
            ),
            accounting_detail: Type.Optional(
              Type.Object(
                {
                  sku: Type.Optional(
                    Type.String({
                      maxLength: 100,
                      description:
                        'This maps to the sku or product name in the accounting integration.\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  accounting_code: Type.Optional(
                    Type.String({
                      maxLength: 100,
                      description:
                        'The identifier of the chart of accounts under which the item price falls in the accounting system.\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  accounting_category1: Type.Optional(
                    Type.String({
                      maxLength: 100,
                      description:
                        "Used exclusively with the following [accounting integrations](https://www.chargebee.com/docs/2.0/finance-integration-index.html )\n\n* [**Xero:**](https://www.chargebee.com/docs/2.0/xero.html ) If you've categorized your products in Xero, provide the category name and option. Use the format: `:` . For example:`Location: Singapore.`\n* [**QuickBooks:**](https://www.chargebee.com/docs/2.0/quickbooks.html ) If you've categorized your product sales in QuickBooks according to Classes, provide the class name here. Use the following format: `::...`\n* [**NetSuite:**](https://www.chargebee.com/docs/2.0/netsuite.html ) If you've categorized your products in NetSuite under Classes, provide the class name here. Use the following format: `: : ....` For example: `Services: Plan.`\n* [**Intacct:**](https://www.chargebee.com/docs/2.0/intacct.html ) If you've classified your products in Intacct under Locations, provide the name of the Location here.\n",
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  accounting_category2: Type.Optional(
                    Type.String({
                      maxLength: 100,
                      description:
                        "Used exclusively with the following [accounting integrations](https://www.chargebee.com/docs/2.0/finance-integration-index.html )\n\n* [**Xero:**](https://www.chargebee.com/docs/2.0/xero.html ) If you've categorized your products in Xero, then provide the second category name and option here. Use the format: `: ....` For example, `Region: South`\n* [**QuickBooks:**](https://www.chargebee.com/docs/2.0/quickbooks.html ) If you've categorized your product sales in QuickBooks according to Location, provide the Location name here. Use the following format: `::....` For example: `Location: North America: Canada`\n* [**NetSuite:**](https://www.chargebee.com/docs/2.0/netsuite.html ) If you've categorized your products in NetSuite under Locations, provide the location name here. Use the following format `: : ....` For example: `NA:US:CA`\n* [**Intacct:**](https://www.chargebee.com/docs/2.0/intacct.html ) If you've classified your products in Intacct under Dimensions, provide the value of the Dimension here.\n",
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  accounting_category3: Type.Optional(
                    Type.String({
                      maxLength: 100,
                      description:
                        "Used exclusively with the following [accounting integrations](https://www.chargebee.com/docs/2.0/finance-integration-index.html )\n\n* [**NetSuite:**](https://www.chargebee.com/docs/2.0/netsuite.html ) If you've categorized your products in NetSuite under Departments, pass the department name here. Use the following format: `: : ....` For example: `Production: Assembly.`\n* [**Intacct:**](https://www.chargebee.com/docs/2.0/intacct.html ) If you've classified your products in Intacct under multiple Dimensions, provide the value of the second Dimension here.\n",
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  accounting_category4: Type.Optional(
                    Type.String({
                      maxLength: 100,
                      description:
                        'Used exclusively with the following [accounting integrations](https://www.chargebee.com/docs/1.0/finance-integration-index.html )\n\n* [**NetSuite:**](https://www.chargebee.com/docs/2.0/netsuite.html ) Provide the "Revenue Recognition Rule Id" for the product from NetSuite.\n* [**Intacct:**](https://www.chargebee.com/docs/2.0/intacct.html ) If you have configured "Revenue Recognition Templates" for products in Intacct, provide the template ID for the product.\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                },
                {
                  description: 'Parameters for accounting_detail\n',
                  examples: [null],
                  deprecated: false,
                },
              ),
            ),
            tiers: Type.Optional(
              Type.Object(
                {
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
                        description: 'The lower limit of a range of units for the tier\n',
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
                        description: 'The upper limit of a range of units for the tier\n',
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
                          'The per-unit price for the tier when the `pricing_model`\nis `tiered`\nor `volume`\n; the total cost for the item price when the `pricing_model`\nis `stairstep`.\nThe value is in the [minor unit of the currency](/docs/api/currencies)\n.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  starting_unit_in_decimal: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 33, examples: [null], deprecated: false }),
                      {
                        description:
                          'The decimal representation of the lowest value of quantity in this tier. This is zero for the lowest tier. For all other tiers, it is the same as `ending_unit_in_decimal`\nof the next lower tier. Returned only when the `pricing_model`\nis `tiered`\n, `volume`\nor `stairstep`\nand [multi-decimal pricing](/docs/api/currencies)\nis enabled.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  ending_unit_in_decimal: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 33, examples: [null], deprecated: false }),
                      {
                        description:
                          'The decimal representation of the highest value of quantity in this tier. This attribute is not applicable for the highest tier. For all other tiers, it must be equal to the `starting_unit_in_decimal`\nof the next higher tier. Returned only when the `pricing_model`\nis `tiered`\n, `volume`\nor `stairstep`\nand [multi-decimal pricing](/docs/api/currencies)\nis enabled.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  price_in_decimal: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 39, examples: [null], deprecated: false }),
                      {
                        description:
                          'The decimal representation of the per-unit price for the tier when the `pricing_model`\nis `tiered`\nor `volume`.\nWhen the `pricing_model`\nis `stairstep`\n, it is the decimal representation of the total price for the addon. The value is in major units of the currency. Returned when the plan is quantity-based and [multi-decimal pricing](/docs/api/currencies)\nis enabled.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  pricing_type: Type.Optional(
                    Type.Array(
                      Type.Union(
                        [
                          Type.Literal('per_unit'),
                          Type.Literal('flat_fee'),
                          Type.Literal('package'),
                        ],
                        {
                          description:
                            'Pricing type for the tier.\n\n* flat_fee -\n  Indicates that the tier pricing is a flat fee, applied to the entire tier regardless of the number of units consumed. For the **stairstep**\n  pricing model, `pricing_type`\n  will be set to `flat_fee`\n  by default. For example, if the flat fee for a tier is $100, the customer pays $100 whether they consume 1 unit or the maximum number of units within that tier.\n* per_unit - Indicates that the tier pricing is based on individual units. Customers are charged a fixed price per unit. For example, if the price per unit is $2 and the customer consumes 150 units, they will be charged $300 (150 × $2).\n* package - Indicates that the tier pricing is based on a package of units. Customers are charged for each block or package of units. For example, if the package size is 100 units and the cost per block is $20, consuming 400 units will result in a charge of $80 (4 × $20).\n',
                          examples: [null],
                          deprecated: false,
                        },
                      ),
                      { examples: [null] },
                    ),
                  ),
                  package_size: Type.Optional(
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
                          'Package size for the tier when pricing type is `package`.\nSpecify the number of units that make up one package. For example, if 1000 API hits are grouped into a single package, set the package size to 1000.\n',
                        examples: [null],
                      },
                    ),
                  ),
                },
                { description: 'Parameters for tiers\n', examples: [null], deprecated: false },
              ),
            ),
            tax_providers_fields: Type.Optional(
              Type.Object(
                {
                  provider_name: Type.Array(
                    Type.String({ maxLength: 50, examples: [null], deprecated: false }),
                    {
                      description: 'Name of the tax provider currently supported.\n',
                      examples: [null],
                    },
                  ),
                  field_id: Type.Array(
                    Type.String({ maxLength: 50, examples: [null], deprecated: false }),
                    {
                      description:
                        'Field id of the attribute which tax vendor has provided while getting onboarded with us.\n',
                      examples: [null],
                    },
                  ),
                  field_value: Type.Array(
                    Type.String({ maxLength: 50, examples: [null], deprecated: false }),
                    {
                      description: 'The value of the corresponding tax field.\n',
                      examples: [null],
                    },
                  ),
                },
                {
                  description: 'Parameters for tax_providers_fields\n',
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
    '/item_prices/:item-price-id/delete',
    describeRoute({
      tags: ['item_prices'],
      summary: 'Delete an item price',
      description:
        'Deletes an item price, marking its `status` as `deleted`. If it is part of a subscription or invoice, the item price `status` is marked `archived` instead. Once deleted, the `id` and `name` of the item price can be reused to create a new item price.\n',
      operationId: 'delete_an_item_price',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ item_price: ItemPriceSchema }, { examples: [null] }),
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
    validator('param', toStandardSchemaV1(Type.Object({ 'item-price-id': Type.String() }))),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/item_prices/:item-price-id/applicable_item_prices',
    describeRoute({
      tags: ['item_prices'],
      summary: 'List applicable item prices for a plan-item price',
      description:
        'Returns the set of all applicable [addon-item](/docs/api/item_prices)\nprices for a specific plan-item price. This set consists of all the addon-item prices that can be applied to a subscription having the plan-item price. When determining this set, Chargebee considers the following:\n\n* the [item_applicability](/docs/api/items/item-object#item_applicability) and [applicable_items](/docs/api/items/item-object#applicable_items) defined for the parent item of the plan-item price\n* the [compatibility](/docs/api/subscriptions) of the addon-item prices to the plan-item price\n\n**Note**\n\nIf an addon-item price has [differential pricing](/docs/api/differential_prices) defined against the parent item of the plan-item price, then the pricing information in the addon-item price object returned, reflects the differential pricing.\n',
      operationId: 'list_applicable_item_prices_for_a_plan-item_price',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      list: Type.Array(
                        Type.Object({ item_price: ItemPriceSchema }, { examples: [null] }),
                        { examples: [null] },
                      ),
                      next_offset: Type.Optional(
                        Type.String({
                          maxLength: 1000,
                          description:
                            'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
                          examples: [null],
                        }),
                      ),
                    },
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
    validator('param', toStandardSchemaV1(Type.Object({ 'item-price-id': Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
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
          ),
          offset: Type.Optional(Type.String({ maxLength: 1000, examples: [null] })),
          item_id: Type.Optional(
            Type.String({ maxLength: 100, examples: [null], deprecated: false }),
          ),
          sort_by: Type.Optional(
            Type.Object(
              {
                asc: Type.Optional(
                  Type.Union(
                    [Type.Literal('name'), Type.Literal('id'), Type.Literal('updated_at')],
                    { examples: [null] },
                  ),
                ),
                desc: Type.Optional(
                  Type.Union(
                    [Type.Literal('name'), Type.Literal('id'), Type.Literal('updated_at')],
                    { examples: [null] },
                  ),
                ),
              },
              { examples: [null] },
            ),
          ),
        }),
      ),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/item_prices/:item-price-id/applicable_items',
    describeRoute({
      tags: ['item_prices'],
      summary: 'List applicable items for a plan-item price',
      description:
        'Returns the set of all applicable [addon-items](/docs/api/items)\nfor a specific [plan-item price](/docs/api/item_prices)\n. This set consists of all addon-items whose item prices can be applied to a subscription having the plan-item price in it. When determining this set, Chargebee considers the [item_applicability](/docs/api/items/item-object#item_applicability)\nand [applicable_items](/docs/api/items/item-object#applicable_items)\ndefined for the parent item of the plan-item price.\n',
      operationId: 'list_applicable_items_for_a_plan-item_price',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      list: Type.Array(Type.Object({ item: ItemSchema }, { examples: [null] }), {
                        examples: [null],
                      }),
                      next_offset: Type.Optional(
                        Type.String({
                          maxLength: 1000,
                          description:
                            'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
                          examples: [null],
                        }),
                      ),
                    },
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
    validator('param', toStandardSchemaV1(Type.Object({ 'item-price-id': Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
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
          ),
          offset: Type.Optional(Type.String({ maxLength: 1000, examples: [null] })),
          sort_by: Type.Optional(
            Type.Object(
              {
                asc: Type.Optional(
                  Type.Union(
                    [Type.Literal('name'), Type.Literal('id'), Type.Literal('updated_at')],
                    { examples: [null] },
                  ),
                ),
                desc: Type.Optional(
                  Type.Union(
                    [Type.Literal('name'), Type.Literal('id'), Type.Literal('updated_at')],
                    { examples: [null] },
                  ),
                ),
              },
              { examples: [null] },
            ),
          ),
        }),
      ),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/item_prices',
    describeRoute({
      tags: ['item_prices'],
      summary: 'List item prices',
      description:
        'Returns a list of item prices satisfying **all** the conditions specified in the filter parameters below. The list is sorted by the date of creation in descending order.  \n\n### Use Cases\n\n##### Filter by custom fields\n\n**Note:** Custom field filters are turned off by default. To turn them on for your site, contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support).\n\nYou can filter the response by [custom fields](/docs/api/advanced-features#filtering-by-custom-field-values) configured on item prices. After they\'re turned on for your site, the filter parameters are visible on this page when you\'re logged in. For the supported operators and limits, see [Filtering by custom field values](/docs/api/advanced-features#filtering-by-custom-field-values).\n\nItem prices inherit the type of their parent item (`plan`, `addon`, or `charge`), and each type can have its own custom fields. As a result, the filter parameter is scoped per item price type rather than shared across item prices.\n\nUse one of the following forms, where `cf_CUSTOM_FIELD_NAME` is the exact, case-sensitive API name of a custom field configured on the corresponding item price type:\n\n```bg-gray-100 text-gray-800 font-medium border border-gray-300 rounded px-1.5 py-0.5 mx-1 text-sm font-mono whitespace-nowrap\nplan_price[cf_CUSTOM_FIELD_NAME][OPERATOR]=VALUE\naddon_price[cf_CUSTOM_FIELD_NAME][OPERATOR]=VALUE\ncharge_price[cf_CUSTOM_FIELD_NAME][OPERATOR]=VALUE\n```\n\nFor example, to filter plan item prices by the custom field `cf_region`, pass it as a query parameter:\n\n```bash\ncurl https://{site}.chargebee.com/api/v2/item_prices \\\n    -G -u {site_api_key}: \\\n    -d plan_price[cf_region][is]="APAC"\n```\n\n',
      operationId: 'list_item_prices',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      list: Type.Array(
                        Type.Object({ item_price: ItemPriceSchema }, { examples: [null] }),
                        { examples: [null] },
                      ),
                      next_offset: Type.Optional(
                        Type.String({
                          maxLength: 1000,
                          description:
                            'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
                          examples: [null],
                        }),
                      ),
                    },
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
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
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
          ),
          offset: Type.Optional(Type.String({ maxLength: 1000, examples: [null] })),
          id: Type.Optional(
            Type.Object(
              {
                is: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
                is_not: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
                starts_with: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
                in: Type.Optional(Type.String({ pattern: '^\\[(.*)(,.*)*\\]$', examples: [null] })),
                not_in: Type.Optional(
                  Type.String({ pattern: '^\\[(.*)(,.*)*\\]$', examples: [null] }),
                ),
              },
              { examples: ['basic_USD'], deprecated: false },
            ),
          ),
          name: Type.Optional(
            Type.Object(
              {
                is: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
                is_not: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
                starts_with: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
                in: Type.Optional(Type.String({ pattern: '^\\[(.*)(,.*)*\\]$', examples: [null] })),
                not_in: Type.Optional(
                  Type.String({ pattern: '^\\[(.*)(,.*)*\\]$', examples: [null] }),
                ),
              },
              { examples: ['basic USD'], deprecated: false },
            ),
          ),
          pricing_model: Type.Optional(
            Type.Object(
              {
                is: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('flat_fee'),
                      Type.Literal('per_unit'),
                      Type.Literal('tiered'),
                      Type.Literal('volume'),
                      Type.Literal('stairstep'),
                    ],
                    {
                      description:
                        '* `flat_fee` - A fixed price that is not quantity-based.\n* `per_unit` - A fixed price per unit quantity.\n* `tiered` - The per unit price is based on the tier that the total quantity falls in.\n* `volume` - There are quantity tiers for which per unit prices are set. Quantities are purchased from successive tiers.\n* `stairstep` - A quantity-based pricing scheme. The item is charged a fixed price based on the tier that the total quantity falls in.',
                      examples: [null],
                    },
                  ),
                ),
                is_not: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('flat_fee'),
                      Type.Literal('per_unit'),
                      Type.Literal('tiered'),
                      Type.Literal('volume'),
                      Type.Literal('stairstep'),
                    ],
                    {
                      description:
                        '* `flat_fee` - A fixed price that is not quantity-based.\n* `per_unit` - A fixed price per unit quantity.\n* `tiered` - The per unit price is based on the tier that the total quantity falls in.\n* `volume` - There are quantity tiers for which per unit prices are set. Quantities are purchased from successive tiers.\n* `stairstep` - A quantity-based pricing scheme. The item is charged a fixed price based on the tier that the total quantity falls in.',
                      examples: [null],
                    },
                  ),
                ),
                in: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('flat_fee'),
                      Type.Literal('per_unit'),
                      Type.Literal('tiered'),
                      Type.Literal('volume'),
                      Type.Literal('stairstep'),
                    ],
                    {
                      description:
                        '* `flat_fee` - A fixed price that is not quantity-based.\n* `per_unit` - A fixed price per unit quantity.\n* `tiered` - The per unit price is based on the tier that the total quantity falls in.\n* `volume` - There are quantity tiers for which per unit prices are set. Quantities are purchased from successive tiers.\n* `stairstep` - A quantity-based pricing scheme. The item is charged a fixed price based on the tier that the total quantity falls in.',
                      examples: [null],
                    },
                  ),
                ),
                not_in: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('flat_fee'),
                      Type.Literal('per_unit'),
                      Type.Literal('tiered'),
                      Type.Literal('volume'),
                      Type.Literal('stairstep'),
                    ],
                    {
                      description:
                        '* `flat_fee` - A fixed price that is not quantity-based.\n* `per_unit` - A fixed price per unit quantity.\n* `tiered` - The per unit price is based on the tier that the total quantity falls in.\n* `volume` - There are quantity tiers for which per unit prices are set. Quantities are purchased from successive tiers.\n* `stairstep` - A quantity-based pricing scheme. The item is charged a fixed price based on the tier that the total quantity falls in.',
                      examples: [null],
                    },
                  ),
                ),
              },
              { examples: ['flat_fee'], deprecated: false },
            ),
          ),
          item_id: Type.Optional(
            Type.Object(
              {
                is: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
                is_not: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
                starts_with: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
                in: Type.Optional(Type.String({ pattern: '^\\[(.*)(,.*)*\\]$', examples: [null] })),
                not_in: Type.Optional(
                  Type.String({ pattern: '^\\[(.*)(,.*)*\\]$', examples: [null] }),
                ),
              },
              { examples: ['basic'], deprecated: false },
            ),
          ),
          item_family_id: Type.Optional(
            Type.Object(
              {
                is: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
                is_not: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
                starts_with: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
                in: Type.Optional(Type.String({ pattern: '^\\[(.*)(,.*)*\\]$', examples: [null] })),
                not_in: Type.Optional(
                  Type.String({ pattern: '^\\[(.*)(,.*)*\\]$', examples: [null] }),
                ),
              },
              { examples: ['Acme'], deprecated: false },
            ),
          ),
          item_type: Type.Optional(
            Type.Object(
              {
                is: Type.Optional(
                  Type.Union(
                    [Type.Literal('plan'), Type.Literal('addon'), Type.Literal('charge')],
                    {
                      description:
                        '* `plan` - An essential component of a subscription. Every subscription has exactly one plan. It has a recurring charge and its period defines the billing period of the subscription.\n* `addon` - A recurring component that can be added to a subscription in addition to its plan.\n* `charge` - A non-recurring component that can be added to a subscription in addition to its plan. An charge can also be applied to a customer [directly](./invoices?prod_cat_ver=2#create_invoice_for_a_charge-item) without being applied to a subscription.\n',
                      examples: [null],
                    },
                  ),
                ),
                is_not: Type.Optional(
                  Type.Union(
                    [Type.Literal('plan'), Type.Literal('addon'), Type.Literal('charge')],
                    {
                      description:
                        '* `plan` - An essential component of a subscription. Every subscription has exactly one plan. It has a recurring charge and its period defines the billing period of the subscription.\n* `addon` - A recurring component that can be added to a subscription in addition to its plan.\n* `charge` - A non-recurring component that can be added to a subscription in addition to its plan. An charge can also be applied to a customer [directly](./invoices?prod_cat_ver=2#create_invoice_for_a_charge-item) without being applied to a subscription.\n',
                      examples: [null],
                    },
                  ),
                ),
                in: Type.Optional(
                  Type.Union(
                    [Type.Literal('plan'), Type.Literal('addon'), Type.Literal('charge')],
                    {
                      description:
                        '* `plan` - An essential component of a subscription. Every subscription has exactly one plan. It has a recurring charge and its period defines the billing period of the subscription.\n* `addon` - A recurring component that can be added to a subscription in addition to its plan.\n* `charge` - A non-recurring component that can be added to a subscription in addition to its plan. An charge can also be applied to a customer [directly](./invoices?prod_cat_ver=2#create_invoice_for_a_charge-item) without being applied to a subscription.\n',
                      examples: [null],
                    },
                  ),
                ),
                not_in: Type.Optional(
                  Type.Union(
                    [Type.Literal('plan'), Type.Literal('addon'), Type.Literal('charge')],
                    {
                      description:
                        '* `plan` - An essential component of a subscription. Every subscription has exactly one plan. It has a recurring charge and its period defines the billing period of the subscription.\n* `addon` - A recurring component that can be added to a subscription in addition to its plan.\n* `charge` - A non-recurring component that can be added to a subscription in addition to its plan. An charge can also be applied to a customer [directly](./invoices?prod_cat_ver=2#create_invoice_for_a_charge-item) without being applied to a subscription.\n',
                      examples: [null],
                    },
                  ),
                ),
              },
              { examples: ['plan'], deprecated: false },
            ),
          ),
          currency_code: Type.Optional(
            Type.Object(
              {
                is: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
                is_not: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
                starts_with: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
                in: Type.Optional(Type.String({ pattern: '^\\[(.*)(,.*)*\\]$', examples: [null] })),
                not_in: Type.Optional(
                  Type.String({ pattern: '^\\[(.*)(,.*)*\\]$', examples: [null] }),
                ),
              },
              { examples: ['USD'], deprecated: false },
            ),
          ),
          price_variant_id: Type.Optional(
            Type.Object(
              {
                is: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
                is_not: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
                starts_with: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
                in: Type.Optional(Type.String({ pattern: '^\\[(.*)(,.*)*\\]$', examples: [null] })),
                not_in: Type.Optional(
                  Type.String({ pattern: '^\\[(.*)(,.*)*\\]$', examples: [null] }),
                ),
              },
              { examples: ['tamilNadu-India'], deprecated: false },
            ),
          ),
          trial_period: Type.Optional(
            Type.Object(
              {
                is: Type.Optional(Type.String({ pattern: '^-?\\d+$', examples: [null] })),
                is_not: Type.Optional(Type.String({ pattern: '^-?\\d+$', examples: [null] })),
                lt: Type.Optional(Type.String({ pattern: '^-?\\d+$', examples: [null] })),
                lte: Type.Optional(Type.String({ pattern: '^-?\\d+$', examples: [null] })),
                gt: Type.Optional(Type.String({ pattern: '^-?\\d+$', examples: [null] })),
                gte: Type.Optional(Type.String({ pattern: '^-?\\d+$', examples: [null] })),
                between: Type.Optional(
                  Type.String({ pattern: '^\\[-?\\d+,-?\\d+\\]$', examples: [null] }),
                ),
              },
              { examples: ['14'], deprecated: false },
            ),
          ),
          trial_period_unit: Type.Optional(
            Type.Object(
              {
                is: Type.Optional(
                  Type.Union([Type.Literal('day'), Type.Literal('month')], {
                    description:
                      '* `day` - A period of 24 hours.\n* `month` - A period of 1 calendar month.',
                    examples: [null],
                  }),
                ),
                is_not: Type.Optional(
                  Type.Union([Type.Literal('day'), Type.Literal('month')], {
                    description:
                      '* `day` - A period of 24 hours.\n* `month` - A period of 1 calendar month.',
                    examples: [null],
                  }),
                ),
                in: Type.Optional(
                  Type.Union([Type.Literal('day'), Type.Literal('month')], {
                    description:
                      '* `day` - A period of 24 hours.\n* `month` - A period of 1 calendar month.',
                    examples: [null],
                  }),
                ),
                not_in: Type.Optional(
                  Type.Union([Type.Literal('day'), Type.Literal('month')], {
                    description:
                      '* `day` - A period of 24 hours.\n* `month` - A period of 1 calendar month.',
                    examples: [null],
                  }),
                ),
              },
              { examples: ['day'], deprecated: false },
            ),
          ),
          status: Type.Optional(
            Type.Object(
              {
                is: Type.Optional(
                  Type.Union(
                    [Type.Literal('active'), Type.Literal('archived'), Type.Literal('deleted')],
                    {
                      description:
                        '* `active` - The item price can be used in subscriptions.\n* `archived` - The item price is no longer active and cannot be used in new subscriptions or added to existing ones. Existing subscriptions that already have this item price will continue to renew with the item price.\n* `deleted` - Indicates that the item price has been deleted. The `id` and `name` can be reused.\n',
                      examples: [null],
                    },
                  ),
                ),
                is_not: Type.Optional(
                  Type.Union(
                    [Type.Literal('active'), Type.Literal('archived'), Type.Literal('deleted')],
                    {
                      description:
                        '* `active` - The item price can be used in subscriptions.\n* `archived` - The item price is no longer active and cannot be used in new subscriptions or added to existing ones. Existing subscriptions that already have this item price will continue to renew with the item price.\n* `deleted` - Indicates that the item price has been deleted. The `id` and `name` can be reused.\n',
                      examples: [null],
                    },
                  ),
                ),
                in: Type.Optional(
                  Type.Union(
                    [Type.Literal('active'), Type.Literal('archived'), Type.Literal('deleted')],
                    {
                      description:
                        '* `active` - The item price can be used in subscriptions.\n* `archived` - The item price is no longer active and cannot be used in new subscriptions or added to existing ones. Existing subscriptions that already have this item price will continue to renew with the item price.\n* `deleted` - Indicates that the item price has been deleted. The `id` and `name` can be reused.\n',
                      examples: [null],
                    },
                  ),
                ),
                not_in: Type.Optional(
                  Type.Union(
                    [Type.Literal('active'), Type.Literal('archived'), Type.Literal('deleted')],
                    {
                      description:
                        '* `active` - The item price can be used in subscriptions.\n* `archived` - The item price is no longer active and cannot be used in new subscriptions or added to existing ones. Existing subscriptions that already have this item price will continue to renew with the item price.\n* `deleted` - Indicates that the item price has been deleted. The `id` and `name` can be reused.\n',
                      examples: [null],
                    },
                  ),
                ),
              },
              { examples: ['active'], deprecated: false },
            ),
          ),
          updated_at: Type.Optional(
            Type.Object(
              {
                after: Type.Optional(Type.String({ pattern: '^\\d{10}$', examples: [null] })),
                before: Type.Optional(Type.String({ pattern: '^\\d{10}$', examples: [null] })),
                on: Type.Optional(Type.String({ pattern: '^\\d{10}$', examples: [null] })),
                between: Type.Optional(
                  Type.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', examples: [null] }),
                ),
              },
              { examples: ['1243545465'], deprecated: false },
            ),
          ),
          business_entity_id: Type.Optional(
            Type.Object(
              {
                is: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
                is_present: Type.Optional(
                  Type.Union([Type.Literal('true'), Type.Literal('false')], { examples: [null] }),
                ),
              },
              { examples: ['business_entity_id'], deprecated: false },
            ),
          ),
          include_site_level_resources: Type.Optional(
            Type.Object(
              {
                is: Type.Optional(
                  Type.Union([Type.Literal('true'), Type.Literal('false')], { examples: [null] }),
                ),
              },
              { examples: [null], deprecated: false },
            ),
          ),
          period_unit: Type.Optional(
            Type.Object(
              {
                is: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('day'),
                      Type.Literal('week'),
                      Type.Literal('month'),
                      Type.Literal('year'),
                    ],
                    {
                      description:
                        '* `day` - A period of 24 hours.\n* `week` - A period of 7 days.\n* `month` - A period of 1 calendar month.\n* `year` - A period of 1 calendar year.',
                      examples: [null],
                    },
                  ),
                ),
                is_not: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('day'),
                      Type.Literal('week'),
                      Type.Literal('month'),
                      Type.Literal('year'),
                    ],
                    {
                      description:
                        '* `day` - A period of 24 hours.\n* `week` - A period of 7 days.\n* `month` - A period of 1 calendar month.\n* `year` - A period of 1 calendar year.',
                      examples: [null],
                    },
                  ),
                ),
                in: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('day'),
                      Type.Literal('week'),
                      Type.Literal('month'),
                      Type.Literal('year'),
                    ],
                    {
                      description:
                        '* `day` - A period of 24 hours.\n* `week` - A period of 7 days.\n* `month` - A period of 1 calendar month.\n* `year` - A period of 1 calendar year.',
                      examples: [null],
                    },
                  ),
                ),
                not_in: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('day'),
                      Type.Literal('week'),
                      Type.Literal('month'),
                      Type.Literal('year'),
                    ],
                    {
                      description:
                        '* `day` - A period of 24 hours.\n* `week` - A period of 7 days.\n* `month` - A period of 1 calendar month.\n* `year` - A period of 1 calendar year.',
                      examples: [null],
                    },
                  ),
                ),
              },
              { examples: ['month'], deprecated: false },
            ),
          ),
          period: Type.Optional(
            Type.Object(
              {
                is: Type.Optional(Type.String({ pattern: '^-?\\d+$', examples: [null] })),
                is_not: Type.Optional(Type.String({ pattern: '^-?\\d+$', examples: [null] })),
                lt: Type.Optional(Type.String({ pattern: '^-?\\d+$', examples: [null] })),
                lte: Type.Optional(Type.String({ pattern: '^-?\\d+$', examples: [null] })),
                gt: Type.Optional(Type.String({ pattern: '^-?\\d+$', examples: [null] })),
                gte: Type.Optional(Type.String({ pattern: '^-?\\d+$', examples: [null] })),
                between: Type.Optional(
                  Type.String({ pattern: '^\\[-?\\d+,-?\\d+\\]$', examples: [null] }),
                ),
              },
              { examples: ['3'], deprecated: false },
            ),
          ),
          channel: Type.Optional(
            Type.Object(
              {
                is: Type.Optional(
                  Type.Union(
                    [Type.Literal('web'), Type.Literal('app_store'), Type.Literal('play_store')],
                    {
                      description:
                        '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                      examples: [null],
                    },
                  ),
                ),
                is_not: Type.Optional(
                  Type.Union(
                    [Type.Literal('web'), Type.Literal('app_store'), Type.Literal('play_store')],
                    {
                      description:
                        '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                      examples: [null],
                    },
                  ),
                ),
                in: Type.Optional(
                  Type.Union(
                    [Type.Literal('web'), Type.Literal('app_store'), Type.Literal('play_store')],
                    {
                      description:
                        '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                      examples: [null],
                    },
                  ),
                ),
                not_in: Type.Optional(
                  Type.Union(
                    [Type.Literal('web'), Type.Literal('app_store'), Type.Literal('play_store')],
                    {
                      description:
                        '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                      examples: [null],
                    },
                  ),
                ),
              },
              { examples: ['APP STORE'], deprecated: false },
            ),
          ),
          sort_by: Type.Optional(
            Type.Object(
              {
                asc: Type.Optional(
                  Type.Union(
                    [Type.Literal('name'), Type.Literal('id'), Type.Literal('updated_at')],
                    { examples: [null] },
                  ),
                ),
                desc: Type.Optional(
                  Type.Union(
                    [Type.Literal('name'), Type.Literal('id'), Type.Literal('updated_at')],
                    { examples: [null] },
                  ),
                ),
              },
              { examples: [null] },
            ),
          ),
        }),
      ),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/item_prices',
    describeRoute({
      tags: ['item_prices'],
      summary: 'Create an item price',
      description:
        'This API creates an item price (a price point) for an [item](/docs/api/items).\n',
      operationId: 'create_an_item_price',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ item_price: ItemPriceSchema }, { examples: [null] }),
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
            id: Type.String({
              maxLength: 100,
              description: 'The identifier for the item price. It is unique and immutable.\n',
              examples: [null],
              deprecated: false,
            }),
            name: Type.String({
              maxLength: 100,
              description:
                'A unique display name for the item price in the Chargebee UI. If `external_name`\nis not provided, this is also used in customer-facing pages and documents such as [invoices](/docs/api/invoices)\nand [hosted pages](/docs/api/hosted_pages)\n.\n',
              examples: [null],
              deprecated: false,
            }),
            description: Type.Optional(
              Type.String({
                maxLength: 2000,
                description: 'Description of the item price.\n',
                examples: [null],
                deprecated: false,
              }),
            ),
            item_id: Type.String({
              maxLength: 100,
              description: 'The id of the item that the item price belongs to.\n',
              examples: [null],
              deprecated: false,
            }),
            invoice_notes: Type.Optional(
              Type.String({
                maxLength: 2000,
                description:
                  'A customer-facing note added to all invoices associated with this API resource. This note becomes one among [all the notes](/docs/api/invoices/invoice-object#notes)\ndisplayed on the invoice PDF.\n',
                examples: [null],
                deprecated: false,
              }),
            ),
            proration_type: Type.Optional(
              Type.Union(
                [
                  Type.Literal('site_default'),
                  Type.Literal('partial_term'),
                  Type.Literal('full_term'),
                ],
                {
                  description:
                    "Specifies how to manage charges or credits for the addon item price during a [subscription update](/docs/api/subscriptions/update-subscription-for-items)\nor [estimating](/docs/api/estimates/estimate-for-updating-a-subscription)\na subscription update.\n\n* full_term - Charge the full price of the addon item price or give the full credit. Don't apply any proration.\n* site_default -\n  Use the [site-wide proration setting](https://www.chargebee.com/docs/2.0/proration.html#proration-for-subscription-change)\n  .\n* partial_term - Prorate the charges or credits for the rest of the current term.\n",
                  examples: [null],
                  deprecated: false,
                },
              ),
            ),
            external_name: Type.Optional(
              Type.String({
                maxLength: 100,
                description:
                  'The name of the item price used in customer-facing pages and documents. These include [invoices](/docs/api/invoices)\nand [hosted pages](/docs/api/hosted_pages).\nIf not provided, then `name`\nis used.\n',
                examples: [null],
                deprecated: false,
              }),
            ),
            currency_code: Type.Optional(
              Type.String({
                maxLength: 3,
                description:
                  'The currency code ([ISO 4217 format](https://www.chargebee.com/docs/supported-currencies.html)\n) for the item price. Is required when multiple currencies have been enabled.\n',
                examples: [null],
                deprecated: false,
              }),
            ),
            price_variant_id: Type.Optional(
              Type.String({
                maxLength: 100,
                description:
                  'An immutable unique identifier of a [price variant](/docs/api/price_variants).\n',
                examples: [null],
                deprecated: false,
              }),
            ),
            is_taxable: Type.Optional(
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
            free_quantity: Type.Optional(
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
            free_quantity_in_decimal: Type.Optional(
              Type.String({
                maxLength: 33,
                description:
                  'The quantity of the item that is available free-of-charge, represented in decimal. When a subscription is created for this plan or when the plan of a subscription is changed to this one, only the quantity above this number is charged for. Applicable for quantity-based plans and only when [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
                examples: [null],
                deprecated: false,
              }),
            ),
            metadata: Type.Optional(
              Type.Any({
                description:
                  "A collection of key-value pairs that provides extra information about the item price.  \n**Note:**\nThere's a character limit of 65,535.\n\n[Learn more](/docs/api/advanced-features#metadata)\n.\n",
                examples: [null],
                deprecated: false,
              }),
            ),
            show_description_in_invoices: Type.Optional(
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
            show_description_in_quotes: Type.Optional(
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
            usage_accumulation_reset_frequency: Type.Optional(
              Type.Union([Type.Literal('never'), Type.Literal('subscription_billing_frequency')], {
                description:
                  "Specifies the frequency at which the usage counter needs to be reset.  \n**Prerequisites**\n\n* Usage accumulation across the contract period must be enabled for the site before providing `usage_accumulation_reset_frequency`.  \n**Constraints**\n\n* Applicable only to metered item prices that use the `tiered` pricing model.  \n**Note:**\nChanges to the `usage_accumulation_reset_frequency` parameter are not allowed when the item price is already linked to a subscription.\n\n* never - Accumulates usage without ever resetting it.\n* subscription_billing_frequency - Accumulates usage until the subscription's billing frequency ends.\n",
                examples: [null],
                deprecated: false,
              }),
            ),
            business_entity_id: Type.Optional(
              Type.String({
                maxLength: 50,
                description:
                  'The unique ID of the [business entity](/docs/api/business_entities)\nfor this `item_price`.\nThis is applicable only when multiple business entities have been created for the site. When provided, the operation will read or write data associated with the specified business entity. If not provided, the resource will be created at the site level, and the `business_entity_id`\nwill not be included in the API response.  \n**Note**\nAn alternative way of passing this parameter is by means of a [custom HTTP header](/docs/api/advanced-features#mbe-header-main).\n',
                examples: [null],
                deprecated: false,
              }),
            ),
            pricing_model: Type.Optional(
              Type.Union(
                [
                  Type.Literal('flat_fee'),
                  Type.Literal('per_unit'),
                  Type.Literal('tiered'),
                  Type.Literal('volume'),
                  Type.Literal('stairstep'),
                ],
                {
                  description:
                    'The [pricing scheme](https://www.chargebee.com/docs/2.0/plans.html#pricing-models) for this item price. If subscriptions, invoices or [differential prices](/docs/api/differential_prices) exist for this item price, `pricing_model` cannot be changed.\n\n* tiered - There are quantity tiers for which per unit prices are set. Quantities are purchased from successive tiers.\n* per_unit - A fixed price per unit quantity.\n* flat_fee - A fixed price that is not quantity-based.\n* volume - The per unit price is based on the tier that the total quantity falls in.\n* stairstep - A quantity-based pricing scheme. The item is charged a fixed price based on the tier that the total quantity falls in.\n',
                  examples: [null],
                  deprecated: false,
                  default: 'flat_fee',
                },
              ),
            ),
            price: Type.Optional(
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
            price_in_decimal: Type.Optional(
              Type.String({
                maxLength: 39,
                description:
                  'The price of the item when the pricing_model is `flat_fee`.\nWhen the pricing model is `per_unit`\n, it is the price per unit quantity of the item. Not applicable for the other pricing models. The value is in decimal and in major units of the currency. Also, this is only applicable when [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
                examples: [null],
                deprecated: false,
              }),
            ),
            period_unit: Type.Optional(
              Type.Union(
                [
                  Type.Literal('day'),
                  Type.Literal('week'),
                  Type.Literal('month'),
                  Type.Literal('year'),
                ],
                {
                  description:
                    'The unit of time for `period`.\nIf subscriptions or invoices exist for this item price, `period_unit`\ncannot be changed. The `period_unit`\nis mandatory when the item `type`\nis `plan`\nor `addon`\n.  \n**Important:**\nThe `period` + `period_unit` pair must match a *configured billing frequency* on your site. The API does not create new frequencies. To use a new frequency (for example, 3 months or 2 weeks), add it in the site settings first. Requests with non-configured combinations fail validation.\n\n* Monthly: `period=1`, `period_unit=month` (available by default)\n* Quarterly: `period=3`, `period_unit=month` (*enable 3-month frequency in settings*)\n* Weekly: `period=1`, `period_unit=week` (available by default) See [how billing periods apply](https://www.chargebee.com/docs/billing/2.0/subscriptions/addons-billingcycle) .\n\n* month - A period of 1 calendar month.\n* week - A period of 7 days.\n* year - A period of 1 calendar year.\n* day - A period of 24 hours.\n',
                  examples: [null],
                  deprecated: false,
                },
              ),
            ),
            period: Type.Optional(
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
            ),
            trial_period_unit: Type.Optional(
              Type.Union([Type.Literal('day'), Type.Literal('month')], {
                description:
                  'The unit of time for `trial_period`\n.\n\n* month - A period of 1 calendar month.\n* day - A period of 24 hours.\n',
                examples: [null],
                deprecated: false,
              }),
            ),
            trial_period: Type.Optional(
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
            shipping_period: Type.Optional(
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
            ),
            shipping_period_unit: Type.Optional(
              Type.Union(
                [
                  Type.Literal('day'),
                  Type.Literal('week'),
                  Type.Literal('month'),
                  Type.Literal('year'),
                ],
                {
                  description:
                    'Defines the shipping frequency in association with shipping period.\n\n* day - A period of 24 hours.\n* week - A period of 7 days.\n* year - A period of 1 calendar year.\n* month - A period of 1 calendar month.\n',
                  examples: [null],
                  deprecated: false,
                },
              ),
            ),
            billing_cycles: Type.Optional(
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
            ),
            trial_end_action: Type.Optional(
              Type.Union(
                [
                  Type.Literal('site_default'),
                  Type.Literal('activate_subscription'),
                  Type.Literal('cancel_subscription'),
                ],
                {
                  description:
                    'Applicable only when [End-of-trial Action](https://www.chargebee.com/docs/2.0/trial_periods_hidden.html#how-to-define-the-end-of-trial-actions-for-subscriptions)\nhas been enabled for the site. Specifies the operation to be carried out for the subscription once the trial ends. Whenever the `item.type`\nis `plan`\nand a trial period is defined for this item price, this attribute (parameter) is returned (required). This can be overridden at the [subscription-level](/docs/api/subscriptions/subscription-object#trial_end_action)\n.\n\n* cancel_subscription - The subscription cancels.\n* activate_subscription - The subscription activates and charges are raised for non-metered items.\n* site_default -\n  The action [configured for the site](https://www.chargebee.com/docs/2.0/trial_periods_hidden.html#how-to-define-the-end-of-trial-actions-for-subscriptions)\n  at the time when the trial ends, takes effect.\n',
                  examples: [null],
                  deprecated: false,
                },
              ),
            ),
            tax_detail: Type.Optional(
              Type.Object(
                {
                  tax_profile_id: Type.Optional(
                    Type.String({
                      maxLength: 50,
                      description: 'The tax profile of the item price.\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  avalara_tax_code: Type.Optional(
                    Type.String({
                      maxLength: 50,
                      description:
                        'The [Avalara tax codes](https://taxcode.avatax.avalara.com)\nfor the item price. Applicable only if you use [AvaTax for Sales integration](https://www.chargebee.com/docs/2.0/avatax-for-sales.html)\n.\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  hsn_code: Type.Optional(
                    Type.String({
                      maxLength: 50,
                      description:
                        "The [HSN code](https://cbic-gst.gov.in/gst-goods-services-rates.html)\nto which the item is mapped for calculating the customer's tax in India. Applicable only when both of the following conditions are true:\n\n* [**India**](https://www.chargebee.com/docs/indian-gst.html#configuring-indian-gst) has been enabled as a **Tax Region**. (An error is returned when this condition is not true.)\n* The [**AvaTax for Sales** integration](https://www.chargebee.com/docs/avalara.html) has been enabled in Chargebee.\n",
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  avalara_sale_type: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('wholesale'),
                        Type.Literal('retail'),
                        Type.Literal('consumed'),
                        Type.Literal('vendor_use'),
                      ],
                      {
                        description:
                          'Indicates the [Avalara sale type](https://developer.avalara.com/communications/dev-guide_rest_v2/customizing-transactions/sample-transactions/transaction-information/#lineitem)\nfor the item price. Applicable only if you use the [AvaTax for Communications integration](https://www.chargebee.com/docs/2.0/avatax-for-communication.html)\n.\n\n* vendor_use - Transaction is for an item that is subject to vendor use tax\n* consumed - Transaction is for an item that is consumed directly\n* wholesale - Transaction is a sale to another company that will resell your product or service to another consumer\n* retail - Transaction is a sale to an end user\n',
                        examples: [null],
                        deprecated: false,
                      },
                    ),
                  ),
                  avalara_transaction_type: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  avalara_service_type: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  taxjar_product_code: Type.Optional(
                    Type.String({
                      maxLength: 50,
                      description:
                        'The [TaxJar product code](https://developers.taxjar.com/api/reference/#get-list-tax-categories)\nfor the item price. Applicable only if you use [TaxJar integration](https://www.chargebee.com/docs/2.0/taxjar.html)\n.\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                },
                { description: 'Parameters for tax_detail\n', examples: [null], deprecated: false },
              ),
            ),
            accounting_detail: Type.Optional(
              Type.Object(
                {
                  sku: Type.Optional(
                    Type.String({
                      maxLength: 100,
                      description:
                        'This maps to the sku or product name in the accounting integration.\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  accounting_code: Type.Optional(
                    Type.String({
                      maxLength: 100,
                      description:
                        'The identifier of the chart of accounts under which the item price falls in the accounting system.\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  accounting_category1: Type.Optional(
                    Type.String({
                      maxLength: 100,
                      description:
                        "Used exclusively with the following [accounting integrations](https://www.chargebee.com/docs/2.0/finance-integration-index.html )\n\n* [**Xero:**](https://www.chargebee.com/docs/2.0/xero.html ) If you've categorized your products in Xero, provide the category name and option. Use the format: `:` . For example:`Location: Singapore.`\n* [**QuickBooks:**](https://www.chargebee.com/docs/2.0/quickbooks.html ) If you've categorized your product sales in QuickBooks according to Classes, provide the class name here. Use the following format: `::...`\n* [**NetSuite:**](https://www.chargebee.com/docs/2.0/netsuite.html ) If you've categorized your products in NetSuite under Classes, provide the class name here. Use the following format: `: : ....` For example: `Services: Plan.`\n* [**Intacct:**](https://www.chargebee.com/docs/2.0/intacct.html ) If you've classified your products in Intacct under Locations, provide the name of the Location here.\n",
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  accounting_category2: Type.Optional(
                    Type.String({
                      maxLength: 100,
                      description:
                        "Used exclusively with the following [accounting integrations](https://www.chargebee.com/docs/2.0/finance-integration-index.html )\n\n* [**Xero:**](https://www.chargebee.com/docs/2.0/xero.html ) If you've categorized your products in Xero, then provide the second category name and option here. Use the format: `: ....` For example, `Region: South`\n* [**QuickBooks:**](https://www.chargebee.com/docs/2.0/quickbooks.html ) If you've categorized your product sales in QuickBooks according to Location, provide the Location name here. Use the following format: `::....` For example: `Location: North America: Canada`\n* [**NetSuite:**](https://www.chargebee.com/docs/2.0/netsuite.html ) If you've categorized your products in NetSuite under Locations, provide the location name here. Use the following format `: : ....` For example: `NA:US:CA`\n* [**Intacct:**](https://www.chargebee.com/docs/2.0/intacct.html ) If you've classified your products in Intacct under Dimensions, provide the value of the Dimension here.\n",
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  accounting_category3: Type.Optional(
                    Type.String({
                      maxLength: 100,
                      description:
                        "Used exclusively with the following [accounting integrations](https://www.chargebee.com/docs/2.0/finance-integration-index.html )\n\n* [**NetSuite:**](https://www.chargebee.com/docs/2.0/netsuite.html ) If you've categorized your products in NetSuite under Departments, pass the department name here. Use the following format: `: : ....` For example: `Production: Assembly.`\n* [**Intacct:**](https://www.chargebee.com/docs/2.0/intacct.html ) If you've classified your products in Intacct under multiple Dimensions, provide the value of the second Dimension here.\n",
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  accounting_category4: Type.Optional(
                    Type.String({
                      maxLength: 100,
                      description:
                        'Used exclusively with the following [accounting integrations](https://www.chargebee.com/docs/1.0/finance-integration-index.html )\n\n* [**NetSuite:**](https://www.chargebee.com/docs/2.0/netsuite.html ) Provide the "Revenue Recognition Rule Id" for the product from NetSuite.\n* [**Intacct:**](https://www.chargebee.com/docs/2.0/intacct.html ) If you have configured "Revenue Recognition Templates" for products in Intacct, provide the template ID for the product.\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                },
                {
                  description: 'Parameters for accounting_detail\n',
                  examples: [null],
                  deprecated: false,
                },
              ),
            ),
            tiers: Type.Optional(
              Type.Object(
                {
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
                        description: 'The lower limit of a range of units for the tier\n',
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
                        description: 'The upper limit of a range of units for the tier\n',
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
                          'The per-unit price for the tier when the `pricing_model`\nis `tiered`\nor `volume`\n; the total cost for the item price when the `pricing_model`\nis `stairstep`.\nThe value is in the [minor unit of the currency](/docs/api/getting-started)\n.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  starting_unit_in_decimal: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 33, examples: [null], deprecated: false }),
                      {
                        description:
                          'The decimal representation of the lowest value of quantity in this tier. This is zero for the lowest tier. For all other tiers, it is the same as `ending_unit_in_decimal`\nof the next lower tier. Returned only when the `pricing_model`\nis `tiered`\n, `volume`\nor `stairstep`\nand [multi-decimal pricing](/docs/api/currencies)\nis enabled.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  ending_unit_in_decimal: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 33, examples: [null], deprecated: false }),
                      {
                        description:
                          'The decimal representation of the highest value of quantity in this tier. This attribute is not applicable for the highest tier. For all other tiers, it must be equal to the `starting_unit_in_decimal`\nof the next higher tier. Returned only when the `pricing_model`\nis `tiered`\n, `volume`\nor `stairstep`\nand [multi-decimal pricing](/docs/api/currencies)\nis enabled.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  price_in_decimal: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 39, examples: [null], deprecated: false }),
                      {
                        description:
                          'The decimal representation of the per-unit price for the tier when the `pricing_model`\nis `tiered`\nor `volume`.\nWhen the `pricing_model`\nis `stairstep`\n, it is the decimal representation of the total price for the addon. The value is in major units of the currency. Returned when the plan is quantity-based and [multi-decimal pricing](/docs/api/currencies)\nis enabled.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  pricing_type: Type.Optional(
                    Type.Array(
                      Type.Union(
                        [
                          Type.Literal('per_unit'),
                          Type.Literal('flat_fee'),
                          Type.Literal('package'),
                        ],
                        {
                          description:
                            'Pricing type for the tier.\n\n* flat_fee -\n  Indicates that the tier pricing is a flat fee, applied to the entire tier regardless of the number of units consumed. For the **stairstep**\n  pricing model, `pricing_type`\n  will be set to `flat_fee`\n  by default. For example, if the flat fee for a tier is $100, the customer pays $100 whether they consume 1 unit or the maximum number of units within that tier.\n* per_unit - Indicates that the tier pricing is based on individual units. Customers are charged a fixed price per unit. For example, if the price per unit is $2 and the customer consumes 150 units, they will be charged $300 (150 × $2).\n* package - Indicates that the tier pricing is based on a package of units. Customers are charged for each block or package of units. For example, if the package size is 100 units and the cost per block is $20, consuming 400 units will result in a charge of $80 (4 × $20).\n',
                          examples: [null],
                          deprecated: false,
                        },
                      ),
                      { examples: [null] },
                    ),
                  ),
                  package_size: Type.Optional(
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
                          'Package size for the tier when pricing type is `package`.\nSpecify the number of units that make up one package. For example, if 1000 API hits are grouped into a single package, set the package size to 1000.\n',
                        examples: [null],
                      },
                    ),
                  ),
                },
                { description: 'Parameters for tiers\n', examples: [null], deprecated: false },
              ),
            ),
            tax_providers_fields: Type.Optional(
              Type.Object(
                {
                  provider_name: Type.Array(
                    Type.String({ maxLength: 50, examples: [null], deprecated: false }),
                    {
                      description: 'Name of the tax provider currently supported.\n',
                      examples: [null],
                    },
                  ),
                  field_id: Type.Array(
                    Type.String({ maxLength: 50, examples: [null], deprecated: false }),
                    {
                      description:
                        'Field id of the attribute which tax vendor has provided while getting onboarded with us.\n',
                      examples: [null],
                    },
                  ),
                  field_value: Type.Array(
                    Type.String({ maxLength: 50, examples: [null], deprecated: false }),
                    {
                      description: 'The value of the corresponding tax field.\n',
                      examples: [null],
                    },
                  ),
                },
                {
                  description: 'Parameters for tax_providers_fields\n',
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
    '/item_prices/:item-price-id/differential_prices',
    describeRoute({
      tags: ['item_prices'],
      summary: 'Create a differential price',
      description:
        'Create a differential price for addon item price, addon item price with tiered pricing, or charge item price.\n',
      operationId: 'create_a_differential_price',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    { differential_price: DifferentialPriceSchema },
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
    validator('param', toStandardSchemaV1(Type.Object({ 'item-price-id': Type.String() }))),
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
            parent_item_id: Type.String({
              maxLength: 100,
              description:
                'The id of the plan-item, in relation to which, the differential pricing for the addon or charge is defined. For example, this would be the id of the *Standard*\nor *Enterprise*\nplans-items mentioned in the [examples above](/docs/api/differential_prices)\n.\n',
              examples: [null],
              deprecated: false,
            }),
            price: Type.Optional(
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
            price_in_decimal: Type.Optional(
              Type.String({
                maxLength: 39,
                description:
                  'The price of the item when the pricing_model is `flat_fee`.\nWhen the pricing model is `per_unit`\n, it is the price per unit quantity of the item. Not applicable for the other pricing models. The value is in decimal and in major units of the currency. Also, this is only applicable when [multi-decimal pricing](/docs/api/currencies)\nis enabled.\n',
                examples: [null],
                deprecated: false,
              }),
            ),
            business_entity_id: Type.Optional(
              Type.String({
                maxLength: 50,
                description:
                  'The unique ID of the [business entity](/docs/api/business_entities) for this `differential_price`. This is applicable only when multiple business entities have been created for the site. When provided, the operation will read or write data associated with the specified business entity. If not provided, the resource will be created at the site level, and the business_entity_id will not be included in the API response.\n\n**Note** : An alternative way of passing this parameter is by using a [custom HTTP header](/docs/api/advanced-features) or [query string parameter](/docs/api/advanced-features#mbe-alternative).\n',
                examples: [null],
                deprecated: false,
              }),
            ),
            parent_periods: Type.Optional(
              Type.Object(
                {
                  period_unit: Type.Array(
                    Type.Union(
                      [
                        Type.Literal('day'),
                        Type.Literal('week'),
                        Type.Literal('month'),
                        Type.Literal('year'),
                      ],
                      {
                        description:
                          'The unit of time for `period`\n.\n\n* month - A period of 1 calendar month.\n* day - A period of 24 hours.\n* week - A period of 7 days.\n* year - A period of 1 calendar year.\n',
                        examples: [null],
                        deprecated: false,
                      },
                    ),
                    { examples: [null] },
                  ),
                  period: Type.Optional(
                    Type.Array(
                      Type.Array(Type.Any({ examples: [null] }), {
                        examples: [null],
                        deprecated: false,
                      }),
                      {
                        description:
                          'The billing period of the plan in `period_unit`\ns. For example, a 6 month plan has `period`\nas 6 and `period_unit`\nas `month`.  \n**Note**\nFor a [charge-item price](/docs/api/item_prices),\n\n* When `parent_periods[period_unit]` and `parent_periods[period]` values are **passed** , then the [price](/docs/api/differential_prices/create-a-differential-price#price) is applied to a **specific** billing frequency of the plan-item.\n* When `parent_periods[period_unit]` and `parent_periods[period]` values are **not passed** , then the [price](/docs/api/differential_prices/create-a-differential-price#price) is applied to **all** billing frequencies of the plan-item.\n* When parent_periods\\[period_unit\\] is **passed** (eg. month) and the `parent_periods[period]` value is **not passed** , then the price is applied to all `parent_periods[period_unit]` (eg. monthly) frequencies of the plan-item. Updating or deleting the [price](/docs/api/differential_prices/create-a-differential-price#price) after creation will impact all of its related plan-item frequencies.\n',
                        examples: [null],
                      },
                    ),
                  ),
                },
                {
                  description: 'Parameters for parent_periods\n',
                  examples: [null],
                  deprecated: false,
                },
              ),
            ),
            tiers: Type.Optional(
              Type.Object(
                {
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
                        description: 'The lower limit of a range of units for the tier\n',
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
                        description: 'The upper limit of a range of units for the tier\n',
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
                          'The per-unit price for the tier when the `pricing_model`\nis `tiered`\nor `volume`\n; the total cost for the item price when the `pricing_model`\nis `stairstep`.\nThe value is in the [minor unit of the currency](/docs/api/currencies)\n.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  starting_unit_in_decimal: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 33, examples: [null], deprecated: false }),
                      {
                        description:
                          'The decimal representation of the lowest value of quantity in this tier. This is zero for the lowest tier. For all other tiers, it is the same as `ending_unit_in_decimal`\nof the next lower tier. Returned only when the `pricing_model`\nis `tiered`\n, `volume`\nor `stairstep`\nand [multi-decimal pricing](/docs/api/currencies)\nis enabled.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  ending_unit_in_decimal: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 33, examples: [null], deprecated: false }),
                      {
                        description:
                          'The decimal representation of the highest value of quantity in this tier. This attribute is not applicable for the highest tier. For all other tiers, it must be equal to the `starting_unit_in_decimal`\nof the next higher tier. Returned only when the `pricing_model`\nis `tiered`\n, `volume`\nor `stairstep`\nand [multi-decimal pricing](/docs/api/currencies)\nis enabled.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  price_in_decimal: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 39, examples: [null], deprecated: false }),
                      {
                        description:
                          'The decimal representation of the per-unit price for the tier when the `pricing_model`\nis `tiered`\nor `volume`.\nWhen the `pricing_model`\nis `stairstep`\n, it is the decimal representation of the total price for the addon. The value is in major units of the currency. Returned when the plan is quantity-based and [multi-decimal pricing](/docs/api/currencies)\nis enabled.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  pricing_type: Type.Optional(
                    Type.Array(
                      Type.Union(
                        [
                          Type.Literal('per_unit'),
                          Type.Literal('flat_fee'),
                          Type.Literal('package'),
                        ],
                        {
                          description:
                            'Pricing type for the tier.\n\n* package - Indicates that the tier pricing is based on a package of units. Customers are charged for each block or package of units. For example, if the package size is 100 units and the cost per block is $20 consuming 400 units will result in a charge of $80 (4 × $20).\n* flat_fee -\n  Indicates that the tier pricing is a flat fee, applied to the entire tier regardless of the number of units consumed. For the **stairstep**\n  pricing model, `pricing_type`\n  will be set to `flat_fee`\n  by default. For example, if the flat fee for a tier is $100, the customer pays $100 whether they consume 1 unit or the maximum number of units within that tier.\n* per_unit - Indicates that the tier pricing is based on individual units. Customers are charged a fixed price per unit. For example, if the price per unit is $2 and the customer consumes 150 units, they will be charged $300 (150 × $2).\n',
                          examples: [null],
                          deprecated: false,
                        },
                      ),
                      { examples: [null] },
                    ),
                  ),
                  package_size: Type.Optional(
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
                          'Package size for the tier when pricing type is `package`.\nSpecify the number of units that make up one package. For example, if 1000 API hits are grouped into a single package, set the package size to 1000.\n',
                        examples: [null],
                      },
                    ),
                  ),
                },
                { description: 'Parameters for tiers\n', examples: [null], deprecated: false },
              ),
            ),
          },
          { examples: [null] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
