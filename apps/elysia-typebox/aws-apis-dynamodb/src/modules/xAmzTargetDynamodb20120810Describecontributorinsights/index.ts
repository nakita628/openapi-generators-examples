import { Elysia } from 'elysia'
import {
  ContributorInsightsRuleSchema,
  ContributorInsightsRuleListSchema,
  ContributorInsightsStatusSchema,
  DescribeContributorInsightsInputSchema,
  DescribeContributorInsightsOutputSchema,
  ExceptionDescriptionSchema,
  ExceptionNameSchema,
  FailureExceptionSchema,
  IndexNameSchema,
  InternalServerErrorSchema,
  LastUpdateDateTimeSchema,
  ResourceNotFoundExceptionSchema,
  TableNameSchema,
} from '../../components/schemas'
import { XAmzTargetDynamodb20120810DescribecontributorinsightsModel } from './model'

export const xAmzTargetDynamodb20120810Describecontributorinsights = new Elysia()
  .model({
    ContributorInsightsRule: ContributorInsightsRuleSchema,
    ContributorInsightsRuleList: ContributorInsightsRuleListSchema,
    ContributorInsightsStatus: ContributorInsightsStatusSchema,
    DescribeContributorInsightsInput: DescribeContributorInsightsInputSchema,
    DescribeContributorInsightsOutput: DescribeContributorInsightsOutputSchema,
    ExceptionDescription: ExceptionDescriptionSchema,
    ExceptionName: ExceptionNameSchema,
    FailureException: FailureExceptionSchema,
    IndexName: IndexNameSchema,
    InternalServerError: InternalServerErrorSchema,
    LastUpdateDateTime: LastUpdateDateTimeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TableName: TableNameSchema,
  })
  .post('/#X-Amz-Target=DynamoDB_20120810.DescribeContributorInsights', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetDynamodb20120810DescribecontributorinsightsModel.DescribeContributorInsightsHeaders,
    body: 'DescribeContributorInsightsInput',
    response: {
      200: 'DescribeContributorInsightsOutput',
      480: 'ResourceNotFoundException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        'Returns information about contributor insights for a given table or global secondary index.',
      operationId: 'DescribeContributorInsights',
    },
  })
