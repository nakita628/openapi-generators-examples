import { Elysia, t } from 'elysia'
import { ReportsModel } from './model'

export const reports = new Elysia().get('/reports/tasks/states_count', ({ query }) => { throw new Error('Not implemented') }, {
  query: ReportsModel.reports_tasks_states_count_retrieveQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['reports'],
    operationId: 'reports_tasks_states_count_retrieve',
    security: [{ tokenAuth: [] }],
  },
})
