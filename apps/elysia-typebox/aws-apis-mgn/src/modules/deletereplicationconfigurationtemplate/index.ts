import { Elysia } from 'elysia'
import {
  ConflictExceptionSchema,
  DeleteReplicationConfigurationTemplateResponseSchema,
  ResourceNotFoundExceptionSchema,
  UninitializedAccountExceptionSchema,
} from '../../components/schemas'
import { DeletereplicationconfigurationtemplateModel } from './model'

export const deletereplicationconfigurationtemplate = new Elysia()
  .model({
    ConflictException: ConflictExceptionSchema,
    DeleteReplicationConfigurationTemplateResponse:
      DeleteReplicationConfigurationTemplateResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    UninitializedAccountException: UninitializedAccountExceptionSchema,
  })
  .post('/DeleteReplicationConfigurationTemplate', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      DeletereplicationconfigurationtemplateModel.DeleteReplicationConfigurationTemplateHeaders,
    body: DeletereplicationconfigurationtemplateModel.DeleteReplicationConfigurationTemplateBody,
    response: {
      204: 'DeleteReplicationConfigurationTemplateResponse',
      480: 'UninitializedAccountException',
      481: 'ResourceNotFoundException',
      482: 'ConflictException',
    },
    detail: {
      tags: [],
      description: 'Deletes a single Replication Configuration Template by ID',
      operationId: 'DeleteReplicationConfigurationTemplate',
    },
  })
