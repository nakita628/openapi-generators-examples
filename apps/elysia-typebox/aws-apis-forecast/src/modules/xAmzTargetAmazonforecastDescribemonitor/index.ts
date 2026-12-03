import { Elysia } from 'elysia'
import {
  ArnSchema,
  BaselineSchema,
  BaselineMetricSchema,
  BaselineMetricsSchema,
  DescribeMonitorRequestSchema,
  DescribeMonitorResponseSchema,
  DoubleSchema,
  EvaluationStateSchema,
  InvalidInputExceptionSchema,
  LongSchema,
  MessageSchema,
  NameSchema,
  PredictorBaselineSchema,
  ResourceNotFoundExceptionSchema,
  StatusSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonforecastDescribemonitorModel } from './model'

export const xAmzTargetAmazonforecastDescribemonitor = new Elysia()
  .model({
    Arn: ArnSchema,
    Baseline: BaselineSchema,
    BaselineMetric: BaselineMetricSchema,
    BaselineMetrics: BaselineMetricsSchema,
    DescribeMonitorRequest: DescribeMonitorRequestSchema,
    DescribeMonitorResponse: DescribeMonitorResponseSchema,
    Double: DoubleSchema,
    EvaluationState: EvaluationStateSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    Long: LongSchema,
    Message: MessageSchema,
    Name: NameSchema,
    PredictorBaseline: PredictorBaselineSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Status: StatusSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=AmazonForecast.DescribeMonitor', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonforecastDescribemonitorModel.DescribeMonitorHeaders,
    body: 'DescribeMonitorRequest',
    response: {
      200: 'DescribeMonitorResponse',
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Describes a monitor resource. In addition to listing the properties provided in the <a>CreateMonitor</a> request, this operation lists the following properties:</p> <ul> <li> <p> <code>Baseline</code> </p> </li> <li> <p> <code>CreationTime</code> </p> </li> <li> <p> <code>LastEvaluationTime</code> </p> </li> <li> <p> <code>LastEvaluationState</code> </p> </li> <li> <p> <code>LastModificationTime</code> </p> </li> <li> <p> <code>Message</code> </p> </li> <li> <p> <code>Status</code> </p> </li> </ul>',
      operationId: 'DescribeMonitor',
    },
  })
