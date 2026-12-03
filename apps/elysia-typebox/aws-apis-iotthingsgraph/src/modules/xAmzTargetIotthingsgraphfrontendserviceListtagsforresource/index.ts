import { Elysia } from 'elysia'
import {
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ResourceAlreadyExistsExceptionSchema,
  ResourceArnSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetIotthingsgraphfrontendserviceListtagsforresourceModel } from './model'

export const xAmzTargetIotthingsgraphfrontendserviceListtagsforresource = new Elysia()
  .model({
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListTagsForResourceRequest: ListTagsForResourceRequestSchema,
    ListTagsForResourceResponse: ListTagsForResourceResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    ResourceArn: ResourceArnSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=IotThingsGraphFrontEndService.ListTagsForResource',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetIotthingsgraphfrontendserviceListtagsforresourceModel.ListTagsForResourceQuery,
      headers:
        XAmzTargetIotthingsgraphfrontendserviceListtagsforresourceModel.ListTagsForResourceHeaders,
      body: 'ListTagsForResourceRequest',
      response: {
        200: 'ListTagsForResourceResponse',
        480: 'InvalidRequestException',
        481: 'ResourceAlreadyExistsException',
        482: 'ThrottlingException',
        483: 'InternalFailureException',
      },
      detail: {
        tags: [],
        description: 'Lists all tags on an AWS IoT Things Graph resource.',
        operationId: 'ListTagsForResource',
      },
    },
  )
