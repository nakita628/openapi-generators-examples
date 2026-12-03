import { Elysia } from 'elysia'
import {
  ConflictExceptionSchema,
  DeleteFlowResponseSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { DeleteFlowModel } from './model'

export const deleteFlow = new Elysia()
  .model({
    ConflictException: ConflictExceptionSchema,
    DeleteFlowResponse: DeleteFlowResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/delete-flow', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DeleteFlowModel.DeleteFlowHeaders,
    body: DeleteFlowModel.DeleteFlowBody,
    response: {
      200: 'DeleteFlowResponse',
      480: 'ResourceNotFoundException',
      481: 'ConflictException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        ' Enables your application to delete an existing flow. Before deleting the flow, Amazon AppFlow validates the request by checking the flow configuration and status. You can delete flows one at a time. ',
      operationId: 'DeleteFlow',
    },
  })
