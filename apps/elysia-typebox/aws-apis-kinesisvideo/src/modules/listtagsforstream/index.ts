import { Elysia } from 'elysia'
import {
  ClientLimitExceededExceptionSchema,
  InvalidArgumentExceptionSchema,
  InvalidResourceFormatExceptionSchema,
  ListTagsForStreamOutputSchema,
  NextTokenSchema,
  NotAuthorizedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ResourceTagsSchema,
  TagValueSchema,
} from '../../components/schemas'
import { ListtagsforstreamModel } from './model'

export const listtagsforstream = new Elysia()
  .model({
    ClientLimitExceededException: ClientLimitExceededExceptionSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    InvalidResourceFormatException: InvalidResourceFormatExceptionSchema,
    ListTagsForStreamOutput: ListTagsForStreamOutputSchema,
    NextToken: NextTokenSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourceTags: ResourceTagsSchema,
    TagValue: TagValueSchema,
  })
  .post('/listTagsForStream', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ListtagsforstreamModel.ListTagsForStreamHeaders,
    body: ListtagsforstreamModel.ListTagsForStreamBody,
    response: {
      200: 'ListTagsForStreamOutput',
      480: 'ClientLimitExceededException',
      481: 'InvalidArgumentException',
      482: 'ResourceNotFoundException',
      483: 'NotAuthorizedException',
      484: 'InvalidResourceFormatException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of tags associated with the specified stream.</p> <p>In the request, you must specify either the <code>StreamName</code> or the <code>StreamARN</code>. </p>',
      operationId: 'ListTagsForStream',
    },
  })
