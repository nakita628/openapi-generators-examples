import { Elysia, t } from 'elysia'
import {
  AddressSchema,
  ApiErrorBadRequestSchema,
  ApiErrorForbiddenSchema,
  ApiErrorNotAllowedSchema,
  ApiErrorNotFoundSchema,
  ApiErrorUnauthorizedSchema,
  ApiErrorUnprocessableEntitySchema,
  AppliedInvoiceCustomSectionObjectSchema,
  AppliedUsageThresholdObjectSchema,
  BaseAppliedTaxSchema,
  BillingPeriodObjectSchema,
  CountrySchema,
  CountryOrNullSchema,
  CreditObjectSchema,
  CurrencySchema,
  CurrencyOrNullSchema,
  CustomerBaseObjectSchema,
  CustomerBillingConfigurationSchema,
  CustomerBillingConfigurationObjectSchema,
  CustomerMetadataSchema,
  CustomerObjectSchema,
  ErrorDetailObjectSchema,
  FeeAmountDetailsSchema,
  FeeAppliedTaxObjectSchema,
  FeeObjectSchema,
  IntegrationCustomerSchema,
  InvoiceSchema,
  InvoiceAppliedInvoiceCustomSectionObjectSchema,
  InvoiceAppliedTaxObjectSchema,
  InvoiceBaseObjectSchema,
  InvoiceCustomSectionInputSchema,
  InvoiceCustomSectionObjectSchema,
  InvoiceMetadataObjectSchema,
  InvoiceObjectSchema,
  InvoiceObjectExtendedSchema,
  InvoiceOneOffCreateInputSchema,
  InvoicePaymentUrlSchema,
  InvoicePreviewInputSchema,
  InvoiceUpdateInputSchema,
  InvoiceVoidInputSchema,
  InvoicesPaginatedSchema,
  PaginationMetaSchema,
  PaymentMethodReferenceSchema,
  PaymentTermObjectSchema,
  PresentationBreakdownsObjectSchema,
  PricingUnitDetailsObjectSchema,
  SubscriptionActivationRuleObjectSchema,
  SubscriptionObjectSchema,
  TaxCodesSchema,
  TimezoneSchema,
  TimezoneOrNullSchema,
  UsageThresholdObjectSchema,
} from '../../components/schemas'
import { InvoicesModel } from './model'

