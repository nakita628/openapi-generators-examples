import { Elysia, t } from 'elysia'
import {
  CorpPassSchema,
  PeppolIdentifierSchema,
  PurchaseInvoiceSchema,
  PurchaseInvoiceAccountingDetailsSchema,
  PurchaseInvoiceAllowanceChargeSchema,
  PurchaseInvoiceAttachmentSchema,
  PurchaseInvoiceDocumentTotalsSchema,
  PurchaseInvoiceInvoiceLineSchema,
  PurchaseInvoiceInvoiceLineAllowanceChargeSchema,
  PurchaseInvoiceInvoiceLineItemSchema,
  PurchaseInvoiceInvoiceLinePriceSchema,
  PurchaseInvoicePaymentMeansSchema,
  PurchaseInvoiceSenderSchema,
  PurchaseInvoiceSenderBillingContactSchema,
  PurchaseInvoiceTaxSchema,
  PurchaseInvoiceTaxSubtotalSchema,
  PurchaseInvoiceUblSchema,
  PurchaseInvoiceVatSchema,
} from '../../components/schemas'
import { PurchaseInvoicesModel } from './model'

export const purchaseInvoices = new Elysia()
  .model({
    CorpPass: CorpPassSchema,
    PeppolIdentifier: PeppolIdentifierSchema,
    PurchaseInvoice: PurchaseInvoiceSchema,
    PurchaseInvoiceAccountingDetails: PurchaseInvoiceAccountingDetailsSchema,
    PurchaseInvoiceAllowanceCharge: PurchaseInvoiceAllowanceChargeSchema,
    PurchaseInvoiceAttachment: PurchaseInvoiceAttachmentSchema,
    PurchaseInvoiceDocumentTotals: PurchaseInvoiceDocumentTotalsSchema,
    PurchaseInvoiceInvoiceLine: PurchaseInvoiceInvoiceLineSchema,
    PurchaseInvoiceInvoiceLineAllowanceCharge: PurchaseInvoiceInvoiceLineAllowanceChargeSchema,
    PurchaseInvoiceInvoiceLineItem: PurchaseInvoiceInvoiceLineItemSchema,
    PurchaseInvoiceInvoiceLinePrice: PurchaseInvoiceInvoiceLinePriceSchema,
    PurchaseInvoicePaymentMeans: PurchaseInvoicePaymentMeansSchema,
    PurchaseInvoiceSender: PurchaseInvoiceSenderSchema,
    PurchaseInvoiceSenderBillingContact: PurchaseInvoiceSenderBillingContactSchema,
    PurchaseInvoiceTax: PurchaseInvoiceTaxSchema,
    PurchaseInvoiceTaxSubtotal: PurchaseInvoiceTaxSubtotalSchema,
    PurchaseInvoiceUbl: PurchaseInvoiceUblSchema,
    PurchaseInvoiceVat: PurchaseInvoiceVatSchema,
  })
  .get('/purchase_invoices/:guid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PurchaseInvoicesModel.get_invoice_jsonParams,
    query: PurchaseInvoicesModel.get_invoice_jsonQuery,
    response: { 200: 'PurchaseInvoice', 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['PurchaseInvoices'],
      summary: 'Get Purchase invoice data as JSON',
      description: 'Get a specific PurchaseInvoice, in JSON format.',
      operationId: 'get_invoice_json',
    },
  })
  .get('/purchase_invoices/:guid/:packaging', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PurchaseInvoicesModel.get_invoice_ublParams,
    query: PurchaseInvoicesModel.get_invoice_ublQuery,
    response: { 200: 'PurchaseInvoiceUbl', 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['PurchaseInvoices'],
      summary: 'Get Purchase invoice data in a selectable format',
      description: 'Get a specific PurchaseInvoice.',
      operationId: 'get_invoice_ubl',
    },
  })
  .get('/purchase_invoices/:guid/:packaging/:package_version', ({ params }) => { throw new Error('Not implemented') }, {
    params: PurchaseInvoicesModel.get_invoice_ubl_versionedParams,
    response: { 200: 'PurchaseInvoiceUbl', 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['PurchaseInvoices'],
      summary:
        'Get Purchase invoice data as JSON with a Base64-encoded UBL string in the specified version',
      description: 'Get a specific PurchaseInvoice in UBL format',
      operationId: 'get_invoice_ubl_versioned',
    },
  })
