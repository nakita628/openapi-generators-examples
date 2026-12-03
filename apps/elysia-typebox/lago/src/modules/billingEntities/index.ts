import { Elysia } from 'elysia'
import {
  ApiErrorBadRequestSchema,
  ApiErrorForbiddenSchema,
  ApiErrorNotFoundSchema,
  ApiErrorUnauthorizedSchema,
  ApiErrorUnprocessableEntitySchema,
  BillingEntityCreateInputSchema,
  BillingEntityObjectSchema,
  BillingEntityObjectExtendedSchema,
  BillingEntityUpdateInputSchema,
  CountryOrNullSchema,
  CurrencySchema,
  InvoiceCustomSectionObjectSchema,
  PaymentTermObjectSchema,
  TaxCodesSchema,
  TaxObjectSchema,
  TimezoneSchema,
} from '../../components/schemas'
import { BillingEntitiesModel } from './model'

export const billingEntities = new Elysia()
  .model({
    ApiErrorBadRequest: ApiErrorBadRequestSchema,
    ApiErrorForbidden: ApiErrorForbiddenSchema,
    ApiErrorNotFound: ApiErrorNotFoundSchema,
    ApiErrorUnauthorized: ApiErrorUnauthorizedSchema,
    ApiErrorUnprocessableEntity: ApiErrorUnprocessableEntitySchema,
    BillingEntityCreateInput: BillingEntityCreateInputSchema,
    BillingEntityObject: BillingEntityObjectSchema,
    BillingEntityObjectExtended: BillingEntityObjectExtendedSchema,
    BillingEntityUpdateInput: BillingEntityUpdateInputSchema,
    CountryOrNull: CountryOrNullSchema,
    Currency: CurrencySchema,
    InvoiceCustomSectionObject: InvoiceCustomSectionObjectSchema,
    PaymentTermObject: PaymentTermObjectSchema,
    TaxCodes: TaxCodesSchema,
    TaxObject: TaxObjectSchema,
    Timezone: TimezoneSchema,
  })
  .get('/billing_entities', () => { throw new Error('Not implemented') }, {
    response: {
      200: BillingEntitiesModel.listBillingEntitiesResponse200,
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
    },
    detail: {
      tags: ['billing_entities'],
      summary: 'List all billing entities',
      description: 'This endpoint returns a list of all billing entities in the organization',
      operationId: 'listBillingEntities',
    },
  })
  .post('/billing_entities', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BillingEntityCreateInput',
    response: {
      200: BillingEntitiesModel.createBillingEntityResponse200,
      400: 'ApiErrorBadRequest',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['billing_entities'],
      summary: 'Create a billing entity',
      description: 'This endpoint is used to create a new billing entity',
      operationId: 'createBillingEntity',
    },
  })
  .get('/billing_entities/:code', ({ params }) => { throw new Error('Not implemented') }, {
    params: BillingEntitiesModel.getBillingEntityParams,
    response: {
      200: BillingEntitiesModel.getBillingEntityResponse200,
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['billing_entities'],
      summary: 'Retrieve a billing entity',
      description: 'This endpoint returns a specific billing entity by its code',
      operationId: 'getBillingEntity',
    },
  })
  .put('/billing_entities/:code', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: BillingEntitiesModel.updateBillingEntityParams,
    body: 'BillingEntityUpdateInput',
    response: {
      200: BillingEntitiesModel.updateBillingEntityResponse200,
      400: 'ApiErrorBadRequest',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['billing_entities'],
      summary: 'Update a billing entity',
      description: 'This endpoint is used to update an existing billing entity',
      operationId: 'updateBillingEntity',
    },
  })
