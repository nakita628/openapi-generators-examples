import { Elysia } from 'elysia'
import {
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagKeySchema,
  ThrottlingExceptionSchema,
  UntagResourceResponseSchema,
} from '../../components/schemas'
import { UntagModel } from './model'

export const untag = new Elysia()
  .model({
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagKey: TagKeySchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UntagResourceResponse: UntagResourceResponseSchema,
  })
  .post('/untag', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UntagModel.UntagResourceHeaders,
    body: UntagModel.UntagResourceBody,
    response: {
      200: 'UntagResourceResponse',
      480: 'InvalidRequestException',
      481: 'InternalFailureException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        '<p>Removes the given tags (metadata) from the resource.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UntagResource</a> action.</p>',
      operationId: 'UntagResource',
    },
  })
