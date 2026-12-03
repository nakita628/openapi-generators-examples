import { Elysia } from 'elysia'
import {
  CostAllocationTagSchema,
  CostAllocationTagKeyListSchema,
  CostAllocationTagListSchema,
  CostAllocationTagStatusSchema,
  CostAllocationTagTypeSchema,
  CostAllocationTagsMaxResultsSchema,
  InvalidNextTokenExceptionSchema,
  LimitExceededExceptionSchema,
  ListCostAllocationTagsRequestSchema,
  ListCostAllocationTagsResponseSchema,
  NextPageTokenSchema,
  TagKeySchema,
} from '../../components/schemas'
import { XAmzTargetAwsinsightsindexserviceListcostallocationtagsModel } from './model'

export const xAmzTargetAwsinsightsindexserviceListcostallocationtags = new Elysia()
  .model({
    CostAllocationTag: CostAllocationTagSchema,
    CostAllocationTagKeyList: CostAllocationTagKeyListSchema,
    CostAllocationTagList: CostAllocationTagListSchema,
    CostAllocationTagStatus: CostAllocationTagStatusSchema,
    CostAllocationTagType: CostAllocationTagTypeSchema,
    CostAllocationTagsMaxResults: CostAllocationTagsMaxResultsSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListCostAllocationTagsRequest: ListCostAllocationTagsRequestSchema,
    ListCostAllocationTagsResponse: ListCostAllocationTagsResponseSchema,
    NextPageToken: NextPageTokenSchema,
    TagKey: TagKeySchema,
  })
  .post(
    '/#X-Amz-Target=AWSInsightsIndexService.ListCostAllocationTags',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAwsinsightsindexserviceListcostallocationtagsModel.ListCostAllocationTagsQuery,
      headers:
        XAmzTargetAwsinsightsindexserviceListcostallocationtagsModel.ListCostAllocationTagsHeaders,
      body: 'ListCostAllocationTagsRequest',
      response: {
        200: 'ListCostAllocationTagsResponse',
        480: 'LimitExceededException',
        481: 'InvalidNextTokenException',
      },
      detail: {
        tags: [],
        description:
          'Get a list of cost allocation tags. All inputs in the API are optional and serve as filters. By default, all cost allocation tags are returned. ',
        operationId: 'ListCostAllocationTags',
      },
    },
  )
