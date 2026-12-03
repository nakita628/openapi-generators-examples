import { Elysia } from 'elysia'
import {
  ListStudioLifecycleConfigsRequestSchema,
  ListStudioLifecycleConfigsResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ResourceInUseSchema,
  SortOrderSchema,
  StudioLifecycleConfigAppTypeSchema,
  StudioLifecycleConfigArnSchema,
  StudioLifecycleConfigDetailsSchema,
  StudioLifecycleConfigNameSchema,
  StudioLifecycleConfigSortKeySchema,
  StudioLifecycleConfigsListSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListstudiolifecycleconfigsModel } from './model'

export const xAmzTargetSagemakerListstudiolifecycleconfigs = new Elysia()
  .model({
    ListStudioLifecycleConfigsRequest: ListStudioLifecycleConfigsRequestSchema,
    ListStudioLifecycleConfigsResponse: ListStudioLifecycleConfigsResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    ResourceInUse: ResourceInUseSchema,
    SortOrder: SortOrderSchema,
    StudioLifecycleConfigAppType: StudioLifecycleConfigAppTypeSchema,
    StudioLifecycleConfigArn: StudioLifecycleConfigArnSchema,
    StudioLifecycleConfigDetails: StudioLifecycleConfigDetailsSchema,
    StudioLifecycleConfigName: StudioLifecycleConfigNameSchema,
    StudioLifecycleConfigSortKey: StudioLifecycleConfigSortKeySchema,
    StudioLifecycleConfigsList: StudioLifecycleConfigsListSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=SageMaker.ListStudioLifecycleConfigs', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSagemakerListstudiolifecycleconfigsModel.ListStudioLifecycleConfigsQuery,
    headers: XAmzTargetSagemakerListstudiolifecycleconfigsModel.ListStudioLifecycleConfigsHeaders,
    body: 'ListStudioLifecycleConfigsRequest',
    response: { 200: 'ListStudioLifecycleConfigsResponse', 480: 'ResourceInUse' },
    detail: {
      tags: [],
      description: 'Lists the Studio Lifecycle Configurations in your Amazon Web Services Account.',
      operationId: 'ListStudioLifecycleConfigs',
    },
  })
