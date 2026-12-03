import { Elysia, t } from 'elysia'
import { WebhookSchema } from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({ Webhook: WebhookSchema })
  .get('/v1/events', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.ListEventsQuery,
    headers: V1Model.ListEventsHeaders,
    response: { 200: V1Model.ListEventsResponse200, 401: V1Model.ListEventsResponse401 },
    detail: {
      tags: ['Events'],
      summary: 'List events',
      description: 'Fetches recent events from your environment.',
      operationId: 'ListEvents',
    },
  })
  .get('/v1/events/:internalID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetEventParams,
    headers: V1Model.GetEventHeaders,
    response: { 200: V1Model.GetEventResponse200, 404: V1Model.GetEventResponse404 },
    detail: {
      tags: ['Events'],
      summary: 'Get an event',
      description: 'Retrieve a single event within your environment, given its internal ID',
      operationId: 'GetEvent',
    },
  })
  .get('/v1/events/:internalID/runs', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.ListEventRunsParams,
    headers: V1Model.ListEventRunsHeaders,
    response: { 200: V1Model.ListEventRunsResponse200, 404: V1Model.ListEventRunsResponse404 },
    detail: {
      tags: ['Events'],
      summary: 'List event function runs',
      description: 'Returns function runs initialized by the given event',
      operationId: 'ListEventRuns',
    },
  })
  .get('/v1/runs/:runID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetRunParams,
    headers: V1Model.GetRunHeaders,
    response: { 200: V1Model.GetRunResponse200, 404: V1Model.GetRunResponse404 },
    detail: {
      tags: ['Function runs'],
      summary: 'Get a function run',
      description: 'Returns a single function run by its run ID',
      operationId: 'GetRun',
    },
  })
  .delete('/v1/runs/:runID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.CancelRunParams,
    headers: V1Model.CancelRunHeaders,
    response: { 200: t.Void(), 204: t.Void() },
    detail: {
      tags: ['Function runs'],
      summary: 'Cancel a function run',
      description:
        'Cancels a running function immediately.  No new steps will run after a function is cancelled.',
      operationId: 'CancelRun',
    },
  })
  .get('/v1/runs/:runID/jobs', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetRunJobsParams,
    headers: V1Model.GetRunJobsHeaders,
    response: { 200: V1Model.GetRunJobsResponse200 },
    detail: {
      tags: ['Function runs'],
      summary: 'Fetch function run jobs',
      description:
        "An endpoint to fetch a subset of the function run's jobs within the function_id queue, in order of earliest to latest. This primarily allows you to see the order of the run's jobs within the function queue.\n\nA single function enqueues all function run jobs wihtin the same queue.  This endpoint fetches a subset of jobs for a given function run.\n\nThis endpoint is rate limited and cached for 5 seconds.",
      operationId: 'GetRunJobs',
    },
  })
  .post('/v1/signals', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.ResumeSignalHeaders,
    body: V1Model.ResumeSignalBody,
    response: { 200: V1Model.ResumeSignalResponse200, 401: V1Model.ResumeSignalResponse401 },
    detail: {
      tags: ['Signals'],
      summary: 'Resume signal',
      description: 'Sends data to resume a given signal',
      operationId: 'ResumeSignal',
      security: [{ 'your-signing-key': [] }],
    },
  })
  .get('/v1/cancellations', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.ListCancellationsHeaders,
    response: { 200: V1Model.ListCancellationsResponse200 },
    detail: {
      tags: ['Cancellations'],
      summary: 'List cancellations',
      description: 'Returns all cancellations in your environment',
      operationId: 'ListCancellations',
    },
  })
  .post('/v1/cancellations', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.CreateCancellationHeaders,
    body: V1Model.CreateCancellationBody,
    response: { 200: V1Model.CreateCancellationResponse200 },
    detail: {
      tags: ['Cancellations'],
      summary: 'Create a cancellation',
      description:
        'Creates a bulk cancellation, cancelling all functions in the given time range matching an optional expression',
      operationId: 'CreateCancellation',
    },
  })
  .delete('/v1/cancellations/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.DeleteCancellationParams,
    headers: V1Model.DeleteCancellationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Cancellations'],
      summary: 'Delete a cancellation',
      description:
        'Delete a cancellation, preventing the cancellation from stopping function runs between the given dates with a given expression.',
      operationId: 'DeleteCancellation',
    },
  })
  .get('/v1/webhooks', () => { throw new Error('Not implemented') }, {
    response: { 200: V1Model.ListWebhooksResponse200 },
    detail: {
      tags: ['Webhooks'],
      summary: 'Get webhooks',
      description: 'Get all webhook endpoints in the given environment.',
      operationId: 'ListWebhooks',
    },
  })
  .post('/v1/webhooks', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.CreateWebhookBody,
    response: { 200: V1Model.CreateWebhookResponse200 },
    detail: {
      tags: ['Webhooks'],
      summary: 'Create webhook',
      description: 'Create a new webhook endpoint with the given configuration.',
      operationId: 'CreateWebhook',
    },
  })
  .get('/v1/webhooks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetWebhookParams,
    response: { 200: V1Model.GetWebhookResponse200 },
    detail: {
      tags: ['Webhooks'],
      summary: 'Get webhook',
      description: "Get a webhook endpoint's configuration",
      operationId: 'GetWebhook',
    },
  })
  .put('/v1/webhooks/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.UpdateWebhookParams,
    body: 'Webhook',
    response: { 200: V1Model.UpdateWebhookResponse200 },
    detail: {
      tags: ['Webhooks'],
      summary: 'Update webhook',
      description: "Update a webhook endpoint's configuration",
      operationId: 'UpdateWebhook',
    },
  })
  .delete('/v1/webhooks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.DeleteWebhookParams,
    response: { 200: V1Model.DeleteWebhookResponse200 },
    detail: {
      tags: ['Webhooks'],
      summary: 'Delete webhook',
      description: 'Delete a webhook endpoint',
      operationId: 'DeleteWebhook',
    },
  })
