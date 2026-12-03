import { Elysia, t } from 'elysia'
import { AutomationRunEntitySchema } from '../../components/schemas'
import { AutomationRunsModel } from './model'

export const automationRuns = new Elysia()
  .model({ AutomationRunEntity: AutomationRunEntitySchema })
  .get('/automation_runs', ({ query }) => { throw new Error('Not implemented') }, {
    query: AutomationRunsModel.GetAutomationRunsQuery,
    response: {
      200: AutomationRunsModel.GetAutomationRunsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['automation_runs'],
      summary: 'List Automation Runs',
      description: 'List Automation Runs',
      operationId: 'GetAutomationRuns',
    },
  })
  .get('/automation_runs/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AutomationRunsModel.GetAutomationRunsIdParams,
    response: {
      200: 'AutomationRunEntity',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['automation_runs'],
      summary: 'Show Automation Run',
      description: 'Show Automation Run',
      operationId: 'GetAutomationRunsId',
    },
  })
