import { Elysia } from 'elysia'
import {
  AddOnSchema,
  AddOnBaseInputSchema,
  AddOnCreateInputSchema,
  AddOnObjectSchema,
  AddOnUpdateInputSchema,
  AddOnsPaginatedSchema,
  ApiErrorBadRequestSchema,
  ApiErrorForbiddenSchema,
  ApiErrorNotFoundSchema,
  ApiErrorUnauthorizedSchema,
  ApiErrorUnprocessableEntitySchema,
  CurrencySchema,
  PaginationMetaSchema,
  TaxCodesSchema,
  TaxObjectSchema,
} from '../../components/schemas'
import { AddOnsModel } from './model'

export const addOns = new Elysia()
  .model({
    AddOn: AddOnSchema,
    AddOnBaseInput: AddOnBaseInputSchema,
    AddOnCreateInput: AddOnCreateInputSchema,
    AddOnObject: AddOnObjectSchema,
    AddOnUpdateInput: AddOnUpdateInputSchema,
    AddOnsPaginated: AddOnsPaginatedSchema,
    ApiErrorBadRequest: ApiErrorBadRequestSchema,
    ApiErrorForbidden: ApiErrorForbiddenSchema,
    ApiErrorNotFound: ApiErrorNotFoundSchema,
    ApiErrorUnauthorized: ApiErrorUnauthorizedSchema,
    ApiErrorUnprocessableEntity: ApiErrorUnprocessableEntitySchema,
    Currency: CurrencySchema,
    PaginationMeta: PaginationMetaSchema,
    TaxCodes: TaxCodesSchema,
    TaxObject: TaxObjectSchema,
  })
  .get('/add_ons', ({ query }) => { throw new Error('Not implemented') }, {
    query: AddOnsModel.findAllAddOnsQuery,
    response: { 200: 'AddOnsPaginated', 401: 'ApiErrorUnauthorized', 403: 'ApiErrorForbidden' },
    detail: {
      tags: ['add_ons'],
      summary: 'List all add-ons',
      description: 'This endpoint is used to list all existing add-ons.',
      operationId: 'findAllAddOns',
    },
  })
  .post('/add_ons', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AddOnCreateInput',
    response: {
      200: 'AddOn',
      400: 'ApiErrorBadRequest',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['add_ons'],
      summary: 'Create an add-on',
      description:
        'This endpoint is used to create an add-on that can be then attached to a one-off invoice.',
      operationId: 'createAddOn',
    },
  })
  .get('/add_ons/:code', ({ params }) => { throw new Error('Not implemented') }, {
    params: AddOnsModel.findAddOnParams,
    response: {
      200: 'AddOn',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['add_ons'],
      summary: 'Retrieve an add-on',
      description: 'This endpoint is used to retrieve a specific add-on.',
      operationId: 'findAddOn',
    },
  })
  .put('/add_ons/:code', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AddOnsModel.updateAddOnParams,
    body: 'AddOnUpdateInput',
    response: {
      200: 'AddOn',
      400: 'ApiErrorBadRequest',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['add_ons'],
      summary: 'Update an add-on',
      description: 'This endpoint is used to update an existing add-on.',
      operationId: 'updateAddOn',
    },
  })
  .delete('/add_ons/:code', ({ params }) => { throw new Error('Not implemented') }, {
    params: AddOnsModel.destroyAddOnParams,
    response: {
      200: 'AddOn',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['add_ons'],
      summary: 'Delete an add-on',
      description:
        'This endpoint is used to delete an existing add-on. The fixed charges that use this add-on are deleted too.',
      operationId: 'destroyAddOn',
    },
  })
