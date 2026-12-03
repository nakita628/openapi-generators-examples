import { Elysia } from 'elysia'
import {
  BudgetActualRequestSchema,
  BudgetActualResponseSchema,
  BudgetCompactSchema,
  BudgetEstimateRequestSchema,
  BudgetEstimateResponseSchema,
  BudgetRequestSchema,
  BudgetResponseSchema,
  BudgetTotalRequestSchema,
  BudgetTotalResponseSchema,
  EmptyResponseSchema,
  ErrorSchema,
  ErrorResponseSchema,
  ProjectCompactSchema,
} from '../../components/schemas'
import { BudgetsModel } from './model'

export const budgets = new Elysia()
  .model({
    BudgetActualRequest: BudgetActualRequestSchema,
    BudgetActualResponse: BudgetActualResponseSchema,
    BudgetCompact: BudgetCompactSchema,
    BudgetEstimateRequest: BudgetEstimateRequestSchema,
    BudgetEstimateResponse: BudgetEstimateResponseSchema,
    BudgetRequest: BudgetRequestSchema,
    BudgetResponse: BudgetResponseSchema,
    BudgetTotalRequest: BudgetTotalRequestSchema,
    BudgetTotalResponse: BudgetTotalResponseSchema,
    EmptyResponse: EmptyResponseSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    ProjectCompact: ProjectCompactSchema,
  })
  .get('/budgets', ({ query }) => { throw new Error('Not implemented') }, {
    query: BudgetsModel.getBudgetsQuery,
    response: {
      200: BudgetsModel.getBudgetsResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Budgets'],
      summary: 'Get all budgets',
      description:
        'Gets all budgets for a given *parent*. This will at most return a list of size 1 for a given *parent*.',
      operationId: 'getBudgets',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
  .post('/budgets', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: BudgetsModel.createBudgetQuery,
    body: BudgetsModel.createBudgetBody,
    response: {
      201: BudgetsModel.createBudgetResponse201,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Budgets'],
      summary: 'Create a budget',
      description: 'Creates a new budget.',
      operationId: 'createBudget',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
  .get('/budgets/:budget_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BudgetsModel.getBudgetParams,
    query: BudgetsModel.getBudgetQuery,
    response: {
      200: BudgetsModel.getBudgetResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Budgets'],
      summary: 'Get a budget',
      description: 'Returns the complete budget record for a single budget.',
      operationId: 'getBudget',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
  .put('/budgets/:budget_gid', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BudgetsModel.updateBudgetParams,
    query: BudgetsModel.updateBudgetQuery,
    body: BudgetsModel.updateBudgetBody,
    response: {
      200: BudgetsModel.updateBudgetResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Budgets'],
      summary: 'Update a budget',
      description:
        'An existing budget can be updated by making a PUT request on the URL for\nthat budget. Only the fields provided in the `data` block will be updated;\nany unspecified fields will remain unchanged.',
      operationId: 'updateBudget',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
  .delete('/budgets/:budget_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BudgetsModel.deleteBudgetParams,
    query: BudgetsModel.deleteBudgetQuery,
    response: {
      200: BudgetsModel.deleteBudgetResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Budgets'],
      summary: 'Delete a budget',
      description:
        'A specific, existing budget can be deleted by making a DELETE request on the URL for that budget.\n\nReturns an empty data record.',
      operationId: 'deleteBudget',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
