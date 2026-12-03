import { Elysia } from 'elysia'
import {
  ConflictExceptionSchema,
  ExecutionIdSchema,
  FlowArnSchema,
  FlowStatusSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  StartFlowResponseSchema,
} from '../../components/schemas'
import { StartFlowModel } from './model'

export const startFlow = new Elysia()
  .model({
    ConflictException: ConflictExceptionSchema,
    ExecutionId: ExecutionIdSchema,
    FlowArn: FlowArnSchema,
    FlowStatus: FlowStatusSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    StartFlowResponse: StartFlowResponseSchema,
  })
  .post('/start-flow', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: StartFlowModel.StartFlowHeaders,
    body: StartFlowModel.StartFlowBody,
    response: {
      200: 'StartFlowResponse',
      480: 'ResourceNotFoundException',
      481: 'InternalServerException',
      482: 'ServiceQuotaExceededException',
      483: 'ConflictException',
    },
    detail: {
      tags: [],
      description:
        ' Activates an existing flow. For on-demand flows, this operation runs the flow immediately. For schedule and event-triggered flows, this operation activates the flow. ',
      operationId: 'StartFlow',
    },
  })
