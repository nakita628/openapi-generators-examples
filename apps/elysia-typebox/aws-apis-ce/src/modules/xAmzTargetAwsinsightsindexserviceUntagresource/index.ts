import { Elysia } from 'elysia'
import {
  ArnSchema,
  LimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ResourceTagKeySchema,
  ResourceTagKeyListSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAwsinsightsindexserviceUntagresourceModel } from './model'

export const xAmzTargetAwsinsightsindexserviceUntagresource = new Elysia()
  .model({
    Arn: ArnSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourceTagKey: ResourceTagKeySchema,
    ResourceTagKeyList: ResourceTagKeyListSchema,
    UntagResourceRequest: UntagResourceRequestSchema,
    UntagResourceResponse: UntagResourceResponseSchema,
  })
  .post('/#X-Amz-Target=AWSInsightsIndexService.UntagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsinsightsindexserviceUntagresourceModel.UntagResourceHeaders,
    body: 'UntagResourceRequest',
    response: {
      200: 'UntagResourceResponse',
      480: 'ResourceNotFoundException',
      481: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description:
        "Removes one or more tags from a resource. Specify only tag keys in your request. Don't specify the value. ",
      operationId: 'UntagResource',
    },
  })
