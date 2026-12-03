import { Elysia } from 'elysia'
import {
  ClientLimitExceededExceptionSchema,
  InvalidArgumentExceptionSchema,
  InvalidResourceFormatExceptionSchema,
  NotAuthorizedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagKeySchema,
  UntagStreamOutputSchema,
} from '../../components/schemas'
import { UntagstreamModel } from './model'

export const untagstream = new Elysia()
  .model({
    ClientLimitExceededException: ClientLimitExceededExceptionSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    InvalidResourceFormatException: InvalidResourceFormatExceptionSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagKey: TagKeySchema,
    UntagStreamOutput: UntagStreamOutputSchema,
  })
  .post('/untagStream', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UntagstreamModel.UntagStreamHeaders,
    body: UntagstreamModel.UntagStreamBody,
    response: {
      200: 'UntagStreamOutput',
      480: 'ClientLimitExceededException',
      481: 'InvalidArgumentException',
      482: 'ResourceNotFoundException',
      483: 'NotAuthorizedException',
      484: 'InvalidResourceFormatException',
    },
    detail: {
      tags: [],
      description:
        "<p>Removes one or more tags from a stream. In the request, specify only a tag key or keys; don't specify the value. If you specify a tag key that does not exist, it's ignored.</p> <p>In the request, you must provide the <code>StreamName</code> or <code>StreamARN</code>.</p>",
      operationId: 'UntagStream',
    },
  })
