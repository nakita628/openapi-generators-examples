import { Elysia } from 'elysia'
import {
  ArnSchema,
  LimitExceededExceptionSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResponseSchema,
  ResourceNotFoundExceptionSchema,
  ResourceTagSchema,
  ResourceTagKeySchema,
  ResourceTagListSchema,
  ResourceTagValueSchema,
} from '../../components/schemas'
import { XAmzTargetAwsinsightsindexserviceListtagsforresourceModel } from './model'

export const xAmzTargetAwsinsightsindexserviceListtagsforresource = new Elysia()
  .model({
    Arn: ArnSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListTagsForResourceRequest: ListTagsForResourceRequestSchema,
    ListTagsForResourceResponse: ListTagsForResourceResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourceTag: ResourceTagSchema,
    ResourceTagKey: ResourceTagKeySchema,
    ResourceTagList: ResourceTagListSchema,
    ResourceTagValue: ResourceTagValueSchema,
  })
  .post('/#X-Amz-Target=AWSInsightsIndexService.ListTagsForResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsinsightsindexserviceListtagsforresourceModel.ListTagsForResourceHeaders,
    body: 'ListTagsForResourceRequest',
    response: {
      200: 'ListTagsForResourceResponse',
      480: 'ResourceNotFoundException',
      481: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description:
        'Returns a list of resource tags associated with the resource specified by the Amazon Resource Name (ARN). ',
      operationId: 'ListTagsForResource',
    },
  })
