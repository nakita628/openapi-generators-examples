import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ClientLimitExceededExceptionSchema,
  InvalidArgumentExceptionSchema,
  ListTagsForResourceOutputSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  ResourceTagsSchema,
  TagValueSchema,
} from '../../components/schemas'
import { ListtagsforresourceModel } from './model'

export const listtagsforresource = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ClientLimitExceededException: ClientLimitExceededExceptionSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    ListTagsForResourceOutput: ListTagsForResourceOutputSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourceTags: ResourceTagsSchema,
    TagValue: TagValueSchema,
  })
  .post('/ListTagsForResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ListtagsforresourceModel.ListTagsForResourceHeaders,
    body: ListtagsforresourceModel.ListTagsForResourceBody,
    response: {
      200: 'ListTagsForResourceOutput',
      480: 'InvalidArgumentException',
      481: 'ClientLimitExceededException',
      482: 'ResourceNotFoundException',
      483: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description: 'Returns a list of tags associated with the specified signaling channel.',
      operationId: 'ListTagsForResource',
    },
  })
