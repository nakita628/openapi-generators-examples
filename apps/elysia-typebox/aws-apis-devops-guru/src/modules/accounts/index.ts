import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AnalyzedResourceCountSchema,
  AppBoundaryKeySchema,
  CloudFormationHealthSchema,
  CloudFormationHealthsSchema,
  DescribeAccountHealthResponseSchema,
  DescribeAccountOverviewResponseSchema,
  DescribeResourceCollectionHealthResponseSchema,
  InsightHealthSchema,
  InternalServerExceptionSchema,
  MeanTimeToRecoverInMillisecondsSchema,
  NumMetricsAnalyzedSchema,
  NumOpenProactiveInsightsSchema,
  NumOpenReactiveInsightsSchema,
  NumProactiveInsightsSchema,
  NumReactiveInsightsSchema,
  ResourceHoursSchema,
  ServiceHealthSchema,
  ServiceHealthsSchema,
  ServiceInsightHealthSchema,
  ServiceNameSchema,
  StackNameSchema,
  TagHealthSchema,
  TagHealthsSchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
  UuidNextTokenSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { AccountsModel } from './model'

export const accounts = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AnalyzedResourceCount: AnalyzedResourceCountSchema,
    AppBoundaryKey: AppBoundaryKeySchema,
    CloudFormationHealth: CloudFormationHealthSchema,
    CloudFormationHealths: CloudFormationHealthsSchema,
    DescribeAccountHealthResponse: DescribeAccountHealthResponseSchema,
    DescribeAccountOverviewResponse: DescribeAccountOverviewResponseSchema,
    DescribeResourceCollectionHealthResponse: DescribeResourceCollectionHealthResponseSchema,
    InsightHealth: InsightHealthSchema,
    InternalServerException: InternalServerExceptionSchema,
    MeanTimeToRecoverInMilliseconds: MeanTimeToRecoverInMillisecondsSchema,
    NumMetricsAnalyzed: NumMetricsAnalyzedSchema,
    NumOpenProactiveInsights: NumOpenProactiveInsightsSchema,
    NumOpenReactiveInsights: NumOpenReactiveInsightsSchema,
    NumProactiveInsights: NumProactiveInsightsSchema,
    NumReactiveInsights: NumReactiveInsightsSchema,
    ResourceHours: ResourceHoursSchema,
    ServiceHealth: ServiceHealthSchema,
    ServiceHealths: ServiceHealthsSchema,
    ServiceInsightHealth: ServiceInsightHealthSchema,
    ServiceName: ServiceNameSchema,
    StackName: StackNameSchema,
    TagHealth: TagHealthSchema,
    TagHealths: TagHealthsSchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UuidNextToken: UuidNextTokenSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .get('/accounts/health', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AccountsModel.DescribeAccountHealthHeaders,
    response: {
      200: 'DescribeAccountHealthResponse',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ThrottlingException',
      483: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        ' Returns the number of open reactive insights, the number of open proactive insights, and the number of metrics analyzed in your Amazon Web Services account. Use these numbers to gauge the health of operations in your Amazon Web Services account. ',
      operationId: 'DescribeAccountHealth',
    },
  })
  .post('/accounts/overview', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AccountsModel.DescribeAccountOverviewHeaders,
    body: AccountsModel.DescribeAccountOverviewBody,
    response: {
      200: 'DescribeAccountOverviewResponse',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ThrottlingException',
      483: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        ' For the time range passed in, returns the number of open reactive insight that were created, the number of open proactive insights that were created, and the Mean Time to Recover (MTTR) for all closed reactive insights. ',
      operationId: 'DescribeAccountOverview',
    },
  })
  .get(
    '/accounts/health/resource-collection/:ResourceCollectionType',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: AccountsModel.DescribeResourceCollectionHealthParams,
      query: AccountsModel.DescribeResourceCollectionHealthQuery,
      headers: AccountsModel.DescribeResourceCollectionHealthHeaders,
      response: {
        200: 'DescribeResourceCollectionHealthResponse',
        480: 'AccessDeniedException',
        481: 'InternalServerException',
        482: 'ThrottlingException',
        483: 'ValidationException',
      },
      detail: {
        tags: [],
        description:
          ' Returns the number of open proactive insights, open reactive insights, and the Mean Time to Recover (MTTR) for all closed insights in resource collections in your account. You specify the type of Amazon Web Services resources collection. The two types of Amazon Web Services resource collections supported are Amazon Web Services CloudFormation stacks and Amazon Web Services resources that contain the same Amazon Web Services tag. DevOps Guru can be configured to analyze the Amazon Web Services resources that are defined in the stacks or that are tagged using the same tag <i>key</i>. You can specify up to 500 Amazon Web Services CloudFormation stacks. ',
        operationId: 'DescribeResourceCollectionHealth',
      },
    },
  )
