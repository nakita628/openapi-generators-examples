import { Elysia } from 'elysia'
import {
  BudgetSchema,
  BudgetBalanceSchema,
  BudgetLineSchema,
  BudgetsSchema,
  TrackingCategorySchema,
  TrackingOptionSchema,
} from '../../components/schemas'
import { BudgetsModel } from './model'

export const budgets = new Elysia()
  .model({
    Budget: BudgetSchema,
    BudgetBalance: BudgetBalanceSchema,
    BudgetLine: BudgetLineSchema,
    Budgets: BudgetsSchema,
    TrackingCategory: TrackingCategorySchema,
    TrackingOption: TrackingOptionSchema,
  })
  .get('/Budgets', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: BudgetsModel.getBudgetsQuery,
    headers: BudgetsModel.getBudgetsHeaders,
    response: { 200: 'Budgets' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieve a list of budgets',
      operationId: 'getBudgets',
      security: [{ OAuth2: ['accounting.budgets.read'] }],
    },
  })
  .get('/Budgets/:BudgetID', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: BudgetsModel.getBudgetParams,
    query: BudgetsModel.getBudgetQuery,
    headers: BudgetsModel.getBudgetHeaders,
    response: { 200: 'Budgets' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves a specific budget, which includes budget lines',
      operationId: 'getBudget',
      security: [{ OAuth2: ['accounting.budgets.read'] }],
    },
  })
