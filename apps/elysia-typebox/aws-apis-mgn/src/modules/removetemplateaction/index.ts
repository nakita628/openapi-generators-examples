import { Elysia } from 'elysia'
import {
  RemoveTemplateActionResponseSchema,
  ResourceNotFoundExceptionSchema,
  UninitializedAccountExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { RemovetemplateactionModel } from './model'

export const removetemplateaction = new Elysia()
  .model({
    RemoveTemplateActionResponse: RemoveTemplateActionResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    UninitializedAccountException: UninitializedAccountExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/RemoveTemplateAction', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: RemovetemplateactionModel.RemoveTemplateActionHeaders,
    body: RemovetemplateactionModel.RemoveTemplateActionBody,
    response: {
      204: 'RemoveTemplateActionResponse',
      480: 'UninitializedAccountException',
      481: 'ResourceNotFoundException',
      482: 'ValidationException',
    },
    detail: {
      tags: [],
      description: 'Remove template post migration custom action.',
      operationId: 'RemoveTemplateAction',
    },
  })
