import { Elysia } from 'elysia'
import {
  ConflictExceptionSchema,
  DeleteLaunchConfigurationTemplateResponseSchema,
  ResourceNotFoundExceptionSchema,
  UninitializedAccountExceptionSchema,
} from '../../components/schemas'
import { DeletelaunchconfigurationtemplateModel } from './model'

export const deletelaunchconfigurationtemplate = new Elysia()
  .model({
    ConflictException: ConflictExceptionSchema,
    DeleteLaunchConfigurationTemplateResponse: DeleteLaunchConfigurationTemplateResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    UninitializedAccountException: UninitializedAccountExceptionSchema,
  })
  .post('/DeleteLaunchConfigurationTemplate', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DeletelaunchconfigurationtemplateModel.DeleteLaunchConfigurationTemplateHeaders,
    body: DeletelaunchconfigurationtemplateModel.DeleteLaunchConfigurationTemplateBody,
    response: {
      204: 'DeleteLaunchConfigurationTemplateResponse',
      480: 'UninitializedAccountException',
      481: 'ResourceNotFoundException',
      482: 'ConflictException',
    },
    detail: {
      tags: [],
      description: 'Deletes a single Launch Configuration Template by ID.',
      operationId: 'DeleteLaunchConfigurationTemplate',
    },
  })
