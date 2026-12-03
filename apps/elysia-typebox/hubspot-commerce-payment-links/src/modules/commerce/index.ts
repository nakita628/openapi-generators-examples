import { Elysia, t } from 'elysia'
import {
  CollectionResponsePaymentLinkResponseForwardPagingSchema,
  DealConfigurationsSchema,
  DiscountRequestSchema,
  DiscountResponseSchema,
  ExpirationSettingsSchema,
  FeeRequestSchema,
  FeeResponseSchema,
  FormFieldOptionSchema,
  ForwardPagingSchema,
  LineItemSchema,
  LineItemCloneCreateRequestSchema,
  LineItemCustomCreateRequestSchema,
  LineItemFromProductCreateRequestSchema,
  NextPageSchema,
  PaymentLinkCreateRequestSchema,
  PaymentLinkFormFieldSchema,
  PaymentLinkResponseSchema,
  PaymentLinkUpdateRequestSchema,
  PriceEntrySchema,
  PriceUpdateEntrySchema,
  PricingSchema,
  PricingFullUpdateRequestSchema,
  TaxRequestSchema,
  TaxResponseSchema,
} from '../../components/schemas'
import { CommerceModel } from './model'

export const commerce = new Elysia()
  .model({
    CollectionResponsePaymentLinkResponseForwardPaging:
      CollectionResponsePaymentLinkResponseForwardPagingSchema,
    DealConfigurations: DealConfigurationsSchema,
    DiscountRequest: DiscountRequestSchema,
    DiscountResponse: DiscountResponseSchema,
    ExpirationSettings: ExpirationSettingsSchema,
    FeeRequest: FeeRequestSchema,
    FeeResponse: FeeResponseSchema,
    FormFieldOption: FormFieldOptionSchema,
    ForwardPaging: ForwardPagingSchema,
    LineItem: LineItemSchema,
    LineItemCloneCreateRequest: LineItemCloneCreateRequestSchema,
    LineItemCustomCreateRequest: LineItemCustomCreateRequestSchema,
    LineItemFromProductCreateRequest: LineItemFromProductCreateRequestSchema,
    NextPage: NextPageSchema,
    PaymentLinkCreateRequest: PaymentLinkCreateRequestSchema,
    PaymentLinkFormField: PaymentLinkFormFieldSchema,
    PaymentLinkResponse: PaymentLinkResponseSchema,
    PaymentLinkUpdateRequest: PaymentLinkUpdateRequestSchema,
    PriceEntry: PriceEntrySchema,
    PriceUpdateEntry: PriceUpdateEntrySchema,
    Pricing: PricingSchema,
    PricingFullUpdateRequest: PricingFullUpdateRequestSchema,
    TaxRequest: TaxRequestSchema,
    TaxResponse: TaxResponseSchema,
  })
  .get('/commerce/payment-links/2026-09/payment-links', ({ query }) => { throw new Error('Not implemented') }, {
    query: CommerceModel.getCommercePaymentLinks202609PaymentLinksQuery,
    response: { 200: 'CollectionResponsePaymentLinkResponseForwardPaging', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve all payment links',
      description:
        'Retrieve a list of payment links from your HubSpot account. This endpoint allows you to filter and sort payment links based on various criteria such as creation and update timestamps. It supports pagination and can include archived payment links if specified.',
      operationId: 'get-/commerce/payment-links/2026-09/payment-links',
      security: [{ oauth2: ['commerce.payment_links.read'] }],
    },
  })
  .post('/commerce/payment-links/2026-09/payment-links', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PaymentLinkCreateRequest',
    response: { 201: 'PaymentLinkResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Create a payment link',
      description:
        'Create a new payment link in your HubSpot account. This endpoint allows you to specify various attributes for the payment link, such as accepted payment methods, currency, and additional form fields. The payment link can be configured for one-time use and can also collect shipping and billing addresses. This operation requires a valid JSON request body. Some defaults will be applied if no value provided.',
      operationId: 'post-/commerce/payment-links/2026-09/payment-links',
      security: [{ oauth2: ['commerce.payment_links.write'] }],
    },
  })
  .get('/commerce/payment-links/2026-09/payment-links/:paymentLinkId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CommerceModel.getCommercePaymentLinks202609PaymentLinksPaymentLinkIdParams,
    query: CommerceModel.getCommercePaymentLinks202609PaymentLinksPaymentLinkIdQuery,
    response: { 200: 'PaymentLinkResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve payment link',
      description:
        'Retrieve details of a specific payment link using its unique identifier. This endpoint allows you to access information about the payment link, including its status and configuration. It is useful for checking the current settings or status of a payment link in your HubSpot account.',
      operationId: 'get-/commerce/payment-links/2026-09/payment-links/{paymentLinkId}',
      security: [{ oauth2: ['commerce.payment_links.read'] }],
    },
  })
  .delete('/commerce/payment-links/2026-09/payment-links/:paymentLinkId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CommerceModel.deleteCommercePaymentLinks202609PaymentLinksPaymentLinkIdParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Delete a payment link',
      description:
        'Delete a specific payment link in your HubSpot account. This operation is irreversible and will remove the payment link identified by the provided ID. Use this endpoint to manage and clean up payment links that are no longer needed.',
      operationId: 'delete-/commerce/payment-links/2026-09/payment-links/{paymentLinkId}',
      security: [{ oauth2: ['commerce.payment_links.delete'] }],
    },
  })
  .patch('/commerce/payment-links/2026-09/payment-links/:paymentLinkId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params:
      CommerceModel.patchCommercePaymentLinks202609PaymentLinksPaymentLinkIdCommercePaymentLinks202609BetaPaymentLinksPaymentLinkIdParams,
    body: 'PaymentLinkUpdateRequest',
    response: { 200: 'PaymentLinkResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Update a payment link',
      description: 'Update a payment link by ID.',
      operationId:
        'patch-/commerce/payment-links/2026-09/payment-links/{paymentLinkId}_/commerce/payment-links/2026-09-beta/payment-links/{paymentLinkId}',
      security: [{ oauth2: ['commerce.payment_links.write'] }],
    },
  })
