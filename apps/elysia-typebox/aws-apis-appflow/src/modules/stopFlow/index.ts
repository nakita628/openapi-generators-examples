import { Elysia } from 'elysia'
import {
  ConflictExceptionSchema,
  FlowArnSchema,
  FlowStatusSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StopFlowResponseSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { StopFlowModel } from './model'

export const stopFlow = new Elysia()
  .model({
    ConflictException: ConflictExceptionSchema,
    FlowArn: FlowArnSchema,
    FlowStatus: FlowStatusSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StopFlowResponse: StopFlowResponseSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
  })
  .post('/stop-flow', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: StopFlowModel.StopFlowHeaders,
    body: StopFlowModel.StopFlowBody,
    response: {
      200: 'StopFlowResponse',
      480: 'ConflictException',
      481: 'ResourceNotFoundException',
      482: 'UnsupportedOperationException',
      483: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        ' Deactivates the existing flow. For on-demand flows, this operation returns an <code>unsupportedOperationException</code> error message. For schedule and event-triggered flows, this operation deactivates the flow. ',
      operationId: 'StopFlow',
    },
  })
