import { Elysia } from 'elysia'
import {
  InvalidParameterExceptionSchema,
  MalformedArnExceptionSchema,
  ServerInternalExceptionSchema,
  ServiceUnavailableExceptionSchema,
  TagKeySchema,
  UnknownResourceExceptionSchema,
  UntagResourceResponseSchema,
} from '../../components/schemas'
import { UntagresourceModel } from './model'

export const untagresource = new Elysia()
  .model({
    InvalidParameterException: InvalidParameterExceptionSchema,
    MalformedArnException: MalformedArnExceptionSchema,
    ServerInternalException: ServerInternalExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    TagKey: TagKeySchema,
    UnknownResourceException: UnknownResourceExceptionSchema,
    UntagResourceResponse: UntagResourceResponseSchema,
  })
  .post('/untagresource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UntagresourceModel.UntagResourceHeaders,
    body: UntagresourceModel.UntagResourceBody,
    response: {
      200: 'UntagResourceResponse',
      480: 'UnknownResourceException',
      481: 'InvalidParameterException',
      482: 'MalformedArnException',
      483: 'ServerInternalException',
      484: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        'Removes the specified tag key and value pairs from the specified resource share or managed permission.',
      operationId: 'UntagResource',
    },
  })
