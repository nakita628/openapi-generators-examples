import { Elysia } from 'elysia'
import {
  ElementSchema,
  ErrorSchema,
  TrackingCategoriesSchema,
  TrackingCategorySchema,
  TrackingOptionSchema,
  TrackingOptionsSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { TrackingcategoriesModel } from './model'

export const trackingcategories = new Elysia()
  .model({
    Element: ElementSchema,
    Error: ErrorSchema,
    TrackingCategories: TrackingCategoriesSchema,
    TrackingCategory: TrackingCategorySchema,
    TrackingOption: TrackingOptionSchema,
    TrackingOptions: TrackingOptionsSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/TrackingCategories', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: TrackingcategoriesModel.getTrackingCategoriesQuery,
    headers: TrackingcategoriesModel.getTrackingCategoriesHeaders,
    response: { 200: 'TrackingCategories' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves tracking categories and options',
      operationId: 'getTrackingCategories',
      security: [{ OAuth2: ['accounting.settings', 'accounting.settings.read'] }],
    },
  })
  .put('/TrackingCategories', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: TrackingcategoriesModel.createTrackingCategoryHeaders,
    body: 'TrackingCategory',
    response: { 200: 'TrackingCategories', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Create tracking categories',
      operationId: 'createTrackingCategory',
      security: [{ OAuth2: ['accounting.settings'] }],
    },
  })
  .get('/TrackingCategories/:TrackingCategoryID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TrackingcategoriesModel.getTrackingCategoryParams,
    headers: TrackingcategoriesModel.getTrackingCategoryHeaders,
    response: { 200: 'TrackingCategories' },
    detail: {
      tags: ['Accounting'],
      summary:
        'Retrieves specific tracking categories and options using a unique tracking category Id',
      operationId: 'getTrackingCategory',
      security: [{ OAuth2: ['accounting.settings', 'accounting.settings.read'] }],
    },
  })
  .post('/TrackingCategories/:TrackingCategoryID', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TrackingcategoriesModel.updateTrackingCategoryParams,
    headers: TrackingcategoriesModel.updateTrackingCategoryHeaders,
    body: 'TrackingCategory',
    response: { 200: 'TrackingCategories', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Updates a specific tracking category',
      operationId: 'updateTrackingCategory',
      security: [{ OAuth2: ['accounting.settings'] }],
    },
  })
  .delete('/TrackingCategories/:TrackingCategoryID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TrackingcategoriesModel.deleteTrackingCategoryParams,
    headers: TrackingcategoriesModel.deleteTrackingCategoryHeaders,
    response: { 200: 'TrackingCategories', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Deletes a specific tracking category',
      operationId: 'deleteTrackingCategory',
      security: [{ OAuth2: ['accounting.settings'] }],
    },
  })
  .put('/TrackingCategories/:TrackingCategoryID/Options', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TrackingcategoriesModel.createTrackingOptionsParams,
    headers: TrackingcategoriesModel.createTrackingOptionsHeaders,
    body: 'TrackingOption',
    response: { 200: 'TrackingOptions', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Creates options for a specific tracking category',
      operationId: 'createTrackingOptions',
      security: [{ OAuth2: ['accounting.settings'] }],
    },
  })
  .post(
    '/TrackingCategories/:TrackingCategoryID/Options/:TrackingOptionID',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: TrackingcategoriesModel.updateTrackingOptionsParams,
      headers: TrackingcategoriesModel.updateTrackingOptionsHeaders,
      body: 'TrackingOption',
      response: { 200: 'TrackingOptions', 400: 'Error' },
      detail: {
        tags: ['Accounting'],
        summary: 'Updates a specific option for a specific tracking category',
        operationId: 'updateTrackingOptions',
        security: [{ OAuth2: ['accounting.settings'] }],
      },
    },
  )
  .delete(
    '/TrackingCategories/:TrackingCategoryID/Options/:TrackingOptionID',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: TrackingcategoriesModel.deleteTrackingOptionsParams,
      headers: TrackingcategoriesModel.deleteTrackingOptionsHeaders,
      response: { 200: 'TrackingOptions', 400: 'Error' },
      detail: {
        tags: ['Accounting'],
        summary: 'Deletes a specific option for a specific tracking category',
        operationId: 'deleteTrackingOptions',
        security: [{ OAuth2: ['accounting.settings'] }],
      },
    },
  )
