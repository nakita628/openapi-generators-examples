import { Elysia, t } from 'elysia'
import {
  AccountIdSchema,
  AnomalyDetectorMetricStatSchema,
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
  ReturnDataSchema,
  StandardUnitSchema,
  StatSchema,
} from '../../components/schemas'
import { ActionDeleteanomalydetectorModel } from './model'

export const actionDeleteanomalydetector = new Elysia()
  .model({
    AccountId: AccountIdSchema,
    AnomalyDetectorMetricStat: AnomalyDetectorMetricStatSchema,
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
    ReturnData: ReturnDataSchema,
    StandardUnit: StandardUnitSchema,
    Stat: StatSchema,
  })
  .get('/#Action=DeleteAnomalyDetector', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteanomalydetectorModel.GET_DeleteAnomalyDetectorQuery,
    headers: ActionDeleteanomalydetectorModel.GET_DeleteAnomalyDetectorHeaders,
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
        ' Deletes the specified anomaly detection model from your account. For more information about how to delete an anomaly detection model, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Create_Anomaly_Detection_Alarm.html#Delete_Anomaly_Detection_Model">Deleting an anomaly detection model</a> in the <i>CloudWatch User Guide</i>. ',
      operationId: 'GET_DeleteAnomalyDetector',
    },
  })
  .post('/#Action=DeleteAnomalyDetector', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteanomalydetectorModel.POST_DeleteAnomalyDetectorQuery,
    headers: ActionDeleteanomalydetectorModel.POST_DeleteAnomalyDetectorHeaders,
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
        ' Deletes the specified anomaly detection model from your account. For more information about how to delete an anomaly detection model, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Create_Anomaly_Detection_Alarm.html#Delete_Anomaly_Detection_Model">Deleting an anomaly detection model</a> in the <i>CloudWatch User Guide</i>. ',
      operationId: 'POST_DeleteAnomalyDetector',
    },
  })
