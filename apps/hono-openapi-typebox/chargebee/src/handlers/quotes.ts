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
  CreditNoteSchema,
  CustomerSchema,
  DownloadSchema,
  InvoiceSchema,
  QuoteSchema,
  QuoteEntitlementSchema,
  QuoteLineGroupSchema,
  QuotedChargeSchema,
  QuotedRampSchema,
  QuotedSubscriptionSchema,
  SubscriptionSchema,
  UnbilledChargeSchema,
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

export const quotesHandler = new Hono()
  .get(
    '/quotes/:quote-id',
    describeRoute({
      tags: ['quotes'],
      summary: 'Retrieve a quote',
      description: "Retrieves the quotes identified by the 'number' specified in the url.\n",
      operationId: 'retrieve_a_quote',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      quote: QuoteSchema,
                      quoted_subscription: Type.Optional(QuotedSubscriptionSchema),
                      quoted_charge: Type.Optional(QuotedChargeSchema),
                      quoted_ramp: Type.Optional(QuotedRampSchema),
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
    validator('param', toStandardSchemaV1(Type.Object({ 'quote-id': Type.String() }))),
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
    '/quotes/:quote-id/update_status',
    describeRoute({
      tags: ['quotes'],
      summary: 'Update quote status',
      description: 'Updates the status of the quote.\n',
      operationId: 'update_quote_status',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      quote: QuoteSchema,
                      quoted_subscription: Type.Optional(QuotedSubscriptionSchema),
                      quoted_charge: Type.Optional(QuotedChargeSchema),
                      quoted_ramp: Type.Optional(QuotedRampSchema),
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
    validator('param', toStandardSchemaV1(Type.Object({ 'quote-id': Type.String() }))),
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
            status: Type.Union(
              [
                Type.Literal('accepted'),
                Type.Literal('declined'),
                Type.Literal('proposed'),
                Type.Literal('voided'),
                Type.Literal('closed'),
              ],
              {
                description:
                  'The status to which the quote should be updated.\n\n* accepted - The customer has accepted the quote.\n* closed -\n  The quote has been marked as closed.  \n  **Note**\n\n  Not applicable when Chargebee CPQ is enabled.\n* declined - The customer declined/rejected the quote.\n* proposed -\n  The quote has been shared with the customer via email or e-signature and is awaiting their response.  \n  **Note**\n\n  Applicable only when Chargebee CPQ is enabled. To request access, contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support).\n* voided -\n  The quote has been invalidated and can no longer be acted upon.  \n  **Note**\n\n  Applicable only when Chargebee CPQ is enabled. To request access, contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support).\n',
                examples: [null],
                deprecated: false,
              },
            ),
            comment: Type.Optional(
              Type.String({
                maxLength: 300,
                description:
                  'An internal [comment](/docs/api/comments)\nto be added for this operation, to the quote. This comment is displayed on the Chargebee UI. It is not displayed on any customer-facing [Hosted Page](/docs/api/hosted_pages)\nor any document such as the [Quote PDF](/docs/api/quotes/retrieve-quote-as-pdf)\n.\n',
                examples: [null],
                deprecated: false,
              }),
            ),
          },
          { examples: [null] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quotes/:quote-id/extend_expiry_date',
    describeRoute({
      tags: ['quotes'],
      summary: 'Extend expiry date',
      description: 'Can be used to extend the expiry date of a quote.\n',
      operationId: 'extend_expiry_date',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      quote: QuoteSchema,
                      quoted_subscription: Type.Optional(QuotedSubscriptionSchema),
                      quoted_charge: Type.Optional(QuotedChargeSchema),
                      quoted_ramp: Type.Optional(QuotedRampSchema),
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
    validator('param', toStandardSchemaV1(Type.Object({ 'quote-id': Type.String() }))),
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
            valid_till: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          },
          { examples: [null] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quotes/:quote-id/edit_update_subscription_quote_for_items',
    describeRoute({
      tags: ['quotes'],
      summary: 'Edit a quote for subscription update',
      description:
        'Edits a quote for updating a subscription.  \n\n### Impacts\n\n**#### Quote and related resources**  \nIf the quote is for a scheduled change, then the following resources are updated:\n\n* When [Ramps](ramps) are disabled, the `quote` and the [`quoted_subscription`](quoted_subscriptions) are updated.\n* When [Ramps](ramps) are enabled with compatibility mode, the `quote`, the [`quoted_ramp`](quoted_ramps), and the [`quoted_subscription`](quoted_subscriptions) are updated.\n\nFor more details, see [Ramps API compatibility mode](subscriptions#ramps-compat-mode).\n',
      operationId: 'edit_update_subscription_quote_for_items',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      quote: QuoteSchema,
                      quoted_subscription: Type.Optional(QuotedSubscriptionSchema),
                      quoted_ramp: Type.Optional(QuotedRampSchema),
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
    validator('param', toStandardSchemaV1(Type.Object({ 'quote-id': Type.String() }))),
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
            notes: Type.Optional(
              Type.String({
                maxLength: 10000,
                description:
                  'Notes specific to this quote that you want customers to see on the quote PDF.\n',
                examples: [null],
                deprecated: false,
              }),
            ),
            expires_at: Type.Optional(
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
            mandatory_items_to_remove: Type.Optional(
              Type.Array(Type.String({ maxLength: 100, examples: [null], deprecated: false }), {
                description:
                  'Item ids of [mandatorily attached addons](/docs/api/attached_items)\nthat are to be removed from the subscription.\n',
                examples: [null],
                deprecated: false,
              }),
            ),
            replace_items_list: Type.Optional(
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
            billing_cycles: Type.Optional(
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
            terms_to_charge: Type.Optional(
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
            reactivate_from: Type.Optional(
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
            billing_alignment_mode: Type.Optional(
              Type.Union([Type.Literal('immediate'), Type.Literal('delayed')], {
                description:
                  'Override the [billing alignment mode](https://www.chargebee.com/docs/calendar-billing.html#alignment-of-billing-date)\nchosen for the site for calendar billing. Only applicable when using calendar billing.\n\n* immediate - Subscription period will be aligned with the configured billing date immediately, with credits or charges raised accordingly..\n* delayed - Subscription period will be aligned with the configured billing date at the next renewal.\n',
                examples: [null],
                deprecated: false,
              }),
            ),
            coupon_ids: Type.Optional(
              Type.Array(Type.String({ maxLength: 100, examples: [null], deprecated: false }), {
                description:
                  'The list of [IDs](/docs/api/coupons/coupon-object#id) of the coupons to be applied. [Coupon codes](/docs/api/coupon_codes) are also supported.  \n**Note**\n\nNot applicable when Chargebee CPQ is enabled. Use `coupons[]` array instead.\n',
                examples: [null],
                deprecated: false,
              }),
            ),
            replace_coupon_list: Type.Optional(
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
            change_option: Type.Optional(
              Type.Union([Type.Literal('immediately'), Type.Literal('specific_date')], {
                description:
                  'When the quote is converted, this attribute determines the date/time as of when the subscription change is to be carried out.\n\n* specific_date -\n  The change is carried out as of the date specified under `changes_scheduled_at`\n  .\n* immediately - The change is carried out immediately.\n',
                examples: [null],
                deprecated: false,
              }),
            ),
            changes_scheduled_at: Type.Optional(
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
            force_term_reset: Type.Optional(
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
            reactivate: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            net_term_days: Type.Optional(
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
            subscription: Type.Optional(
              Type.Object(
                {
                  start_date: Type.Optional(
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
                  trial_end: Type.Optional(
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
                  auto_collection: Type.Optional(
                    Type.Union([Type.Literal('on'), Type.Literal('off')], {
                      description:
                        "Defines whether payments need to be collected automatically for this subscription. Overrides customer's auto-collection property.\n\n* off - Automatic collection of charges will not be made for this subscription. Use this for offline payments.\n* on - Whenever an invoice is created for this subscription, an automatic charge will be attempted on the payment method available.\n",
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  offline_payment_method: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('no_preference'),
                        Type.Literal('cash'),
                        Type.Literal('check'),
                        Type.Literal('bank_transfer'),
                        Type.Literal('ach_credit'),
                        Type.Literal('sepa_credit'),
                        Type.Literal('boleto'),
                        Type.Literal('us_automated_bank_transfer'),
                        Type.Literal('eu_automated_bank_transfer'),
                        Type.Literal('uk_automated_bank_transfer'),
                        Type.Literal('jp_automated_bank_transfer'),
                        Type.Literal('mx_automated_bank_transfer'),
                        Type.Literal('custom'),
                      ],
                      {
                        description:
                          'The preferred offline payment method for the subscription.\n\n* uk_automated_bank_transfer - UK Automated Bank Transfer\n* jp_automated_bank_transfer - JP Automated Bank Transfer\n* bank_transfer - Bank Transfer\n* us_automated_bank_transfer - US Automated Bank Transfer\n* boleto - Boleto\n* no_preference - No Preference\n* sepa_credit - SEPA Credit\n* mx_automated_bank_transfer - MX Automated Bank Transfer\n* ach_credit - ACH Credit\n* custom - Custom\n* eu_automated_bank_transfer - EU Automated Bank Transfer\n* cash - Cash\n* check - Check\n',
                        examples: [null],
                        deprecated: false,
                      },
                    ),
                  ),
                  contract_term_billing_cycle_on_renewal: Type.Optional(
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
                  ),
                },
                {
                  description: 'Parameters for subscription\n',
                  examples: [null],
                  deprecated: false,
                },
              ),
            ),
            billing_address: Type.Optional(
              Type.Object(
                {
                  first_name: Type.Optional(
                    Type.String({
                      maxLength: 150,
                      description:
                        'The first name of the billing contact.  \n**Note**\nThe parameter `billing_address` and all its sub-parameters apply only when Chargebee CPQ is enabled. To request access, contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support).\n',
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
                        'The [ISO 3166-2 state/province code](https://www.iso.org/obp/ui/#search/code)\nwithout the country prefix. Currently supported for USA, Canada, India and UAE. For instance, for Arizona (USA), set `state_code`\nas `AZ`\n(not `US-AZ`\n). For Tamil Nadu (India), set as `TN`\n(not `IN-TN`\n). For British Columbia (Canada), set as `BC`\n(not `CA-BC`\n). For Dubai (UAE), set as `DU`\n(not `AE-DU`\n).\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  state: Type.Optional(
                    Type.String({
                      maxLength: 50,
                      description:
                        'The state/province name. Is set by Chargebee automatically for US, Canada, India and UAE, if `state_code`\nis provided.\n',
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
                        'The [ISO 3166-2 state/province code](https://www.iso.org/obp/ui/#search/code)\nwithout the country prefix. Currently supported for USA, Canada, India and UAE. For instance, for Arizona (USA), set `state_code`\nas `AZ`\n(not `US-AZ`\n). For Tamil Nadu (India), set as `TN`\n(not `IN-TN`\n). For British Columbia (Canada), set as `BC`\n(not `CA-BC`\n). For Dubai (UAE), set as `DU`\n(not `AE-DU`\n).\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  state: Type.Optional(
                    Type.String({
                      maxLength: 50,
                      description:
                        'The state/province name. Is set by Chargebee automatically for US, Canada, India and UAE, if `state_code`\nis provided.\n',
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
                },
                { description: 'Parameters for customer\n', examples: [null], deprecated: false },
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
                          'Action to be taken when the contract term completes.\n\n* evergreen - Contract term completes and the subscription renews.\n* renew -\n  * Contract term completes and a new contract term is started for the number of billing cycles specified in [`contract_billing_cycle_on_renewal`](/docs/api/v2/pcv-1/subscriptions/create-subscription-for-customer#contract_term_billing_cycle_on_renewal).\n  * The `action_at_term_end` for the new contract term is set to `renew`.\n* renew_once -\n  Used when you want to renew the contract term just once. Does the following: - Contract term completes and a new contract term is started for the number of billing cycles specified in [`contract_billing_cycle_on_renewal`](/docs/api/v2/pcv-1/subscriptions/create-subscription-for-customer#contract_term_billing_cycle_on_renewal).\n\n  * The `action_at_term_end` for the new contract term is set to `cancel`.\n* cancel - Contract term completes and subscription is canceled.\n',
                        examples: [null],
                        deprecated: false,
                        default: 'renew',
                      },
                    ),
                  ),
                  cancellation_cutoff_period: Type.Optional(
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
                },
                {
                  description: 'Parameters for contract_term\n',
                  examples: [null],
                  deprecated: false,
                },
              ),
            ),
            subscription_items: Type.Optional(
              Type.Object(
                {
                  item_price_id: Type.Array(
                    Type.String({ maxLength: 100, examples: [null], deprecated: false }),
                    { description: 'The unique identifier of the item price.\n', examples: [null] },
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
                      { description: 'The quantity of the item purchased\n', examples: [null] },
                    ),
                  ),
                  quantity_in_decimal: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 33, examples: [null], deprecated: false }),
                      {
                        description:
                          'The decimal representation of the quantity of the item purchased. Can be provided for quantity-based item prices and only when [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  unit_price: Type.Optional(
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
                          "The price/per unit price of the item. When not provided, [the value set](/docs/api/item_prices/item-price-object)\nfor the item price is used. This is only applicable when the `pricing_model`\nof the item price is `flat_fee`\nor `per_unit`.\nAlso, it is only allowed when [price overriding](https://www.chargebee.com/docs/price-override.html)\nis enabled for the site. The value depends on the type of currency. If `changes_scheduled_at`\nis in the past and a `unit_price`\nis not passed, then the item price's current unit price is considered even if the item price did not exist on the date as of when the change is scheduled.\n",
                        examples: [null],
                      },
                    ),
                  ),
                  unit_price_in_decimal: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 39, examples: [null], deprecated: false }),
                      {
                        description:
                          "When [price overriding](https://www.chargebee.com/docs/price-override.html)\nis enabled for the site, the price or per-unit price of the item can be set here. The [value set for the item price](/docs/api/item_prices/item_price-object#price)\nis used by default. Provide the value as a decimal string in major units of the currency. Can be provided only when [multi-decimal pricing](/docs/api/getting-started)\nis enabled. If `changes_scheduled_at`\nis in the past and a `unit_price_in_decimal`\nis not passed, then the item price's current unit price is considered even if the item price did not exist on the date as of when the change is scheduled.\n",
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
                          'For the plan-item price:\nthe value determines the number of billing cycles the subscription runs before canceling automatically. If not provided, then [the value set](/docs/api/item_prices/item-price-object)\nfor the plan-item price is used.\n\nFor addon-item prices:\nIf [addon billing cycles](https://www.chargebee.com/docs/2.0/addons-billingcycle.html)\nare enabled then this is the number of subscription billing cycles for which the addon is included. If not provided, then [the value set under attached addons](/docs/api/attached_items/attached-item-object)\nis used. Further, if that value is not provided, then [the value set for the addon-item price](/docs/api/item_prices/item-price-object)\nis used.\n',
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
                          'The date/time when the trial period of the item ends. Applies to plan-items and--when [enabled](https://www.chargebee.com/docs/2.0/addons-trial.html)\n--addon-items as well.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  service_period_days: Type.Optional(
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
                          (value) => Number(value) <= 4000,
                          () => 'must be <= 4000',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      {
                        description:
                          'The service period of the item in days from the day of charge.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  charge_on_event: Type.Optional(
                    Type.Array(
                      Type.Union(
                        [
                          Type.Literal('subscription_creation'),
                          Type.Literal('subscription_trial_start'),
                          Type.Literal('plan_activation'),
                          Type.Literal('subscription_activation'),
                          Type.Literal('contract_termination'),
                        ],
                        {
                          description:
                            'When `charge_on_option`\noption is set to `on_event`\n, this parameter specifies the event at which the charge-item is applied to the subscription. This parameter only applies to charge-items.\n\n* contract_termination -\n  when a contract term is [terminated](/docs/api/subscriptions/cancel-subscription-for-items#contract_term_cancel_option)\n  .\n* subscription_trial_start - the time when the trial period of the subscription begins.\n* plan_activation - same as subscription activation, but also includes the case when the plan-item of the subscription is changed.\n* subscription_activation -\n  the moment a subscription enters an `active`\n  or `non-renewing`\n  state. Also includes reactivations of canceled subscriptions.\n* subscription_creation - the time of creation of the subscription.\n',
                          examples: [null],
                          deprecated: false,
                        },
                      ),
                      { examples: [null] },
                    ),
                  ),
                  charge_once: Type.Optional(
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
                          'Indicates if the charge-item is to be charged only once or each time the `charge_on_event`\noccurs. This parameter only applies to charge-items.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  charge_on_option: Type.Optional(
                    Type.Array(
                      Type.Union([Type.Literal('immediately'), Type.Literal('on_event')], {
                        description:
                          'Indicates when the charge-item is to be charged. This parameter only applies to charge-items.\n\n* on_event -\n  The item is charged at the occurrence of the event specified as `charge_on_event`\n  .\n* immediately - The item is charged immediately on being added to the subscription.\n',
                        examples: [null],
                        deprecated: false,
                      }),
                      { examples: [null] },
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
                      {
                        description:
                          'Specifies the start date for the item price in the subscription. The period of the item price, determined by the `start_date` and `end_date`, specifies the [ramp](/docs/api/quoted_ramps) it belongs to.\n\nWhen renewing a fixed-term subscription, set this to the same UTC timestamp in seconds as `changes_scheduled_at` (the start of the new term).  \n**Note**\n\nThe parameter applies only when Chargebee CPQ is enabled. To request access, contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support).\n',
                        examples: [null],
                      },
                    ),
                  ),
                  end_date: Type.Optional(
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
                          'Specifies the end date for the item price in the subscription. The period of the item price, determined by the `start_date` and `end_date`, specifies the [ramp](/docs/api/quoted_ramps) it belongs to.\n\nWhen renewing a fixed-term subscription, set this to the end of the new term as a UTC timestamp in seconds.\n\nFor a one-year renewal that starts at `1800662400` (`2027-01-23 00:00:00` UTC):\n\n* `start_date`: `1800662400`\n* `end_date`: `1832198399` (`2028-01-22 23:59:59` UTC)\n\n**Note**\n\nThe parameter applies only when Chargebee CPQ is enabled. To request access, contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support).\n',
                        examples: [null],
                      },
                    ),
                  ),
                  description: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 2000, examples: [null], deprecated: false }),
                      { description: '', examples: [null] },
                    ),
                  ),
                  ramp_tier_id: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 105, examples: [null], deprecated: false }),
                      {
                        description:
                          'The index or identifier of the [ramp](/docs/api/quoted_ramps) to which the item price belongs. Use this index to map `item_tier` values to the correct ramp, as the target `item_price` of an `item_tier` may be part of multiple ramps.\n\nThis parameter is optional, except when you pass `item_tiers` for this item price. In that case it is required for Chargebee CPQ, and you must set the same value in the `ramp_tier_id` of each matching `item_tiers` row. The value is a string you choose, for example `period1`. Use it even if your quote has only one period.  \n**Note**\n\nThe parameter applies only when Chargebee CPQ is enabled. To request access, contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support).\n',
                        examples: [null],
                      },
                    ),
                  ),
                },
                {
                  description: 'Parameters for subscription_items\n',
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
                            'The amount on the quote to which the discount is applied.\n\n* invoice_amount -\n  The discount is applied to the invoice `sub_total`\n  .\n* specific_item_price -\n  The discount is applied to the `invoice.line_item.amount`\n  that corresponds to the item price specified by `item_price_id`\n  .\n',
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
                            'Specifies the time duration for which this discount is attached to the subscription.\n\n* forever -\n  The discount is attached to the subscription and applied on the invoices till it is [explicitly removed](/docs/api/subscriptions/update-subscription-for-items#discounts_operation_type)\n  .\n* limited_period -\n  The discount is attached to the subscription and applied on the invoices for a limited duration. This duration starts from the point it is applied to an invoice for the first time and expires after a period specified by `period`\n  and `period_unit`\n  .\n* one_time -\n  The discount stays attached to the subscription till it is applied on an invoice **once**.\n  It is removed after that from the subscription.\n',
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
                          'The value of the discount. [The format of this value](/docs/api/currencies)\ndepends on the kind of currency.\n',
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
                          'The duration of time for which the discount is attached to the subscription, in `period_units`.\nApplicable only when `duration_type`\nis `limited_period`.\n',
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
                            'The unit of time for `period`.\nApplicable only when `duration_type`\nis `limited_period`.\n\n* day - A period of 24 hours.\n* week - A period of 7 days.\n* month - A period of 1 calendar month.\n* year - A period of 1 calendar year.\n',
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
                          'The discount is included in MRR calculations for your site. This attribute is only applicable when `duration_type`\nis `one_time`\nand when the [feature is enabled](https://www.chargebee.com/docs/reporting.html#dashboards_flexible-mrr-calculation)\nin Chargebee. Also, If the [site-level setting](https://www.chargebee.com/docs/reporting.html#chart_flexible-mrr-calculation)\nis to exclude one-time discounts from MRR calculations, this value is always returned `false`.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  item_price_id: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 100, examples: [null], deprecated: false }),
                      {
                        description:
                          'The [id of the item price](/docs/api/subscriptions/subscription-object#subscription_items_item_price_id)\nin the subscription to which the discount is to be applied. Relevant only when `apply_on`\n= `specific_item_price`.\n',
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
                  operation_type: Type.Array(
                    Type.Union([Type.Literal('add'), Type.Literal('remove')], {
                      description:
                        'The operation to be carried out for the discount.\n\n* add - The discount is attached to the subscription.\n* remove -\n  The discount (given by `discounts[id]`\n  ) is removed from the subscription. Subsequent invoices will no longer have the discount applied. **Tip:**\n  If you want to replace a discount, `remove`\n  it and `add`\n  another in the same API call.\n',
                      examples: [null],
                      deprecated: false,
                    }),
                    { examples: [null] },
                  ),
                  id: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 50, examples: [null], deprecated: false }),
                      {
                        description:
                          'The id of the discount to be removed. This parameter is only relevant when `discounts[operation_type]`\nis `remove`.\n',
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
                      {
                        description:
                          'Specifies the start date for the discount. The period of the discount, as specified by the `start_date` and `end_date` determines the [ramp(s)](/docs/api/quoted_ramps) it will be part of.  \n**Note**\n\nThe parameter applies only when Chargebee CPQ is enabled. To request access, contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support).\n',
                        examples: [null],
                      },
                    ),
                  ),
                  end_date: Type.Optional(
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
                          'Specifies the end date for the discount. The period of the discount, as specified by the `start_date` and `end_date` determines the [ramp(s)](/docs/api/quoted_ramps) it will be part of.  \n**Note**\n\nThe parameter applies only when Chargebee CPQ is enabled. To request access, contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support).\n',
                        examples: [null],
                      },
                    ),
                  ),
                },
                { description: 'Parameters for discounts\n', examples: [null], deprecated: false },
              ),
            ),
            item_tiers: Type.Optional(
              Type.Object(
                {
                  item_price_id: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 100, examples: [null], deprecated: false }),
                      {
                        description:
                          'The id of the item price for which the tier price is being overridden.\n',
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
                      { description: 'The lowest value in the quantity tier.\n', examples: [null] },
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
                        description: 'The highest value in the quantity tier.\n',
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
                          'The overridden price of the tier. The value depends on the [type of currency](/docs/api/quotes)\n.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  starting_unit_in_decimal: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 33, examples: [null], deprecated: false }),
                      {
                        description:
                          'The decimal representation of the lowest value of quantity in this tier. This is zero for the lowest tier. For all other tiers, it is the same as `ending_unit_in_decimal`\nof the next lower tier. Returned only when the pricing_model is `tiered`\n, `volume`\nor `stairstep`\nand [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  ending_unit_in_decimal: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 33, examples: [null], deprecated: false }),
                      {
                        description:
                          'The decimal representation of the highest value of quantity in this tier. This attribute is not applicable for the highest tier. For all other tiers, it must be equal to the `starting_unit_in_decimal`\nof the next higher tier. Returned only when the pricing_model is `tiered`\n, `volume`\nor `stairstep`\nand [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  price_in_decimal: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 39, examples: [null], deprecated: false }),
                      {
                        description:
                          'The decimal representation of the per-unit price for the tier when the `pricing_model`\nis `tiered`\nor `volume`.\nWhen the `pricing_model`\nis `stairstep`\n, it is the decimal representation of the total price for the item. The value is in major units of the currency. Returned when the plan is quantity-based and [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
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
                  ramp_tier_id: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 105, examples: [null], deprecated: false }),
                      {
                        description:
                          'The index or identifier of the [ramp](/docs/api/quoted_ramps) to which this tier information belongs. This must be a value from the `subscription_items[ramp_tier_id][i]`. Since an item price can be part of multiple subscriptions ramps, this group ID specifies the ramp to which this tier information belongs.\n\nRequired whenever `item_tiers` is passed for Chargebee CPQ, even if the subscription has no ramps. Tier rows with the same `item_price_id` and `ramp_tier_id` form one set of tier prices.  \n**Note**\n\nThe parameter applies only when Chargebee CPQ is enabled. To request access, contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support).\n',
                        examples: [null],
                      },
                    ),
                  ),
                },
                { description: 'Parameters for item_tiers\n', examples: [null], deprecated: false },
              ),
            ),
            coupons: Type.Optional(
              Type.Object(
                {
                  id: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 100, examples: [null], deprecated: false }),
                      {
                        description:
                          'The [ID](/docs/api/coupons/coupon-object#id) of the coupon to be applied. [Coupon codes](/docs/api/coupon_codes) are not supported.  \n**Note**\n\nThe parameter applies only when Chargebee CPQ is enabled. To request access, contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support).\n',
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
                      {
                        description:
                          'Specifies the start date for the coupon. The period of the coupon, as specified by the `start_date` and `end_date` determines the [ramp(s)](/docs/api/quoted_ramps) it will be part of.  \n**Note**\n\nThe parameter applies only when Chargebee CPQ is enabled. To request access, contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support).\n',
                        examples: [null],
                      },
                    ),
                  ),
                  end_date: Type.Optional(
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
                          'Specifies the end date for the coupon. The period of the coupon, as specified by the `start_date` and `end_date` determines the [ramp(s)](/docs/api/quoted_ramps) it will be part of.  \n**Note**\n\nThe parameter applies only when Chargebee CPQ is enabled. To request access, contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support).\n',
                        examples: [null],
                      },
                    ),
                  ),
                },
                { description: '', examples: [null], deprecated: false },
              ),
            ),
            entitlement_overrides: Type.Optional(
              Type.Object(
                {
                  feature_id: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 50, examples: [null], deprecated: false }),
                      {
                        description:
                          'The `id` of the `feature` for which the entitlement override is being set.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  entity_id: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 100, examples: [null], deprecated: false }),
                      {
                        description:
                          'The `id` of the entity on the quote (for example, a `plan_price`, `addon_price`, or `charge_price` handle from the quote context) whose entitlement is being overridden.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  entity_type: Type.Optional(
                    Type.Array(
                      Type.Union(
                        [
                          Type.Literal('plan_price'),
                          Type.Literal('addon_price'),
                          Type.Literal('charge_price'),
                        ],
                        {
                          description:
                            'The type of the entity on the quote for which the entitlement override is being set.\n\n* plan_price - Indicates that the entity is an `item_price` with [`item_type`](/docs/api/item_prices/item-price-object#item_type) set to `plan`.\n* charge_price - Indicates that the entity is an `item_price` with [`item_type`](/docs/api/item_prices/item-price-object#item_type) set to `charge`.\n* addon_price - Indicates that the entity is an `item_price` with [`item_type`](/docs/api/item_prices/item-price-object#item_type) set to `addon`.\n',
                          examples: [null],
                          deprecated: false,
                        },
                      ),
                      { examples: [null] },
                    ),
                  ),
                  value: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 50, examples: [null], deprecated: false }),
                      {
                        description:
                          'The level of entitlement that the item has towards the feature. The possible values depend on the value of `feature.type`\n:\n\n* When `feature.type` is `custom`: The value can be any one of `levels[].value`.\n\n* When `feature.type` is `switch`: This value is `true` when the feature is available; it is `false` when the feature is unavailable.\n\n* When `feature.type` is `quantity`:\n\n* When `levels[].is_unlimited` is not `true`: The value can be any one of `levels[].value`.\n\n* When `levels[].is_unlimited` is `true`: The value can also be any one of `levels[].value` or it can be `unlimited` (case-insensitive), indicating unlimited entitlement.\n\n* When `feature.type` is `range`:\n\n* When `levels[].is_unlimited` is not `true`: The value can be any whole number between `levels[0].value` and `levels[1].value` (inclusive).\n\n* When `levels[].is_unlimited` is `true`: The value can be any whole number equal to or greater than `levels[0].value` or it can be `unlimited` (case-insensitive), indicating unlimited entitlement.\n\n',
                        examples: [null],
                      },
                    ),
                  ),
                  is_enabled: Type.Optional(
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
                          'Specifies whether the entitlement for the feature is enabled (`true`) or disabled (`false`) for the entity on the quote.\n',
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
                      {
                        description:
                          'Start date (UTC timestamp) of the entitlement override for the item on the quote. Used with `end_date` for ramp-scoped entitlements.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  end_date: Type.Optional(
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
                          'End date (UTC timestamp) of the entitlement override for the item on the quote. Used with `start_date` for ramp-scoped entitlements.\n',
                        examples: [null],
                      },
                    ),
                  ),
                },
                {
                  description:
                    'The set of entitlement overrides to apply on this quote. Each entry targets a feature for an entity on the quote. Overrides are always upserted.\n',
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
  .get(
    '/quotes',
    describeRoute({
      tags: ['quotes'],
      summary: 'List quotes',
      description: 'List all quotes.\n',
      operationId: 'list_quotes',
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
                        Type.Object(
                          {
                            quote: QuoteSchema,
                            quoted_subscription: Type.Optional(QuotedSubscriptionSchema),
                            quoted_ramp: Type.Optional(QuotedRampSchema),
                          },
                          { examples: [null] },
                        ),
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
          include_deleted: Type.Optional(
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
              { examples: ['123'], deprecated: false },
            ),
          ),
          customer_id: Type.Optional(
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
              { examples: ['4gmiXbsjdm'], deprecated: false },
            ),
          ),
          subscription_id: Type.Optional(
            Type.Object(
              {
                is: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
                is_not: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
                starts_with: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
                is_present: Type.Optional(
                  Type.Union([Type.Literal('true'), Type.Literal('false')], { examples: [null] }),
                ),
                in: Type.Optional(Type.String({ pattern: '^\\[(.*)(,.*)*\\]$', examples: [null] })),
                not_in: Type.Optional(
                  Type.String({ pattern: '^\\[(.*)(,.*)*\\]$', examples: [null] }),
                ),
              },
              { examples: ['4gmiXbsjdm'], deprecated: false },
            ),
          ),
          status: Type.Optional(
            Type.Object(
              {
                is: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('open'),
                      Type.Literal('accepted'),
                      Type.Literal('declined'),
                      Type.Literal('invoiced'),
                      Type.Literal('closed'),
                      Type.Literal('pending_approval'),
                      Type.Literal('approval_rejected'),
                      Type.Literal('proposed'),
                      Type.Literal('voided'),
                      Type.Literal('expired'),
                    ],
                    {
                      description:
                        '* `open` - Open\n* `accepted` - Accepted.\n* `declined` - Declined.\n* `invoiced` - Invoiced\n* `closed` - Closed\n* `pending_approval` - Pending Approval\n* `approval_rejected` - Approval Rejected\n* `proposed` - Proposed.\n* `voided` - Voided.\n* `expired` - Expired',
                      examples: [null],
                    },
                  ),
                ),
                is_not: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('open'),
                      Type.Literal('accepted'),
                      Type.Literal('declined'),
                      Type.Literal('invoiced'),
                      Type.Literal('closed'),
                      Type.Literal('pending_approval'),
                      Type.Literal('approval_rejected'),
                      Type.Literal('proposed'),
                      Type.Literal('voided'),
                      Type.Literal('expired'),
                    ],
                    {
                      description:
                        '* `open` - Open\n* `accepted` - Accepted.\n* `declined` - Declined.\n* `invoiced` - Invoiced\n* `closed` - Closed\n* `pending_approval` - Pending Approval\n* `approval_rejected` - Approval Rejected\n* `proposed` - Proposed.\n* `voided` - Voided.\n* `expired` - Expired',
                      examples: [null],
                    },
                  ),
                ),
                in: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('open'),
                      Type.Literal('accepted'),
                      Type.Literal('declined'),
                      Type.Literal('invoiced'),
                      Type.Literal('closed'),
                      Type.Literal('pending_approval'),
                      Type.Literal('approval_rejected'),
                      Type.Literal('proposed'),
                      Type.Literal('voided'),
                      Type.Literal('expired'),
                    ],
                    {
                      description:
                        '* `open` - Open\n* `accepted` - Accepted.\n* `declined` - Declined.\n* `invoiced` - Invoiced\n* `closed` - Closed\n* `pending_approval` - Pending Approval\n* `approval_rejected` - Approval Rejected\n* `proposed` - Proposed.\n* `voided` - Voided.\n* `expired` - Expired',
                      examples: [null],
                    },
                  ),
                ),
                not_in: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('open'),
                      Type.Literal('accepted'),
                      Type.Literal('declined'),
                      Type.Literal('invoiced'),
                      Type.Literal('closed'),
                      Type.Literal('pending_approval'),
                      Type.Literal('approval_rejected'),
                      Type.Literal('proposed'),
                      Type.Literal('voided'),
                      Type.Literal('expired'),
                    ],
                    {
                      description:
                        '* `open` - Open\n* `accepted` - Accepted.\n* `declined` - Declined.\n* `invoiced` - Invoiced\n* `closed` - Closed\n* `pending_approval` - Pending Approval\n* `approval_rejected` - Approval Rejected\n* `proposed` - Proposed.\n* `voided` - Voided.\n* `expired` - Expired',
                      examples: [null],
                    },
                  ),
                ),
              },
              { examples: ['open'], deprecated: false },
            ),
          ),
          date: Type.Optional(
            Type.Object(
              {
                after: Type.Optional(Type.String({ pattern: '^\\d{10}$', examples: [null] })),
                before: Type.Optional(Type.String({ pattern: '^\\d{10}$', examples: [null] })),
                on: Type.Optional(Type.String({ pattern: '^\\d{10}$', examples: [null] })),
                between: Type.Optional(
                  Type.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', examples: [null] }),
                ),
              },
              { examples: ['1435054328'], deprecated: false },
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
          sort_by: Type.Optional(
            Type.Object(
              {
                asc: Type.Optional(Type.Literal('date', { examples: [null] })),
                desc: Type.Optional(Type.Literal('date', { examples: [null] })),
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
    '/quotes/:quote-id/convert',
    describeRoute({
      tags: ['quotes'],
      summary: 'Convert a quote',
      description: 'This API is to convert a quote to an invoice.\n',
      operationId: 'convert_a_quote',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      quote: QuoteSchema,
                      quoted_subscription: Type.Optional(QuotedSubscriptionSchema),
                      quoted_charge: Type.Optional(QuotedChargeSchema),
                      quoted_ramp: Type.Optional(QuotedRampSchema),
                      customer: CustomerSchema,
                      subscription: Type.Optional(SubscriptionSchema),
                      invoice: Type.Optional(InvoiceSchema),
                      credit_note: Type.Optional(CreditNoteSchema),
                      unbilled_charges: Type.Optional(
                        Type.Array(UnbilledChargeSchema, {
                          description: 'Resource object representing unbilled_charge\n',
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
    validator('param', toStandardSchemaV1(Type.Object({ 'quote-id': Type.String() }))),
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
            invoice_date: Type.Optional(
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
            invoice_immediately: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            create_pending_invoices: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            first_invoice_pending: Type.Optional(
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
            subscription: Type.Optional(
              Type.Object(
                {
                  id: Type.Optional(
                    Type.String({
                      maxLength: 50,
                      description: 'Applicable only for create subscription quote.\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  auto_collection: Type.Optional(
                    Type.Union([Type.Literal('on'), Type.Literal('off')], {
                      description:
                        'Applicable only for create subscription quote.\n\n* off - Automatic collection of charges will not be made for this subscription. Use this for offline payments.\n* on - Whenever an invoice is created for this subscription, an automatic charge will be attempted on the payment method available.\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  po_number: Type.Optional(
                    Type.String({
                      maxLength: 100,
                      description: 'Purchase order number for this subscription.\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  auto_close_invoices: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                },
                {
                  description: 'Parameters for subscription\n',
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
    '/quotes/:quote-id/delete',
    describeRoute({
      tags: ['quotes'],
      summary: 'Delete a quote',
      description: 'Delete a quote using this API.\n',
      operationId: 'delete_a_quote',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      quote: QuoteSchema,
                      quoted_subscription: Type.Optional(QuotedSubscriptionSchema),
                      quoted_charge: Type.Optional(QuotedChargeSchema),
                      quoted_ramp: Type.Optional(QuotedRampSchema),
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
    validator('param', toStandardSchemaV1(Type.Object({ 'quote-id': Type.String() }))),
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
            comment: Type.Optional(
              Type.String({
                maxLength: 300,
                description:
                  'An internal [comment](/docs/api/comments)\nto be added for this operation, to the invoice. This comment is displayed on the Chargebee UI. It is not displayed on any customer-facing [Hosted Page](/docs/api/hosted_pages)\nor any document such as the [Invoice PDF](/docs/api/invoices/retrieve-invoice-as-pdf)\n.\n',
                examples: [null],
                deprecated: false,
              }),
            ),
          },
          { examples: [null] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quotes/:quote-id/edit_create_subscription_quote_for_items',
    describeRoute({
      tags: ['quotes'],
      summary: 'Edit a quote for subscription creation',
      description: 'Changes the quote produced for creating a new subscription items\n',
      operationId: 'edit_create_subscription_quote_for_items',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      quote: QuoteSchema,
                      quoted_subscription: Type.Optional(QuotedSubscriptionSchema),
                      quoted_ramp: Type.Optional(QuotedRampSchema),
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
    validator('param', toStandardSchemaV1(Type.Object({ 'quote-id': Type.String() }))),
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
            notes: Type.Optional(
              Type.String({
                maxLength: 10000,
                description:
                  'Notes specific to this quote that you want customers to see on the quote PDF.\n',
                examples: [null],
                deprecated: false,
              }),
            ),
            expires_at: Type.Optional(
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
            billing_cycles: Type.Optional(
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
            mandatory_items_to_remove: Type.Optional(
              Type.Array(Type.String({ maxLength: 100, examples: [null], deprecated: false }), {
                description:
                  'Item ids of [mandatorily attached addons](/docs/api/attached_items)\nthat are to be removed from the subscription.\n',
                examples: [null],
                deprecated: false,
              }),
            ),
            terms_to_charge: Type.Optional(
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
            billing_alignment_mode: Type.Optional(
              Type.Union([Type.Literal('immediate'), Type.Literal('delayed')], {
                description:
                  'Override the [billing alignment mode](https://www.chargebee.com/docs/calendar-billing.html#alignment-of-billing-date)\nfor Calendar Billing. Only applicable when using Calendar Billing. The default value is that which has been configured for the site.\n\n* immediate - Subscription period will be aligned with the configured billing date immediately, with credits or charges raised accordingly..\n* delayed - Subscription period will be aligned with the configured billing date at the next renewal.\n',
                examples: [null],
                deprecated: false,
              }),
            ),
            coupon_ids: Type.Optional(
              Type.Array(Type.String({ maxLength: 100, examples: [null], deprecated: false }), {
                description:
                  'The list of [IDs](/docs/api/coupons/coupon-object#id) of the coupons to be applied. [Coupon codes](/docs/api/coupon_codes) are also supported.  \n**Note**\n\nNot applicable when Chargebee CPQ is enabled. Use `coupons[]` array instead.\n',
                examples: [null],
                deprecated: false,
              }),
            ),
            billing_start_option: Type.Optional(
              Type.Union([Type.Literal('immediately'), Type.Literal('on_specific_date')], {
                description:
                  'When the quote is converted, this attribute determines the date/time as of when the subscription start is to be carried out.  \n**Note**\n\nThe parameter applies only when Chargebee CPQ is enabled. To request access, contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support).\n\n* on_specific_date - Upon quote conversion, the subscription is scheduled to start on the specified date.\n* immediately - The subscription starts immediately upon conversion of the quote to a subscription.\n',
                examples: [null],
                deprecated: false,
                default: 'on_specific_date',
              }),
            ),
            net_term_days: Type.Optional(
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
                  po_number: Type.Optional(
                    Type.String({
                      maxLength: 100,
                      description: 'Purchase order number for this subscription.\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  trial_end: Type.Optional(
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
                  start_date: Type.Optional(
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
                  offline_payment_method: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('no_preference'),
                        Type.Literal('cash'),
                        Type.Literal('check'),
                        Type.Literal('bank_transfer'),
                        Type.Literal('ach_credit'),
                        Type.Literal('sepa_credit'),
                        Type.Literal('boleto'),
                        Type.Literal('us_automated_bank_transfer'),
                        Type.Literal('eu_automated_bank_transfer'),
                        Type.Literal('uk_automated_bank_transfer'),
                        Type.Literal('jp_automated_bank_transfer'),
                        Type.Literal('mx_automated_bank_transfer'),
                        Type.Literal('custom'),
                      ],
                      {
                        description:
                          'The preferred offline payment method for the subscription.\n\n* uk_automated_bank_transfer - UK Automated Bank Transfer\n* jp_automated_bank_transfer - JP Automated Bank Transfer\n* bank_transfer - Bank Transfer\n* us_automated_bank_transfer - US Automated Bank Transfer\n* boleto - Boleto\n* no_preference - No Preference\n* sepa_credit - SEPA Credit\n* mx_automated_bank_transfer - MX Automated Bank Transfer\n* ach_credit - ACH Credit\n* custom - Custom\n* eu_automated_bank_transfer - EU Automated Bank Transfer\n* cash - Cash\n* check - Check\n',
                        examples: [null],
                        deprecated: false,
                      },
                    ),
                  ),
                  contract_term_billing_cycle_on_renewal: Type.Optional(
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
                  ),
                  free_period: Type.Optional(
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
                  free_period_unit: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('day'),
                        Type.Literal('week'),
                        Type.Literal('month'),
                        Type.Literal('year'),
                      ],
                      {
                        description:
                          'The time unit for `free_period`.  \n\n**Prerequisite**\nCan be used only when Chargebee CPQ is enabled. To request access, [contact Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support).\n\n**Constraint**\nMust be equal to or lower than the [`period_unit`](/docs/api/item_prices#period_unit) of the plan [item price](/quotes/edit-create-subscription-quote-for-items#subscription_items_item_price_id) of the subscription.\n\n* year - Charge based on year(s)\n* day - Charge based on day(s)\n* month - Charge based on month(s)\n* week - Charge based on week(s)\n',
                        examples: [null],
                        deprecated: false,
                      },
                    ),
                  ),
                },
                {
                  description: 'Parameters for subscription\n',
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
                        'The [ISO 3166-2 state/province code](https://www.iso.org/obp/ui/#search/code)\nwithout the country prefix. Currently supported for USA, Canada, India and UAE. For instance, for Arizona (USA), set `state_code`\nas `AZ`\n(not `US-AZ`\n). For Tamil Nadu (India), set as `TN`\n(not `IN-TN`\n). For British Columbia (Canada), set as `BC`\n(not `CA-BC`\n). For Dubai (UAE), set as `DU`\n(not `AE-DU`\n).\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  state: Type.Optional(
                    Type.String({
                      maxLength: 50,
                      description:
                        'The state/province name. Is set by Chargebee automatically for US, Canada, India and UAE, if `state_code`\nis provided.\n',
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
                      [Type.Literal('renew'), Type.Literal('evergreen'), Type.Literal('cancel')],
                      {
                        description:
                          'Action to be taken when the contract term completes.\n\n* evergreen - Contract term completes and the subscription renews.\n* renew -\n  * Contract term completes and a new contract term is started for the number of billing cycles specified in [`contract_billing_cycle_on_renewal`](/docs/api/v2/pcv-1/subscriptions/create-subscription-for-customer#contract_term_billing_cycle_on_renewal).\n  * The `action_at_term_end` for the new contract term is set to `renew`.\n* cancel - Contract term completes and subscription is canceled.\n',
                        examples: [null],
                        deprecated: false,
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
            billing_address: Type.Optional(
              Type.Object(
                {
                  first_name: Type.Optional(
                    Type.String({
                      maxLength: 150,
                      description:
                        'The first name of the billing contact.  \n**Note**\nThe parameter `billing_address` and all its sub-parameters apply only when Chargebee CPQ is enabled. To request access, contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support).\n',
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
                        'The [ISO 3166-2 state/province code](https://www.iso.org/obp/ui/#search/code)\nwithout the country prefix. Currently supported for USA, Canada, India and UAE. For instance, for Arizona (USA), set `state_code`\nas `AZ`\n(not `US-AZ`\n). For Tamil Nadu (India), set as `TN`\n(not `IN-TN`\n). For British Columbia (Canada), set as `BC`\n(not `CA-BC`\n). For Dubai (UAE), set as `DU`\n(not `AE-DU`\n).\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  state: Type.Optional(
                    Type.String({
                      maxLength: 50,
                      description:
                        'The state/province name. Is set by Chargebee automatically for US, Canada, India and UAE, if `state_code`\nis provided.\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  zip: Type.Optional(
                    Type.String({
                      maxLength: 20,
                      description:
                        'Zip or postal code. The number of characters is validated according to the rules [specified here](https://i18napis.appspot.com/address)\n.\n',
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
            subscription_items: Type.Optional(
              Type.Object(
                {
                  item_price_id: Type.Array(
                    Type.String({ maxLength: 100, examples: [null], deprecated: false }),
                    { description: 'The unique identifier of the item price.\n', examples: [null] },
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
                      { description: 'The quantity of the item purchased\n', examples: [null] },
                    ),
                  ),
                  quantity_in_decimal: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 33, examples: [null], deprecated: false }),
                      {
                        description:
                          'The decimal representation of the quantity of the item purchased. Can be provided for quantity-based item prices and only when [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  unit_price: Type.Optional(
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
                          "The price/per unit price of the item. When not provided, [the value set](/docs/api/item_prices/item-price-object)\nfor the item price is used. This is only applicable when the `pricing_model`\nof the item price is `flat_fee`\nor `per_unit`.\nAlso, it is only allowed when [price overriding](https://www.chargebee.com/docs/price-override.html)\nis enabled for the site. The value depends on the type of currency. If `changes_scheduled_at`\nis in the past and a `unit_price`\nis not passed, then the item price's current unit price is considered even if the item price did not exist on the date as of when the change is scheduled.\n",
                        examples: [null],
                      },
                    ),
                  ),
                  unit_price_in_decimal: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 39, examples: [null], deprecated: false }),
                      {
                        description:
                          'When [price overriding](https://www.chargebee.com/docs/2.0/price-override.html)\nis enabled for the site, the price or per-unit price of the item can be set here. The [value set for the item price](/docs/api/item_prices/item_price-object#price)\nis used by default. Provide the value as a decimal string in major units of the currency. Can be provided only when [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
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
                          'For the plan-item price:\nthe value determines the number of billing cycles the subscription runs before canceling automatically. If not provided, then [the value set](/docs/api/item_prices/item-price-object)\nfor the plan-item price is used.\n\nFor addon-item prices:\nIf [addon billing cycles](https://www.chargebee.com/docs/2.0/addons-billingcycle.html)\nare enabled then this is the number of subscription billing cycles for which the addon is included. If not provided, then [the value set under attached addons](/docs/api/attached_items/attached-item-object)\nis used. Further, if that value is not provided, then [the value set for the addon-item price](/docs/api/item_prices/item-price-object)\nis used.\n',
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
                          'The date/time when the trial period of the item ends. Applies to plan-items and--when [enabled](https://www.chargebee.com/docs/2.0/addons-trial.html)\n--addon-items as well.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  service_period_days: Type.Optional(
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
                          (value) => Number(value) <= 4000,
                          () => 'must be <= 4000',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      {
                        description:
                          'The service period of the item in days from the day of charge.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  charge_on_event: Type.Optional(
                    Type.Array(
                      Type.Union(
                        [
                          Type.Literal('subscription_creation'),
                          Type.Literal('subscription_trial_start'),
                          Type.Literal('plan_activation'),
                          Type.Literal('subscription_activation'),
                          Type.Literal('contract_termination'),
                        ],
                        {
                          description:
                            'When `charge_on_option`\noption is set to `on_event`\n, this parameter specifies the event at which the charge-item is applied to the subscription. This parameter only applies to charge-items.\n\n* contract_termination -\n  when a contract term is [terminated](/docs/api/subscriptions/cancel-subscription-for-items#contract_term_cancel_option)\n  .\n* subscription_trial_start - the time when the trial period of the subscription begins.\n* plan_activation - same as subscription activation, but also includes the case when the plan-item of the subscription is changed.\n* subscription_activation -\n  the moment a subscription enters an `active`\n  or `non-renewing`\n  state. Also includes reactivations of canceled subscriptions.\n* subscription_creation - the time of creation of the subscription.\n',
                          examples: [null],
                          deprecated: false,
                        },
                      ),
                      { examples: [null] },
                    ),
                  ),
                  charge_once: Type.Optional(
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
                          'Indicates if the charge-item is to be charged only once or each time the `charge_on_event`\noccurs. This parameter only applies to charge-items.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  charge_on_option: Type.Optional(
                    Type.Array(
                      Type.Union([Type.Literal('immediately'), Type.Literal('on_event')], {
                        description:
                          'Indicates when the charge-item is to be charged. This parameter only applies to charge-items.\n\n* on_event -\n  The item is charged at the occurrence of the event specified as `charge_on_event`\n  .\n* immediately - The item is charged immediately on being added to the subscription.\n',
                        examples: [null],
                        deprecated: false,
                      }),
                      { examples: [null] },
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
                      {
                        description:
                          'Specifies the start date for the item price in the subscription. The period of the item price, determined by the `start_date` and `end_date`, specifies the [ramp](/docs/api/quoted_ramps) it belongs to.  \n**Note**\n\nThe parameter applies only when Chargebee CPQ is enabled. To request access, contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support).\n',
                        examples: [null],
                      },
                    ),
                  ),
                  end_date: Type.Optional(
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
                          'Specifies the end date for the item price in the subscription. The period of the item price, determined by the `start_date` and `end_date`, specifies the [ramp](/docs/api/quoted_ramps) it belongs to.  \n**Note**\n\nThe parameter applies only when Chargebee CPQ is enabled. To request access, contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support).\n',
                        examples: [null],
                      },
                    ),
                  ),
                  description: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 2000, examples: [null], deprecated: false }),
                      { description: '', examples: [null] },
                    ),
                  ),
                  ramp_tier_id: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 105, examples: [null], deprecated: false }),
                      {
                        description:
                          'The index or identifier of the [ramp](/docs/api/quoted_ramps) to which the item price belongs. Use this index to map `item_tier` values to the correct ramp, as the target `item_price` of an `item_tier` may be part of multiple ramps.\n\nThis parameter is optional, except when you pass `item_tiers` for this item price. In that case it is required for Chargebee CPQ, and you must set the same value in the `ramp_tier_id` of each matching `item_tiers` row. The value is a string you choose, for example `period1`. Use it even if your quote has only one period.  \n**Note**\n\nThe parameter applies only when Chargebee CPQ is enabled. To request access, contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support).\n',
                        examples: [null],
                      },
                    ),
                  ),
                },
                {
                  description: 'Parameters for subscription_items\n',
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
                            'The amount on the quote to which the discount is applied.\n\n* invoice_amount -\n  The discount is applied to the invoice `sub_total`\n  .\n* specific_item_price -\n  The discount is applied to the `invoice.line_item.amount`\n  that corresponds to the item price specified by `item_price_id`\n  .\n',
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
                            'Specifies the time duration for which this discount is attached to the subscription.\n\n* forever -\n  The discount is attached to the subscription and applied on the invoices till it is [explicitly removed](/docs/api/subscriptions/update-subscription-for-items#discounts_operation_type)\n  .\n* limited_period -\n  The discount is attached to the subscription and applied on the invoices for a limited duration. This duration starts from the point it is applied to an invoice for the first time and expires after a period specified by `period`\n  and `period_unit`\n  .\n* one_time -\n  The discount stays attached to the subscription till it is applied on an invoice **once**.\n  It is removed after that from the subscription.\n',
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
                          'The value of the discount. [The format of this value](/docs/api/currencies)\ndepends on the kind of currency.\n',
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
                          'The duration of time for which the discount is attached to the subscription, in `period_units`.\nApplicable only when `duration_type`\nis `limited_period`.\n',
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
                            'The unit of time for `period`.\nApplicable only when `duration_type`\nis `limited_period`.\n\n* day - A period of 24 hours.\n* week - A period of 7 days.\n* month - A period of 1 calendar month.\n* year - A period of 1 calendar year.\n',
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
                          'The discount is included in MRR calculations for your site. This attribute is only applicable when `duration_type`\nis `one_time`\nand when the [feature is enabled](https://www.chargebee.com/docs/reporting.html#dashboards_flexible-mrr-calculation)\nin Chargebee. Also, If the [site-level setting](https://www.chargebee.com/docs/reporting.html#chart_flexible-mrr-calculation)\nis to exclude one-time discounts from MRR calculations, this value is always returned `false`.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  item_price_id: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 100, examples: [null], deprecated: false }),
                      {
                        description:
                          'The [id of the item price](/docs/api/subscriptions/subscription-object#subscription_items_item_price_id)\nin the subscription to which the discount is to be applied. Relevant only when `apply_on`\n= `specific_item_price`.\n',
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
                      {
                        description:
                          'Specifies the start date for the discount. The period of the discount, as specified by the `start_date` and `end_date` determines the [ramp(s)](/docs/api/quoted_ramps) it will be part of.  \n**Note**\n\nThe parameter applies only when Chargebee CPQ is enabled. To request access, contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support).\n',
                        examples: [null],
                      },
                    ),
                  ),
                  end_date: Type.Optional(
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
                          'Specifies the end date for the discount. The period of the discount, as specified by the `start_date` and `end_date` determines the [ramp(s)](/docs/api/quoted_ramps) it will be part of.  \n**Note**\n\nThe parameter applies only when Chargebee CPQ is enabled. To request access, contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support).\n',
                        examples: [null],
                      },
                    ),
                  ),
                },
                { description: 'Parameters for discounts\n', examples: [null], deprecated: false },
              ),
            ),
            item_tiers: Type.Optional(
              Type.Object(
                {
                  item_price_id: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 100, examples: [null], deprecated: false }),
                      {
                        description:
                          'The id of the item price for which the tier price is being overridden.\n',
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
                      { description: 'The lowest value in the quantity tier.\n', examples: [null] },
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
                        description: 'The highest value in the quantity tier.\n',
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
                          'The overridden price of the tier. The value depends on the [type of currency](/docs/api/quotes)\n.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  starting_unit_in_decimal: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 33, examples: [null], deprecated: false }),
                      {
                        description:
                          'The decimal representation of the lowest value of quantity in this tier. This is zero for the lowest tier. For all other tiers, it is the same as `ending_unit_in_decimal`\nof the next lower tier. Returned only when the pricing_model is `tiered`\n, `volume`\nor `stairstep`\nand [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  ending_unit_in_decimal: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 33, examples: [null], deprecated: false }),
                      {
                        description:
                          'The decimal representation of the highest value of quantity in this tier. This attribute is not applicable for the highest tier. For all other tiers, it must be equal to the `starting_unit_in_decimal`\nof the next higher tier. Returned only when the pricing_model is `tiered`\n, `volume`\nor `stairstep`\nand [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  price_in_decimal: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 39, examples: [null], deprecated: false }),
                      {
                        description:
                          'The decimal representation of the per-unit price for the tier when the `pricing_model`\nis `tiered`\nor `volume`.\nWhen the `pricing_model`\nis `stairstep`\n, it is the decimal representation of the total price for the item. The value is in major units of the currency. Returned when the plan is quantity-based and [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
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
                  ramp_tier_id: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 105, examples: [null], deprecated: false }),
                      {
                        description:
                          'The index or identifier of the [ramp](/docs/api/quoted_ramps) to which this tier information belongs. This must be a value from the `subscription_items[ramp_tier_id][i]`. Since an item price can be part of multiple subscriptions ramps, this group ID specifies the ramp to which this tier information belongs.\n\nRequired whenever `item_tiers` is passed for Chargebee CPQ, even if the subscription has no ramps. Tier rows with the same `item_price_id` and `ramp_tier_id` form one set of tier prices.  \n**Note**\n\nThe parameter applies only when Chargebee CPQ is enabled. To request access, contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support).\n',
                        examples: [null],
                      },
                    ),
                  ),
                },
                { description: 'Parameters for item_tiers\n', examples: [null], deprecated: false },
              ),
            ),
            coupons: Type.Optional(
              Type.Object(
                {
                  id: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 100, examples: [null], deprecated: false }),
                      {
                        description:
                          'The [ID](/docs/api/coupons/coupon-object#id) of the coupon to be applied. [Coupon codes](/docs/api/coupon_codes) are not supported.  \n**Note**\n\nThe parameter applies only when Chargebee CPQ is enabled. To request access, contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support).\n',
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
                      {
                        description:
                          'Specifies the start date for the coupon. The period of the coupon, as specified by the `start_date` and `end_date` determines the [ramp(s)](/docs/api/quoted_ramps) it will be part of.  \n**Note**\n\nThe parameter applies only when Chargebee CPQ is enabled. To request access, contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support).\n',
                        examples: [null],
                      },
                    ),
                  ),
                  end_date: Type.Optional(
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
                          'Specifies the end date for the coupon. The period of the coupon, as specified by the `start_date` and `end_date` determines the [ramp(s)](/docs/api/quoted_ramps) it will be part of.  \n**Note**\n\nThe parameter applies only when Chargebee CPQ is enabled. To request access, contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support).\n',
                        examples: [null],
                      },
                    ),
                  ),
                },
                { description: '', examples: [null], deprecated: false },
              ),
            ),
            entitlement_overrides: Type.Optional(
              Type.Object(
                {
                  feature_id: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 50, examples: [null], deprecated: false }),
                      {
                        description:
                          'The `id` of the `feature` for which the entitlement override is being set.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  entity_id: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 100, examples: [null], deprecated: false }),
                      {
                        description:
                          'The `id` of the entity on the quote (for example, a `plan_price`, `addon_price`, or `charge_price` handle from the quote context) whose entitlement is being overridden.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  entity_type: Type.Optional(
                    Type.Array(
                      Type.Union(
                        [
                          Type.Literal('plan_price'),
                          Type.Literal('addon_price'),
                          Type.Literal('charge_price'),
                        ],
                        {
                          description:
                            'The type of the entity on the quote for which the entitlement override is being set.\n\n* plan_price - Indicates that the entity is an `item_price` with [`item_type`](/docs/api/item_prices/item-price-object#item_type) set to `plan`.\n* charge_price - Indicates that the entity is an `item_price` with [`item_type`](/docs/api/item_prices/item-price-object#item_type) set to `charge`.\n* addon_price - Indicates that the entity is an `item_price` with [`item_type`](/docs/api/item_prices/item-price-object#item_type) set to `addon`.\n',
                          examples: [null],
                          deprecated: false,
                        },
                      ),
                      { examples: [null] },
                    ),
                  ),
                  value: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 50, examples: [null], deprecated: false }),
                      {
                        description:
                          'The level of entitlement that the item has towards the feature. The possible values depend on the value of `feature.type`\n:\n\n* When `feature.type` is `custom`: The value can be any one of `levels[].value`.\n\n* When `feature.type` is `switch`: This value is `true` when the feature is available; it is `false` when the feature is unavailable.\n\n* When `feature.type` is `quantity`:\n\n* When `levels[].is_unlimited` is not `true`: The value can be any one of `levels[].value`.\n\n* When `levels[].is_unlimited` is `true`: The value can also be any one of `levels[].value` or it can be `unlimited` (case-insensitive), indicating unlimited entitlement.\n\n* When `feature.type` is `range`:\n\n* When `levels[].is_unlimited` is not `true`: The value can be any whole number between `levels[0].value` and `levels[1].value` (inclusive).\n\n* When `levels[].is_unlimited` is `true`: The value can be any whole number equal to or greater than `levels[0].value` or it can be `unlimited` (case-insensitive), indicating unlimited entitlement.\n\n',
                        examples: [null],
                      },
                    ),
                  ),
                  is_enabled: Type.Optional(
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
                          'Specifies whether the entitlement for the feature is enabled (`true`) or disabled (`false`) for the entity on the quote.\n',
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
                      {
                        description:
                          'Start date (UTC timestamp) of the entitlement override for the item on the quote. Used with `end_date` for ramp-scoped entitlements.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  end_date: Type.Optional(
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
                          'End date (UTC timestamp) of the entitlement override for the item on the quote. Used with `start_date` for ramp-scoped entitlements.\n',
                        examples: [null],
                      },
                    ),
                  ),
                },
                {
                  description:
                    'The set of entitlement overrides to apply on this quote. Each entry targets a feature for an entity on the quote. Overrides are always upserted.\n',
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
    '/quotes/update_subscription_quote_for_items',
    describeRoute({
      tags: ['quotes'],
      summary: 'Create a quote for subscription update',
      description:
        "Creates a quote for updating a subscription. Use this endpoint for amendments, and for renewals when Chargebee CPQ is enabled.\n\n* **Amendment:** Changes the subscription within its current term, for example adding items or changing quantities or prices.\n* **Renewal:** With Chargebee CPQ, continues a fixed-term subscription into its next term. Set the dates for the new term using `change_option`, `changes_scheduled_at`, and each item's `start_date` and `end_date`. See the renewal note under `changes_scheduled_at`, and `start_date` and `end_date` under `subscription_items`.  \n\n### Impacts\n\n**#### Quote and related resources**  \nIf the quote is for a scheduled change, then the following resources are created:\n\n* When [Ramps](/docs/api/ramps) are disabled, a `quote` and a [`quoted_subscription`](/docs/api/quoted_subscriptions) are created.\n* When [Ramps](/docs/api/ramps) are enabled with compatibility mode, a `quote`, a [`quoted_ramp`](/docs/api/quoted_ramps), and a [`quoted_subscription`](/docs/api/quoted_subscriptions) are created.\n\nFor more details, see [Ramps API compatibility mode](/docs/api/subscriptions#ramps-compat-mode).\n",
      operationId: 'create_a_quote_for_update_subscription_items',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      quote: QuoteSchema,
                      quoted_subscription: Type.Optional(QuotedSubscriptionSchema),
                      quoted_ramp: Type.Optional(QuotedRampSchema),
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
                description: 'The quote name will be used as the pdf name of the quote.\n',
                examples: [null],
                deprecated: false,
              }),
            ),
            notes: Type.Optional(
              Type.String({
                maxLength: 10000,
                description:
                  'Notes specific to this quote that you want customers to see on the quote PDF.\n',
                examples: [null],
                deprecated: false,
              }),
            ),
            expires_at: Type.Optional(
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
            mandatory_items_to_remove: Type.Optional(
              Type.Array(Type.String({ maxLength: 100, examples: [null], deprecated: false }), {
                description:
                  'Item ids of [mandatorily attached addons](/docs/api/attached_items)\nthat are to be removed from the subscription.\n',
                examples: [null],
                deprecated: false,
              }),
            ),
            replace_items_list: Type.Optional(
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
            billing_cycles: Type.Optional(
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
            terms_to_charge: Type.Optional(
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
            reactivate_from: Type.Optional(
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
            billing_alignment_mode: Type.Optional(
              Type.Union([Type.Literal('immediate'), Type.Literal('delayed')], {
                description:
                  'Override the [billing alignment mode](https://www.chargebee.com/docs/calendar-billing.html#alignment-of-billing-date)\nchosen for the site for calendar billing. Only applicable when using calendar billing.\n\n* immediate - Subscription period will be aligned with the configured billing date immediately, with credits or charges raised accordingly..\n* delayed - Subscription period will be aligned with the configured billing date at the next renewal.\n',
                examples: [null],
                deprecated: false,
              }),
            ),
            coupon_ids: Type.Optional(
              Type.Array(Type.String({ maxLength: 100, examples: [null], deprecated: false }), {
                description:
                  'The list of [IDs](/docs/api/coupons/coupon-object#id) of the coupons to be applied. [Coupon codes](/docs/api/coupon_codes) are also supported.  \n**Note**\n\nNot applicable when Chargebee CPQ is enabled. Use `coupons[]` array instead.\n',
                examples: [null],
                deprecated: false,
              }),
            ),
            replace_coupon_list: Type.Optional(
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
            change_option: Type.Optional(
              Type.Union([Type.Literal('immediately'), Type.Literal('specific_date')], {
                description:
                  'When the quote is converted, this attribute determines the date/time as of when the subscription change is to be carried out.\n\n* specific_date -\n  The change is carried out as of the date specified under `changes_scheduled_at`\n  .\n* immediately - The change is carried out immediately.\n',
                examples: [null],
                deprecated: false,
              }),
            ),
            changes_scheduled_at: Type.Optional(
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
            force_term_reset: Type.Optional(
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
            reactivate: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            net_term_days: Type.Optional(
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
            subscription: Type.Optional(
              Type.Object(
                {
                  id: Type.String({
                    maxLength: 50,
                    description:
                      'A unique and immutable identifier for the subscription. If not provided, it is autogenerated.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                  start_date: Type.Optional(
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
                  trial_end: Type.Optional(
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
                  auto_collection: Type.Optional(
                    Type.Union([Type.Literal('on'), Type.Literal('off')], {
                      description:
                        "Defines whether payments need to be collected automatically for this subscription. Overrides customer's auto-collection property.\n\n* off - Automatic collection of charges will not be made for this subscription. Use this for offline payments.\n* on - Whenever an invoice is created for this subscription, an automatic charge will be attempted on the payment method available.\n",
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  offline_payment_method: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('no_preference'),
                        Type.Literal('cash'),
                        Type.Literal('check'),
                        Type.Literal('bank_transfer'),
                        Type.Literal('ach_credit'),
                        Type.Literal('sepa_credit'),
                        Type.Literal('boleto'),
                        Type.Literal('us_automated_bank_transfer'),
                        Type.Literal('eu_automated_bank_transfer'),
                        Type.Literal('uk_automated_bank_transfer'),
                        Type.Literal('jp_automated_bank_transfer'),
                        Type.Literal('mx_automated_bank_transfer'),
                        Type.Literal('custom'),
                      ],
                      {
                        description:
                          'The preferred offline payment method for the subscription.\n\n* uk_automated_bank_transfer - UK Automated Bank Transfer\n* jp_automated_bank_transfer - JP Automated Bank Transfer\n* bank_transfer - Bank Transfer\n* us_automated_bank_transfer - US Automated Bank Transfer\n* boleto - Boleto\n* no_preference - No Preference\n* sepa_credit - SEPA Credit\n* mx_automated_bank_transfer - MX Automated Bank Transfer\n* ach_credit - ACH Credit\n* custom - Custom\n* eu_automated_bank_transfer - EU Automated Bank Transfer\n* cash - Cash\n* check - Check\n',
                        examples: [null],
                        deprecated: false,
                      },
                    ),
                  ),
                  contract_term_billing_cycle_on_renewal: Type.Optional(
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
                  ),
                },
                {
                  description: 'Parameters for subscription\n',
                  examples: [null],
                  deprecated: false,
                },
              ),
            ),
            billing_address: Type.Optional(
              Type.Object(
                {
                  first_name: Type.Optional(
                    Type.String({
                      maxLength: 150,
                      description:
                        'The first name of the billing contact.  \n**Note**\n\nThe parameter `billing_address` and all its sub-parameters apply only when Chargebee CPQ is enabled. To request access, contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support).\n',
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
                        'The [ISO 3166-2 state/province code](https://www.iso.org/obp/ui/#search/code)\nwithout the country prefix. Currently supported for USA, Canada, India and UAE. For instance, for Arizona (USA), set `state_code`\nas `AZ`\n(not `US-AZ`\n). For Tamil Nadu (India), set as `TN`\n(not `IN-TN`\n). For British Columbia (Canada), set as `BC`\n(not `CA-BC`\n). For Dubai (UAE), set as `DU`\n(not `AE-DU`\n).\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  state: Type.Optional(
                    Type.String({
                      maxLength: 50,
                      description:
                        'The state/province name. Is set by Chargebee automatically for US, Canada, India and UAE, if `state_code`\nis provided.\n',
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
                        'The [ISO 3166-2 state/province code](https://www.iso.org/obp/ui/#search/code)\nwithout the country prefix. Currently supported for USA, Canada, India and UAE. For instance, for Arizona (USA), set `state_code`\nas `AZ`\n(not `US-AZ`\n). For Tamil Nadu (India), set as `TN`\n(not `IN-TN`\n). For British Columbia (Canada), set as `BC`\n(not `CA-BC`\n). For Dubai (UAE), set as `DU`\n(not `AE-DU`\n).\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  state: Type.Optional(
                    Type.String({
                      maxLength: 50,
                      description:
                        'The state/province name. Is set by Chargebee automatically for US, Canada, India and UAE, if `state_code`\nis provided.\n',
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
                },
                { description: 'Parameters for customer\n', examples: [null], deprecated: false },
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
                          'Action to be taken when the contract term completes.\n\n* evergreen - Contract term completes and the subscription renews.\n* renew -\n  * Contract term completes and a new contract term is started for the number of billing cycles specified in [`contract_billing_cycle_on_renewal`](/docs/api/v2/pcv-1/subscriptions/create-subscription-for-customer#contract_term_billing_cycle_on_renewal).\n  * The `action_at_term_end` for the new contract term is set to `renew`.\n* renew_once -\n  Used when you want to renew the contract term just once. Does the following: - Contract term completes and a new contract term is started for the number of billing cycles specified in [`contract_billing_cycle_on_renewal`](/docs/api/v2/pcv-1/subscriptions/create-subscription-for-customer#contract_term_billing_cycle_on_renewal).\n\n  * The `action_at_term_end` for the new contract term is set to `cancel`.\n* cancel - Contract term completes and subscription is canceled.\n',
                        examples: [null],
                        deprecated: false,
                        default: 'renew',
                      },
                    ),
                  ),
                  cancellation_cutoff_period: Type.Optional(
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
                },
                {
                  description: 'Parameters for contract_term\n',
                  examples: [null],
                  deprecated: false,
                },
              ),
            ),
            subscription_items: Type.Optional(
              Type.Object(
                {
                  item_price_id: Type.Array(
                    Type.String({ maxLength: 100, examples: [null], deprecated: false }),
                    { description: 'The unique identifier of the item price.\n', examples: [null] },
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
                      { description: 'The quantity of the item purchased\n', examples: [null] },
                    ),
                  ),
                  quantity_in_decimal: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 33, examples: [null], deprecated: false }),
                      {
                        description:
                          'The decimal representation of the quantity of the item purchased. Can be provided for quantity-based item prices and only when [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  unit_price: Type.Optional(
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
                          "The price/per unit price of the item. When not provided, [the value set](/docs/api/item_prices/item-price-object)\nfor the item price is used. This is only applicable when the `pricing_model`\nof the item price is `flat_fee`\nor `per_unit`.\nAlso, it is only allowed when [price overriding](https://www.chargebee.com/docs/price-override.html)\nis enabled for the site. The value depends on the type of currency. If `changes_scheduled_at`\nis in the past and a `unit_price`\nis not passed, then the item price's current unit price is considered even if the item price did not exist on the date as of when the change is scheduled.\n",
                        examples: [null],
                      },
                    ),
                  ),
                  unit_price_in_decimal: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 39, examples: [null], deprecated: false }),
                      {
                        description:
                          "When [price overriding](https://www.chargebee.com/docs/price-override.html)\nis enabled for the site, the price or per-unit price of the item can be set here. The [value set for the item price](/docs/api/item_prices/item_price-object#price)\nis used by default. Provide the value as a decimal string in major units of the currency. Can be provided only when [multi-decimal pricing](/docs/api/getting-started)\nis enabled. If `changes_scheduled_at`\nis in the past and a `unit_price_in_decimal`\nis not passed, then the item price's current unit price is considered even if the item price did not exist on the date as of when the change is scheduled.\n",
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
                          'For the plan-item price:\nthe value determines the number of billing cycles the subscription runs before canceling automatically. If not provided, then [the value set](/docs/api/item_prices/item-price-object)\nfor the plan-item price is used.\n\nFor addon-item prices:\nIf [addon billing cycles](https://www.chargebee.com/docs/2.0/addons-billingcycle.html)\nare enabled then this is the number of subscription billing cycles for which the addon is included. If not provided, then [the value set under attached addons](/docs/api/attached_items/attached-item-object)\nis used. Further, if that value is not provided, then [the value set for the addon-item price](/docs/api/item_prices/item-price-object)\nis used.\n',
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
                          'The date/time when the trial period of the item ends. Applies to plan-items and--when [enabled](https://www.chargebee.com/docs/2.0/addons-trial.html)\n--addon-items as well.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  service_period_days: Type.Optional(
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
                          (value) => Number(value) <= 4000,
                          () => 'must be <= 4000',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      {
                        description:
                          'The service period of the item in days from the day of charge.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  charge_on_event: Type.Optional(
                    Type.Array(
                      Type.Union(
                        [
                          Type.Literal('subscription_creation'),
                          Type.Literal('subscription_trial_start'),
                          Type.Literal('plan_activation'),
                          Type.Literal('subscription_activation'),
                          Type.Literal('contract_termination'),
                        ],
                        {
                          description:
                            'When `charge_on_option`\noption is set to `on_event`\n, this parameter specifies the event at which the charge-item is applied to the subscription. This parameter only applies to charge-items.\n\n* contract_termination -\n  when a contract term is [terminated](/docs/api/subscriptions/cancel-subscription-for-items#contract_term_cancel_option)\n  .\n* subscription_trial_start - the time when the trial period of the subscription begins.\n* plan_activation - same as subscription activation, but also includes the case when the plan-item of the subscription is changed.\n* subscription_activation -\n  the moment a subscription enters an `active`\n  or `non-renewing`\n  state. Also includes reactivations of canceled subscriptions.\n* subscription_creation - the time of creation of the subscription.\n',
                          examples: [null],
                          deprecated: false,
                        },
                      ),
                      { examples: [null] },
                    ),
                  ),
                  charge_once: Type.Optional(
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
                          'Indicates if the charge-item is to be charged only once or each time the `charge_on_event`\noccurs. This parameter only applies to charge-items.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  charge_on_option: Type.Optional(
                    Type.Array(
                      Type.Union([Type.Literal('immediately'), Type.Literal('on_event')], {
                        description:
                          'Indicates when the charge-item is to be charged. This parameter only applies to charge-items.\n\n* on_event -\n  The item is charged at the occurrence of the event specified as `charge_on_event`\n  .\n* immediately - The item is charged immediately on being added to the subscription.\n',
                        examples: [null],
                        deprecated: false,
                      }),
                      { examples: [null] },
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
                      {
                        description:
                          'Specifies the start date for the item price in the subscription. The period of the item price, determined by the `start_date` and `end_date`, specifies the [ramp](/docs/api/quoted_ramps) it belongs to.\n\nWhen renewing a fixed-term subscription, set this to the same UTC timestamp in seconds as `changes_scheduled_at` (the start of the new term).  \n**Note**\n\nThe parameter applies only when Chargebee CPQ is enabled. To request access, contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support).\n',
                        examples: [null],
                      },
                    ),
                  ),
                  end_date: Type.Optional(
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
                          'Specifies the end date for the item price in the subscription. The period of the item price, determined by the `start_date` and `end_date`, specifies the [ramp](/docs/api/quoted_ramps) it belongs to.\n\nWhen renewing a fixed-term subscription, set this to the end of the new term as a UTC timestamp in seconds.\n\nFor a one-year renewal that starts at `1800662400` (`2027-01-23 00:00:00` UTC):\n\n* `start_date`: `1800662400`\n* `end_date`: `1832198399` (`2028-01-22 23:59:59` UTC)\n\n**Note**\n\nThe parameter applies only when Chargebee CPQ is enabled. To request access, contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support).\n',
                        examples: [null],
                      },
                    ),
                  ),
                  description: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 2000, examples: [null], deprecated: false }),
                      { description: '', examples: [null] },
                    ),
                  ),
                  ramp_tier_id: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 105, examples: [null], deprecated: false }),
                      {
                        description:
                          'The index or identifier of the [ramp](/docs/api/quoted_ramps) to which the item price belongs. Use this index to map `item_tier` values to the correct ramp, as the target `item_price` of an `item_tier` may be part of multiple ramps.\n\nThis parameter is optional, except when you pass `item_tiers` for this item price. In that case it is required for Chargebee CPQ, and you must set the same value in the `ramp_tier_id` of each matching `item_tiers` row. The value is a string you choose, for example `period1`. Use it even if your quote has only one period.  \n**Note**\n\nThe parameter applies only when Chargebee CPQ is enabled. To request access, contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support).\n',
                        examples: [null],
                      },
                    ),
                  ),
                },
                {
                  description: 'Parameters for subscription_items\n',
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
                            'The amount on the quote to which the discount is applied.\n\n* invoice_amount -\n  The discount is applied to the invoice `sub_total`\n  .\n* specific_item_price -\n  The discount is applied to the `invoice.line_item.amount`\n  that corresponds to the item price specified by `item_price_id`\n  .\n',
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
                            'Specifies the time duration for which this discount is attached to the subscription.\n\n* forever -\n  The discount is attached to the subscription and applied on the invoices till it is [explicitly removed](/docs/api/subscriptions/update-subscription-for-items#discounts_operation_type)\n  .\n* limited_period -\n  The discount is attached to the subscription and applied on the invoices for a limited duration. This duration starts from the point it is applied to an invoice for the first time and expires after a period specified by `period`\n  and `period_unit`\n  .\n* one_time -\n  The discount stays attached to the subscription till it is applied on an invoice **once**.\n  It is removed after that from the subscription.\n',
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
                          'The value of the discount. [The format of this value](/docs/api/currencies)\ndepends on the kind of currency.\n',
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
                          'The duration of time for which the discount is attached to the subscription, in `period_units`.\nApplicable only when `duration_type`\nis `limited_period`.\n',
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
                            'The unit of time for `period`.\nApplicable only when `duration_type`\nis `limited_period`.\n\n* day - A period of 24 hours.\n* week - A period of 7 days.\n* month - A period of 1 calendar month.\n* year - A period of 1 calendar year.\n',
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
                          'The discount is included in MRR calculations for your site. This attribute is only applicable when `duration_type`\nis `one_time`\nand when the [feature is enabled](https://www.chargebee.com/docs/reporting.html#dashboards_flexible-mrr-calculation)\nin Chargebee. Also, If the [site-level setting](https://www.chargebee.com/docs/reporting.html#chart_flexible-mrr-calculation)\nis to exclude one-time discounts from MRR calculations, this value is always returned `false`.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  item_price_id: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 100, examples: [null], deprecated: false }),
                      {
                        description:
                          'The [id of the item price](/docs/api/subscriptions/subscription-object#subscription_items_item_price_id)\nin the subscription to which the discount is to be applied. Relevant only when `apply_on`\n= `specific_item_price`.\n',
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
                  operation_type: Type.Array(
                    Type.Union([Type.Literal('add'), Type.Literal('remove')], {
                      description:
                        'The operation to be carried out for the discount.\n\n* add - The discount is attached to the subscription.\n* remove -\n  The discount (given by `discounts[id]`\n  ) is removed from the subscription. Subsequent invoices will no longer have the discount applied. **Tip:**\n  If you want to replace a discount, `remove`\n  it and `add`\n  another in the same API call.\n',
                      examples: [null],
                      deprecated: false,
                    }),
                    { examples: [null] },
                  ),
                  id: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 50, examples: [null], deprecated: false }),
                      {
                        description:
                          'The `id`\nof the discount to be removed. This parameter is only relevant when `discounts[operation_type]`\nis `remove`.\n',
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
                      {
                        description:
                          'Specifies the start date for the discount. The period of the discount, as specified by the `start_date` and `end_date` determines the [ramp(s)](/docs/api/quoted_ramps) it will be part of.  \n**Note**\n\nThe parameter applies only when Chargebee CPQ is enabled. To request access, contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support).\n',
                        examples: [null],
                      },
                    ),
                  ),
                  end_date: Type.Optional(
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
                          'Specifies the end date for the discount. The period of the discount, as specified by the `start_date` and `end_date` determines the [ramp(s)](/docs/api/quoted_ramps) it will be part of.  \n**Note**\n\nThe parameter applies only when Chargebee CPQ is enabled. To request access, contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support).\n',
                        examples: [null],
                      },
                    ),
                  ),
                },
                { description: 'Parameters for discounts\n', examples: [null], deprecated: false },
              ),
            ),
            item_tiers: Type.Optional(
              Type.Object(
                {
                  item_price_id: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 100, examples: [null], deprecated: false }),
                      {
                        description:
                          'The id of the item price for which the tier price is being overridden.\n',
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
                      { description: 'The lowest value in the quantity tier.\n', examples: [null] },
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
                        description: 'The highest value in the quantity tier.\n',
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
                          'The overridden price of the tier. The value depends on the [type of currency](/docs/api/quotes)\n.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  starting_unit_in_decimal: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 33, examples: [null], deprecated: false }),
                      {
                        description:
                          'The decimal representation of the lowest value of quantity in this tier. This is zero for the lowest tier. For all other tiers, it is the same as `ending_unit_in_decimal`\nof the next lower tier. Returned only when the pricing_model is `tiered`\n, `volume`\nor `stairstep`\nand [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  ending_unit_in_decimal: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 33, examples: [null], deprecated: false }),
                      {
                        description:
                          'The decimal representation of the highest value of quantity in this tier. This attribute is not applicable for the highest tier. For all other tiers, it must be equal to the `starting_unit_in_decimal`\nof the next higher tier. Returned only when the pricing_model is `tiered`\n, `volume`\nor `stairstep`\nand [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  price_in_decimal: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 39, examples: [null], deprecated: false }),
                      {
                        description:
                          'The decimal representation of the per-unit price for the tier when the `pricing_model`\nis `tiered`\nor `volume`.\nWhen the `pricing_model`\nis `stairstep`\n, it is the decimal representation of the total price for the item. The value is in major units of the currency. Returned when the plan is quantity-based and [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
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
                  ramp_tier_id: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 105, examples: [null], deprecated: false }),
                      {
                        description:
                          'The index or identifier of the [ramp](/docs/api/quoted_ramps) to which this tier information belongs. This must be a value from the `subscription_items[ramp_tier_id][i]`. Since an item price can be part of multiple subscriptions ramps, this group ID specifies the ramp to which this tier information belongs.\n\nRequired whenever `item_tiers` is passed for Chargebee CPQ, even if the subscription has no ramps. Tier rows with the same `item_price_id` and `ramp_tier_id` form one set of tier prices.  \n**Note**\n\nThe parameter applies only when Chargebee CPQ is enabled. To request access, contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support).\n',
                        examples: [null],
                      },
                    ),
                  ),
                },
                { description: 'Parameters for item_tiers\n', examples: [null], deprecated: false },
              ),
            ),
            coupons: Type.Optional(
              Type.Object(
                {
                  id: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 100, examples: [null], deprecated: false }),
                      {
                        description:
                          'The [ID](/docs/api/coupons/coupon-object#id) of the coupon to be applied. [Coupon codes](/docs/api/coupon_codes) are not supported.  \n**Note**\n\nThe parameter applies only when Chargebee CPQ is enabled. To request access, contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support).\n',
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
                      {
                        description:
                          'Specifies the start date for the coupon. The period of the coupon, as specified by the `start_date` and `end_date` determines the [ramp(s)](/docs/api/quoted_ramps) it will be part of.  \n**Note**\n\nThe parameter applies only when Chargebee CPQ is enabled. To request access, contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support).\n',
                        examples: [null],
                      },
                    ),
                  ),
                  end_date: Type.Optional(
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
                          'Specifies the end date for the coupon. The period of the coupon, as specified by the `start_date` and `end_date` determines the [ramp(s)](/docs/api/quoted_ramps) it will be part of.  \n**Note**\n\nThe parameter applies only when Chargebee CPQ is enabled. To request access, contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support).\n',
                        examples: [null],
                      },
                    ),
                  ),
                },
                { description: '', examples: [null], deprecated: false },
              ),
            ),
            entitlement_overrides: Type.Optional(
              Type.Object(
                {
                  feature_id: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 50, examples: [null], deprecated: false }),
                      {
                        description:
                          'The `id` of the `feature` for which the entitlement override is being set.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  entity_id: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 100, examples: [null], deprecated: false }),
                      {
                        description:
                          'The `id` of the entity on the quote (for example, a `plan_price`, `addon_price`, or `charge_price` handle from the quote context) whose entitlement is being overridden.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  entity_type: Type.Optional(
                    Type.Array(
                      Type.Union(
                        [
                          Type.Literal('plan_price'),
                          Type.Literal('addon_price'),
                          Type.Literal('charge_price'),
                        ],
                        {
                          description:
                            'The type of the entity on the quote for which the entitlement override is being set.\n\n* plan_price - Indicates that the entity is an `item_price` with [`item_type`](/docs/api/item_prices/item-price-object#item_type) set to `plan`.\n* charge_price - Indicates that the entity is an `item_price` with [`item_type`](/docs/api/item_prices/item-price-object#item_type) set to `charge`.\n* addon_price - Indicates that the entity is an `item_price` with [`item_type`](/docs/api/item_prices/item-price-object#item_type) set to `addon`.\n',
                          examples: [null],
                          deprecated: false,
                        },
                      ),
                      { examples: [null] },
                    ),
                  ),
                  value: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 50, examples: [null], deprecated: false }),
                      {
                        description:
                          'The level of entitlement that the item has towards the feature. The possible values depend on the value of `feature.type`\n:\n\n* When `feature.type` is `custom`: The value can be any one of `levels[].value`.\n\n* When `feature.type` is `switch`: This value is `true` when the feature is available; it is `false` when the feature is unavailable.\n\n* When `feature.type` is `quantity`:\n\n* When `levels[].is_unlimited` is not `true`: The value can be any one of `levels[].value`.\n\n* When `levels[].is_unlimited` is `true`: The value can also be any one of `levels[].value` or it can be `unlimited` (case-insensitive), indicating unlimited entitlement.\n\n* When `feature.type` is `range`:\n\n* When `levels[].is_unlimited` is not `true`: The value can be any whole number between `levels[0].value` and `levels[1].value` (inclusive).\n\n* When `levels[].is_unlimited` is `true`: The value can be any whole number equal to or greater than `levels[0].value` or it can be `unlimited` (case-insensitive), indicating unlimited entitlement.\n\n',
                        examples: [null],
                      },
                    ),
                  ),
                  is_enabled: Type.Optional(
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
                          'Specifies whether the entitlement for the feature is enabled (`true`) or disabled (`false`) for the entity on the quote.\n',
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
                      {
                        description:
                          'Start date (UTC timestamp) of the entitlement override for the item on the quote. Used with `end_date` for ramp-scoped entitlements.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  end_date: Type.Optional(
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
                          'End date (UTC timestamp) of the entitlement override for the item on the quote. Used with `start_date` for ramp-scoped entitlements.\n',
                        examples: [null],
                      },
                    ),
                  ),
                },
                {
                  description:
                    'The set of entitlement overrides to apply on this quote. Each entry targets a feature for an entity on the quote. Overrides are always upserted.\n',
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
  .get(
    '/quotes/:quote-id/quote_line_groups',
    describeRoute({
      tags: ['quotes'],
      summary: 'List quote line groups',
      description: 'This API retrieves all the quote line groups and lineitems for a quote.\n',
      operationId: 'list_quote_line_groups',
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
                        Type.Object(
                          { quote_line_group: QuoteLineGroupSchema },
                          { examples: [null] },
                        ),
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
    validator('param', toStandardSchemaV1(Type.Object({ 'quote-id': Type.String() }))),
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
    '/quotes/:quote-id/edit_for_charge_items_and_charges',
    describeRoute({
      tags: ['quotes'],
      summary: 'Edit a quote for charges and charge items',
      description: 'Changes the quote produced for adding one-time charges and charge items.\n',
      operationId: 'edit_quote_for_charge_items_and_charges',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    { quote: QuoteSchema, quoted_charge: Type.Optional(QuotedChargeSchema) },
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
    validator('param', toStandardSchemaV1(Type.Object({ 'quote-id': Type.String() }))),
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
            po_number: Type.Optional(
              Type.String({
                maxLength: 100,
                description: 'Purchase Order Number for this quote.\n',
                examples: [null],
                deprecated: false,
              }),
            ),
            notes: Type.Optional(
              Type.String({
                maxLength: 10000,
                description:
                  'Notes specific to this quote that you want customers to see on the quote PDF.\n',
                examples: [null],
                deprecated: false,
              }),
            ),
            expires_at: Type.Optional(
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
            currency_code: Type.Optional(
              Type.String({
                maxLength: 3,
                description: 'The currency code (ISO 4217 format) of the quote.\n',
                examples: [null],
                deprecated: false,
              }),
            ),
            coupon: Type.Optional(
              Type.String({
                maxLength: 100,
                description: "The 'One Time' coupon to be applied.\n",
                examples: [null],
                deprecated: false,
              }),
            ),
            coupon_ids: Type.Optional(
              Type.Array(Type.String({ maxLength: 100, examples: [null], deprecated: false }), {
                description: 'List of Coupons to be added.\n',
                examples: [null],
                deprecated: false,
              }),
            ),
            net_term_days: Type.Optional(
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
                        'The [ISO 3166-2 state/province code](https://www.iso.org/obp/ui/#search/code)\nwithout the country prefix. Currently supported for USA, Canada, India and UAE. For instance, for Arizona (USA), set `state_code`\nas `AZ`\n(not `US-AZ`\n). For Tamil Nadu (India), set as `TN`\n(not `IN-TN`\n). For British Columbia (Canada), set as `BC`\n(not `CA-BC`\n). For Dubai (UAE), set as `DU`\n(not `AE-DU`\n).\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  state: Type.Optional(
                    Type.String({
                      maxLength: 50,
                      description:
                        'The state/province name. Is set by Chargebee automatically for US, Canada, India and UAE, if `state_code`\nis provided.\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  zip: Type.Optional(
                    Type.String({
                      maxLength: 20,
                      description:
                        'Zip or postal code. The number of characters is validated according to the rules [specified here](https://i18napis.appspot.com/address)\n.\n',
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
                        'The [ISO 3166-2 state/province code](https://www.iso.org/obp/ui/#search/code)\nwithout the country prefix. Currently supported for USA, Canada, India and UAE. For instance, for Arizona (USA), set `state_code`\nas `AZ`\n(not `US-AZ`\n). For Tamil Nadu (India), set as `TN`\n(not `IN-TN`\n). For British Columbia (Canada), set as `BC`\n(not `CA-BC`\n). For Dubai (UAE), set as `DU`\n(not `AE-DU`\n).\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  state: Type.Optional(
                    Type.String({
                      maxLength: 50,
                      description:
                        'The state/province name. Is set by Chargebee automatically for US, Canada, India and UAE, if `state_code`\nis provided.\n',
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
            item_prices: Type.Optional(
              Type.Object(
                {
                  item_price_id: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 100, examples: [null], deprecated: false }),
                      {
                        description: 'A unique ID for your system to identify the item price.\n',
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
                      { description: 'Item price quantity\n', examples: [null] },
                    ),
                  ),
                  quantity_in_decimal: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 33, examples: [null], deprecated: false }),
                      {
                        description:
                          'The decimal representation of the quantity of the item purchased. Can be provided for quantity-based item prices and only when [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  unit_price: Type.Optional(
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
                          'The price or per-unit-price of the item price. By default, it is the [value set](/docs/api/item_prices/item_price-object#price)\nfor the `item_price`.\nThis is only applicable when the `pricing_model`\nof the `item_price`\nis `flat_fee`\nor `per_unit`.\nThe value depends on the [type of currency](/docs/api/getting-started)\n.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  unit_price_in_decimal: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 39, examples: [null], deprecated: false }),
                      {
                        description:
                          'The decimal representation of the price or per-unit price of the plan. The value is in major units of the currency. Always returned when [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  service_period_days: Type.Optional(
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
                          (value) => Number(value) <= 4000,
                          () => 'must be <= 4000',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      {
                        description:
                          'Defines service period of the item in days from the day of charge.\n',
                        examples: [null],
                      },
                    ),
                  ),
                },
                {
                  description: 'Parameters for item_prices\n',
                  examples: [null],
                  deprecated: false,
                },
              ),
            ),
            item_tiers: Type.Optional(
              Type.Object(
                {
                  item_price_id: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 100, examples: [null], deprecated: false }),
                      {
                        description: 'The id of the item price to which this tier belongs.\n',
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
                      { description: 'The lowest value in the quantity tier.\n', examples: [null] },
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
                        description: 'The highest value in the quantity tier.\n',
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
                          'The per-unit price for the tier when the `pricing_model`\nis `tiered`\nor `volume`.\nThe total cost for the item price when the `pricing_model`\nis `stairstep`.\nThe value is in the minor unit of the currency.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  starting_unit_in_decimal: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 33, examples: [null], deprecated: false }),
                      {
                        description:
                          'The decimal representation of the lowest value of quantity in this tier. This is zero for the lowest tier. For all other tiers, it is the same as `ending_unit_in_decimal`\nof the next lower tier. Returned only when the pricing_model is `tiered`\n, `volume`\nor `stairstep`\nand [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  ending_unit_in_decimal: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 33, examples: [null], deprecated: false }),
                      {
                        description:
                          'The decimal representation of the highest value of quantity in this tier. This attribute is not applicable for the highest tier. For all other tiers, it must be equal to the `starting_unit_in_decimal`\nof the next higher tier. Returned only when the pricing_model is `tiered`\n, `volume`\nor `stairstep`\nand [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  price_in_decimal: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 39, examples: [null], deprecated: false }),
                      {
                        description:
                          'The decimal representation of the per-unit price for the tier when the `pricing_model`\nis `tiered`\nor `volume`.\nWhen the `pricing_model`\nis `stairstep`\n, it is the decimal representation of the total price for the item. The value is in major units of the currency. Returned when the plan is quantity-based and [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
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
                { description: 'Parameters for item_tiers\n', examples: [null], deprecated: false },
              ),
            ),
            charges: Type.Optional(
              Type.Object(
                {
                  amount: Type.Optional(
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
                          'The amount to be charged. The unit depends on the [type of currency](/docs/api/getting-started)\n.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  amount_in_decimal: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 39, examples: [null], deprecated: false }),
                      {
                        description:
                          'The decimal representation of the amount for the one-time charge. The value is in [major units of the currency](/docs/api/getting-started).\nApplicable only when multi-decimal pricing is enabled.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  description: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 250, examples: [null], deprecated: false }),
                      { description: 'Description for this charge\n', examples: [null] },
                    ),
                  ),
                  avalara_sale_type: Type.Optional(
                    Type.Array(
                      Type.Union(
                        [
                          Type.Literal('wholesale'),
                          Type.Literal('retail'),
                          Type.Literal('consumed'),
                          Type.Literal('vendor_use'),
                        ],
                        {
                          description:
                            "Indicates the type of sale carried out. This is applicable only if you use [Chargebee's AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html)\nintegration.\n\n* consumed - Transaction is for an item that is consumed directly\n* vendor_use - Transaction is for an item that is subject to vendor use tax\n* wholesale - Transaction is a sale to another company that will resell your product or service to another consumer\n* retail - Transaction is a sale to an end user\n",
                          examples: [null],
                          deprecated: false,
                        },
                      ),
                      { examples: [null] },
                    ),
                  ),
                  avalara_transaction_type: Type.Optional(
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
                          "Indicates the type of product to be taxed. Values for this field can be taken from Avalara. This is applicable only if you use [Chargebee's AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html)\nintegration.\n",
                        examples: [null],
                      },
                    ),
                  ),
                  avalara_service_type: Type.Optional(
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
                          "Indicates the type of service for the product to be taxed. Values for this field can be taken from Avalara. This is applicable only if you use [Chargebee's AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html)\nintegration.\n",
                        examples: [null],
                      },
                    ),
                  ),
                  service_period: Type.Optional(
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
                      { description: 'Service period for charge\n', examples: [null] },
                    ),
                  ),
                },
                { description: 'Parameters for charges\n', examples: [null], deprecated: false },
              ),
            ),
            discounts: Type.Optional(
              Type.Object(
                {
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
                          'The value of the discount. [The format of this value](/docs/api/currencies)\ndepends on the kind of currency.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  apply_on: Type.Array(
                    Type.Union(
                      [Type.Literal('invoice_amount'), Type.Literal('specific_item_price')],
                      {
                        description:
                          'The amount on the quote to which the discount is applied.\n\n* invoice_amount -\n  The discount is applied to the invoice `sub_total`\n  .\n* specific_item_price -\n  The discount is applied to the `invoice.line_item.amount`\n  that corresponds to the item price specified by `item_price_id`\n  .\n',
                        examples: [null],
                        deprecated: false,
                      },
                    ),
                    { examples: [null] },
                  ),
                  item_price_id: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 100, examples: [null], deprecated: false }),
                      {
                        description:
                          'The [id of the item price](/docs/api/subscriptions/subscription-object#subscription_items_item_price_id)\nin the subscription to which the discount is to be applied. Relevant only when `apply_on`\n= `specific_item_price`.\n',
                        examples: [null],
                      },
                    ),
                  ),
                },
                { description: 'Parameters for discounts\n', examples: [null], deprecated: false },
              ),
            ),
            tax_providers_fields: Type.Optional(
              Type.Object(
                {
                  provider_name: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 50, examples: [null], deprecated: false }),
                      { description: 'Name of the tax provider.\n', examples: [null] },
                    ),
                  ),
                  field_id: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 50, examples: [null], deprecated: false }),
                      {
                        description:
                          'The unique identifier belonging to a tax vendor when they are onboarded with Chargebee.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  field_value: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 50, examples: [null], deprecated: false }),
                      {
                        description: 'The value of the corresponding tax field.\n',
                        examples: [null],
                      },
                    ),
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
    '/quotes/:quote-id/pdf',
    describeRoute({
      tags: ['quotes'],
      summary: 'Retrieve a quote as PDF',
      description:
        'Retrieves the quote as a PDF. The returned URL is secure, allows download and expires in 60 minutes.\n',
      operationId: 'retrieve_quote_as_pdf',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ download: DownloadSchema }, { examples: [null] })),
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
    validator('param', toStandardSchemaV1(Type.Object({ 'quote-id': Type.String() }))),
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
            consolidated_view: Type.Optional(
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
            disposition_type: Type.Optional(
              Type.Union([Type.Literal('attachment'), Type.Literal('inline')], {
                description:
                  'Determines the pdf should be rendered as inline or attachment in the browser.\n\n* attachment - PDF is rendered as attachment in the browser\n* inline - PDF is rendered as inline in the browser\n',
                examples: [null],
                deprecated: false,
                default: 'attachment',
              }),
            ),
          },
          { examples: [null] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quotes/create_for_charge_items_and_charges',
    describeRoute({
      tags: ['quotes'],
      summary: 'Create a quote for charges and charge items',
      description: 'Creates a quote using charge-items and one-time charges.\n',
      operationId: 'create_a_quote_for_charge_and_charge_items',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    { quote: QuoteSchema, quoted_charge: Type.Optional(QuotedChargeSchema) },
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
            name: Type.Optional(
              Type.String({
                maxLength: 100,
                description: 'The quote name will be used as the pdf name of the quote.\n',
                examples: [null],
                deprecated: false,
              }),
            ),
            customer_id: Type.String({
              maxLength: 50,
              description: 'Identifier of the customer for which the quote needs to be created.\n',
              examples: [null],
              deprecated: false,
            }),
            po_number: Type.Optional(
              Type.String({
                maxLength: 100,
                description: 'Purchase Order Number for this quote.\n',
                examples: [null],
                deprecated: false,
              }),
            ),
            notes: Type.Optional(
              Type.String({
                maxLength: 10000,
                description:
                  'Notes specific to this quote that you want customers to see on the quote PDF.\n',
                examples: [null],
                deprecated: false,
              }),
            ),
            expires_at: Type.Optional(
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
            currency_code: Type.Optional(
              Type.String({
                maxLength: 3,
                description: 'The currency code (ISO 4217 format) of the quote.\n',
                examples: [null],
                deprecated: false,
              }),
            ),
            coupon: Type.Optional(
              Type.String({
                maxLength: 100,
                description: "The 'One Time' coupon to be applied.\n",
                examples: [null],
                deprecated: false,
              }),
            ),
            coupon_ids: Type.Optional(
              Type.Array(Type.String({ maxLength: 100, examples: [null], deprecated: false }), {
                description: 'List of Coupons to be added.\n',
                examples: [null],
                deprecated: false,
              }),
            ),
            net_term_days: Type.Optional(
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
                        'The [ISO 3166-2 state/province code](https://www.iso.org/obp/ui/#search/code)\nwithout the country prefix. Currently supported for USA, Canada, India and UAE. For instance, for Arizona (USA), set `state_code`\nas `AZ`\n(not `US-AZ`\n). For Tamil Nadu (India), set as `TN`\n(not `IN-TN`\n). For British Columbia (Canada), set as `BC`\n(not `CA-BC`\n). For Dubai (UAE), set as `DU`\n(not `AE-DU`\n).\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  state: Type.Optional(
                    Type.String({
                      maxLength: 50,
                      description:
                        'The state/province name. Is set by Chargebee automatically for US, Canada, India and UAE, if `state_code`\nis provided.\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  zip: Type.Optional(
                    Type.String({
                      maxLength: 20,
                      description:
                        'Zip or postal code. The number of characters is validated according to the rules [specified here](https://i18napis.appspot.com/address)\n.\n',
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
                        'The [ISO 3166-2 state/province code](https://www.iso.org/obp/ui/#search/code)\nwithout the country prefix. Currently supported for USA, Canada, India and UAE. For instance, for Arizona (USA), set `state_code`\nas `AZ`\n(not `US-AZ`\n). For Tamil Nadu (India), set as `TN`\n(not `IN-TN`\n). For British Columbia (Canada), set as `BC`\n(not `CA-BC`\n). For Dubai (UAE), set as `DU`\n(not `AE-DU`\n).\n',
                      examples: [null],
                      deprecated: false,
                    }),
                  ),
                  state: Type.Optional(
                    Type.String({
                      maxLength: 50,
                      description:
                        'The state/province name. Is set by Chargebee automatically for US, Canada, India and UAE, if `state_code`\nis provided.\n',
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
            item_prices: Type.Optional(
              Type.Object(
                {
                  item_price_id: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 100, examples: [null], deprecated: false }),
                      {
                        description: 'A unique ID for your system to identify the item price.\n',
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
                      { description: 'Item price quantity\n', examples: [null] },
                    ),
                  ),
                  quantity_in_decimal: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 33, examples: [null], deprecated: false }),
                      {
                        description:
                          'The decimal representation of the quantity of the item purchased. Can be provided for quantity-based item prices and only when [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  unit_price: Type.Optional(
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
                          'The price or per-unit-price of the item price. By default, it is the [value set](/docs/api/item_prices/item_price-object#price)\nfor the `item_price`.\nThis is only applicable when the `pricing_model`\nof the `item_price`\nis `flat_fee`\nor `per_unit`.\nThe value depends on the [type of currency](/docs/api/getting-started)\n.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  unit_price_in_decimal: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 39, examples: [null], deprecated: false }),
                      {
                        description:
                          'The decimal representation of the price or per-unit price of the plan. The value is in major units of the currency. Always returned when [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  service_period_days: Type.Optional(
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
                          (value) => Number(value) <= 4000,
                          () => 'must be <= 4000',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      {
                        description:
                          'Defines service period of the item in days from the day of charge.\n',
                        examples: [null],
                      },
                    ),
                  ),
                },
                {
                  description: 'Parameters for item_prices\n',
                  examples: [null],
                  deprecated: false,
                },
              ),
            ),
            item_tiers: Type.Optional(
              Type.Object(
                {
                  item_price_id: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 100, examples: [null], deprecated: false }),
                      {
                        description: 'The id of the item price to which this tier belongs.\n',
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
                      { description: 'The lowest value in the quantity tier.\n', examples: [null] },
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
                        description: 'The highest value in the quantity tier.\n',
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
                          'The per-unit price for the tier when the `pricing_model`\nis `tiered`\nor `volume`.\nThe total cost for the item price when the `pricing_model`\nis `stairstep`.\nThe value is in the minor unit of the currency.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  starting_unit_in_decimal: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 33, examples: [null], deprecated: false }),
                      {
                        description:
                          'The decimal representation of the lowest value of quantity in this tier. This is zero for the lowest tier. For all other tiers, it is the same as `ending_unit_in_decimal`\nof the next lower tier. Returned only when the pricing_model is `tiered`\n, `volume`\nor `stairstep`\nand [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  ending_unit_in_decimal: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 33, examples: [null], deprecated: false }),
                      {
                        description:
                          'The decimal representation of the highest value of quantity in this tier. This attribute is not applicable for the highest tier. For all other tiers, it must be equal to the `starting_unit_in_decimal`\nof the next higher tier. Returned only when the pricing_model is `tiered`\n, `volume`\nor `stairstep`\nand [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  price_in_decimal: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 39, examples: [null], deprecated: false }),
                      {
                        description:
                          'The decimal representation of the per-unit price for the tier when the `pricing_model`\nis `tiered`\nor `volume`.\nWhen the `pricing_model`\nis `stairstep`\n, it is the decimal representation of the total price for the item. The value is in major units of the currency. Returned when the plan is quantity-based and [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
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
                { description: 'Parameters for item_tiers\n', examples: [null], deprecated: false },
              ),
            ),
            charges: Type.Optional(
              Type.Object(
                {
                  amount: Type.Optional(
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
                          'The amount to be charged. The unit depends on the [type of currency](/docs/api/getting-started)\n.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  amount_in_decimal: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 39, examples: [null], deprecated: false }),
                      {
                        description:
                          'The decimal representation of the amount for the one-time charge. The value is in [major units of the currency](/docs/api/getting-started).\nApplicable only when multi-decimal pricing is enabled.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  description: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 250, examples: [null], deprecated: false }),
                      { description: 'Description for this charge\n', examples: [null] },
                    ),
                  ),
                  avalara_sale_type: Type.Optional(
                    Type.Array(
                      Type.Union(
                        [
                          Type.Literal('wholesale'),
                          Type.Literal('retail'),
                          Type.Literal('consumed'),
                          Type.Literal('vendor_use'),
                        ],
                        {
                          description:
                            "Indicates the type of sale carried out. This is applicable only if you use [Chargebee's AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html)\nintegration.\n\n* consumed - Transaction is for an item that is consumed directly\n* vendor_use - Transaction is for an item that is subject to vendor use tax\n* wholesale - Transaction is a sale to another company that will resell your product or service to another consumer\n* retail - Transaction is a sale to an end user\n",
                          examples: [null],
                          deprecated: false,
                        },
                      ),
                      { examples: [null] },
                    ),
                  ),
                  avalara_transaction_type: Type.Optional(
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
                          "Indicates the type of product to be taxed. Values for this field can be taken from Avalara. This is applicable only if you use [Chargebee's AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html)\nintegration.\n",
                        examples: [null],
                      },
                    ),
                  ),
                  avalara_service_type: Type.Optional(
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
                          "Indicates the type of service for the product to be taxed. Values for this field can be taken from Avalara. This is applicable only if you use [Chargebee's AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html)\nintegration.\n",
                        examples: [null],
                      },
                    ),
                  ),
                  service_period: Type.Optional(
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
                      { description: 'Service period for charge\n', examples: [null] },
                    ),
                  ),
                },
                { description: 'Parameters for charges\n', examples: [null], deprecated: false },
              ),
            ),
            discounts: Type.Optional(
              Type.Object(
                {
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
                          'The value of the discount. [The format of this value](/docs/api/currencies)\ndepends on the kind of currency.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  apply_on: Type.Array(
                    Type.Union(
                      [Type.Literal('invoice_amount'), Type.Literal('specific_item_price')],
                      {
                        description:
                          'The amount on the quote to which the discount is applied.\n\n* invoice_amount -\n  The discount is applied to the invoice `sub_total`\n  .\n* specific_item_price -\n  The discount is applied to the `invoice.line_item.amount`\n  that corresponds to the item price specified by `item_price_id`\n  .\n',
                        examples: [null],
                        deprecated: false,
                      },
                    ),
                    { examples: [null] },
                  ),
                  item_price_id: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 100, examples: [null], deprecated: false }),
                      {
                        description:
                          'The [id of the item price](/docs/api/subscriptions/subscription-object#subscription_items_item_price_id)\nin the subscription to which the discount is to be applied. Relevant only when `apply_on`\n= `specific_item_price`.\n',
                        examples: [null],
                      },
                    ),
                  ),
                },
                { description: 'Parameters for discounts\n', examples: [null], deprecated: false },
              ),
            ),
            tax_providers_fields: Type.Optional(
              Type.Object(
                {
                  provider_name: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 50, examples: [null], deprecated: false }),
                      { description: 'Name of the tax provider.\n', examples: [null] },
                    ),
                  ),
                  field_id: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 50, examples: [null], deprecated: false }),
                      {
                        description:
                          'The unique identifier belonging to a tax vendor when they are onboarded with Chargebee.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  field_value: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 50, examples: [null], deprecated: false }),
                      {
                        description: 'The value of the corresponding tax field.\n',
                        examples: [null],
                      },
                    ),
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
  .get(
    '/quotes/:quote-id/quote_entitlements',
    describeRoute({
      tags: ['quotes'],
      summary: 'List Quote Entitlements',
      description:
        'Retrieves the list of `quote_entitlements` for the [quote](/docs/api/quotes).\n',
      operationId: 'list_quote_entitlements',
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
                        Type.Object(
                          { quote_entitlement: QuoteEntitlementSchema },
                          { examples: [null] },
                        ),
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
    validator('param', toStandardSchemaV1(Type.Object({ 'quote-id': Type.String() }))),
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
          entity_id: Type.Optional(
            Type.Object(
              { is: Type.Optional(Type.String({ minLength: 1, examples: [null] })) },
              { examples: [null], deprecated: false },
            ),
          ),
          start_date: Type.Optional(
            Type.Object(
              { on: Type.Optional(Type.String({ pattern: '^\\d{10}$', examples: [null] })) },
              { examples: ['1780252200'], deprecated: false },
            ),
          ),
          end_date: Type.Optional(
            Type.Object(
              { on: Type.Optional(Type.String({ pattern: '^\\d{10}$', examples: [null] })) },
              { examples: ['1782844200'], deprecated: false },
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
