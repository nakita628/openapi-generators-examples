import { Elysia, t } from 'elysia'
import {
  ApiErrorSchema,
  CheckoutDomainSchema,
  CheckoutDomainApplePayVerificationSchema,
  CheckoutDomainApprovalStatusSchema,
  CheckoutDomainHostSchema,
  CheckoutDomainIdSchema,
  CheckoutDomainPaymentMethodSchema,
  CheckoutDomainPaymentMethodVerificationSchema,
  CheckoutDomainPaymentMethodVerificationStatusSchema,
  CheckoutDomainVerifyPaymentMethodSchema,
  CreatedAtSchema,
  ErrorItemSchema,
  ErrorResponseSchema,
  ErrorResponseTypeSchema,
  MetaSchema,
  PaginatedMetaSchema,
  PaginationSchema,
  UpdatedAtSchema,
} from '../../components/schemas'
import { CheckoutDomainsModel } from './model'

export const checkoutDomains = new Elysia()
  .model({
    ApiError: ApiErrorSchema,
    CheckoutDomain: CheckoutDomainSchema,
    CheckoutDomainApplePayVerification: CheckoutDomainApplePayVerificationSchema,
    CheckoutDomainApprovalStatus: CheckoutDomainApprovalStatusSchema,
    CheckoutDomainHost: CheckoutDomainHostSchema,
    CheckoutDomainId: CheckoutDomainIdSchema,
    CheckoutDomainPaymentMethod: CheckoutDomainPaymentMethodSchema,
    CheckoutDomainPaymentMethodVerification: CheckoutDomainPaymentMethodVerificationSchema,
    CheckoutDomainPaymentMethodVerificationStatus:
      CheckoutDomainPaymentMethodVerificationStatusSchema,
    CheckoutDomainVerifyPaymentMethod: CheckoutDomainVerifyPaymentMethodSchema,
    CreatedAt: CreatedAtSchema,
    ErrorItem: ErrorItemSchema,
    ErrorResponse: ErrorResponseSchema,
    ErrorResponseType: ErrorResponseTypeSchema,
    Meta: MetaSchema,
    PaginatedMeta: PaginatedMetaSchema,
    Pagination: PaginationSchema,
    UpdatedAt: UpdatedAtSchema,
  })
  .get('/checkout-domains', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: CheckoutDomainsModel.listCheckoutDomainsQuery,
    headers: CheckoutDomainsModel.listCheckoutDomainsHeaders,
    response: {
      200: CheckoutDomainsModel.listCheckoutDomainsResponse200,
      default: 'ErrorResponse',
    },
    detail: {
      tags: ['Checkout domains'],
      summary: 'List checkout domains',
      description:
        'Returns a paginated list of checkout domains submitted for your account. Use the query parameters to page through results.',
      operationId: 'list-checkout-domains',
    },
  })
  .get('/checkout-domains/:domain_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CheckoutDomainsModel.getCheckoutDomainParams,
    response: { 200: CheckoutDomainsModel.getCheckoutDomainResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Checkout domains'],
      summary: 'Get a checkout domain',
      description:
        "Returns a checkout domain using its ID. The response includes the domain's approval status and payment method verification details.",
      operationId: 'get-checkout-domain',
    },
  })
  .delete('/checkout-domains/:domain_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CheckoutDomainsModel.deleteCheckoutDomainParams,
    response: { 204: t.Void(), default: 'ErrorResponse' },
    detail: {
      tags: ['Checkout domains'],
      summary: 'Delete a checkout domain',
      description:
        'Deletes a checkout domain using its ID.\n\nDeleted checkout domains are no longer able to be used to load checkouts for your account.',
      operationId: 'delete-checkout-domain',
    },
  })
  .post('/checkout-domains/:domain_id/verify-payment-method', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CheckoutDomainsModel.verifyCheckoutDomainPaymentMethodParams,
    body: 'CheckoutDomainVerifyPaymentMethod',
    response: {
      200: CheckoutDomainsModel.verifyCheckoutDomainPaymentMethodResponse200,
      default: 'ErrorResponse',
    },
    detail: {
      tags: ['Checkout domains'],
      summary: 'Verify a payment method for a checkout domain',
      description:
        'Triggers payment method verification for a checkout domain. Currently supports Apple Pay only.\n\nBefore verifying, the checkout domain must be in `approved` status and the domain association file must be correctly hosted.',
      operationId: 'verify-checkout-domain-payment-method',
    },
  })
