import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResultSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagsMaxResultsSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  FraudDetectorArnSchema,
  StringSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetAwshawksnestservicefacadeListtagsforresourceModel } from './model'

export const xAmzTargetAwshawksnestservicefacadeListtagsforresource = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ListTagsForResourceRequest: ListTagsForResourceRequestSchema,
    ListTagsForResourceResult: ListTagsForResourceResultSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    TagsMaxResults: TagsMaxResultsSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
    FraudDetectorArn: FraudDetectorArnSchema,
    String: StringSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post(
    '/#X-Amz-Target=AWSHawksNestServiceFacade.ListTagsForResource',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetAwshawksnestservicefacadeListtagsforresourceModel.ListTagsForResourceQuery,
      headers:
        XAmzTargetAwshawksnestservicefacadeListtagsforresourceModel.ListTagsForResourceHeaders,
      body: 'ListTagsForResourceRequest',
      response: {
        200: 'ListTagsForResourceResult',
        480: 'ValidationException',
        481: 'ResourceNotFoundException',
        482: 'ThrottlingException',
        483: 'AccessDeniedException',
      },
      detail: {
        tags: [],
        description:
          'Lists all tags associated with the resource. This is a paginated API. To get the next page results, provide the pagination token from the response as part of your request. A null pagination token fetches the records from the beginning. ',
        operationId: 'ListTagsForResource',
      },
    },
  )
