import { Elysia, t } from 'elysia'
import { CursorSchema, ErrorSchema, FlowRunWithCursorSchema } from '../../components/schemas'
import { FlowRunsModel } from './model'

export const flowRuns = new Elysia()
  .model({ Cursor: CursorSchema, Error: ErrorSchema, FlowRunWithCursor: FlowRunWithCursorSchema })
  .get('/flow-runs', ({ query }) => { throw new Error('Not implemented') }, {
    query: FlowRunsModel.listFlowRunsQuery,
    response: {
      200: FlowRunsModel.listFlowRunsResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Workflow Flows'],
      summary: 'List flow runs',
      description:
        'List flow runs that match the provided filters. If no filters are provided, all flow runs accessible by the authenticated user are returned.',
      operationId: 'listFlowRuns',
    },
  })
  .post('/flow-runs', ({ body }) => { throw new Error('Not implemented') }, {
    body: FlowRunsModel.startFlowRunBody,
    response: {
      202: FlowRunsModel.startFlowRunResponse202,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Workflow Flows'],
      summary: 'Start flow run',
      description:
        'Starts a run of the workflow flow with the provided slug, passing the provided input data.',
      operationId: 'startFlowRun',
    },
  })
  .get('/flow-runs/:flowRunId', ({ params }) => { throw new Error('Not implemented') }, {
    params: FlowRunsModel.getFlowRunParams,
    response: {
      200: FlowRunsModel.getFlowRunResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Workflow Flows'],
      summary: 'Retrieve flow run',
      description: 'Retrieve the flow run with the provided ID, including its input and results.',
      operationId: 'getFlowRun',
    },
  })
  .delete('/flow-runs/:flowRunId', ({ params }) => { throw new Error('Not implemented') }, {
    params: FlowRunsModel.cancelFlowRunParams,
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Workflow Flows'],
      summary: 'Cancel flow run',
      description: 'Cancel a running flow run with the provided ID.',
      operationId: 'cancelFlowRun',
    },
  })
  .post('/flow-runs/:flowRunId/signals/:channelName', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: FlowRunsModel.deliverFlowRunSignalParams,
    body: FlowRunsModel.deliverFlowRunSignalBody,
    response: {
      201: FlowRunsModel.deliverFlowRunSignalResponse201,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Workflow Flows'],
      summary: 'Deliver flow run signal',
      description:
        "Deliver a signal to an active flow run on the provided channel. The flow receives the signal's payload when it waits on that channel. Returns 404 if the flow run doesn't exist, and 409 if it has already finished.",
      operationId: 'deliverFlowRunSignal',
    },
  })
  .get('/flow-runs/:flowRunId/steps', ({ query }) => { throw new Error('Not implemented') }, {
    query: FlowRunsModel.listFlowRunStepsQuery,
    response: {
      200: FlowRunsModel.listFlowRunStepsResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Workflow Flows'],
      summary: 'List flow run steps',
      description:
        'List the steps a flow run has recorded, in the order the flow started them. A page can hold fewer than `limit` steps and still have more after it, so page until `hasMore` is false.',
      operationId: 'listFlowRunSteps',
    },
  })
  .get('/flow-runs/:flowRunId/steps/:stepSeq', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FlowRunsModel.getFlowRunStepParams,
    query: FlowRunsModel.getFlowRunStepQuery,
    response: {
      200: FlowRunsModel.getFlowRunStepResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Workflow Flows'],
      summary: 'Retrieve flow run step',
      description:
        'Retrieve a single step of a flow run, including its input, result and error. A sequence number can cover more than one step, so pass the `stepKey` the step listing reported to address one of those.',
      operationId: 'getFlowRunStep',
    },
  })
  .get('/flow-runs/:flowRunId/steps/:stepSeq/attempts/:attempt', ({ params }) => { throw new Error('Not implemented') }, {
    params: FlowRunsModel.getFlowRunStepAttemptParams,
    response: {
      200: FlowRunsModel.getFlowRunStepAttemptResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Workflow Flows'],
      summary: 'Retrieve recorded failed step attempt',
      operationId: 'getFlowRunStepAttempt',
    },
  })
