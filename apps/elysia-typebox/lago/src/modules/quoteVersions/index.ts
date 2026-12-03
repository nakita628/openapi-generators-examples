import { Elysia } from 'elysia'
import {
  ApiErrorForbiddenSchema,
  ApiErrorNotFoundSchema,
  ApiErrorUnauthorizedSchema,
  ApiErrorUnprocessableEntitySchema,
  CurrencyOrNullSchema,
  QuoteBillingItemAddOnObjectSchema,
  QuoteBillingItemCouponObjectSchema,
  QuoteBillingItemPlanObjectSchema,
  QuoteBillingItemWalletCreditObjectSchema,
  QuoteBillingItemsSchema,
  QuoteVersionSchema,
  QuoteVersionApproveInputSchema,
  QuoteVersionObjectSchema,
  QuoteVersionObjectExtendedSchema,
  QuoteVersionStatusEnumSchema,
  QuoteVersionVoidReasonEnumSchema,
} from '../../components/schemas'
import { QuoteVersionsModel } from './model'

export const quoteVersions = new Elysia()
  .model({
    ApiErrorForbidden: ApiErrorForbiddenSchema,
    ApiErrorNotFound: ApiErrorNotFoundSchema,
    ApiErrorUnauthorized: ApiErrorUnauthorizedSchema,
    ApiErrorUnprocessableEntity: ApiErrorUnprocessableEntitySchema,
    CurrencyOrNull: CurrencyOrNullSchema,
    QuoteBillingItemAddOnObject: QuoteBillingItemAddOnObjectSchema,
    QuoteBillingItemCouponObject: QuoteBillingItemCouponObjectSchema,
    QuoteBillingItemPlanObject: QuoteBillingItemPlanObjectSchema,
    QuoteBillingItemWalletCreditObject: QuoteBillingItemWalletCreditObjectSchema,
    QuoteBillingItems: QuoteBillingItemsSchema,
    QuoteVersion: QuoteVersionSchema,
    QuoteVersionApproveInput: QuoteVersionApproveInputSchema,
    QuoteVersionObject: QuoteVersionObjectSchema,
    QuoteVersionObjectExtended: QuoteVersionObjectExtendedSchema,
    QuoteVersionStatusEnum: QuoteVersionStatusEnumSchema,
    QuoteVersionVoidReasonEnum: QuoteVersionVoidReasonEnumSchema,
  })
  .get('/quote_versions/:lago_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: QuoteVersionsModel.findQuoteVersionParams,
    response: {
      200: 'QuoteVersion',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['quotes'],
      summary: 'Retrieve a quote version',
      description:
        'This endpoint retrieves a specific quote version, along with its document `content` and its `billing_items`.\nThis is a premium feature.',
      operationId: 'findQuoteVersion',
    },
  })
  .post('/quote_versions/:lago_id/approve', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: QuoteVersionsModel.approveQuoteVersionParams,
    body: 'QuoteVersionApproveInput',
    response: {
      200: 'QuoteVersion',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['quotes'],
      summary: 'Approve a quote version',
      description:
        "This endpoint approves a quote version and generates the order form to send to the customer for signature.\nOnly a `draft` version can be approved, and its `billing_items` must be complete: approval validates them against the catalog and against the customer, and returns a `422` when the deal cannot be executed as quoted.\nThe `expires_at` of the generated order form is bounded by the deal's own term, so a signing window reaching beyond the day the deal stops being executable is rejected.\nA concurrent write on the same quote is reported as a `422` rather than retried, so a duplicated call can fail while the first one is still in flight.\nThis is a premium feature.",
      operationId: 'approveQuoteVersion',
    },
  })
  .post('/quote_versions/:lago_id/void', ({ params }) => { throw new Error('Not implemented') }, {
    params: QuoteVersionsModel.voidQuoteVersionParams,
    response: {
      200: 'QuoteVersion',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['quotes'],
      summary: 'Void a quote version',
      description:
        'This endpoint voids a quote version, which makes it definitive: a voided version can neither be edited nor approved again.\nOnly a `draft` version can be voided through this endpoint, and the resulting `void_reason` is `manual`. An `approved` version is voided by Lago itself, through the order form generated from it.\nA concurrent write on the same quote is reported as a `422` rather than retried, so a duplicated call can fail while the first one is still in flight.\nThis is a premium feature.',
      operationId: 'voidQuoteVersion',
    },
  })
  .post('/quote_versions/:lago_id/clone', ({ params }) => { throw new Error('Not implemented') }, {
    params: QuoteVersionsModel.cloneQuoteVersionParams,
    response: {
      200: 'QuoteVersion',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['quotes'],
      summary: 'Clone a quote version',
      description:
        'This endpoint copies a quote version into a new `draft` version of the same quote, so that the deal can be renegotiated.\nAny version of the quote can be cloned, but a quote can only carry one active version: the draft the quote currently holds, if any, is voided with the `superseded` reason. Cloning is therefore rejected with a `422` once a version of the quote has been approved.\nA concurrent write on the same quote is reported as a `422` rather than retried, so a duplicated call can fail while the first one is still in flight.\nThis is a premium feature.',
      operationId: 'cloneQuoteVersion',
    },
  })
