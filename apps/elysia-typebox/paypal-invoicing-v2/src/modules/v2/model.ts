import { t, type UnwrapSchema } from 'elysia'
import {
  _400Schema,
  _403Schema,
  _422Schema,
  Error400Schema,
  Error403Schema,
  Error422Schema,
  InvoicesCancel400Schema,
  InvoicesCancel422Schema,
  InvoicesCreate400Schema,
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
  TemplatesCreate400Schema,
  TemplatesCreate422Schema,
  TemplatesDelete403Schema,
  TemplatesGet403Schema,
  TemplatesUpdate400Schema,
} from '../../components/schemas'

export const V2Model = {
  invoicesListQuery: t.Object({
    page: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 1 })),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 20 })),
    total_required: t.Optional(t.Boolean({ default: false })),
    fields: t.Optional(
      t.String({
        pattern: '(?i)^(all|none)$',
        minLength: 0,
        maxLength: 2147483647,
        default: 'all',
      }),
    ),
  }),
  invoicesListResponse400: t.Intersect([Error400Schema, _400Schema]),
  invoicesCreateResponse400: t.Intersect([Error400Schema, InvoicesCreate400Schema]),
  invoicesCreateResponse422: t.Intersect([Error422Schema, _422Schema]),
  invoicesSendParams: t.Object({
    invoice_id: t.String({ pattern: '^.*$', minLength: 0, maxLength: 2147483647 }),
  }),
  invoicesRemindParams: t.Object({
    invoice_id: t.String({ pattern: '^.*$', minLength: 0, maxLength: 2147483647 }),
  }),
  invoicesRemindResponse400: t.Intersect([Error400Schema, InvoicesRemind400Schema]),
  invoicesRemindResponse403: t.Intersect([Error403Schema, _403Schema]),
  invoicesRemindResponse422: t.Intersect([Error422Schema, InvoicesRemind422Schema]),
  invoicesCancelParams: t.Object({
    invoice_id: t.String({ pattern: '^.*$', minLength: 0, maxLength: 2147483647 }),
  }),
  invoicesCancelResponse400: t.Intersect([Error400Schema, InvoicesCancel400Schema]),
  invoicesCancelResponse403: t.Intersect([Error403Schema, _403Schema]),
  invoicesCancelResponse422: t.Intersect([Error422Schema, InvoicesCancel422Schema]),
  invoicesPaymentsParams: t.Object({
    invoice_id: t.String({ pattern: '^.*$', minLength: 0, maxLength: 2147483647 }),
  }),
  invoicesPaymentsResponse400: t.Intersect([Error400Schema, InvoicesPayments400Schema]),
  invoicesPaymentsResponse403: t.Intersect([Error403Schema, _403Schema]),
  invoicesPaymentsResponse422: t.Intersect([Error422Schema, InvoicesPayments422Schema]),
  invoicesPaymentsDeleteParams: t.Object({
    invoice_id: t.String({ pattern: '^.*$', minLength: 0, maxLength: 2147483647 }),
    transaction_id: t.String({ pattern: '^.*$', minLength: 0, maxLength: 2147483647 }),
  }),
  invoicesPaymentsDeleteResponse403: t.Intersect([Error403Schema, _403Schema]),
  invoicesPaymentsDeleteResponse422: t.Intersect([Error422Schema, InvoicesPaymentsDelete422Schema]),
  invoicesRefundsParams: t.Object({
    invoice_id: t.String({ pattern: '^.*$', minLength: 0, maxLength: 2147483647 }),
  }),
  invoicesRefundsResponse400: t.Intersect([Error400Schema, InvoicesRefunds400Schema]),
  invoicesRefundsResponse403: t.Intersect([Error403Schema, _403Schema]),
  invoicesRefundsResponse422: t.Intersect([Error422Schema, InvoicesRefunds422Schema]),
  invoicesRefundsDeleteParams: t.Object({
    invoice_id: t.String({ pattern: '^.*$', minLength: 0, maxLength: 2147483647 }),
    transaction_id: t.String({ pattern: '^.*$', minLength: 0, maxLength: 2147483647 }),
  }),
  invoicesRefundsDeleteResponse403: t.Intersect([Error403Schema, _403Schema]),
  invoicesGenerateQrCodeParams: t.Object({
    invoice_id: t.String({ pattern: '^.*$', minLength: 0, maxLength: 2147483647 }),
  }),
  invoicesGetParams: t.Object({
    invoice_id: t.String({ pattern: '^.*$', minLength: 0, maxLength: 2147483647 }),
  }),
  invoicesGetResponse403: t.Intersect([Error403Schema, _403Schema]),
  invoicesUpdateParams: t.Object({
    invoice_id: t.String({ pattern: '^.*$', minLength: 0, maxLength: 2147483647 }),
  }),
  invoicesUpdateQuery: t.Object({
    send_to_recipient: t.Optional(t.Boolean({ default: true })),
    send_to_invoicer: t.Optional(t.Boolean({ default: true })),
  }),
  invoicesUpdateResponse400: t.Intersect([Error400Schema, InvoicesUpdate400Schema]),
  invoicesUpdateResponse403: t.Intersect([Error403Schema, _403Schema]),
  invoicesUpdateResponse422: t.Intersect([Error422Schema, InvoicesUpdate422Schema]),
  invoicesDeleteParams: t.Object({
    invoice_id: t.String({ pattern: '^.*$', minLength: 0, maxLength: 2147483647 }),
  }),
  invoicesDeleteResponse403: t.Intersect([Error403Schema, _403Schema]),
  invoicesSearchInvoicesQuery: t.Object({
    page: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 1 })),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 20 })),
    total_required: t.Optional(t.Boolean({ default: false })),
  }),
  invoicesSearchInvoicesResponse400: t.Intersect([Error400Schema, InvoicesSearchInvoices400Schema]),
  templatesListQuery: t.Object({
    fields: t.Optional(
      t.String({
        pattern: '(?i)^(all|none)$',
        minLength: 0,
        maxLength: 2147483647,
        default: 'all',
      }),
    ),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 1 })),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 20 })),
  }),
  templatesListResponse400: t.Intersect([Error400Schema, _400Schema]),
  templatesCreateResponse400: t.Intersect([Error400Schema, TemplatesCreate400Schema]),
  templatesCreateResponse422: t.Intersect([Error422Schema, TemplatesCreate422Schema]),
  templatesGetParams: t.Object({
    template_id: t.String({ pattern: '^.*$', minLength: 0, maxLength: 2147483647 }),
  }),
  templatesGetResponse403: t.Intersect([Error403Schema, TemplatesGet403Schema]),
  templatesUpdateParams: t.Object({
    template_id: t.String({ pattern: '^.*$', minLength: 0, maxLength: 2147483647 }),
  }),
  templatesUpdateResponse400: t.Intersect([Error400Schema, TemplatesUpdate400Schema]),
  templatesUpdateResponse403: t.Intersect([Error403Schema, _403Schema]),
  templatesDeleteParams: t.Object({
    template_id: t.String({ pattern: '^.*$', minLength: 0, maxLength: 2147483647 }),
  }),
  templatesDeleteResponse403: t.Intersect([Error403Schema, TemplatesDelete403Schema]),
  invoiceConnectionDetailsGetParams: t.Object({
    id: t.String({ pattern: '^[0-9]+$', minLength: 1, maxLength: 24 }),
  }),
} as const

export type V2Model = { [k in keyof typeof V2Model]: UnwrapSchema<(typeof V2Model)[k]> }
