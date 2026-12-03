import { Elysia } from 'elysia'
import {
  ConflictExceptionSchema,
  DeleteConnectorProfileResponseSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { DeleteConnectorProfileModel } from './model'

export const deleteConnectorProfile = new Elysia()
  .model({
    ConflictException: ConflictExceptionSchema,
    DeleteConnectorProfileResponse: DeleteConnectorProfileResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/delete-connector-profile', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DeleteConnectorProfileModel.DeleteConnectorProfileHeaders,
    body: DeleteConnectorProfileModel.DeleteConnectorProfileBody,
    response: {
      200: 'DeleteConnectorProfileResponse',
      480: 'ResourceNotFoundException',
      481: 'ConflictException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: ' Enables you to delete an existing connector profile. ',
      operationId: 'DeleteConnectorProfile',
    },
  })
