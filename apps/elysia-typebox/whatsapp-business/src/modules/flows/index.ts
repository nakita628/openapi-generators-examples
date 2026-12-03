import { Elysia } from 'elysia'
import { FlowsModel } from './model'

export const flows = new Elysia()
  .get('/:Version/:WABA-ID/flows', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: FlowsModel.listFlowsParams,
    headers: FlowsModel.listFlowsHeaders,
    response: { 200: FlowsModel.listFlowsResponse200 },
    detail: {
      tags: ['Flows', 'Create Flow'],
      summary: 'List Flows',
      description: 'List Flows',
      operationId: 'listFlows',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/:Version/:WABA-ID/flows', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: FlowsModel.createFlowParams,
    headers: FlowsModel.createFlowHeaders,
    body: FlowsModel.createFlowBody,
    response: { 200: FlowsModel.createFlowResponse200 },
    detail: {
      tags: ['Flows', 'Create Flow'],
      summary: 'Create Flow',
      description:
        'Creates a new flow. To clone an existing flow you can add the parameter\n\n`"clone_flow_id": "original-flow-id"`',
      operationId: 'createFlow',
      security: [{ bearerAuth: [] }],
    },
  })
