import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  _400Schema,
  _403Schema,
  _422Schema,
  ConnectionsSchema,
  Error400Schema,
  Error403Schema,
  Error404Schema,
  Error422Schema,
  Error500Schema,
  FetchtypeSchema,
  InvoiceSchema,
  InvoiceConnectionDetailsSchema,
  InvoiceNumberSchema,
  InvoicesSchema,
  InvoicesCancel400Schema,
  InvoicesCancel422Schema,
  InvoicesCreate400Schema,
  InvoicesGenerateQrCode400Schema,
  InvoicesPayments400Schema,
  InvoicesPayments422Schema,
  InvoicesPaymentsDelete422Schema,
  InvoicesRefunds400Schema,
  InvoicesRefunds422Schema,
  InvoicesRemind400Schema,
  InvoicesRemind422Schema,
  InvoicesSearchInvoices400Schema,
  InvoicesUpdate400Schema,
  InvoicesUpdate422Schema,
  LinkDescriptionSchema,
  NotificationSchema,
  PaymentDetailSchema,
  PaymentReferenceSchema,
  QrConfigSchema,
  RefundDetailSchema,
  RefundReferenceSchema,
  SearchDataSchema,
  TemplateSchema,
  TemplatesSchema,
  TemplatesCreate400Schema,
  TemplatesCreate422Schema,
  TemplatesDelete403Schema,
  TemplatesGet403Schema,
  TemplatesUpdate400Schema,
  DefaultResponse,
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

