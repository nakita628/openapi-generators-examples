import { Elysia } from 'elysia'
import {
  DeleteWorldTemplateResponseSchema,
  InternalServerExceptionSchema,
  InvalidParameterExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { DeleteworldtemplateModel } from './model'

export const deleteworldtemplate = new Elysia()
  .model({
    DeleteWorldTemplateResponse: DeleteWorldTemplateResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/deleteWorldTemplate', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DeleteworldtemplateModel.DeleteWorldTemplateHeaders,
    body: DeleteworldtemplateModel.DeleteWorldTemplateBody,
    response: {
      200: 'DeleteWorldTemplateResponse',
      480: 'InvalidParameterException',
      481: 'ResourceNotFoundException',
      482: 'ThrottlingException',
      483: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Deletes a world template.',
      operationId: 'DeleteWorldTemplate',
    },
  })
