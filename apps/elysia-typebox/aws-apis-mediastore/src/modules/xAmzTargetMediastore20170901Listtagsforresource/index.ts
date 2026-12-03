import { Elysia } from 'elysia'
import {
  ContainerARNSchema,
  ContainerInUseExceptionSchema,
  ContainerNotFoundExceptionSchema,
  InternalServerErrorSchema,
  ListTagsForResourceInputSchema,
  ListTagsForResourceOutputSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetMediastore20170901ListtagsforresourceModel } from './model'

export const xAmzTargetMediastore20170901Listtagsforresource = new Elysia()
  .model({
    ContainerARN: ContainerARNSchema,
    ContainerInUseException: ContainerInUseExceptionSchema,
    ContainerNotFoundException: ContainerNotFoundExceptionSchema,
    InternalServerError: InternalServerErrorSchema,
    ListTagsForResourceInput: ListTagsForResourceInputSchema,
    ListTagsForResourceOutput: ListTagsForResourceOutputSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=MediaStore_20170901.ListTagsForResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetMediastore20170901ListtagsforresourceModel.ListTagsForResourceHeaders,
    body: 'ListTagsForResourceInput',
    response: {
      200: 'ListTagsForResourceOutput',
      480: 'ContainerInUseException',
      481: 'ContainerNotFoundException',
      482: 'InternalServerError',
    },
    detail: {
      tags: [],
      description: 'Returns a list of the tags assigned to the specified container. ',
      operationId: 'ListTagsForResource',
    },
  })
