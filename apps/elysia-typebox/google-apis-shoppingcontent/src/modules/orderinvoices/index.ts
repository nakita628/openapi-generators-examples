import { Elysia } from 'elysia'
import {
  AmountSchema,
  InvoiceSummarySchema,
  InvoiceSummaryAdditionalChargeSummarySchema,
  OrderinvoicesCreateChargeInvoiceRequestSchema,
  OrderinvoicesCreateChargeInvoiceResponseSchema,
  OrderinvoicesCreateRefundInvoiceRequestSchema,
  OrderinvoicesCreateRefundInvoiceResponseSchema,
  OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceRefundOptionSchema,
  OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceReturnOptionSchema,
  PriceSchema,
  PromotionSchema,
  ShipmentInvoiceSchema,
  ShipmentInvoiceLineItemInvoiceSchema,
  UnitInvoiceSchema,
  UnitInvoiceAdditionalChargeSchema,
  UnitInvoiceTaxLineSchema,
} from '../../components/schemas'
import { OrderinvoicesModel } from './model'

export const orderinvoices = new Elysia()
  .model({
    Amount: AmountSchema,
    InvoiceSummary: InvoiceSummarySchema,
    InvoiceSummaryAdditionalChargeSummary: InvoiceSummaryAdditionalChargeSummarySchema,
    OrderinvoicesCreateChargeInvoiceRequest: OrderinvoicesCreateChargeInvoiceRequestSchema,
    OrderinvoicesCreateChargeInvoiceResponse: OrderinvoicesCreateChargeInvoiceResponseSchema,
    OrderinvoicesCreateRefundInvoiceRequest: OrderinvoicesCreateRefundInvoiceRequestSchema,
    OrderinvoicesCreateRefundInvoiceResponse: OrderinvoicesCreateRefundInvoiceResponseSchema,
    OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceRefundOption:
      OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceRefundOptionSchema,
    OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceReturnOption:
      OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceReturnOptionSchema,
    Price: PriceSchema,
    Promotion: PromotionSchema,
    ShipmentInvoice: ShipmentInvoiceSchema,
    ShipmentInvoiceLineItemInvoice: ShipmentInvoiceLineItemInvoiceSchema,
    UnitInvoice: UnitInvoiceSchema,
    UnitInvoiceAdditionalCharge: UnitInvoiceAdditionalChargeSchema,
    UnitInvoiceTaxLine: UnitInvoiceTaxLineSchema,
  })
  .post(
    '/:merchantId/orderinvoices/:orderId/createChargeInvoice',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: OrderinvoicesModel.contentOrderinvoicesCreatechargeinvoiceParams,
      query: OrderinvoicesModel.contentOrderinvoicesCreatechargeinvoiceQuery,
      body: 'OrderinvoicesCreateChargeInvoiceRequest',
      response: { 200: 'OrderinvoicesCreateChargeInvoiceResponse' },
      detail: {
        tags: ['orderinvoices'],
        description:
          'Creates a charge invoice for a shipment group, and triggers a charge capture for orderinvoice enabled orders.',
        operationId: 'content.orderinvoices.createchargeinvoice',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/content'],
            Oauth2c: ['https://www.googleapis.com/auth/content'],
          },
        ],
      },
    },
  )
  .post(
    '/:merchantId/orderinvoices/:orderId/createRefundInvoice',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: OrderinvoicesModel.contentOrderinvoicesCreaterefundinvoiceParams,
      query: OrderinvoicesModel.contentOrderinvoicesCreaterefundinvoiceQuery,
      body: 'OrderinvoicesCreateRefundInvoiceRequest',
      response: { 200: 'OrderinvoicesCreateRefundInvoiceResponse' },
      detail: {
        tags: ['orderinvoices'],
        description:
          'Creates a refund invoice for one or more shipment groups, and triggers a refund for orderinvoice enabled orders. This can only be used for line items that have previously been charged using `createChargeInvoice`. All amounts (except for the summary) are incremental with respect to the previous invoice.',
        operationId: 'content.orderinvoices.createrefundinvoice',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/content'],
            Oauth2c: ['https://www.googleapis.com/auth/content'],
          },
        ],
      },
    },
  )
