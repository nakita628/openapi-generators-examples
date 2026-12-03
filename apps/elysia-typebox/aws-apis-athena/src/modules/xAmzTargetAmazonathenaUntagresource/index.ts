import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagKeySchema,
  TagKeyListSchema,
  UntagResourceInputSchema,
  UntagResourceOutputSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaUntagresourceModel } from './model'

export const xAmzTargetAmazonathenaUntagresource = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagKey: TagKeySchema,
    TagKeyList: TagKeyListSchema,
    UntagResourceInput: UntagResourceInputSchema,
    UntagResourceOutput: UntagResourceOutputSchema,
  })
  .post('/#X-Amz-Target=AmazonAthena.UntagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonathenaUntagresourceModel.UntagResourceHeaders,
    body: 'UntagResourceInput',
    response: {
      200: 'UntagResourceOutput',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Removes one or more tags from an Athena resource.',
      operationId: 'UntagResource',
    },
  })
