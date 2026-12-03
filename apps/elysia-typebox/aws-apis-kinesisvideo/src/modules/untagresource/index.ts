import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ClientLimitExceededExceptionSchema,
  InvalidArgumentExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagKeySchema,
  UntagResourceOutputSchema,
} from '../../components/schemas'
import { UntagresourceModel } from './model'

export const untagresource = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ClientLimitExceededException: ClientLimitExceededExceptionSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagKey: TagKeySchema,
    UntagResourceOutput: UntagResourceOutputSchema,
  })
  .post('/UntagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UntagresourceModel.UntagResourceHeaders,
    body: UntagresourceModel.UntagResourceBody,
    response: {
      200: 'UntagResourceOutput',
      480: 'InvalidArgumentException',
      481: 'ClientLimitExceededException',
      482: 'ResourceNotFoundException',
      483: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        "Removes one or more tags from a signaling channel. In the request, specify only a tag key or keys; don't specify the value. If you specify a tag key that does not exist, it's ignored.",
      operationId: 'UntagResource',
    },
  })
