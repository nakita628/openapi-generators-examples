import { Elysia } from 'elysia'
import {
  ApiErrorBadRequestSchema,
  ApiErrorForbiddenSchema,
  ApiErrorNotAllowedSchema,
  ApiErrorNotFoundSchema,
  ApiErrorUnauthorizedSchema,
  ApiErrorUnprocessableEntitySchema,
  BaseAppliedTaxSchema,
  CurrencySchema,
  FeeSchema,
  FeeAmountDetailsSchema,
  FeeAppliedTaxObjectSchema,
  FeeObjectSchema,
  FeeUpdateInputSchema,
  FeesPaginatedSchema,
  PaginationMetaSchema,
  PresentationBreakdownsObjectSchema,
  PricingUnitDetailsObjectSchema,
} from '../../components/schemas'
import { FeesModel } from './model'

export const fees = new Elysia()
  .model({
    ApiErrorBadRequest: ApiErrorBadRequestSchema,
    ApiErrorForbidden: ApiErrorForbiddenSchema,
    ApiErrorNotAllowed: ApiErrorNotAllowedSchema,
    ApiErrorNotFound: ApiErrorNotFoundSchema,
    ApiErrorUnauthorized: ApiErrorUnauthorizedSchema,
    ApiErrorUnprocessableEntity: ApiErrorUnprocessableEntitySchema,
    BaseAppliedTax: BaseAppliedTaxSchema,
    Currency: CurrencySchema,
    Fee: FeeSchema,
    FeeAmountDetails: FeeAmountDetailsSchema,
    FeeAppliedTaxObject: FeeAppliedTaxObjectSchema,
    FeeObject: FeeObjectSchema,
    FeeUpdateInput: FeeUpdateInputSchema,
    FeesPaginated: FeesPaginatedSchema,
    PaginationMeta: PaginationMetaSchema,
    PresentationBreakdownsObject: PresentationBreakdownsObjectSchema,
    PricingUnitDetailsObject: PricingUnitDetailsObjectSchema,
  })
  .get('/fees', ({ query }) => { throw new Error('Not implemented') }, {
    query: FeesModel.findAllFeesQuery,
    response: {
      200: 'FeesPaginated',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['fees'],
      summary: 'List all fees',
      description:
        'This endpoint is used for retrieving all fees that have been issued. Fees are returned from the oldest to the most recent.',
      operationId: 'findAllFees',
    },
  })
  .get('/fees/:lago_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: FeesModel.findFeeParams,
    response: {
      200: 'Fee',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['fees'],
      summary: 'Retrieve a specific fee',
      description: 'This endpoint is used for retrieving a specific fee that has been issued.',
      operationId: 'findFee',
    },
  })
  .put('/fees/:lago_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: FeesModel.updateFeeParams,
    body: 'FeeUpdateInput',
    response: {
      200: 'Fee',
      400: 'ApiErrorBadRequest',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
      405: 'ApiErrorNotAllowed',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['fees'],
      summary: 'Update a fee',
      description:
        'This endpoint is used for updating the payment status of a specific fee. Only a fee that is not attached to an invoice can be updated; once the fee is on an invoice, its payment status follows the invoice and the endpoint returns a `405` error.',
      operationId: 'updateFee',
    },
  })
  .delete('/fees/:lago_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: FeesModel.deleteFeeParams,
    response: {
      200: 'Fee',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
      405: 'ApiErrorNotAllowed',
    },
    detail: {
      tags: ['fees'],
      summary: 'Delete a fee',
      description:
        'This endpoint is used for deleting a specific fee that has not yet been invoiced',
      operationId: 'deleteFee',
    },
  })
