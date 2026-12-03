import { Elysia } from 'elysia'
import {
  BatchMonitorsRequestSchema,
  BatchMonitorsResponseSchema,
  CreateSearchMonitorParametersSchema,
  CreateSearchMonitorResponseSchema,
  ErrorResponseSchema,
  JsonValueSchema,
  ListSearchMonitorRunsResponseSchema,
  ListSearchMonitorsResponseSchema,
  OutputSchemaObjectSchema,
  OutputSchemaTextSchema,
  OutputSchemaTextOutputSchema,
  SearchMonitorSchema,
  SearchMonitorContentsSchema,
  SearchMonitorContentsOutputSchema,
  SearchMonitorOutputSchemaSchema,
  SearchMonitorOutputSchemaOutputSchema,
  SearchMonitorRunSchema,
  SearchMonitorRunOutputSchema,
  SearchMonitorSearchSchema,
  SearchMonitorSearchOutputSchema,
  SearchMonitorTriggerSchema,
  SearchMonitorTriggerOutputSchema,
  SearchMonitorWebhookSchema,
  SearchMonitorWebhookOutputSchema,
  SummaryWithMaxTokensOptionsSchema,
  SummaryWithMaxTokensOptionsOutputSchema,
  TriggerSearchMonitorResponseSchema,
  UpdateSearchMonitorParametersSchema,
} from '../../components/schemas'
import { MonitorsModel } from './model'

export const monitors = new Elysia()
  .model({
    BatchMonitorsRequest: BatchMonitorsRequestSchema,
    BatchMonitorsResponse: BatchMonitorsResponseSchema,
    CreateSearchMonitorParameters: CreateSearchMonitorParametersSchema,
    CreateSearchMonitorResponse: CreateSearchMonitorResponseSchema,
    ErrorResponse: ErrorResponseSchema,
    JsonValue: JsonValueSchema,
    ListSearchMonitorRunsResponse: ListSearchMonitorRunsResponseSchema,
    ListSearchMonitorsResponse: ListSearchMonitorsResponseSchema,
    OutputSchemaObject: OutputSchemaObjectSchema,
    OutputSchemaText: OutputSchemaTextSchema,
    OutputSchemaTextOutput: OutputSchemaTextOutputSchema,
    SearchMonitor: SearchMonitorSchema,
    SearchMonitorContents: SearchMonitorContentsSchema,
    SearchMonitorContentsOutput: SearchMonitorContentsOutputSchema,
    SearchMonitorOutputSchema: SearchMonitorOutputSchemaSchema,
    SearchMonitorOutputSchemaOutput: SearchMonitorOutputSchemaOutputSchema,
    SearchMonitorRun: SearchMonitorRunSchema,
    SearchMonitorRunOutput: SearchMonitorRunOutputSchema,
    SearchMonitorSearch: SearchMonitorSearchSchema,
    SearchMonitorSearchOutput: SearchMonitorSearchOutputSchema,
    SearchMonitorTrigger: SearchMonitorTriggerSchema,
    SearchMonitorTriggerOutput: SearchMonitorTriggerOutputSchema,
    SearchMonitorWebhook: SearchMonitorWebhookSchema,
    SearchMonitorWebhookOutput: SearchMonitorWebhookOutputSchema,
    SummaryWithMaxTokensOptions: SummaryWithMaxTokensOptionsSchema,
    SummaryWithMaxTokensOptionsOutput: SummaryWithMaxTokensOptionsOutputSchema,
    TriggerSearchMonitorResponse: TriggerSearchMonitorResponseSchema,
    UpdateSearchMonitorParameters: UpdateSearchMonitorParametersSchema,
  })
  .get('/monitors', ({ query }) => { throw new Error('Not implemented') }, {
    query: MonitorsModel.listMonitorsQuery,
    response: {
      200: 'ListSearchMonitorsResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Monitors'],
      summary: 'List monitors',
      description:
        'Lists all monitors for the authenticated team. Supports filtering by status and cursor-based pagination.',
      operationId: 'listMonitors',
    },
  })
  .post('/monitors', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateSearchMonitorParameters',
    response: {
      201: 'CreateSearchMonitorResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Monitors'],
      summary: 'Create a monitor',
      description:
        'Creates a Monitor that runs an Exa search on a schedule and sends new results to your webhook. Each run searches recent content and drops results that match what earlier runs already returned, so your webhook receives only new developments.\n\nThe response includes a `webhookSecret` for verifying webhook signatures. It is returned only once, so store it securely.',
      operationId: 'createMonitor',
    },
  })
  .post('/monitors/batch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchMonitorsRequest',
    response: {
      200: 'BatchMonitorsResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Monitors'],
      summary: 'Batch action on monitors',
      description:
        'Deletes, pauses, or unpauses the monitors that match the filter. Deletion is permanent. `dry_run` defaults to `true`, so a request only previews the affected monitors unless you set it to `false`. Repeat the request until `has_more` is `false` to process all matches.',
      operationId: 'batchMonitors',
    },
  })
  .get('/monitors/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MonitorsModel.getMonitorParams,
    response: {
      200: 'SearchMonitor',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Monitors'],
      summary: 'Get a monitor',
      description: 'Retrieves a single monitor by its ID.',
      operationId: 'getMonitor',
    },
  })
  .delete('/monitors/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MonitorsModel.deleteMonitorParams,
    response: {
      200: 'SearchMonitor',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Monitors'],
      summary: 'Delete a monitor',
      description: 'Deletes a monitor. This cannot be undone.',
      operationId: 'deleteMonitor',
    },
  })
  .patch('/monitors/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MonitorsModel.updateMonitorParams,
    body: 'UpdateSearchMonitorParameters',
    response: {
      200: 'SearchMonitor',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Monitors'],
      summary: 'Update a monitor',
      description:
        'Updates an existing monitor. All fields are optional. For `search`, you can send a partial object containing only the fields you want to change. Set `trigger` to `null` to remove the schedule.',
      operationId: 'updateMonitor',
    },
  })
  .post('/monitors/:id/trigger', ({ params }) => { throw new Error('Not implemented') }, {
    params: MonitorsModel.triggerMonitorParams,
    response: {
      200: 'TriggerSearchMonitorResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Monitors'],
      summary: 'Trigger a monitor',
      description:
        'Triggers a run immediately, regardless of the schedule. Works for monitors with status `active` or `paused`.',
      operationId: 'triggerMonitor',
    },
  })
  .get('/monitors/:id/runs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MonitorsModel.listRunsParams,
    query: MonitorsModel.listRunsQuery,
    response: {
      200: 'ListSearchMonitorRunsResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Runs'],
      summary: 'List runs',
      description:
        'Lists all runs for a monitor with cursor-based pagination. Runs are returned in reverse chronological order.',
      operationId: 'listRuns',
    },
  })
  .get('/monitors/:id/runs/:runId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MonitorsModel.getRunParams,
    response: {
      200: 'SearchMonitorRun',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Runs'],
      summary: 'Get a run',
      description:
        'Retrieves a single run by its ID, including the full output if the run is completed.',
      operationId: 'getRun',
    },
  })
