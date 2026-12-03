import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvoicesPaginatedSchema,
  PaymentMethodReferenceSchema,
  InvoiceOneOffCreateInputSchema,
  InvoiceSchema,
  InvoiceUpdateInputSchema,
  InvoicePaymentUrlSchema,
  InvoicePreviewInputSchema,
  InvoiceVoidInputSchema,
  UnauthorizedResponse,
  ForbiddenResponse,
  BadRequestResponse,
  UnprocessableEntityResponse,
  NotFoundResponse,
  NotAllowedResponse,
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

export const invoicesHandler = new Hono()
  .get(
    '/invoices',
    describeRoute({
      tags: ['invoices'],
      summary: 'List all invoices',
      description: 'This endpoint is used for retrieving all invoices.',
      operationId: 'findAllInvoices',
      responses: {
        '200': {
          description: 'Invoices',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvoicesPaginatedSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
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
          per_page: Type.Optional(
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
          external_customer_id: Type.Optional(
            Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
          ),
          amount_from: Type.Optional(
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
          amount_to: Type.Optional(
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
          issuing_date_from: Type.Optional(
            Type.String({ format: 'date', examples: ['2022-07-08'] }),
          ),
          issuing_date_to: Type.Optional(Type.String({ format: 'date', examples: ['2022-08-09'] })),
          status: Type.Optional(
            Type.Union([
              Type.Literal('draft'),
              Type.Literal('finalized'),
              Type.Literal('failed'),
              Type.Literal('pending'),
              Type.Literal('voided'),
            ]),
          ),
          'statuses[]': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('draft'),
                Type.Literal('finalized'),
                Type.Literal('failed'),
                Type.Literal('pending'),
                Type.Literal('voided'),
              ]),
            ),
          ),
          payment_status: Type.Optional(
            Type.Union([
              Type.Literal('pending'),
              Type.Literal('failed'),
              Type.Literal('succeeded'),
            ]),
          ),
          'payment_statuses[]': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('pending'),
                Type.Literal('failed'),
                Type.Literal('succeeded'),
              ]),
            ),
          ),
          payment_overdue: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          search_term: Type.Optional(Type.String({ examples: ['Jane'] })),
          currency: Type.Optional(Type.String({ examples: ['EUR'] })),
          payment_dispute_lost: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          partially_paid: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          'settlements[]': Type.Optional(
            Type.Array(Type.Union([Type.Literal('payment'), Type.Literal('credit_note')]), {
              examples: [['payment', 'credit_note']],
            }),
          ),
          invoice_type: Type.Optional(
            Type.Union([
              Type.Literal('subscription'),
              Type.Literal('add_on'),
              Type.Literal('credit'),
              Type.Literal('one_off'),
              Type.Literal('advance_charges'),
              Type.Literal('progressive_billing'),
            ]),
          ),
          self_billed: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          'billing_entity_codes[]': Type.Optional(
            Type.Array(Type.String(), { examples: [['acme_corp', 'foo_bar']] }),
          ),
          'metadata[key]': Type.Optional(Type.String({ examples: ['someValue'] })),
          purchase_order_number: Type.Optional(Type.String({ examples: ['PO-123'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices',
    describeRoute({
      tags: ['invoices'],
      summary: 'Create a one-off invoice',
      description: 'This endpoint is used for issuing a one-off invoice.',
      operationId: 'createInvoice',
      responses: {
        '200': {
          description: 'Invoice created',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(InvoiceSchema)) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('json', toStandardSchemaV1(InvoiceOneOffCreateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/invoices/:lago_id',
    describeRoute({
      tags: ['invoices'],
      summary: 'Retrieve an invoice',
      description: 'This endpoint is used for retrieving a specific invoice that has been issued.',
      operationId: 'findInvoice',
      responses: {
        '200': {
          description: 'Invoice',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(InvoiceSchema)) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          lago_id: Type.String({
            format: 'uuid',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/invoices/:lago_id',
    describeRoute({
      tags: ['invoices'],
      summary: 'Update an invoice',
      description:
        'This endpoint is used for updating an existing invoice. A voided invoice cannot be updated and returns a `405` error.',
      operationId: 'updateInvoice',
      responses: {
        '200': {
          description: 'Invoice updated',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(InvoiceSchema)) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '405': NotAllowedResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          lago_id: Type.String({
            format: 'uuid',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(InvoiceUpdateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/invoices/:lago_id',
    describeRoute({
      tags: ['invoices'],
      summary: 'Delete a draft invoice',
      description:
        'This endpoint is used for permanently deleting a `draft` invoice. Deleting a draft invoice removes it entirely: it never becomes accounts receivable, consumes no invoice number, and disappears from every list, export, and analytics surface. Only invoices in the `draft` status can be deleted; for a `finalized` invoice, void it instead.',
      operationId: 'deleteInvoice',
      responses: {
        '200': {
          description: 'Invoice deleted',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(InvoiceSchema)) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '405': NotAllowedResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          lago_id: Type.String({
            format: 'uuid',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:lago_id/download',
    describeRoute({
      tags: ['invoices'],
      summary: 'Download an invoice PDF',
      description:
        'This endpoint is used for downloading a specific invoice PDF document. Only `finalized` invoices can be downloaded; any other invoice returns a `404` error.\nWhen the PDF has already been generated, the invoice object is returned and its `file_url` points to the document. When it has not been generated yet, the response is a `200` with an empty body and the generation starts in the background. Call the endpoint again to get the invoice object with its `file_url`.',
      operationId: 'downloadInvoice',
      responses: {
        '200': {
          description: 'Invoice PDF',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(InvoiceSchema)) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          lago_id: Type.String({
            format: 'uuid',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:lago_id/download_xml',
    describeRoute({
      tags: ['invoices'],
      summary: 'Download an invoice XML',
      description:
        'This endpoint is used for downloading the e-invoicing XML document of a specific invoice. Only `finalized` invoices can be downloaded; any other invoice returns a `404` error.\nWhen the XML has already been generated, the invoice object is returned and its `xml_url` points to the document. When it has not been generated yet, the response is a `200` with an empty body and the generation starts in the background. Call the endpoint again to get the invoice object with its `xml_url`.',
      operationId: 'downloadInvoiceXml',
      responses: {
        '200': {
          description: 'Invoice XML',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(InvoiceSchema)) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          lago_id: Type.String({
            format: 'uuid',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/invoices/:lago_id/finalize',
    describeRoute({
      tags: ['invoices'],
      summary: 'Finalize a draft invoice',
      description: 'This endpoint is used for finalizing a draft invoice.',
      operationId: 'finalizeInvoice',
      responses: {
        '200': {
          description: 'Invoice finalized',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(InvoiceSchema)) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          lago_id: Type.String({
            format: 'uuid',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:lago_id/lose_dispute',
    describeRoute({
      tags: ['invoices'],
      summary: 'Mark an invoice payment dispute as lost',
      description: "This endpoint is used for setting invoice's payment dispute as lost.",
      operationId: 'loseDisputeInvoice',
      responses: {
        '200': {
          description: 'Invoice payment dispute lost',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(InvoiceSchema)) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '405': NotAllowedResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          lago_id: Type.String({
            format: 'uuid',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/invoices/:lago_id/refresh',
    describeRoute({
      tags: ['invoices'],
      summary: 'Refresh a draft invoice',
      description: 'This endpoint is used for refreshing a draft invoice.',
      operationId: 'refreshInvoice',
      responses: {
        '200': {
          description: 'Invoice refreshed',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(InvoiceSchema)) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          lago_id: Type.String({
            format: 'uuid',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:lago_id/retry',
    describeRoute({
      tags: ['invoices'],
      summary: 'Retry generation of a failed invoice',
      description: 'This endpoint is used for retrying to generate a failed invoice.',
      operationId: 'retryInvoice',
      responses: {
        '200': {
          description: 'Invoice generation has been retried',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(InvoiceSchema)) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '405': NotAllowedResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          lago_id: Type.String({
            format: 'uuid',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:lago_id/payment_url',
    describeRoute({
      tags: ['invoices'],
      summary: 'Generate a payment URL',
      description: 'This endpoint generates a checkout link for a specific invoice.',
      operationId: 'invoicePaymentUrl',
      responses: {
        '200': {
          description: 'Payment URL has been generated',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvoicePaymentUrlSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          lago_id: Type.String({
            format: 'uuid',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/preview',
    describeRoute({
      tags: ['invoices'],
      summary: 'Create an invoice preview',
      description:
        "This endpoint is used for generating invoice preview. This is a premium feature. Previewing existing subscriptions also needs the invoice preview premium integration; without it the request fails with a `405` and the error code `premium_integration_missing`.\n\nThe payment due date of the preview follows the resolved payment term: the subscription's, then the customer's, then the billing entity's, defaulting to `due_on_receipt`. When several subscriptions are previewed, they must resolve to terms giving the same due date, as subscriptions with different terms are billed on separate invoices; otherwise the request fails with a `422` and the error code `subscription_payment_terms_do_not_match`.\n",
      operationId: 'invoicePreview',
      responses: {
        '200': {
          description: 'Invoice preview created',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(InvoiceSchema)) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '405': NotAllowedResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('json', toStandardSchemaV1(InvoicePreviewInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:lago_id/retry_payment',
    describeRoute({
      tags: ['invoices'],
      summary: 'Retry an invoice payment',
      description: 'This endpoint resends an invoice for collection and retry a payment.',
      operationId: 'retryPayment',
      responses: {
        '200': { description: 'Invoice payment retried' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '405': NotAllowedResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          lago_id: Type.String({
            format: 'uuid',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ payment_method: Type.Optional(PaymentMethodReferenceSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:lago_id/void',
    describeRoute({
      tags: ['invoices'],
      summary: 'Void an invoice',
      description:
        'This endpoint is used for voiding an invoice.\n• When no body parameters are provided, the invoice can be voided only if it is in a `finalized` status and its payment status is NOT `succeeded`.\n• When `generate_credit_note` is provided (optionally with `refund_amount` and/or `credit_amount`), this validation is bypassed: the invoice is forcibly voided and a credit note is generated. If the specified refund/credit amounts do not cover the full invoice total, the remainder is issued on a second credit note that is created and immediately voided.',
      operationId: 'voidInvoice',
      responses: {
        '200': {
          description: 'Invoice voided',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(InvoiceSchema)) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '405': NotAllowedResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          lago_id: Type.String({
            format: 'uuid',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(InvoiceVoidInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
