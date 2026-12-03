import { Elysia } from 'elysia'
import {
  ContributorInsightsStatusSchema,
  ContributorInsightsSummariesSchema,
  ContributorInsightsSummarySchema,
  IndexNameSchema,
  InternalServerErrorSchema,
  ListContributorInsightsInputSchema,
  ListContributorInsightsLimitSchema,
  ListContributorInsightsOutputSchema,
  NextTokenStringSchema,
  ResourceNotFoundExceptionSchema,
  TableNameSchema,
} from '../../components/schemas'
import { XAmzTargetDynamodb20120810ListcontributorinsightsModel } from './model'

export const xAmzTargetDynamodb20120810Listcontributorinsights = new Elysia()
  .model({
    ContributorInsightsStatus: ContributorInsightsStatusSchema,
    ContributorInsightsSummaries: ContributorInsightsSummariesSchema,
    ContributorInsightsSummary: ContributorInsightsSummarySchema,
    IndexName: IndexNameSchema,
    InternalServerError: InternalServerErrorSchema,
    ListContributorInsightsInput: ListContributorInsightsInputSchema,
    ListContributorInsightsLimit: ListContributorInsightsLimitSchema,
    ListContributorInsightsOutput: ListContributorInsightsOutputSchema,
    NextTokenString: NextTokenStringSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TableName: TableNameSchema,
  })
  .post(
    '/#X-Amz-Target=DynamoDB_20120810.ListContributorInsights',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetDynamodb20120810ListcontributorinsightsModel.ListContributorInsightsQuery,
      headers:
        XAmzTargetDynamodb20120810ListcontributorinsightsModel.ListContributorInsightsHeaders,
      body: 'ListContributorInsightsInput',
      response: {
        200: 'ListContributorInsightsOutput',
        480: 'ResourceNotFoundException',
        481: 'InternalServerError',
      },
      detail: {
        tags: [],
        description:
          'Returns a list of ContributorInsightsSummary for a table and all its global secondary indexes.',
        operationId: 'ListContributorInsights',
      },
    },
  )
