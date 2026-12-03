import { Elysia, t } from 'elysia'
import {
  BaseErrorSchema,
  CategorySchema,
  ErrorCATEGORYINVALIDSchema,
  ErrorCATEGORYNOTFOUNDSchema,
} from '../../components/schemas'
import { CategoriesModel } from './model'

export const categories = new Elysia()
  .model({
    BaseError: BaseErrorSchema,
    Category: CategorySchema,
    ErrorCATEGORYINVALID: ErrorCATEGORYINVALIDSchema,
    ErrorCATEGORYNOTFOUND: ErrorCATEGORYNOTFOUNDSchema,
  })
  .get('/categories', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: CategoriesModel.getCategoriesQuery,
    headers: CategoriesModel.getCategoriesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Categories'],
      summary: 'Get all categories',
      description: 'Returns all the categories for a specified version.',
      operationId: 'getCategories',
      security: [{ apiKey: [] }],
    },
  })
  .post('/categories', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CategoriesModel.createCategoryHeaders,
    body: CategoriesModel.createCategoryBody,
    response: { 201: t.Void(), 400: 'ErrorCATEGORYINVALID' },
    detail: {
      tags: ['Categories'],
      summary: 'Create category',
      description: 'Create a new category inside of this project.',
      operationId: 'createCategory',
      security: [{ apiKey: [] }],
    },
  })
  .get('/categories/:slug', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CategoriesModel.getCategoryParams,
    headers: CategoriesModel.getCategoryHeaders,
    response: { 200: t.Void(), 404: 'ErrorCATEGORYNOTFOUND' },
    detail: {
      tags: ['Categories'],
      summary: 'Get category',
      description: 'Returns the category with this slug.',
      operationId: 'getCategory',
      security: [{ apiKey: [] }],
    },
  })
  .put('/categories/:slug', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: CategoriesModel.updateCategoryParams,
    headers: CategoriesModel.updateCategoryHeaders,
    body: 'Category',
    response: { 200: t.Void(), 400: 'ErrorCATEGORYINVALID', 404: 'ErrorCATEGORYNOTFOUND' },
    detail: {
      tags: ['Categories'],
      summary: 'Update category',
      description: 'Change the properties of a category.',
      operationId: 'updateCategory',
      security: [{ apiKey: [] }],
    },
  })
  .delete('/categories/:slug', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CategoriesModel.deleteCategoryParams,
    headers: CategoriesModel.deleteCategoryHeaders,
    response: { 204: t.Void(), 404: 'ErrorCATEGORYNOTFOUND' },
    detail: {
      tags: ['Categories'],
      summary: 'Delete category',
      description:
        'Delete the category with this slug.\n>⚠️Heads Up!\n> This will also delete all of the docs within this category.',
      operationId: 'deleteCategory',
      security: [{ apiKey: [] }],
    },
  })
  .get('/categories/:slug/docs', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CategoriesModel.getCategoryDocsParams,
    headers: CategoriesModel.getCategoryDocsHeaders,
    response: { 200: t.Void(), 404: 'ErrorCATEGORYNOTFOUND' },
    detail: {
      tags: ['Categories'],
      summary: 'Get docs for category',
      description: 'Returns the docs and children docs within this category.',
      operationId: 'getCategoryDocs',
      security: [{ apiKey: [] }],
    },
  })
