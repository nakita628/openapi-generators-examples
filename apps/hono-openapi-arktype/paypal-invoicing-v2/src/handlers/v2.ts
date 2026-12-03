import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
            'application/json': { schema: resolver(InvoicesSchema) },
            'multipart/mixed': { schema: resolver(InvoicesSchema) },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': { schema: resolver(type(Error400Schema).and(_400Schema)) },
            'multipart/mixed': { schema: resolver(type(Error400Schema).and(_400Schema)) },
          },
        },
        '403': {
          description: 'Authorization Error.',
          content: {
            'application/json': { schema: resolver(Error403Schema) },
            'multipart/mixed': { schema: resolver(Error403Schema) },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: {
            'application/json': { schema: resolver(Error500Schema) },
            'multipart/mixed': { schema: resolver(Error500Schema) },
          },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/invoicing/invoices/read'] }],
      tags: ['invoices'],
    }),
    validator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'total_required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'fields?': type('string')
          .and(/(?i)^(all|none)$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
          ),
      }),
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
            'application/json': { schema: resolver(InvoiceSchema) },
            'multipart/mixed': { schema: resolver(InvoiceSchema) },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(type(Error400Schema).and(InvoicesCreate400Schema)),
            },
            'multipart/mixed': {
              schema: resolver(type(Error400Schema).and(InvoicesCreate400Schema)),
            },
          },
        },
        '403': {
          description: 'Authorization Error.',
          content: {
            'application/json': { schema: resolver(Error403Schema) },
            'multipart/mixed': { schema: resolver(Error403Schema) },
          },
        },
        '422': {
          description: 'Unprocessable Entity.',
          content: {
            'application/json': { schema: resolver(type(Error422Schema).and(_422Schema)) },
            'multipart/mixed': { schema: resolver(type(Error422Schema).and(_422Schema)) },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: {
            'application/json': { schema: resolver(Error500Schema) },
            'multipart/mixed': { schema: resolver(Error500Schema) },
          },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/invoicing/invoices/readwrite'] }],
      tags: ['invoices'],
    }),
    validator('json', InvoiceSchema),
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
            'application/json': { schema: resolver(LinkDescriptionSchema) },
            'multipart/mixed': { schema: resolver(LinkDescriptionSchema) },
          },
        },
        '202': {
          description: 'The server has accepted the request and will execute it at a later time.',
          content: {
            'application/json': { schema: resolver(LinkDescriptionSchema) },
            'multipart/mixed': { schema: resolver(LinkDescriptionSchema) },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': { schema: resolver(Error400Schema) },
            'multipart/mixed': { schema: resolver(Error400Schema) },
          },
        },
        '403': {
          description: 'Authorization Error.',
          content: {
            'application/json': { schema: resolver(Error403Schema) },
            'multipart/mixed': { schema: resolver(Error403Schema) },
          },
        },
        '404': {
          description: 'Resource Not Found.',
          content: {
            'application/json': { schema: resolver(Error404Schema) },
            'multipart/mixed': { schema: resolver(Error404Schema) },
          },
        },
        '422': {
          description: 'Unprocessable Entity.',
          content: {
            'application/json': { schema: resolver(Error422Schema) },
            'multipart/mixed': { schema: resolver(Error422Schema) },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: {
            'application/json': { schema: resolver(Error500Schema) },
            'multipart/mixed': { schema: resolver(Error500Schema) },
          },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/invoicing/invoices/readwrite'] }],
      tags: ['invoices'],
    }),
    validator(
      'param',
      type({
        invoice_id: type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
          ),
      }),
    ),
    validator('json', NotificationSchema),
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
              schema: resolver(type(Error400Schema).and(InvoicesRemind400Schema)),
            },
            'multipart/mixed': {
              schema: resolver(type(Error400Schema).and(InvoicesRemind400Schema)),
            },
          },
        },
        '403': {
          description: 'Authorization Error.',
          content: {
            'application/json': { schema: resolver(type(Error403Schema).and(_403Schema)) },
            'multipart/mixed': { schema: resolver(type(Error403Schema).and(_403Schema)) },
          },
        },
        '404': {
          description: 'Resource Not Found.',
          content: {
            'application/json': { schema: resolver(Error404Schema) },
            'multipart/mixed': { schema: resolver(Error404Schema) },
          },
        },
        '422': {
          description: 'Unprocessable Entity.',
          content: {
            'application/json': {
              schema: resolver(type(Error422Schema).and(InvoicesRemind422Schema)),
            },
            'multipart/mixed': {
              schema: resolver(type(Error422Schema).and(InvoicesRemind422Schema)),
            },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: {
            'application/json': { schema: resolver(Error500Schema) },
            'multipart/mixed': { schema: resolver(Error500Schema) },
          },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/invoicing/invoices/readwrite'] }],
      tags: ['invoices'],
    }),
    validator(
      'param',
      type({
        invoice_id: type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
          ),
      }),
    ),
    validator('json', NotificationSchema),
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
              schema: resolver(type(Error400Schema).and(InvoicesCancel400Schema)),
            },
          },
        },
        '403': {
          description: 'Authorization Error.',
          content: {
            'application/json': { schema: resolver(type(Error403Schema).and(_403Schema)) },
          },
        },
        '404': {
          description: 'Resource Not Found.',
          content: { 'application/json': { schema: resolver(Error404Schema) } },
        },
        '422': {
          description: 'Unprocessable Entity.',
          content: {
            'application/json': {
              schema: resolver(type(Error422Schema).and(InvoicesCancel422Schema)),
            },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: { 'application/json': { schema: resolver(Error500Schema) } },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/invoicing/invoices/readwrite'] }],
      tags: ['invoices'],
    }),
    validator(
      'param',
      type({
        invoice_id: type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
          ),
      }),
    ),
    validator('json', NotificationSchema),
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
            'application/json': { schema: resolver(PaymentReferenceSchema) },
            'multipart/mixed': { schema: resolver(PaymentReferenceSchema) },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(type(Error400Schema).and(InvoicesPayments400Schema)),
            },
            'multipart/mixed': {
              schema: resolver(type(Error400Schema).and(InvoicesPayments400Schema)),
            },
          },
        },
        '403': {
          description: 'Authorization Error.',
          content: {
            'application/json': { schema: resolver(type(Error403Schema).and(_403Schema)) },
            'multipart/mixed': { schema: resolver(type(Error403Schema).and(_403Schema)) },
          },
        },
        '404': {
          description: 'Resource Not Found.',
          content: {
            'application/json': { schema: resolver(Error404Schema) },
            'multipart/mixed': { schema: resolver(Error404Schema) },
          },
        },
        '422': {
          description: 'Unprocessable Entity.',
          content: {
            'application/json': {
              schema: resolver(type(Error422Schema).and(InvoicesPayments422Schema)),
            },
            'multipart/mixed': {
              schema: resolver(type(Error422Schema).and(InvoicesPayments422Schema)),
            },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: {
            'application/json': { schema: resolver(Error500Schema) },
            'multipart/mixed': { schema: resolver(Error500Schema) },
          },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/invoicing/invoices/readwrite'] }],
      tags: ['invoices'],
    }),
    validator(
      'param',
      type({
        invoice_id: type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
          ),
      }),
    ),
    validator('json', PaymentDetailSchema),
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
          content: { 'application/json': { schema: resolver(Error400Schema) } },
        },
        '403': {
          description: 'Authorization Error.',
          content: {
            'application/json': { schema: resolver(type(Error403Schema).and(_403Schema)) },
          },
        },
        '404': {
          description: 'Resource Not Found.',
          content: { 'application/json': { schema: resolver(Error404Schema) } },
        },
        '422': {
          description: 'Unprocessable Entity.',
          content: {
            'application/json': {
              schema: resolver(type(Error422Schema).and(InvoicesPaymentsDelete422Schema)),
            },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: { 'application/json': { schema: resolver(Error500Schema) } },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/invoicing/invoices/readwrite'] }],
      tags: ['invoices'],
    }),
    validator(
      'param',
      type({
        invoice_id: type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
          ),
        transaction_id: type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
          ),
      }),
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
            'application/json': { schema: resolver(RefundReferenceSchema) },
            'multipart/mixed': { schema: resolver(RefundReferenceSchema) },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(type(Error400Schema).and(InvoicesRefunds400Schema)),
            },
            'multipart/mixed': {
              schema: resolver(type(Error400Schema).and(InvoicesRefunds400Schema)),
            },
          },
        },
        '403': {
          description: 'Authorization Error.',
          content: {
            'application/json': { schema: resolver(type(Error403Schema).and(_403Schema)) },
            'multipart/mixed': { schema: resolver(type(Error403Schema).and(_403Schema)) },
          },
        },
        '404': {
          description: 'Resource Not Found.',
          content: {
            'application/json': { schema: resolver(Error404Schema) },
            'multipart/mixed': { schema: resolver(Error404Schema) },
          },
        },
        '422': {
          description: 'Unprocessable Entity.',
          content: {
            'application/json': {
              schema: resolver(type(Error422Schema).and(InvoicesRefunds422Schema)),
            },
            'multipart/mixed': {
              schema: resolver(type(Error422Schema).and(InvoicesRefunds422Schema)),
            },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: {
            'application/json': { schema: resolver(Error500Schema) },
            'multipart/mixed': { schema: resolver(Error500Schema) },
          },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/invoicing/invoices/readwrite'] }],
      tags: ['invoices'],
    }),
    validator(
      'param',
      type({
        invoice_id: type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
          ),
      }),
    ),
    validator('json', RefundDetailSchema),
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
            'application/json': { schema: resolver(Error400Schema) },
            'multipart/mixed': { schema: resolver(Error400Schema) },
          },
        },
        '403': {
          description: 'Authorization Error.',
          content: {
            'application/json': { schema: resolver(type(Error403Schema).and(_403Schema)) },
            'multipart/mixed': { schema: resolver(type(Error403Schema).and(_403Schema)) },
          },
        },
        '404': {
          description: 'Resource Not Found.',
          content: {
            'application/json': { schema: resolver(Error404Schema) },
            'multipart/mixed': { schema: resolver(Error404Schema) },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: {
            'application/json': { schema: resolver(Error500Schema) },
            'multipart/mixed': { schema: resolver(Error500Schema) },
          },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/invoicing/invoices/readwrite'] }],
      tags: ['invoices'],
    }),
    validator(
      'param',
      type({
        invoice_id: type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
          ),
        transaction_id: type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
          ),
      }),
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
              schema: resolver(type(Error400Schema).and(InvoicesGenerateQrCode400Schema)),
            },
          },
        },
        '403': {
          description: 'Authorization Error.',
          content: {
            'multipart/mixed': { schema: resolver(type(Error403Schema).and(_403Schema)) },
          },
        },
        '404': {
          description: 'Resource Not Found.',
          content: { 'multipart/mixed': { schema: resolver(Error404Schema) } },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: { 'multipart/mixed': { schema: resolver(Error500Schema) } },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/invoicing/invoices/readwrite'] }],
      tags: ['invoices'],
    }),
    validator(
      'param',
      type({
        invoice_id: type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
          ),
      }),
    ),
    validator('json', QrConfigSchema),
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
          content: { 'application/json': { schema: resolver(InvoiceNumberSchema) } },
        },
        '400': {
          description: 'Invalid request.',
          content: { 'application/json': { schema: resolver(Error400Schema) } },
        },
        '403': {
          description: 'Authorization Error.',
          content: { 'application/json': { schema: resolver(Error403Schema) } },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: { 'application/json': { schema: resolver(Error500Schema) } },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/invoicing/invoices/readwrite'] }],
      tags: ['invoices'],
    }),
    validator('json', FetchtypeSchema),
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
          content: { 'application/json': { schema: resolver(InvoiceSchema) } },
        },
        '400': {
          description: 'Invalid request.',
          content: { 'application/json': { schema: resolver(Error400Schema) } },
        },
        '403': {
          description: 'Authorization Error.',
          content: {
            'application/json': { schema: resolver(type(Error403Schema).and(_403Schema)) },
          },
        },
        '404': {
          description: 'Resource Not Found.',
          content: { 'application/json': { schema: resolver(Error404Schema) } },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: { 'application/json': { schema: resolver(Error500Schema) } },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/invoicing/invoices/read'] }],
      tags: ['invoices'],
    }),
    validator(
      'param',
      type({
        invoice_id: type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
          ),
      }),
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
            'application/json': { schema: resolver(InvoiceSchema) },
            'multipart/mixed': { schema: resolver(InvoiceSchema) },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(type(Error400Schema).and(InvoicesUpdate400Schema)),
            },
            'multipart/mixed': {
              schema: resolver(type(Error400Schema).and(InvoicesUpdate400Schema)),
            },
          },
        },
        '403': {
          description: 'Authorization Error.',
          content: {
            'application/json': { schema: resolver(type(Error403Schema).and(_403Schema)) },
            'multipart/mixed': { schema: resolver(type(Error403Schema).and(_403Schema)) },
          },
        },
        '404': {
          description: 'Resource Not Found.',
          content: {
            'application/json': { schema: resolver(Error404Schema) },
            'multipart/mixed': { schema: resolver(Error404Schema) },
          },
        },
        '422': {
          description: 'Unprocessable Entity.',
          content: {
            'application/json': {
              schema: resolver(type(Error422Schema).and(InvoicesUpdate422Schema)),
            },
            'multipart/mixed': {
              schema: resolver(type(Error422Schema).and(InvoicesUpdate422Schema)),
            },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: {
            'application/json': { schema: resolver(Error500Schema) },
            'multipart/mixed': { schema: resolver(Error500Schema) },
          },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/invoicing/invoices/readwrite'] }],
      tags: ['invoices'],
    }),
    validator(
      'param',
      type({
        invoice_id: type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        'send_to_recipient?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'send_to_invoicer?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('json', InvoiceSchema),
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
          content: { 'application/json': { schema: resolver(Error400Schema) } },
        },
        '403': {
          description: 'Authorization Error.',
          content: {
            'application/json': { schema: resolver(type(Error403Schema).and(_403Schema)) },
          },
        },
        '404': {
          description: 'Resource Not Found.',
          content: { 'application/json': { schema: resolver(Error404Schema) } },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: { 'application/json': { schema: resolver(Error500Schema) } },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/invoicing/invoices/readwrite'] }],
      tags: ['invoices'],
    }),
    validator(
      'param',
      type({
        invoice_id: type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
          ),
      }),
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
            'application/json': { schema: resolver(InvoicesSchema) },
            'multipart/mixed': { schema: resolver(InvoicesSchema) },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(type(Error400Schema).and(InvoicesSearchInvoices400Schema)),
            },
            'multipart/mixed': {
              schema: resolver(type(Error400Schema).and(InvoicesSearchInvoices400Schema)),
            },
          },
        },
        '403': {
          description: 'Authorization Error.',
          content: {
            'application/json': { schema: resolver(Error403Schema) },
            'multipart/mixed': { schema: resolver(Error403Schema) },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: {
            'application/json': { schema: resolver(Error500Schema) },
            'multipart/mixed': { schema: resolver(Error500Schema) },
          },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/invoicing/invoices/read'] }],
      tags: ['search-invoices'],
    }),
    validator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'total_required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('json', SearchDataSchema),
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
            'application/json': { schema: resolver(TemplatesSchema) },
            'multipart/mixed': { schema: resolver(TemplatesSchema) },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': { schema: resolver(type(Error400Schema).and(_400Schema)) },
            'multipart/mixed': { schema: resolver(type(Error400Schema).and(_400Schema)) },
          },
        },
        '403': {
          description: 'Authorization Error.',
          content: {
            'application/json': { schema: resolver(Error403Schema) },
            'multipart/mixed': { schema: resolver(Error403Schema) },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: {
            'application/json': { schema: resolver(Error500Schema) },
            'multipart/mixed': { schema: resolver(Error500Schema) },
          },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/invoicing/invoices/read'] }],
      tags: ['templates'],
    }),
    validator(
      'query',
      type({
        'fields?': type('string')
          .and(/(?i)^(all|none)$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
          ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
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
            'application/json': { schema: resolver(TemplateSchema) },
            'multipart/mixed': { schema: resolver(TemplateSchema) },
          },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(type(Error400Schema).and(TemplatesCreate400Schema)),
            },
            'multipart/mixed': {
              schema: resolver(type(Error400Schema).and(TemplatesCreate400Schema)),
            },
          },
        },
        '403': {
          description: 'Authorization Error.',
          content: {
            'application/json': { schema: resolver(Error403Schema) },
            'multipart/mixed': { schema: resolver(Error403Schema) },
          },
        },
        '422': {
          description: 'Unprocessable Entity.',
          content: {
            'application/json': {
              schema: resolver(type(Error422Schema).and(TemplatesCreate422Schema)),
            },
            'multipart/mixed': {
              schema: resolver(type(Error422Schema).and(TemplatesCreate422Schema)),
            },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: {
            'application/json': { schema: resolver(Error500Schema) },
            'multipart/mixed': { schema: resolver(Error500Schema) },
          },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/invoicing/invoices/readwrite'] }],
      tags: ['templates'],
    }),
    validator('json', TemplateSchema),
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
            'application/json': { schema: resolver(TemplateSchema) },
            'multipart/mixed': { schema: resolver(TemplateSchema) },
          },
        },
        '403': {
          description: 'Authorization Error.',
          content: {
            'application/json': {
              schema: resolver(type(Error403Schema).and(TemplatesGet403Schema)),
            },
            'multipart/mixed': {
              schema: resolver(type(Error403Schema).and(TemplatesGet403Schema)),
            },
          },
        },
        '404': {
          description: 'Resource Not Found.',
          content: {
            'application/json': { schema: resolver(Error404Schema) },
            'multipart/mixed': { schema: resolver(Error404Schema) },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: {
            'application/json': { schema: resolver(Error500Schema) },
            'multipart/mixed': { schema: resolver(Error500Schema) },
          },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/invoicing/invoices/read'] }],
      tags: ['templates'],
    }),
    validator(
      'param',
      type({
        template_id: type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
          ),
      }),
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
          content: { 'application/json': { schema: resolver(TemplateSchema) } },
        },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: resolver(type(Error400Schema).and(TemplatesUpdate400Schema)),
            },
          },
        },
        '403': {
          description: 'Authorization Error.',
          content: {
            'application/json': { schema: resolver(type(Error403Schema).and(_403Schema)) },
          },
        },
        '404': {
          description: 'Resource Not Found.',
          content: { 'application/json': { schema: resolver(Error404Schema) } },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: { 'application/json': { schema: resolver(Error500Schema) } },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/invoicing/invoices/readwrite'] }],
      tags: ['templates'],
    }),
    validator(
      'param',
      type({
        template_id: type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
          ),
      }),
    ),
    validator('json', TemplateSchema),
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
              schema: resolver(type(Error403Schema).and(TemplatesDelete403Schema)),
            },
            'multipart/mixed': {
              schema: resolver(type(Error403Schema).and(TemplatesDelete403Schema)),
            },
          },
        },
        '404': {
          description: 'Resource Not Found.',
          content: {
            'application/json': { schema: resolver(Error404Schema) },
            'multipart/mixed': { schema: resolver(Error404Schema) },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: {
            'application/json': { schema: resolver(Error500Schema) },
            'multipart/mixed': { schema: resolver(Error500Schema) },
          },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/invoicing/invoices/readwrite'] }],
      tags: ['templates'],
    }),
    validator(
      'param',
      type({
        template_id: type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
          ),
      }),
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
          content: { 'application/json': { schema: resolver(ConnectionsSchema) } },
        },
        '400': {
          description: 'Invalid request.',
          content: { 'application/json': { schema: resolver(Error400Schema) } },
        },
        '403': {
          description: 'Authorization Error.',
          content: { 'application/json': { schema: resolver(Error403Schema) } },
        },
        '404': {
          description: 'Resource Not Found.',
          content: { 'application/json': { schema: resolver(Error404Schema) } },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: { 'application/json': { schema: resolver(Error500Schema) } },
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
          content: { 'application/json': { schema: resolver(InvoiceConnectionDetailsSchema) } },
        },
        '400': {
          description: 'Invalid request.',
          content: { 'application/json': { schema: resolver(Error400Schema) } },
        },
        '403': {
          description: 'Authorization Error.',
          content: { 'application/json': { schema: resolver(Error403Schema) } },
        },
        '404': {
          description: 'Resource Not Found.',
          content: { 'application/json': { schema: resolver(Error404Schema) } },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: { 'application/json': { schema: resolver(Error500Schema) } },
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
      type({
        id: type('string')
          .and(/^[0-9]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
