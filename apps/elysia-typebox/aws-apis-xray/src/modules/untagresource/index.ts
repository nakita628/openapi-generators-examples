import { Elysia } from 'elysia'
import {
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagKeySchema,
  ThrottledExceptionSchema,
  UntagResourceResponseSchema,
} from '../../components/schemas'
import { UntagresourceModel } from './model'

export const untagresource = new Elysia()
  .model({
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagKey: TagKeySchema,
    ThrottledException: ThrottledExceptionSchema,
    UntagResourceResponse: UntagResourceResponseSchema,
  })
  .post('/UntagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UntagresourceModel.UntagResourceHeaders,
    body: UntagresourceModel.UntagResourceBody,
    response: {
      200: 'UntagResourceResponse',
      480: 'InvalidRequestException',
      481: 'ThrottledException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Removes tags from an Amazon Web Services X-Ray group or sampling rule. You cannot edit or delete system tags (those with an <code>aws:</code> prefix).',
      operationId: 'UntagResource',
    },
  })
