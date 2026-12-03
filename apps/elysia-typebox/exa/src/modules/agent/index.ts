import { Elysia } from 'elysia'
import {
  AgentBudgetSchema,
  AgentBudgetOutputSchema,
  AgentCitationSchema,
  AgentCostDollarsSchema,
  AgentDataSourceSchema,
  AgentDataSourceCostSchema,
  AgentDataSourceOutputSchema,
  AgentDataSourceProviderSchema,
  AgentDataSourceUsageSchema,
  AgentEffortSchema,
  AgentErrorSchema,
  AgentErrorResponseSchema,
  AgentGroundingSchema,
  AgentRunSchema,
  AgentRunEventSchema,
  AgentRunEventListSchema,
  AgentRunIdSchema,
  AgentRunListSchema,
  AgentRunOutputSchema,
  AgentRunRequestSchema,
  AgentRunStatusSchema,
  AgentStopReasonSchema,
  AgentUsageSchema,
  CreateAgentRunRequestSchema,
  DeleteAgentRunResponseSchema,
  ErrorResponseSchema,
  JsonValueSchema,
} from '../../components/schemas'
import { AgentModel } from './model'

export const agent = new Elysia()
  .model({
    AgentBudget: AgentBudgetSchema,
    AgentBudgetOutput: AgentBudgetOutputSchema,
    AgentCitation: AgentCitationSchema,
    AgentCostDollars: AgentCostDollarsSchema,
    AgentDataSource: AgentDataSourceSchema,
    AgentDataSourceCost: AgentDataSourceCostSchema,
    AgentDataSourceOutput: AgentDataSourceOutputSchema,
    AgentDataSourceProvider: AgentDataSourceProviderSchema,
    AgentDataSourceUsage: AgentDataSourceUsageSchema,
    AgentEffort: AgentEffortSchema,
    AgentError: AgentErrorSchema,
    AgentErrorResponse: AgentErrorResponseSchema,
    AgentGrounding: AgentGroundingSchema,
    AgentRun: AgentRunSchema,
    AgentRunEvent: AgentRunEventSchema,
    AgentRunEventList: AgentRunEventListSchema,
    AgentRunId: AgentRunIdSchema,
    AgentRunList: AgentRunListSchema,
    AgentRunOutput: AgentRunOutputSchema,
    AgentRunRequest: AgentRunRequestSchema,
    AgentRunStatus: AgentRunStatusSchema,
    AgentStopReason: AgentStopReasonSchema,
    AgentUsage: AgentUsageSchema,
    CreateAgentRunRequest: CreateAgentRunRequestSchema,
    DeleteAgentRunResponse: DeleteAgentRunResponseSchema,
    ErrorResponse: ErrorResponseSchema,
    JsonValue: JsonValueSchema,
  })
  .get('/agent/runs', ({ query }) => { throw new Error('Not implemented') }, {
    query: AgentModel.listAgentRunsQuery,
    response: {
      200: 'AgentRunList',
      400: 'AgentErrorResponse',
      401: 'AgentErrorResponse',
      403: 'ErrorResponse',
      500: 'AgentErrorResponse',
    },
    detail: {
      tags: ['Agent'],
      summary: 'List runs',
      description: 'List Agent runs for your team, ordered from newest to oldest.',
      operationId: 'listAgentRuns',
    },
  })
  .post('/agent/runs', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AgentModel.createAgentRunHeaders,
    body: 'CreateAgentRunRequest',
    response: {
      200: 'AgentRun',
      400: 'AgentErrorResponse',
      401: 'AgentErrorResponse',
      403: 'ErrorResponse',
      429: 'AgentErrorResponse',
      500: 'AgentErrorResponse',
    },
    detail: {
      tags: ['Agent'],
      summary: 'Create a run',
      description:
        'Create an asynchronous Agent run. By default, the API returns the run object immediately. Set `Accept: text/event-stream` to stream run lifecycle events until the run reaches a terminal status.',
      operationId: 'createAgentRun',
    },
  })
  .get('/agent/runs/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AgentModel.getAgentRunParams,
    response: {
      200: 'AgentRun',
      400: 'AgentErrorResponse',
      401: 'AgentErrorResponse',
      403: 'ErrorResponse',
      404: 'AgentErrorResponse',
      429: 'AgentErrorResponse',
      500: 'AgentErrorResponse',
    },
    detail: {
      tags: ['Agent'],
      summary: 'Get a run',
      description: 'Retrieve a single Agent run by ID.',
      operationId: 'getAgentRun',
    },
  })
  .delete('/agent/runs/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AgentModel.deleteAgentRunParams,
    response: {
      200: 'DeleteAgentRunResponse',
      400: 'AgentErrorResponse',
      401: 'AgentErrorResponse',
      403: 'ErrorResponse',
      404: 'AgentErrorResponse',
      429: 'AgentErrorResponse',
      500: 'AgentErrorResponse',
    },
    detail: {
      tags: ['Agent'],
      summary: 'Delete a run',
      description: 'Delete a stored Agent run.',
      operationId: 'deleteAgentRun',
    },
  })
  .post('/agent/runs/:id/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: AgentModel.cancelAgentRunParams,
    response: {
      200: 'AgentRun',
      400: 'AgentErrorResponse',
      401: 'AgentErrorResponse',
      403: 'ErrorResponse',
      404: 'AgentErrorResponse',
      429: 'AgentErrorResponse',
      500: 'AgentErrorResponse',
    },
    detail: {
      tags: ['Agent'],
      summary: 'Cancel a run',
      description:
        'Cancel a queued or running Agent run immediately without returning any results. You are billed for usage accrued before cancellation. If the run has already reached a terminal status, the API returns the existing run.',
      operationId: 'cancelAgentRun',
    },
  })
  .post('/agent/runs/:id/stop', ({ params }) => { throw new Error('Not implemented') }, {
    params: AgentModel.stopAgentRunParams,
    response: {
      200: 'AgentRun',
      400: 'AgentErrorResponse',
      401: 'AgentErrorResponse',
      403: 'ErrorResponse',
      404: 'AgentErrorResponse',
      429: 'AgentErrorResponse',
      500: 'AgentErrorResponse',
    },
    detail: {
      tags: ['Agent'],
      summary: 'Stop a run',
      description:
        'Complete a running Agent run early, returning the results gathered so far. You are billed for usage accrued before the stop. Currently supported only for `ultra` effort runs. If the run has already reached a terminal status, the API returns the existing run.',
      operationId: 'stopAgentRun',
    },
  })
  .get('/agent/runs/:id/events', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: AgentModel.listAgentRunEventsParams,
    query: AgentModel.listAgentRunEventsQuery,
    headers: AgentModel.listAgentRunEventsHeaders,
    response: {
      200: 'AgentRunEventList',
      400: 'AgentErrorResponse',
      401: 'AgentErrorResponse',
      403: 'ErrorResponse',
      404: 'AgentErrorResponse',
      429: 'AgentErrorResponse',
      500: 'AgentErrorResponse',
    },
    detail: {
      tags: ['Agent'],
      summary: 'List run events',
      description:
        'List stored events for an Agent run. Set `Accept: text/event-stream` to replay stored events as server-sent events. Use `cursor` for JSON pagination or `Last-Event-ID` for SSE replay.',
      operationId: 'listAgentRunEvents',
    },
  })
