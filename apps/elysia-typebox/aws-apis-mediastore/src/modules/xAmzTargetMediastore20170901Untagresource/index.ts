import { Elysia } from 'elysia'
import {
  ContainerARNSchema,
  ContainerInUseExceptionSchema,
  ContainerNotFoundExceptionSchema,
  InternalServerErrorSchema,
  TagKeySchema,
  TagKeyListSchema,
  UntagResourceInputSchema,
  UntagResourceOutputSchema,
} from '../../components/schemas'
import { XAmzTargetMediastore20170901UntagresourceModel } from './model'

export const xAmzTargetMediastore20170901Untagresource = new Elysia()
  .model({
    ContainerARN: ContainerARNSchema,
    ContainerInUseException: ContainerInUseExceptionSchema,
    ContainerNotFoundException: ContainerNotFoundExceptionSchema,
    InternalServerError: InternalServerErrorSchema,
    TagKey: TagKeySchema,
    TagKeyList: TagKeyListSchema,
    UntagResourceInput: UntagResourceInputSchema,
    UntagResourceOutput: UntagResourceOutputSchema,
  })
  .post('/#X-Amz-Target=MediaStore_20170901.UntagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetMediastore20170901UntagresourceModel.UntagResourceHeaders,
    body: 'UntagResourceInput',
    response: {
      200: 'UntagResourceOutput',
      480: 'ContainerInUseException',
      481: 'ContainerNotFoundException',
      482: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        'Removes tags from the specified container. You can specify one or more tags to remove. ',
      operationId: 'UntagResource',
    },
  })
