import { Hono } from 'hono'
import {
  getCostBudgetsHandler,
  postCostBudgetsHandler,
  getCostBudgetsIdHandler,
  patchCostBudgetsIdHandler,
  postCostBudgetsIdCancellationHandler,
} from '../routes'

export const costBudgetsHandler = new Hono()
  .get(
    '/cost_budgets',
    getCostBudgetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cost_budgets',
    postCostBudgetsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cost_budgets/:id',
    getCostBudgetsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/cost_budgets/:id',
    patchCostBudgetsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cost_budgets/:id/cancellation',
    postCostBudgetsIdCancellationHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
