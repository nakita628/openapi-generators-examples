import { Elysia } from 'elysia'
import {
  ArnSchema,
  DateSchema,
  DescribeRecommenderRequestSchema,
  DescribeRecommenderResponseSchema,
  FailureReasonSchema,
  HyperParametersSchema,
  InvalidInputExceptionSchema,
  MetricValueSchema,
  MetricsSchema,
  NameSchema,
  ParameterValueSchema,
  RecommenderSchema,
  RecommenderConfigSchema,
  RecommenderUpdateSummarySchema,
  ResourceNotFoundExceptionSchema,
  StatusSchema,
  TransactionsPerSecondSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonpersonalizeDescriberecommenderModel } from './model'

export const xAmzTargetAmazonpersonalizeDescriberecommender = new Elysia()
  .model({
    Arn: ArnSchema,
    Date: DateSchema,
    DescribeRecommenderRequest: DescribeRecommenderRequestSchema,
    DescribeRecommenderResponse: DescribeRecommenderResponseSchema,
    FailureReason: FailureReasonSchema,
    HyperParameters: HyperParametersSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    MetricValue: MetricValueSchema,
    Metrics: MetricsSchema,
    Name: NameSchema,
    ParameterValue: ParameterValueSchema,
    Recommender: RecommenderSchema,
    RecommenderConfig: RecommenderConfigSchema,
    RecommenderUpdateSummary: RecommenderUpdateSummarySchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Status: StatusSchema,
    TransactionsPerSecond: TransactionsPerSecondSchema,
  })
  .post('/#X-Amz-Target=AmazonPersonalize.DescribeRecommender', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonpersonalizeDescriberecommenderModel.DescribeRecommenderHeaders,
    body: 'DescribeRecommenderRequest',
    response: {
      200: 'DescribeRecommenderResponse',
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Describes the given recommender, including its status.</p> <p>A recommender can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>STOP PENDING &gt; STOP IN_PROGRESS &gt; INACTIVE &gt; START PENDING &gt; START IN_PROGRESS &gt; ACTIVE</p> </li> <li> <p>DELETE PENDING &gt; DELETE IN_PROGRESS</p> </li> </ul> <p>When the <code>status</code> is <code>CREATE FAILED</code>, the response includes the <code>failureReason</code> key, which describes why.</p> <p>The <code>modelMetrics</code> key is null when the recommender is being created or deleted.</p> <p>For more information on recommenders, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateRecommender.html">CreateRecommender</a>.</p>',
      operationId: 'DescribeRecommender',
    },
  })
