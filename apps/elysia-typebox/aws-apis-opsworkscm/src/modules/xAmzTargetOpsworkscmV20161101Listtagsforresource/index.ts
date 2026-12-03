import { Elysia } from 'elysia'
import {
  AWSOpsWorksCMResourceArnSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworkscmV20161101ListtagsforresourceModel } from './model'

export const xAmzTargetOpsworkscmV20161101Listtagsforresource = new Elysia()
  .model({
    AWSOpsWorksCMResourceArn: AWSOpsWorksCMResourceArnSchema,
    ListTagsForResourceRequest: ListTagsForResourceRequestSchema,
    ListTagsForResourceResponse: ListTagsForResourceResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=OpsWorksCM_V2016_11_01.ListTagsForResource',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetOpsworkscmV20161101ListtagsforresourceModel.ListTagsForResourceQuery,
      headers: XAmzTargetOpsworkscmV20161101ListtagsforresourceModel.ListTagsForResourceHeaders,
      body: 'ListTagsForResourceRequest',
      response: {
        200: 'ListTagsForResourceResponse',
        480: 'ResourceNotFoundException',
        481: 'ValidationException',
      },
      detail: {
        tags: [],
        description:
          'Returns a list of tags that are applied to the specified AWS OpsWorks for Chef Automate or AWS OpsWorks for Puppet Enterprise servers or backups.',
        operationId: 'ListTagsForResource',
      },
    },
  )