export const v2Handler = new Hono()
  .get(
    '/v2/invoicing/invoices',
    describeRoute({
      summary: 'List invoices',
      description:
        'Lists invoices. To filter the invoices that appear in the response, you can specify one or more optional query parameters.',
      operationId: 'invoices.list',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP `200 OK` status code and a JSON response body that lists invoices with details.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvoicesSchema)) },
            'multipart/mixed': { schema: resolver(toStandardSchemaV1(InvoicesSchema)) },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error400Schema, _400Schema]))),
            },
            'multipart/mixed': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error400Schema, _400Schema]))),
            },
          },
        },
        '403': {
          description: 'Authorization Error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Error403Schema)) },
            'multipart/mixed': { schema: resolver(toStandardSchemaV1(Error403Schema)) },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) },
            'multipart/mixed': { schema: resolver(toStandardSchemaV1(Error500Schema)) },
          },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/invoicing/invoices/read'] }],
      tags: ['invoices'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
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
          total_required: Type.Optional(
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
          fields: Type.Optional(
            Type.String({
              pattern: '(?i)^(all|none)$',
              minLength: 0,
              maxLength: 2147483647,
              default: 'all',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/invoicing/invoices',
    describeRoute({
      summary: 'Create draft invoice',
      description:
        'Creates a draft invoice. To move the invoice from a draft to payable state, you must <a href="#invoices_send">send the invoice</a>.<br/><br/>In the JSON request body, include invoice details including merchant information. The <code>invoice</code> object must include an <code>items</code> array.<blockquote><strong>Note:</strong> The merchant that you specify in an invoice must have a PayPal account in good standing.</blockquote>.',
      operationId: 'invoices.create',
      responses: {
        '201': {
          description:
            'A successful request returns the HTTP `201 Created` status code. A JSON response body that shows invoice details is returned if you set <code>prefer=return=representation</code>.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvoiceSchema)) },
            'multipart/mixed': { schema: resolver(toStandardSchemaV1(InvoiceSchema)) },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([Error400Schema, InvoicesCreate400Schema])),
              ),
            },
            'multipart/mixed': {
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([Error400Schema, InvoicesCreate400Schema])),
              ),
            },
          },
        },
        '403': {
          description: 'Authorization Error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Error403Schema)) },
            'multipart/mixed': { schema: resolver(toStandardSchemaV1(Error403Schema)) },
          },
        },
        '422': {
          description: 'Unprocessable Entity.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error422Schema, _422Schema]))),
            },
            'multipart/mixed': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error422Schema, _422Schema]))),
            },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) },
            'multipart/mixed': { schema: resolver(toStandardSchemaV1(Error500Schema)) },
          },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/invoicing/invoices/readwrite'] }],
      tags: ['invoices'],
    }),
    validator('json', toStandardSchemaV1(InvoiceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/invoicing/invoices/:invoice_id/send',
    describeRoute({
      summary: 'Send invoice',
      description:
        'Sends or schedules an invoice, by ID, to be sent to a customer. The action depends on the invoice issue date:<ul><li>If the invoice issue date is current or in the past, sends the invoice immediately.</li><li>If the invoice issue date is in the future, schedules the invoice to be sent on that date.</li></ul>To suppress the merchant\'s email notification, set the `send_to_invoicer` body parameter to `false`. To send the invoice through a share link and not through PayPal, set the <code>send_to_recipient</code> parameter to <code>false</code> in the <code>notification</code> object. The <code>send_to_recipient</code> parameter does not apply to a future issue date because the invoice is scheduled to be sent through PayPal on that date.<blockquote><strong>Notes:</strong><ul><li>After you send an invoice, resending it has no effect.</li><li>To send a notification for updates, <a href="#invoices_update">update the invoice</a> and set the <code>send_to_recipient</code> body parameter to <code>true</code>.</li></ul></blockquote>',
      operationId: 'invoices.send',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP `200 OK` when the invoice issue date is current date.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LinkDescriptionSchema)) },
            'multipart/mixed': { schema: resolver(toStandardSchemaV1(LinkDescriptionSchema)) },
          },
        },
        '202': {
          description: 'The server has accepted the request and will execute it at a later time.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LinkDescriptionSchema)) },
            'multipart/mixed': { schema: resolver(toStandardSchemaV1(LinkDescriptionSchema)) },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Error400Schema)) },
            'multipart/mixed': { schema: resolver(toStandardSchemaV1(Error400Schema)) },
          },
        },
        '403': {
          description: 'Authorization Error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Error403Schema)) },
            'multipart/mixed': { schema: resolver(toStandardSchemaV1(Error403Schema)) },
          },
        },
        '404': {
          description: 'Resource Not Found.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Error404Schema)) },
            'multipart/mixed': { schema: resolver(toStandardSchemaV1(Error404Schema)) },
          },
        },
        '422': {
          description: 'Unprocessable Entity.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Error422Schema)) },
            'multipart/mixed': { schema: resolver(toStandardSchemaV1(Error422Schema)) },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) },
            'multipart/mixed': { schema: resolver(toStandardSchemaV1(Error500Schema)) },
          },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/invoicing/invoices/readwrite'] }],
      tags: ['invoices'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          invoice_id: Type.String({ pattern: '^.*$', minLength: 0, maxLength: 2147483647 }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(NotificationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/invoicing/invoices/:invoice_id/remind',
    describeRoute({
      summary: 'Send invoice reminder',
      description:
        'Sends a reminder to the payer about an invoice, by ID. In the JSON request body, include a `notification` object that defines the subject of the reminder and other details. <blockquote><strong>Notes:</strong><ul><li>API caller can send only 2 reminders in a day.</li></ul></blockquote>.',
      operationId: 'invoices.remind',
      responses: {
        '204': {
          description:
            'A successful request returns the HTTP `204 No Content` status code with no JSON response body.',
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([Error400Schema, InvoicesRemind400Schema])),
              ),
            },
            'multipart/mixed': {
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([Error400Schema, InvoicesRemind400Schema])),
              ),
            },
          },
        },
        '403': {
          description: 'Authorization Error.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error403Schema, _403Schema]))),
            },
            'multipart/mixed': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error403Schema, _403Schema]))),
            },
          },
        },
        '404': {
          description: 'Resource Not Found.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Error404Schema)) },
            'multipart/mixed': { schema: resolver(toStandardSchemaV1(Error404Schema)) },
          },
        },
        '422': {
          description: 'Unprocessable Entity.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([Error422Schema, InvoicesRemind422Schema])),
              ),
            },
            'multipart/mixed': {
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([Error422Schema, InvoicesRemind422Schema])),
              ),
            },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) },
            'multipart/mixed': { schema: resolver(toStandardSchemaV1(Error500Schema)) },
          },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/invoicing/invoices/readwrite'] }],
      tags: ['invoices'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          invoice_id: Type.String({ pattern: '^.*$', minLength: 0, maxLength: 2147483647 }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(NotificationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/invoicing/invoices/:invoice_id/cancel',
    describeRoute({
      summary: 'Cancel sent invoice',
      description:
        'Cancels a sent invoice, by ID, and, optionally, sends a notification about the cancellation to the payer, merchant, and CC: emails.',
      operationId: 'invoices.cancel',
      responses: {
        '204': {
          description:
            'A successful request returns the HTTP `204 No Content` status code with no JSON response body.',
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([Error400Schema, InvoicesCancel400Schema])),
              ),
            },
          },
        },
        '403': {
          description: 'Authorization Error.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error403Schema, _403Schema]))),
            },
          },
        },
        '404': {
          description: 'Resource Not Found.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error404Schema)) } },
        },
        '422': {
          description: 'Unprocessable Entity.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([Error422Schema, InvoicesCancel422Schema])),
              ),
            },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/invoicing/invoices/readwrite'] }],
      tags: ['invoices'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          invoice_id: Type.String({ pattern: '^.*$', minLength: 0, maxLength: 2147483647 }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(NotificationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/invoicing/invoices/:invoice_id/payments',
    describeRoute({
      summary: 'Record payment for invoice',
      description:
        'Records a payment for the invoice. If no payment is due, the invoice is marked as `PAID`. Otherwise, the invoice is marked as `PARTIALLY PAID`.',
      operationId: 'invoices.payments',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP `200 Created` status code and a reference to the recorded payment.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PaymentReferenceSchema)) },
            'multipart/mixed': { schema: resolver(toStandardSchemaV1(PaymentReferenceSchema)) },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([Error400Schema, InvoicesPayments400Schema])),
              ),
            },
            'multipart/mixed': {
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([Error400Schema, InvoicesPayments400Schema])),
              ),
            },
          },
        },
        '403': {
          description: 'Authorization Error.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error403Schema, _403Schema]))),
            },
            'multipart/mixed': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error403Schema, _403Schema]))),
            },
          },
        },
        '404': {
          description: 'Resource Not Found.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Error404Schema)) },
            'multipart/mixed': { schema: resolver(toStandardSchemaV1(Error404Schema)) },
          },
        },
        '422': {
          description: 'Unprocessable Entity.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([Error422Schema, InvoicesPayments422Schema])),
              ),
            },
            'multipart/mixed': {
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([Error422Schema, InvoicesPayments422Schema])),
              ),
            },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) },
            'multipart/mixed': { schema: resolver(toStandardSchemaV1(Error500Schema)) },
          },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/invoicing/invoices/readwrite'] }],
      tags: ['invoices'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          invoice_id: Type.String({ pattern: '^.*$', minLength: 0, maxLength: 2147483647 }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PaymentDetailSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/invoicing/invoices/:invoice_id/payments/:transaction_id',
    describeRoute({
      summary: 'Delete external payment',
      description: 'Deletes an external payment, by invoice ID and transaction ID.',
      operationId: 'invoices.payments-delete',
      responses: {
        '204': {
          description:
            'A successful request returns the HTTP `204 No Content` status code with no JSON response body.',
        },
        '400': {
          description: 'Invalid request.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error400Schema)) } },
        },
        '403': {
          description: 'Authorization Error.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error403Schema, _403Schema]))),
            },
          },
        },
        '404': {
          description: 'Resource Not Found.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error404Schema)) } },
        },
        '422': {
          description: 'Unprocessable Entity.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([Error422Schema, InvoicesPaymentsDelete422Schema]),
                ),
              ),
            },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/invoicing/invoices/readwrite'] }],
      tags: ['invoices'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          invoice_id: Type.String({ pattern: '^.*$', minLength: 0, maxLength: 2147483647 }),
          transaction_id: Type.String({ pattern: '^.*$', minLength: 0, maxLength: 2147483647 }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/invoicing/invoices/:invoice_id/refunds',
    describeRoute({
      summary: 'Record refund for invoice',
      description:
        'Records a refund for the invoice. If all payments are refunded, the invoice is marked as `REFUNDED`. Otherwise, the invoice is marked as `PARTIALLY REFUNDED`.',
      operationId: 'invoices.refunds',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP `200 Created` status code and a reference to the recorded refund.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RefundReferenceSchema)) },
            'multipart/mixed': { schema: resolver(toStandardSchemaV1(RefundReferenceSchema)) },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([Error400Schema, InvoicesRefunds400Schema])),
              ),
            },
            'multipart/mixed': {
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([Error400Schema, InvoicesRefunds400Schema])),
              ),
            },
          },
        },
        '403': {
          description: 'Authorization Error.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error403Schema, _403Schema]))),
            },
            'multipart/mixed': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error403Schema, _403Schema]))),
            },
          },
        },
        '404': {
          description: 'Resource Not Found.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Error404Schema)) },
            'multipart/mixed': { schema: resolver(toStandardSchemaV1(Error404Schema)) },
          },
        },
        '422': {
          description: 'Unprocessable Entity.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([Error422Schema, InvoicesRefunds422Schema])),
              ),
            },
            'multipart/mixed': {
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([Error422Schema, InvoicesRefunds422Schema])),
              ),
            },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) },
            'multipart/mixed': { schema: resolver(toStandardSchemaV1(Error500Schema)) },
          },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/invoicing/invoices/readwrite'] }],
      tags: ['invoices'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          invoice_id: Type.String({ pattern: '^.*$', minLength: 0, maxLength: 2147483647 }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(RefundDetailSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/invoicing/invoices/:invoice_id/refunds/:transaction_id',
    describeRoute({
      summary: 'Delete external refund',
      description: 'Deletes an external refund, by invoice ID and transaction ID.',
      operationId: 'invoices.refunds-delete',
      responses: {
        '204': {
          description:
            'A successful request returns the HTTP `204 No Content` status code with no JSON response body.',
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Error400Schema)) },
            'multipart/mixed': { schema: resolver(toStandardSchemaV1(Error400Schema)) },
          },
        },
        '403': {
          description: 'Authorization Error.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error403Schema, _403Schema]))),
            },
            'multipart/mixed': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error403Schema, _403Schema]))),
            },
          },
        },
        '404': {
          description: 'Resource Not Found.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Error404Schema)) },
            'multipart/mixed': { schema: resolver(toStandardSchemaV1(Error404Schema)) },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) },
            'multipart/mixed': { schema: resolver(toStandardSchemaV1(Error500Schema)) },
          },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/invoicing/invoices/readwrite'] }],
      tags: ['invoices'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          invoice_id: Type.String({ pattern: '^.*$', minLength: 0, maxLength: 2147483647 }),
          transaction_id: Type.String({ pattern: '^.*$', minLength: 0, maxLength: 2147483647 }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/invoicing/invoices/:invoice_id/generate-qr-code',
    describeRoute({
      summary: 'Generate QR code',
      description:
        'Generates a QR code for an invoice, by ID. The QR code is a PNG image in <a href="https://www.base64encode.org/">Base64-encoded</a> format that corresponds to the invoice ID. You can generate a QR code for an invoice and add it to a paper or PDF invoice. When customers use their mobile devices to scan the QR code, they are redirected to the PayPal mobile payment flow where they can view the invoice and pay online with PayPal or a credit card. Before you get a QR code, you must <a href="#invoices_create">create an invoice</a> and <a href="#invoices_send">send an invoice</a> to move the invoice from a draft to payable state. Do not include an email address if you do not want the invoice emailed.',
      operationId: 'invoices.generate-qr-code',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP `200 OK` status code and a JSON response body that shows the QR code as a PNG image.',
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'multipart/mixed': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([Error400Schema, InvoicesGenerateQrCode400Schema]),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Authorization Error.',
          content: {
            'multipart/mixed': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error403Schema, _403Schema]))),
            },
          },
        },
        '404': {
          description: 'Resource Not Found.',
          content: { 'multipart/mixed': { schema: resolver(toStandardSchemaV1(Error404Schema)) } },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: { 'multipart/mixed': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/invoicing/invoices/readwrite'] }],
      tags: ['invoices'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          invoice_id: Type.String({ pattern: '^.*$', minLength: 0, maxLength: 2147483647 }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(QrConfigSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/invoicing/generate-next-invoice-number',
    describeRoute({
      summary: 'Generate invoice number',
      description:
        'Generates the next invoice number that is available to the merchant. The next invoice number uses the prefix and suffix from the last invoice number and increments the number by one. For example, the next invoice number after `INVOICE-1234` is `INVOICE-1235`.',
      operationId: 'invoicing.generate-next-invoice-number',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP `200 OK` status code and a JSON response body that shows the next invoice number.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvoiceNumberSchema)) },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error400Schema)) } },
        },
        '403': {
          description: 'Authorization Error.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error403Schema)) } },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/invoicing/invoices/readwrite'] }],
      tags: ['invoices'],
    }),
    validator('json', toStandardSchemaV1(FetchtypeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/invoicing/invoices/:invoice_id',
    describeRoute({
      summary: 'Show invoice details',
      description: 'Shows details for an invoice, by ID.',
      operationId: 'invoices.get',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP `200 OK` status code and a JSON response body that shows invoice details.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(InvoiceSchema)) } },
        },
        '400': {
          description: 'Invalid request.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error400Schema)) } },
        },
        '403': {
          description: 'Authorization Error.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error403Schema, _403Schema]))),
            },
          },
        },
        '404': {
          description: 'Resource Not Found.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error404Schema)) } },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/invoicing/invoices/read'] }],
      tags: ['invoices'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          invoice_id: Type.String({ pattern: '^.*$', minLength: 0, maxLength: 2147483647 }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/invoicing/invoices/:invoice_id',
    describeRoute({
      summary: 'Fully update invoice',
      description:
        'Fully updates an invoice, by ID. In the JSON request body, include a complete `invoice` object. This call does not support partial updates. <blockquote><strong>Notes:</strong><ul><li>API caller can change/modify recipient only 2 times in 72 hours.</li></ul></blockquote>.',
      operationId: 'invoices.update',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP `200 OK` status code. A JSON response body that shows invoice details is returned if you set <code>prefer=return=representation</code>.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvoiceSchema)) },
            'multipart/mixed': { schema: resolver(toStandardSchemaV1(InvoiceSchema)) },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([Error400Schema, InvoicesUpdate400Schema])),
              ),
            },
            'multipart/mixed': {
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([Error400Schema, InvoicesUpdate400Schema])),
              ),
            },
          },
        },
        '403': {
          description: 'Authorization Error.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error403Schema, _403Schema]))),
            },
            'multipart/mixed': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error403Schema, _403Schema]))),
            },
          },
        },
        '404': {
          description: 'Resource Not Found.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Error404Schema)) },
            'multipart/mixed': { schema: resolver(toStandardSchemaV1(Error404Schema)) },
          },
        },
        '422': {
          description: 'Unprocessable Entity.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([Error422Schema, InvoicesUpdate422Schema])),
              ),
            },
            'multipart/mixed': {
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([Error422Schema, InvoicesUpdate422Schema])),
              ),
            },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) },
            'multipart/mixed': { schema: resolver(toStandardSchemaV1(Error500Schema)) },
          },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/invoicing/invoices/readwrite'] }],
      tags: ['invoices'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          invoice_id: Type.String({ pattern: '^.*$', minLength: 0, maxLength: 2147483647 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          send_to_recipient: Type.Optional(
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
          send_to_invoicer: Type.Optional(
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
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(InvoiceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/invoicing/invoices/:invoice_id',
    describeRoute({
      summary: 'Delete invoice',
      description:
        'Deletes a draft or scheduled invoice, by ID. Deletes invoices in the draft or scheduled state only. For invoices that have already been sent, you can <a href="/docs/api/invoicing/v2/#invoices_cancel">cancel the invoice</a>. After you delete a draft or scheduled invoice, you can no longer use it or show its details. However, you can reuse its invoice number.',
      operationId: 'invoices.delete',
      responses: {
        '204': {
          description:
            'A successful request returns the HTTP `204 No Content` status code with no JSON response body.',
        },
        '400': {
          description: 'Invalid request.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error400Schema)) } },
        },
        '403': {
          description: 'Authorization Error.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error403Schema, _403Schema]))),
            },
          },
        },
        '404': {
          description: 'Resource Not Found.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error404Schema)) } },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/invoicing/invoices/readwrite'] }],
      tags: ['invoices'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          invoice_id: Type.String({ pattern: '^.*$', minLength: 0, maxLength: 2147483647 }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/invoicing/search-invoices',
    describeRoute({
      summary: 'Search for invoices',
      description:
        'Searches for and lists invoices that match search criteria. If you pass multiple criteria, the response lists invoices that match all criteria.',
      operationId: 'invoices.search-invoices',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP `200 OK` status code and a JSON response body that lists the invoices that match the search criteria.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvoicesSchema)) },
            'multipart/mixed': { schema: resolver(toStandardSchemaV1(InvoicesSchema)) },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([Error400Schema, InvoicesSearchInvoices400Schema]),
                ),
              ),
            },
            'multipart/mixed': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([Error400Schema, InvoicesSearchInvoices400Schema]),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Authorization Error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Error403Schema)) },
            'multipart/mixed': { schema: resolver(toStandardSchemaV1(Error403Schema)) },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) },
            'multipart/mixed': { schema: resolver(toStandardSchemaV1(Error500Schema)) },
          },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/invoicing/invoices/read'] }],
      tags: ['search-invoices'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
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
          total_required: Type.Optional(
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
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SearchDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/invoicing/templates',
    describeRoute({
      summary: 'List templates',
      description:
        "Lists merchant-created templates with associated details. The associated details include the emails, addresses, and phone numbers from the user's PayPal profile.<br/>The user can select which values to show in the business information section of their template.",
      operationId: 'templates.list',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP `200 OK` status code and a JSON response body that lists invoices.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TemplatesSchema)) },
            'multipart/mixed': { schema: resolver(toStandardSchemaV1(TemplatesSchema)) },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error400Schema, _400Schema]))),
            },
            'multipart/mixed': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error400Schema, _400Schema]))),
            },
          },
        },
        '403': {
          description: 'Authorization Error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Error403Schema)) },
            'multipart/mixed': { schema: resolver(toStandardSchemaV1(Error403Schema)) },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) },
            'multipart/mixed': { schema: resolver(toStandardSchemaV1(Error500Schema)) },
          },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/invoicing/invoices/read'] }],
      tags: ['templates'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(
            Type.String({
              pattern: '(?i)^(all|none)$',
              minLength: 0,
              maxLength: 2147483647,
              default: 'all',
            }),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/invoicing/templates',
    describeRoute({
      summary: 'Create template',
      description:
        'Creates an invoice template. You can use details from this template to create an invoice. You can create up to 50 templates.<blockquote><strong>Note:</strong> Every merchant starts with three PayPal system templates that are optimized for the unit type billed. The template includes `Quantity`, `Hours`, and `Amount`.</blockquote>',
      operationId: 'templates.create',
      responses: {
        '201': {
          description:
            'A successful request returns the HTTP `201 Created` status code. A JSON response body that shows template details is returned if you set <code>prefer=return=representation</code>.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TemplateSchema)) },
            'multipart/mixed': { schema: resolver(toStandardSchemaV1(TemplateSchema)) },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([Error400Schema, TemplatesCreate400Schema])),
              ),
            },
            'multipart/mixed': {
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([Error400Schema, TemplatesCreate400Schema])),
              ),
            },
          },
        },
        '403': {
          description: 'Authorization Error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Error403Schema)) },
            'multipart/mixed': { schema: resolver(toStandardSchemaV1(Error403Schema)) },
          },
        },
        '422': {
          description: 'Unprocessable Entity.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([Error422Schema, TemplatesCreate422Schema])),
              ),
            },
            'multipart/mixed': {
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([Error422Schema, TemplatesCreate422Schema])),
              ),
            },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) },
            'multipart/mixed': { schema: resolver(toStandardSchemaV1(Error500Schema)) },
          },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/invoicing/invoices/readwrite'] }],
      tags: ['templates'],
    }),
    validator('json', toStandardSchemaV1(TemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/invoicing/templates/:template_id',
    describeRoute({
      summary: 'Show template details',
      description: 'Shows details for a template, by ID.',
      operationId: 'templates.get',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP `200 OK` status code and a JSON response body that shows template details.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TemplateSchema)) },
            'multipart/mixed': { schema: resolver(toStandardSchemaV1(TemplateSchema)) },
          },
        },
        '403': {
          description: 'Authorization Error.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([Error403Schema, TemplatesGet403Schema])),
              ),
            },
            'multipart/mixed': {
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([Error403Schema, TemplatesGet403Schema])),
              ),
            },
          },
        },
        '404': {
          description: 'Resource Not Found.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Error404Schema)) },
            'multipart/mixed': { schema: resolver(toStandardSchemaV1(Error404Schema)) },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) },
            'multipart/mixed': { schema: resolver(toStandardSchemaV1(Error500Schema)) },
          },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/invoicing/invoices/read'] }],
      tags: ['templates'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          template_id: Type.String({ pattern: '^.*$', minLength: 0, maxLength: 2147483647 }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/invoicing/templates/:template_id',
    describeRoute({
      summary: 'Fully update template',
      description:
        'Fully updates a template, by ID. In the JSON request body, include a complete `template` object. This call does not support partial updates.',
      operationId: 'templates.update',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP `200 OK` status code. A JSON response body that shows template details is returned if you set <code>prefer=return=representation</code>.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TemplateSchema)) } },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([Error400Schema, TemplatesUpdate400Schema])),
              ),
            },
          },
        },
        '403': {
          description: 'Authorization Error.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error403Schema, _403Schema]))),
            },
          },
        },
        '404': {
          description: 'Resource Not Found.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error404Schema)) } },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/invoicing/invoices/readwrite'] }],
      tags: ['templates'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          template_id: Type.String({ pattern: '^.*$', minLength: 0, maxLength: 2147483647 }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(TemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/invoicing/templates/:template_id',
    describeRoute({
      summary: 'Delete template',
      description: 'Deletes a template, by ID.',
      operationId: 'templates.delete',
      responses: {
        '204': {
          description:
            'A successful request returns the HTTP `204 No Content` status code with no JSON response body.',
        },
        '403': {
          description: 'Authorization Error.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([Error403Schema, TemplatesDelete403Schema])),
              ),
            },
            'multipart/mixed': {
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([Error403Schema, TemplatesDelete403Schema])),
              ),
            },
          },
        },
        '404': {
          description: 'Resource Not Found.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Error404Schema)) },
            'multipart/mixed': { schema: resolver(toStandardSchemaV1(Error404Schema)) },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) },
            'multipart/mixed': { schema: resolver(toStandardSchemaV1(Error500Schema)) },
          },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/invoicing/invoices/readwrite'] }],
      tags: ['templates'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          template_id: Type.String({ pattern: '^.*$', minLength: 0, maxLength: 2147483647 }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/invoicing/accounting-sync/merchant/connections',
    describeRoute({
      summary: 'List Connections.',
      description: 'Lists connections to accounting platforms per merchant.',
      operationId: 'connections.get',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP `200 OK` status code and a JSON response body.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectionsSchema)) },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error400Schema)) } },
        },
        '403': {
          description: 'Authorization Error.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error403Schema)) } },
        },
        '404': {
          description: 'Resource Not Found.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error404Schema)) } },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
        },
        default: DefaultResponse,
      },
      security: [
        {
          Oauth2: [
            'https://uri.paypal.com/services/invoicing/invoices/read',
            'https://uri.paypal.com/services/invoicing/invoices/readwrite',
            'https://uri.paypal.com/services/invoicing/internal',
          ],
        },
      ],
      tags: ['connections'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/invoicing/accounting-sync/invoices/:id/connections',
    describeRoute({
      summary: 'List Connection Status for an Invoice.',
      description: 'Lists connections to accounting platforms per invoice.',
      operationId: 'invoice_connection_details.get',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP `200 OK` status code and a JSON response body.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvoiceConnectionDetailsSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error400Schema)) } },
        },
        '403': {
          description: 'Authorization Error.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error403Schema)) } },
        },
        '404': {
          description: 'Resource Not Found.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error404Schema)) } },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
        },
        default: DefaultResponse,
      },
      security: [
        {
          Oauth2: [
            'https://uri.paypal.com/services/invoicing/invoices/read',
            'https://uri.paypal.com/services/invoicing/invoices/readwrite',
            'https://uri.paypal.com/services/invoicing/internal',
          ],
        },
      ],
      tags: ['invoice-connection-details'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ id: Type.String({ pattern: '^[0-9]+$', minLength: 1, maxLength: 24 }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
