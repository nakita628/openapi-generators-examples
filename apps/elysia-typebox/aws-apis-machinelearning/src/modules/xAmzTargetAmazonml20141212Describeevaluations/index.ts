import { Elysia } from 'elysia'
import {
  AwsUserArnSchema,
  ComparatorValueSchema,
  DescribeEvaluationsInputSchema,
  DescribeEvaluationsOutputSchema,
  EntityIdSchema,
  EntityNameSchema,
  EntityStatusSchema,
  EpochTimeSchema,
  EvaluationSchema,
  EvaluationFilterVariableSchema,
  EvaluationsSchema,
  InternalServerExceptionSchema,
  InvalidInputExceptionSchema,
  LongTypeSchema,
  MessageSchema,
  PageLimitSchema,
  PerformanceMetricsSchema,
  PerformanceMetricsPropertiesSchema,
  PerformanceMetricsPropertyValueSchema,
  S3UrlSchema,
  SortOrderSchema,
  StringTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonml20141212DescribeevaluationsModel } from './model'

export const xAmzTargetAmazonml20141212Describeevaluations = new Elysia()
  .model({
    AwsUserArn: AwsUserArnSchema,
    ComparatorValue: ComparatorValueSchema,
    DescribeEvaluationsInput: DescribeEvaluationsInputSchema,
    DescribeEvaluationsOutput: DescribeEvaluationsOutputSchema,
    EntityId: EntityIdSchema,
    EntityName: EntityNameSchema,
    EntityStatus: EntityStatusSchema,
    EpochTime: EpochTimeSchema,
    Evaluation: EvaluationSchema,
    EvaluationFilterVariable: EvaluationFilterVariableSchema,
    Evaluations: EvaluationsSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    LongType: LongTypeSchema,
    Message: MessageSchema,
    PageLimit: PageLimitSchema,
    PerformanceMetrics: PerformanceMetricsSchema,
    PerformanceMetricsProperties: PerformanceMetricsPropertiesSchema,
    PerformanceMetricsPropertyValue: PerformanceMetricsPropertyValueSchema,
    S3Url: S3UrlSchema,
    SortOrder: SortOrderSchema,
    StringType: StringTypeSchema,
  })
  .post('/#X-Amz-Target=AmazonML_20141212.DescribeEvaluations', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAmazonml20141212DescribeevaluationsModel.DescribeEvaluationsQuery,
    headers: XAmzTargetAmazonml20141212DescribeevaluationsModel.DescribeEvaluationsHeaders,
    body: 'DescribeEvaluationsInput',
    response: {
      200: 'DescribeEvaluationsOutput',
      480: 'InvalidInputException',
      481: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Returns a list of <code>DescribeEvaluations</code> that match the search criteria in the request.',
      operationId: 'DescribeEvaluations',
    },
  })
