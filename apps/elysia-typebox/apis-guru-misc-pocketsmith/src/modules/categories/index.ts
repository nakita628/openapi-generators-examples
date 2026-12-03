import { Elysia, t } from 'elysia'
import {
  CategorySchema,
  CategoryRuleSchema,
  ErrorSchema,
  InstitutionSchema,
  TransactionSchema,
  TransactionAccountSchema,
} from '../../components/schemas'
import { CategoriesModel } from './model'

export const categories = new Elysia()
  .model({
    Category: CategorySchema,
    CategoryRule: CategoryRuleSchema,
    Error: ErrorSchema,
    Institution: InstitutionSchema,
    Transaction: TransactionSchema,
    TransactionAccount: TransactionAccountSchema,
  })
  .get('/categories/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CategoriesModel.getCategoriesByIdParams,
    response: { 200: 'Category', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Categories'],
      summary: 'Get category',
      description: 'Gets a particular category by its ID.',
      operationId: 'getCategoriesById',
    },
  })
  .put('/categories/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CategoriesModel.putCategoriesByIdParams,
    body: CategoriesModel.putCategoriesByIdBody,
    response: { 200: 'Category', 403: 'Error', 404: 'Error', 422: 'Error' },
    detail: {
      tags: ['Categories'],
      summary: 'Update category',
      description: 'Updates a category by its ID.',
      operationId: 'putCategoriesById',
    },
  })
  .delete('/categories/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CategoriesModel.deleteCategoriesByIdParams,
    response: { 204: t.Void(), 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Categories'],
      summary: 'Delete category',
      description:
        'Deletes a particular category by its ID. This will delete all budgets within the category, and uncategorize all transactions assigned to the category.',
      operationId: 'deleteCategoriesById',
    },
  })
  .post('/categories/:id/category_rules', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CategoriesModel.postCategoriesByIdCategory_rulesParams,
    body: CategoriesModel.postCategoriesByIdCategory_rulesBody,
    response: { 200: 'CategoryRule', 403: 'Error', 404: 'Error', 422: 'Error' },
    detail: {
      tags: ['Category Rules'],
      summary: 'Create category rule in category',
      description: 'Creates a rule to allocate a category to transactions.',
      operationId: 'postCategoriesByIdCategory_rules',
    },
  })
  .get('/categories/:id/transactions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CategoriesModel.getCategoriesByIdTransactionsParams,
    query: CategoriesModel.getCategoriesByIdTransactionsQuery,
    response: {
      200: CategoriesModel.getCategoriesByIdTransactionsResponse200,
      400: 'Error',
      403: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['Transactions'],
      summary: 'List transactions in categories',
      description: 'Lists transactions belonging to one or more categories by their IDs.',
      operationId: 'getCategoriesByIdTransactions',
    },
  })
