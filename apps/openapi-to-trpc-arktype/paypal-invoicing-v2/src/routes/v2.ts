import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AmountRangeSchema,
  AmountSummaryDetailSchema,
  ConfigurationSchema,
  ConnectionsSchema,
  ContactNameAddressSchema,
  CurrencyCodeSchema,
  DateNoTimeSchema,
  DateRangeSchema,
  DateTimeRangeSchema,
  EmailAddressListSchema,
  FetchtypeSchema,
  FieldsListSchema,
  InvoiceConnectionDetailsSchema,
  InvoiceDetailSchema,
  InvoiceNumberSchema,
  InvoiceSchema,
  InvoiceStatusListSchema,
  InvoiceStatusSchema,
  InvoicerInfoSchema,
  InvoicesSchema,
  ItemListSchema,
  LinkDescriptionListSchema,
  LinkDescriptionSchema,
  MoneySchema,
  PaymentMethodSchema,
  PaymentReferenceSchema,
  PaymentTypeSchema,
  PaymentsSchema,
  RecipientInfoListSchema,
  RefundReferenceSchema,
  RefundsSchema,
  TemplateInfoSchema,
  TemplateSchema,
  TemplateSettingsSchema,
  TemplatesSchema,
  UnitOfMeasureSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2InvoicingInvoices: t.procedure
    .input(
      type({
        'page?': 'number.integer >= 1 & number.integer <= 1000',
        'page_size?': 'number.integer >= 1 & number.integer <= 100',
        'total_required?': 'boolean',
        'fields?': type('string')
          .and(/(?i)^(all|none)$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
          ),
      }),
    )
    .output(InvoicesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InvoicingInvoices: t.procedure
    .input(InvoiceSchema)
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InvoicingInvoicesInvoiceIdSend: t.procedure
    .input(
      type({
        invoice_id: type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
          ),
        'subject?': type('string')
          .and(/^[\S\s]*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
          .describe(
            'The subject of the email that is sent as a notification to the recipient.<blockquote><strong>Note:</strong> User-provided values for this field will not be honored and the subject will always be defaulted to a system-defined value.</blockquote>',
          ),
        'note?': type('string')
          .and(/^[\S\s]*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
          .describe(
            'A note to the payer.<blockquote><strong>Note:</strong> User-provided values for this field will not be honored and the note will always be defaulted to a system-defined value.</blockquote>',
          ),
        'send_to_invoicer?': type('boolean').describe(
          'Indicates whether to send a copy of the email to the merchant.',
        ),
        'send_to_recipient?': type('boolean').describe(
          'Indicates whether to send a copy of the email to the recipient.',
        ),
        'additional_recipients?': EmailAddressListSchema,
      }),
    )
    .output(LinkDescriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InvoicingInvoicesInvoiceIdRemind: t.procedure
    .input(
      type({
        invoice_id: type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
          ),
        'subject?': type('string')
          .and(/^[\S\s]*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
          .describe(
            'The subject of the email that is sent as a notification to the recipient.<blockquote><strong>Note:</strong> User-provided values for this field will not be honored and the subject will always be defaulted to a system-defined value.</blockquote>',
          ),
        'note?': type('string')
          .and(/^[\S\s]*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
          .describe(
            'A note to the payer.<blockquote><strong>Note:</strong> User-provided values for this field will not be honored and the note will always be defaulted to a system-defined value.</blockquote>',
          ),
        'send_to_invoicer?': type('boolean').describe(
          'Indicates whether to send a copy of the email to the merchant.',
        ),
        'send_to_recipient?': type('boolean').describe(
          'Indicates whether to send a copy of the email to the recipient.',
        ),
        'additional_recipients?': EmailAddressListSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InvoicingInvoicesInvoiceIdCancel: t.procedure
    .input(
      type({
        invoice_id: type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
          ),
        'subject?': type('string')
          .and(/^[\S\s]*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
          .describe(
            'The subject of the email that is sent as a notification to the recipient.<blockquote><strong>Note:</strong> User-provided values for this field will not be honored and the subject will always be defaulted to a system-defined value.</blockquote>',
          ),
        'note?': type('string')
          .and(/^[\S\s]*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
          .describe(
            'A note to the payer.<blockquote><strong>Note:</strong> User-provided values for this field will not be honored and the note will always be defaulted to a system-defined value.</blockquote>',
          ),
        'send_to_invoicer?': type('boolean').describe(
          'Indicates whether to send a copy of the email to the merchant.',
        ),
        'send_to_recipient?': type('boolean').describe(
          'Indicates whether to send a copy of the email to the recipient.',
        ),
        'additional_recipients?': EmailAddressListSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InvoicingInvoicesInvoiceIdPayments: t.procedure
    .input(
      type({
        invoice_id: type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
          ),
        'type?': PaymentTypeSchema.describe(
          'The payment type in an invoicing flow which can be PayPal or an external cash or check payment.',
        ),
        'payment_id?': type('string')
          .and(/^[\S\s]*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 22 || ctx.mustBe('at most 22 characters'))
          .describe(
            'The ID for a PayPal payment transaction. Required for the `PAYPAL` payment type.',
          ),
        'payment_date?': DateNoTimeSchema.describe(
          'The date when the invoice was paid, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). For example, *yyyy*-*MM*-*dd* *z*.',
        ),
        method: PaymentMethodSchema.describe(
          'The payment mode or method through which the invoicer can accept the payment.',
        ),
        'note?': type('string')
          .and(/^[\S\s]*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
          .describe('A note associated with an external cash or check payment.'),
        'amount?': MoneySchema.describe(
          'The payment amount to record against the invoice. If you omit this parameter, the total invoice amount is marked as paid. This amount cannot exceed the amount due.',
        ),
        'shipping_info?': ContactNameAddressSchema.describe(
          "The recipient's shipping information. Includes the user's contact information, which includes name and address.",
        ),
      }),
    )
    .output(PaymentReferenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2InvoicingInvoicesInvoiceIdPaymentsTransactionId: t.procedure
    .input(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InvoicingInvoicesInvoiceIdRefunds: t.procedure
    .input(
      type({
        invoice_id: type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
          ),
        'type?': PaymentTypeSchema.describe(
          'The PayPal refund type. Indicates whether the refund was paid through PayPal or externally in the invoicing flow. The record refund method supports the `EXTERNAL` refund type. The `PAYPAL` refund type is supported for backward compatibility.',
        ),
        'refund_id?': type('string')
          .and(/^[\S\s]*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 22 || ctx.mustBe('at most 22 characters'))
          .describe(
            'The ID for a PayPal payment transaction. Required for the `PAYPAL` payment type.',
          ),
        'refund_date?': DateNoTimeSchema.describe(
          'The date when the invoice was refunded, in [Internet date format](https://tools.ietf.org/html/rfc3339#section-5.6). For example, `2014-02-27`.',
        ),
        'amount?': MoneySchema.describe(
          'The amount to record as refunded. If you omit the amount, the total invoice paid amount is recorded as refunded.',
        ),
        method: PaymentMethodSchema.describe(
          'The payment mode or method through which the invoicer can accept the payments.',
        ),
      }),
    )
    .output(RefundReferenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2InvoicingInvoicesInvoiceIdRefundsTransactionId: t.procedure
    .input(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InvoicingInvoicesInvoiceIdGenerateQrCode: t.procedure
    .input(
      type({
        invoice_id: type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
          ),
        'width?': type('number.integer >= 150 & number.integer <= 500').describe(
          'The width, in pixels, of the QR code image. Value is from `150` to `500`.',
        ),
        'height?': type('number.integer >= 150 & number.integer <= 500').describe(
          'The height, in pixels, of the QR code image. Value is from `150` to `500`.',
        ),
        'action?': type('string')
          .and(/(?i)^(pay|details)$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 7 || ctx.mustBe('at most 7 characters'))
          .describe(
            'The type of URL for which to generate a QR code. Valid values are `pay` and `details`.',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InvoicingGenerateNextInvoiceNumber: t.procedure
    .input(FetchtypeSchema)
    .output(InvoiceNumberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2InvoicingInvoicesInvoiceId: t.procedure
    .input(
      type({
        invoice_id: type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
          ),
      }),
    )
    .output(InvoiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2InvoicingInvoicesInvoiceId: t.procedure
    .input(
      type({
        invoice_id: type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
          ),
        'send_to_recipient?': 'boolean',
        'send_to_invoicer?': 'boolean',
        'id?': type('string')
          .and(/^[\s\S]*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
          .describe('The ID of the invoice.'),
        'parent_id?': type('string')
          .and(/^[\s\S]*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
          .describe(
            'The parent ID to an invoice that defines the group invoice to which the invoice is related.',
          ),
        'status?': InvoiceStatusSchema,
        detail: InvoiceDetailSchema.describe(
          'The details of the invoice. Includes the invoice number, date, payment terms, and audit metadata.',
        ),
        'invoicer?': InvoicerInfoSchema.describe(
          'The invoicer information. Includes the business name, email, address, phone, fax, tax ID, additional notes, and logo URL.',
        ),
        'primary_recipients?': RecipientInfoListSchema,
        'additional_recipients?': EmailAddressListSchema,
        'items?': ItemListSchema,
        'configuration?': ConfigurationSchema.describe(
          'The invoice configuration details. Includes partial payment, tip, and tax calculated after discount.',
        ),
        'amount?': AmountSummaryDetailSchema.describe(
          'The invoice amount summary of item total, discount, tax total and shipping..',
        ),
        'due_amount?': MoneySchema.describe(
          'The due amount, which is the balance amount outstanding after payments.',
        ),
        'gratuity?': MoneySchema.describe(
          'The amount paid by the payer as gratuity to the invoicer.',
        ),
        'payments?': PaymentsSchema.describe('List of payments registered against the invoice..'),
        'refunds?': RefundsSchema.describe(
          'List of refunds against this invoice. The invoicing refund details includes refund type, date, amount, and method.',
        ),
        'links?': LinkDescriptionListSchema,
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2InvoicingInvoicesInvoiceId: t.procedure
    .input(
      type({
        invoice_id: type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InvoicingSearchInvoices: t.procedure
    .input(
      type({
        'page?': 'number.integer >= 1 & number.integer <= 1000',
        'page_size?': 'number.integer >= 1 & number.integer <= 100',
        'total_required?': 'boolean',
        'recipient_email?': type('string')
          .and(/^[\S\s]*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'))
          .describe('Filters the search by the email address.'),
        'recipient_first_name?': type('string')
          .and(/^[\S\s]*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
          .describe('Filters the search by the recipient first name.'),
        'recipient_last_name?': type('string')
          .and(/^[\S\s]*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
          .describe('Filters the search by the recipient last name.'),
        'recipient_business_name?': type('string')
          .and(/^[\S\s]*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
          .describe('Filters the search by the recipient business name.'),
        'invoice_number?': type('string')
          .and(/^[\S\s]*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))
          .describe('Filters the search by the invoice number.'),
        'status?': InvoiceStatusListSchema,
        'reference?': type('string')
          .and(/^[\S\s]*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters'))
          .describe('The reference data. Includes a Purchase Order (PO) number.'),
        'currency_code?': CurrencyCodeSchema.describe(
          'The [three-character ISO-4217 currency code](/docs/integration/direct/rest/currency-codes/) that identifies the currency.',
        ),
        'memo?': type('string')
          .and(/^[\S\s]*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe('A private bookkeeping memo for the user.'),
        'total_amount_range?': AmountRangeSchema.describe(
          'Filters the search by the total amount.',
        ),
        'invoice_date_range?': DateRangeSchema.describe(
          'Filters the search by a date range for the invoice, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
        ),
        'due_date_range?': DateRangeSchema.describe(
          'Filters the search by a due date range for the invoice, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
        ),
        'payment_date_range?': DateTimeRangeSchema,
        'creation_date_range?': DateTimeRangeSchema.describe(
          'Filters the search by a creation date range for the invoice, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
        ),
        'archived?': type('boolean').describe(
          'Indicates whether to list merchant-archived invoices in the response. Value is:<ul><li><code>true</code>. Response lists only merchant-archived invoices.</li><li><code>false</code>. Response lists only unarchived invoices.</li><li><code>null</code>. Response lists all invoices.</li></ul>',
        ),
        'fields?': FieldsListSchema,
      }),
    )
    .output(InvoicesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2InvoicingTemplates: t.procedure
    .input(
      type({
        'fields?': type('string')
          .and(/(?i)^(all|none)$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
          ),
        'page?': 'number.integer >= 1 & number.integer <= 1000',
        'page_size?': 'number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(TemplatesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InvoicingTemplates: t.procedure
    .input(TemplateSchema)
    .output(TemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2InvoicingTemplatesTemplateId: t.procedure
    .input(
      type({
        template_id: type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
          ),
      }),
    )
    .output(TemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2InvoicingTemplatesTemplateId: t.procedure
    .input(
      type({
        template_id: type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
          ),
        'id?': type('string')
          .and(/^[\S\s]*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
          .describe('The ID of the template.'),
        'name?': type('string')
          .and(/^[\S\s]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe(
            'The template name.<blockquote><strong>Note:</strong> The template name must be unique.</blockquote>',
          ),
        'default_template?': type('boolean').describe(
          'Indicates whether this template is the default template. A invoicer can have one default template.',
        ),
        'template_info?': TemplateInfoSchema.describe(
          'The template details. Includes invoicer business information, invoice recipients, items, and configuration.',
        ),
        'settings?': TemplateSettingsSchema.describe(
          'The template settings. Describes which fields to show or hide when you create an invoice.',
        ),
        'unit_of_measure?': UnitOfMeasureSchema.describe(
          'The unit of measure for the template. Value is quantity, hours, or amount.',
        ),
        'standard_template?': type('boolean').describe(
          'Indicates whether this template is a invoicer-created custom template. The system generates non-custom templates.',
        ),
        'links?': LinkDescriptionListSchema,
      }),
    )
    .output(TemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2InvoicingTemplatesTemplateId: t.procedure
    .input(
      type({
        template_id: type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2InvoicingAccountingSyncMerchantConnections: t.procedure
    .output(ConnectionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2InvoicingAccountingSyncInvoicesIdConnections: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[0-9]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters')),
      }),
    )
    .output(InvoiceConnectionDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
