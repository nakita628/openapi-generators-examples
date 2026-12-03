import { Elysia } from 'elysia'
import {
  ArnSchema,
  DeploymentTargetSchema,
  GreengrassGroupIdSchema,
  GreengrassGroupVersionIdSchema,
  GroupNameSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  MaxResultsSchema,
  NextTokenSchema,
  SearchSystemInstancesRequestSchema,
  SearchSystemInstancesResponseSchema,
  SystemInstanceDeploymentStatusSchema,
  SystemInstanceFilterSchema,
  SystemInstanceFilterNameSchema,
  SystemInstanceFilterValueSchema,
  SystemInstanceFilterValuesSchema,
  SystemInstanceFiltersSchema,
  SystemInstanceSummariesSchema,
  SystemInstanceSummarySchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  UrnSchema,
} from '../../components/schemas'
import { XAmzTargetIotthingsgraphfrontendserviceSearchsysteminstancesModel } from './model'

export const xAmzTargetIotthingsgraphfrontendserviceSearchsysteminstances = new Elysia()
  .model({
    Arn: ArnSchema,
    DeploymentTarget: DeploymentTargetSchema,
    GreengrassGroupId: GreengrassGroupIdSchema,
    GreengrassGroupVersionId: GreengrassGroupVersionIdSchema,
    GroupName: GroupNameSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    SearchSystemInstancesRequest: SearchSystemInstancesRequestSchema,
    SearchSystemInstancesResponse: SearchSystemInstancesResponseSchema,
    SystemInstanceDeploymentStatus: SystemInstanceDeploymentStatusSchema,
    SystemInstanceFilter: SystemInstanceFilterSchema,
    SystemInstanceFilterName: SystemInstanceFilterNameSchema,
    SystemInstanceFilterValue: SystemInstanceFilterValueSchema,
    SystemInstanceFilterValues: SystemInstanceFilterValuesSchema,
    SystemInstanceFilters: SystemInstanceFiltersSchema,
    SystemInstanceSummaries: SystemInstanceSummariesSchema,
    SystemInstanceSummary: SystemInstanceSummarySchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    Urn: UrnSchema,
  })
  .post(
    '/#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemInstances',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetIotthingsgraphfrontendserviceSearchsysteminstancesModel.SearchSystemInstancesQuery,
      headers:
        XAmzTargetIotthingsgraphfrontendserviceSearchsysteminstancesModel.SearchSystemInstancesHeaders,
      body: 'SearchSystemInstancesRequest',
      response: {
        200: 'SearchSystemInstancesResponse',
        480: 'InvalidRequestException',
        481: 'ThrottlingException',
        482: 'InternalFailureException',
      },
      detail: {
        tags: [],
        description: "Searches for system instances in the user's account.",
        operationId: 'SearchSystemInstances',
      },
    },
  )
