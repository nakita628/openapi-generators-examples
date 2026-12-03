import { Elysia } from 'elysia'
import {
  ApiErrorBadRequestSchema,
  ApiErrorNotFoundSchema,
  ApiErrorUnauthorizedSchema,
  ApiErrorUnprocessableEntitySchema,
  PaginationMetaSchema,
  TaxSchema,
  TaxBaseInputSchema,
  TaxCreateInputSchema,
  TaxObjectSchema,
  TaxUpdateInputSchema,
  TaxesPaginatedSchema,
} from '../../components/schemas'
import { TaxesModel } from './model'

export const taxes = new Elysia()
  .model({
    ApiErrorBadRequest: ApiErrorBadRequestSchema,
    ApiErrorNotFound: ApiErrorNotFoundSchema,
    ApiErrorUnauthorized: ApiErrorUnauthorizedSchema,
    ApiErrorUnprocessableEntity: ApiErrorUnprocessableEntitySchema,
    PaginationMeta: PaginationMetaSchema,
    Tax: TaxSchema,
    TaxBaseInput: TaxBaseInputSchema,
    TaxCreateInput: TaxCreateInputSchema,
    TaxObject: TaxObjectSchema,
    TaxUpdateInput: TaxUpdateInputSchema,
    TaxesPaginated: TaxesPaginatedSchema,
  })
  .get('/taxes', ({ query }) => { throw new Error('Not implemented') }, {
    query: TaxesModel.findAllTaxesQuery,
    response: { 200: 'TaxesPaginated', 401: 'ApiErrorUnauthorized' },
    detail: {
      tags: ['taxes'],
      summary: 'List all taxes',
      description:
        'This endpoint retrieves all existing taxes representing a customizable tax rate applicable to either a billing entity or a specific customer.',
      operationId: 'findAllTaxes',
    },
  })
  .post('/taxes', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TaxCreateInput',
    response: {
      200: 'Tax',
      400: 'ApiErrorBadRequest',
      401: 'ApiErrorUnauthorized',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['taxes'],
      summary: 'Create a tax',
      description:
        'This endpoint creates a new tax representing a customizable tax rate applicable to either a billing entity or a specific customer.',
      operationId: 'createTax',
    },
  })
  .get('/taxes/:code', ({ params }) => { throw new Error('Not implemented') }, {
    params: TaxesModel.findTaxParams,
    response: { 200: 'Tax', 401: 'ApiErrorUnauthorized', 404: 'ApiErrorNotFound' },
    detail: {
      tags: ['taxes'],
      summary: 'Retrieve a tax',
      description:
        'This endpoint retrieves an existing tax representing a customizable tax rate applicable to either a billing entity or a specific customer. The tax is identified by its unique code.',
      operationId: 'findTax',
    },
  })
  .put('/taxes/:code', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TaxesModel.updateTaxParams,
    body: 'TaxUpdateInput',
    response: {
      200: 'Tax',
      400: 'ApiErrorBadRequest',
      401: 'ApiErrorUnauthorized',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['taxes'],
      summary: 'Update a tax',
      description:
        'This endpoint updates an existing tax representing a customizable tax rate applicable to either a billing entity or a specific customer.',
      operationId: 'updateTax',
    },
  })
  .delete('/taxes/:code', ({ params }) => { throw new Error('Not implemented') }, {
    params: TaxesModel.destroyTaxParams,
    response: { 200: 'Tax', 401: 'ApiErrorUnauthorized', 404: 'ApiErrorNotFound' },
    detail: {
      tags: ['taxes'],
      summary: 'Delete a tax',
      description: 'This endpoint is used to delete a tax.',
      operationId: 'destroyTax',
    },
  })
