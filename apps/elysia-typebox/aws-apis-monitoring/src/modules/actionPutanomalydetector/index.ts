import { Elysia, t } from 'elysia'
import {
  AccountIdSchema,
  AnomalyDetectorExcludedTimeRangesSchema,
  AnomalyDetectorMetricStatSchema,
  AnomalyDetectorMetricTimezoneSchema,
  DimensionSchema,
  DimensionNameSchema,
  DimensionValueSchema,
  DimensionsSchema,
  MetricSchema,
  MetricDataQueriesSchema,
  MetricDataQuerySchema,
  MetricExpressionSchema,
  MetricIdSchema,
  MetricLabelSchema,
  MetricNameSchema,
  MetricStatSchema,
  NamespaceSchema,
  PeriodSchema,
  RangeSchema,
  ReturnDataSchema,
  StandardUnitSchema,
  StatSchema,
  TimestampSchema,
} from '../../components/schemas'
import { ActionPutanomalydetectorModel } from './model'

export const actionPutanomalydetector = new Elysia()
  .model({
    AccountId: AccountIdSchema,
    AnomalyDetectorExcludedTimeRanges: AnomalyDetectorExcludedTimeRangesSchema,
    AnomalyDetectorMetricStat: AnomalyDetectorMetricStatSchema,
    AnomalyDetectorMetricTimezone: AnomalyDetectorMetricTimezoneSchema,
    Dimension: DimensionSchema,
    DimensionName: DimensionNameSchema,
    DimensionValue: DimensionValueSchema,
    Dimensions: DimensionsSchema,
    Metric: MetricSchema,
    MetricDataQueries: MetricDataQueriesSchema,
    MetricDataQuery: MetricDataQuerySchema,
    MetricExpression: MetricExpressionSchema,
    MetricId: MetricIdSchema,
    MetricLabel: MetricLabelSchema,
    MetricName: MetricNameSchema,
    MetricStat: MetricStatSchema,
    Namespace: NamespaceSchema,
    Period: PeriodSchema,
    Range: RangeSchema,
    ReturnData: ReturnDataSchema,
    StandardUnit: StandardUnitSchema,
    Stat: StatSchema,
    Timestamp: TimestampSchema,
  })
  .get('/#Action=PutAnomalyDetector', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionPutanomalydetectorModel.GET_PutAnomalyDetectorQuery,
    headers: ActionPutanomalydetectorModel.GET_PutAnomalyDetectorHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Creates an anomaly detection model for a CloudWatch metric. You can use the model to display a band of expected normal values when the metric is graphed.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Anomaly_Detection.html">CloudWatch Anomaly Detection</a>.</p>',
      operationId: 'GET_PutAnomalyDetector',
    },
  })
  .post('/#Action=PutAnomalyDetector', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionPutanomalydetectorModel.POST_PutAnomalyDetectorQuery,
    headers: ActionPutanomalydetectorModel.POST_PutAnomalyDetectorHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Creates an anomaly detection model for a CloudWatch metric. You can use the model to display a band of expected normal values when the metric is graphed.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Anomaly_Detection.html">CloudWatch Anomaly Detection</a>.</p>',
      operationId: 'POST_PutAnomalyDetector',
    },
  })
