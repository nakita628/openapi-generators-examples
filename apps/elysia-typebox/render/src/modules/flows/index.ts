import { Elysia } from 'elysia'
import { CursorSchema, ErrorSchema, FlowWithCursorSchema } from '../../components/schemas'
import { FlowsModel } from './model'

export const flows = new Elysia()
  .model({ Cursor: CursorSchema, Error: ErrorSchema, FlowWithCursor: FlowWithCursorSchema })
  .get('/flows', ({ query }) => { throw new Error('Not implemented') }, {
    query: FlowsModel.listFlowsQuery,
    response: {
      200: FlowsModel.listFlowsResponse200,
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
      summary: 'List flows',
      description:
        'List workflow flows that match the provided filters. If no filters are provided, all flow definitions accessible by the authenticated user are returned.',
      operationId: 'listFlows',
    },
  })
  .get('/flows/:flowId', ({ params }) => { throw new Error('Not implemented') }, {
    params: FlowsModel.getFlowParams,
    response: {
      200: FlowsModel.getFlowResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Workflow Flows'],
      summary: 'Retrieve flow',
      description: 'Retrieve the workflow flow with the provided ID.',
      operationId: 'getFlow',
    },
  })
