import { Elysia } from 'elysia'
import {
  GetWorldTemplateBodyResponseSchema,
  InternalServerExceptionSchema,
  InvalidParameterExceptionSchema,
  JsonSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { GetworldtemplatebodyModel } from './model'

export const getworldtemplatebody = new Elysia()
  .model({
    GetWorldTemplateBodyResponse: GetWorldTemplateBodyResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    Json: JsonSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/getWorldTemplateBody', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GetworldtemplatebodyModel.GetWorldTemplateBodyHeaders,
    body: GetworldtemplatebodyModel.GetWorldTemplateBodyBody,
    response: {
      200: 'GetWorldTemplateBodyResponse',
      480: 'InvalidParameterException',
      481: 'ResourceNotFoundException',
      482: 'ThrottlingException',
      483: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Gets the world template body.',
      operationId: 'GetWorldTemplateBody',
    },
  })
