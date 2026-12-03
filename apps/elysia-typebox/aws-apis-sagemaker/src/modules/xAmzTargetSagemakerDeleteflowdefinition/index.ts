import { Elysia } from 'elysia'
import {
  DeleteFlowDefinitionRequestSchema,
  DeleteFlowDefinitionResponseSchema,
  FlowDefinitionNameSchema,
  ResourceInUseSchema,
  ResourceNotFoundSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDeleteflowdefinitionModel } from './model'

export const xAmzTargetSagemakerDeleteflowdefinition = new Elysia()
  .model({
    DeleteFlowDefinitionRequest: DeleteFlowDefinitionRequestSchema,
    DeleteFlowDefinitionResponse: DeleteFlowDefinitionResponseSchema,
    FlowDefinitionName: FlowDefinitionNameSchema,
    ResourceInUse: ResourceInUseSchema,
    ResourceNotFound: ResourceNotFoundSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DeleteFlowDefinition', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDeleteflowdefinitionModel.DeleteFlowDefinitionHeaders,
    body: 'DeleteFlowDefinitionRequest',
    response: {
      200: 'DeleteFlowDefinitionResponse',
      480: 'ResourceInUse',
      481: 'ResourceNotFound',
    },
    detail: {
      tags: [],
      description: 'Deletes the specified flow definition.',
      operationId: 'DeleteFlowDefinition',
    },
  })