export const invoices = new Elysia()
  .model({
    Address: AddressSchema,
    ApiErrorBadRequest: ApiErrorBadRequestSchema,
    ApiErrorForbidden: ApiErrorForbiddenSchema,
    ApiErrorNotAllowed: ApiErrorNotAllowedSchema,
    ApiErrorNotFound: ApiErrorNotFoundSchema,
    ApiErrorUnauthorized: ApiErrorUnauthorizedSchema,
    ApiErrorUnprocessableEntity: ApiErrorUnprocessableEntitySchema,
    AppliedInvoiceCustomSectionObject: AppliedInvoiceCustomSectionObjectSchema,
    AppliedUsageThresholdObject: AppliedUsageThresholdObjectSchema,
    BaseAppliedTax: BaseAppliedTaxSchema,
    BillingPeriodObject: BillingPeriodObjectSchema,
    Country: CountrySchema,
    CountryOrNull: CountryOrNullSchema,
    CreditObject: CreditObjectSchema,
    Currency: CurrencySchema,
    CurrencyOrNull: CurrencyOrNullSchema,
    CustomerBaseObject: CustomerBaseObjectSchema,
    CustomerBillingConfiguration: CustomerBillingConfigurationSchema,
    CustomerBillingConfigurationObject: CustomerBillingConfigurationObjectSchema,
    CustomerMetadata: CustomerMetadataSchema,
    CustomerObject: CustomerObjectSchema,
    ErrorDetailObject: ErrorDetailObjectSchema,
    FeeAmountDetails: FeeAmountDetailsSchema,
    FeeAppliedTaxObject: FeeAppliedTaxObjectSchema,
    FeeObject: FeeObjectSchema,
    IntegrationCustomer: IntegrationCustomerSchema,
    Invoice: InvoiceSchema,
    InvoiceAppliedInvoiceCustomSectionObject: InvoiceAppliedInvoiceCustomSectionObjectSchema,
    InvoiceAppliedTaxObject: InvoiceAppliedTaxObjectSchema,
    InvoiceBaseObject: InvoiceBaseObjectSchema,
    InvoiceCustomSectionInput: InvoiceCustomSectionInputSchema,
    InvoiceCustomSectionObject: InvoiceCustomSectionObjectSchema,
    InvoiceMetadataObject: InvoiceMetadataObjectSchema,
    InvoiceObject: InvoiceObjectSchema,
    InvoiceObjectExtended: InvoiceObjectExtendedSchema,
    InvoiceOneOffCreateInput: InvoiceOneOffCreateInputSchema,
    InvoicePaymentUrl: InvoicePaymentUrlSchema,
    InvoicePreviewInput: InvoicePreviewInputSchema,
    InvoiceUpdateInput: InvoiceUpdateInputSchema,
    InvoiceVoidInput: InvoiceVoidInputSchema,
    InvoicesPaginated: InvoicesPaginatedSchema,
    PaginationMeta: PaginationMetaSchema,
    PaymentMethodReference: PaymentMethodReferenceSchema,
    PaymentTermObject: PaymentTermObjectSchema,
    PresentationBreakdownsObject: PresentationBreakdownsObjectSchema,
    PricingUnitDetailsObject: PricingUnitDetailsObjectSchema,
    SubscriptionActivationRuleObject: SubscriptionActivationRuleObjectSchema,
    SubscriptionObject: SubscriptionObjectSchema,
    TaxCodes: TaxCodesSchema,
    Timezone: TimezoneSchema,
    TimezoneOrNull: TimezoneOrNullSchema,
    UsageThresholdObject: UsageThresholdObjectSchema,
  })
  .get('/invoices', ({ query }) => { throw new Error('Not implemented') }, {
    query: InvoicesModel.findAllInvoicesQuery,
    response: {
      200: 'InvoicesPaginated',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['invoices'],
      summary: 'List all invoices',
      description: 'This endpoint is used for retrieving all invoices.',
      operationId: 'findAllInvoices',
    },
  })
  .post('/invoices', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InvoiceOneOffCreateInput',
    response: {
      200: 'Invoice',
      400: 'ApiErrorBadRequest',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['invoices'],
      summary: 'Create a one-off invoice',
      description: 'This endpoint is used for issuing a one-off invoice.',
      operationId: 'createInvoice',
    },
  })
  .get('/invoices/:lago_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: InvoicesModel.findInvoiceParams,
    response: {
      200: 'Invoice',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['invoices'],
      summary: 'Retrieve an invoice',
      description: 'This endpoint is used for retrieving a specific invoice that has been issued.',
      operationId: 'findInvoice',
    },
  })
  .put('/invoices/:lago_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: InvoicesModel.updateInvoiceParams,
    body: 'InvoiceUpdateInput',
    response: {
      200: 'Invoice',
      400: 'ApiErrorBadRequest',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
      405: 'ApiErrorNotAllowed',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['invoices'],
      summary: 'Update an invoice',
      description:
        'This endpoint is used for updating an existing invoice. A voided invoice cannot be updated and returns a `405` error.',
      operationId: 'updateInvoice',
    },
  })
  .delete('/invoices/:lago_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: InvoicesModel.deleteInvoiceParams,
    response: {
      200: 'Invoice',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
      405: 'ApiErrorNotAllowed',
    },
    detail: {
      tags: ['invoices'],
      summary: 'Delete a draft invoice',
      description:
        'This endpoint is used for permanently deleting a `draft` invoice. Deleting a draft invoice removes it entirely: it never becomes accounts receivable, consumes no invoice number, and disappears from every list, export, and analytics surface. Only invoices in the `draft` status can be deleted; for a `finalized` invoice, void it instead.',
      operationId: 'deleteInvoice',
    },
  })
  .post('/invoices/:lago_id/download', ({ params }) => { throw new Error('Not implemented') }, {
    params: InvoicesModel.downloadInvoiceParams,
    response: {
      200: 'Invoice',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['invoices'],
      summary: 'Download an invoice PDF',
      description:
        'This endpoint is used for downloading a specific invoice PDF document. Only `finalized` invoices can be downloaded; any other invoice returns a `404` error.\nWhen the PDF has already been generated, the invoice object is returned and its `file_url` points to the document. When it has not been generated yet, the response is a `200` with an empty body and the generation starts in the background. Call the endpoint again to get the invoice object with its `file_url`.',
      operationId: 'downloadInvoice',
    },
  })
  .post('/invoices/:lago_id/download_xml', ({ params }) => { throw new Error('Not implemented') }, {
    params: InvoicesModel.downloadInvoiceXmlParams,
    response: {
      200: 'Invoice',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['invoices'],
      summary: 'Download an invoice XML',
      description:
        'This endpoint is used for downloading the e-invoicing XML document of a specific invoice. Only `finalized` invoices can be downloaded; any other invoice returns a `404` error.\nWhen the XML has already been generated, the invoice object is returned and its `xml_url` points to the document. When it has not been generated yet, the response is a `200` with an empty body and the generation starts in the background. Call the endpoint again to get the invoice object with its `xml_url`.',
      operationId: 'downloadInvoiceXml',
    },
  })
  .put('/invoices/:lago_id/finalize', ({ params }) => { throw new Error('Not implemented') }, {
    params: InvoicesModel.finalizeInvoiceParams,
    response: {
      200: 'Invoice',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['invoices'],
      summary: 'Finalize a draft invoice',
      description: 'This endpoint is used for finalizing a draft invoice.',
      operationId: 'finalizeInvoice',
    },
  })
  .post('/invoices/:lago_id/lose_dispute', ({ params }) => { throw new Error('Not implemented') }, {
    params: InvoicesModel.loseDisputeInvoiceParams,
    response: {
      200: 'Invoice',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
      405: 'ApiErrorNotAllowed',
    },
    detail: {
      tags: ['invoices'],
      summary: 'Mark an invoice payment dispute as lost',
      description: "This endpoint is used for setting invoice's payment dispute as lost.",
      operationId: 'loseDisputeInvoice',
    },
  })
  .put('/invoices/:lago_id/refresh', ({ params }) => { throw new Error('Not implemented') }, {
    params: InvoicesModel.refreshInvoiceParams,
    response: {
      200: 'Invoice',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['invoices'],
      summary: 'Refresh a draft invoice',
      description: 'This endpoint is used for refreshing a draft invoice.',
      operationId: 'refreshInvoice',
    },
  })
  .post('/invoices/:lago_id/retry', ({ params }) => { throw new Error('Not implemented') }, {
    params: InvoicesModel.retryInvoiceParams,
    response: {
      200: 'Invoice',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
      405: 'ApiErrorNotAllowed',
    },
    detail: {
      tags: ['invoices'],
      summary: 'Retry generation of a failed invoice',
      description: 'This endpoint is used for retrying to generate a failed invoice.',
      operationId: 'retryInvoice',
    },
  })
  .post('/invoices/:lago_id/payment_url', ({ params }) => { throw new Error('Not implemented') }, {
    params: InvoicesModel.invoicePaymentUrlParams,
    response: {
      200: 'InvoicePaymentUrl',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['invoices'],
      summary: 'Generate a payment URL',
      description: 'This endpoint generates a checkout link for a specific invoice.',
      operationId: 'invoicePaymentUrl',
    },
  })
  .post('/invoices/preview', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InvoicePreviewInput',
    response: {
      200: 'Invoice',
      400: 'ApiErrorBadRequest',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
      405: 'ApiErrorNotAllowed',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['invoices'],
      summary: 'Create an invoice preview',
      description:
        "This endpoint is used for generating invoice preview. This is a premium feature. Previewing existing subscriptions also needs the invoice preview premium integration; without it the request fails with a `405` and the error code `premium_integration_missing`.\n\nThe payment due date of the preview follows the resolved payment term: the subscription's, then the customer's, then the billing entity's, defaulting to `due_on_receipt`. When several subscriptions are previewed, they must resolve to terms giving the same due date, as subscriptions with different terms are billed on separate invoices; otherwise the request fails with a `422` and the error code `subscription_payment_terms_do_not_match`.\n",
      operationId: 'invoicePreview',
    },
  })
  .post('/invoices/:lago_id/retry_payment', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: InvoicesModel.retryPaymentParams,
    body: InvoicesModel.retryPaymentBody,
    response: {
      200: t.Void(),
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
      405: 'ApiErrorNotAllowed',
    },
    detail: {
      tags: ['invoices'],
      summary: 'Retry an invoice payment',
      description: 'This endpoint resends an invoice for collection and retry a payment.',
      operationId: 'retryPayment',
    },
  })
  .post('/invoices/:lago_id/void', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: InvoicesModel.voidInvoiceParams,
    body: 'InvoiceVoidInput',
    response: {
      200: 'Invoice',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
      405: 'ApiErrorNotAllowed',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['invoices'],
      summary: 'Void an invoice',
      description:
        'This endpoint is used for voiding an invoice.\n• When no body parameters are provided, the invoice can be voided only if it is in a `finalized` status and its payment status is NOT `succeeded`.\n• When `generate_credit_note` is provided (optionally with `refund_amount` and/or `credit_amount`), this validation is bypassed: the invoice is forcibly voided and a credit note is generated. If the specified refund/credit amounts do not cover the full invoice total, the remainder is issued on a second credit note that is created and immediately voided.',
      operationId: 'voidInvoice',
    },
  })
