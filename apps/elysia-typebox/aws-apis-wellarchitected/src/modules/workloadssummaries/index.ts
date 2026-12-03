import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AwsAccountIdSchema,
  CountSchema,
  InternalServerExceptionSchema,
  LensAliasSchema,
  ListWorkloadsOutputSchema,
  NextTokenSchema,
  RiskCountsSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  ValidationExceptionSchema,
  WorkloadArnSchema,
  WorkloadIdSchema,
  WorkloadImprovementStatusSchema,
  WorkloadLensesSchema,
  WorkloadNameSchema,
  WorkloadSummariesSchema,
  WorkloadSummarySchema,
} from '../../components/schemas'
import { WorkloadssummariesModel } from './model'

export const workloadssummaries = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AwsAccountId: AwsAccountIdSchema,
    Count: CountSchema,
    InternalServerException: InternalServerExceptionSchema,
    LensAlias: LensAliasSchema,
    ListWorkloadsOutput: ListWorkloadsOutputSchema,
    NextToken: NextTokenSchema,
    RiskCounts: RiskCountsSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
    WorkloadArn: WorkloadArnSchema,
    WorkloadId: WorkloadIdSchema,
    WorkloadImprovementStatus: WorkloadImprovementStatusSchema,
    WorkloadLenses: WorkloadLensesSchema,
    WorkloadName: WorkloadNameSchema,
    WorkloadSummaries: WorkloadSummariesSchema,
    WorkloadSummary: WorkloadSummarySchema,
  })
  .post('/workloadsSummaries', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: WorkloadssummariesModel.ListWorkloadsQuery,
    headers: WorkloadssummariesModel.ListWorkloadsHeaders,
    body: WorkloadssummariesModel.ListWorkloadsBody,
    response: {
      200: 'ListWorkloadsOutput',
      480: 'ValidationException',
      481: 'InternalServerException',
      482: 'AccessDeniedException',
      483: 'ThrottlingException',
    },
    detail: { tags: [], description: 'Paginated list of workloads.', operationId: 'ListWorkloads' },
  })
