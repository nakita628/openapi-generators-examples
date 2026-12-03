import { Elysia, t } from 'elysia'
import {
  MetricNameSchema,
  MetricStreamFilterSchema,
  MetricStreamFilterMetricNamesSchema,
  MetricStreamStatisticSchema,
  MetricStreamStatisticsAdditionalStatisticsSchema,
  MetricStreamStatisticsConfigurationSchema,
  MetricStreamStatisticsIncludeMetricsSchema,
  MetricStreamStatisticsMetricSchema,
  NamespaceSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
} from '../../components/schemas'
import { ActionPutmetricstreamModel } from './model'

export const actionPutmetricstream = new Elysia()
  .model({
    MetricName: MetricNameSchema,
    MetricStreamFilter: MetricStreamFilterSchema,
    MetricStreamFilterMetricNames: MetricStreamFilterMetricNamesSchema,
    MetricStreamStatistic: MetricStreamStatisticSchema,
    MetricStreamStatisticsAdditionalStatistics: MetricStreamStatisticsAdditionalStatisticsSchema,
    MetricStreamStatisticsConfiguration: MetricStreamStatisticsConfigurationSchema,
    MetricStreamStatisticsIncludeMetrics: MetricStreamStatisticsIncludeMetricsSchema,
    MetricStreamStatisticsMetric: MetricStreamStatisticsMetricSchema,
    Namespace: NamespaceSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
  })
  .get('/#Action=PutMetricStream', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionPutmetricstreamModel.GET_PutMetricStreamQuery,
    headers: ActionPutmetricstreamModel.GET_PutMetricStreamHeaders,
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
        '<p>Creates or updates a metric stream. Metric streams can automatically stream CloudWatch metrics to Amazon Web Services destinations, including Amazon S3, and to many third-party solutions.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Metric-Streams.html"> Using Metric Streams</a>.</p> <p>To create a metric stream, you must be signed in to an account that has the <code>iam:PassRole</code> permission and either the <code>CloudWatchFullAccess</code> policy or the <code>cloudwatch:PutMetricStream</code> permission.</p> <p>When you create or update a metric stream, you choose one of the following:</p> <ul> <li> <p>Stream metrics from all metric namespaces in the account.</p> </li> <li> <p>Stream metrics from all metric namespaces in the account, except for the namespaces that you list in <code>ExcludeFilters</code>.</p> </li> <li> <p>Stream metrics from only the metric namespaces that you list in <code>IncludeFilters</code>.</p> </li> </ul> <p>By default, a metric stream always sends the <code>MAX</code>, <code>MIN</code>, <code>SUM</code>, and <code>SAMPLECOUNT</code> statistics for each metric that is streamed. You can use the <code>StatisticsConfigurations</code> parameter to have the metric stream send additional statistics in the stream. Streaming additional statistics incurs additional costs. For more information, see <a href="https://aws.amazon.com/cloudwatch/pricing/">Amazon CloudWatch Pricing</a>. </p> <p>When you use <code>PutMetricStream</code> to create a new metric stream, the stream is created in the <code>running</code> state. If you use it to update an existing stream, the state of the stream is not changed.</p> <p>If you are using CloudWatch cross-account observability and you create a metric stream in a monitoring account, you can choose whether to include metrics from source accounts in the stream. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Unified-Cross-Account.html">CloudWatch cross-account observability</a>.</p>',
      operationId: 'GET_PutMetricStream',
    },
  })
  .post('/#Action=PutMetricStream', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionPutmetricstreamModel.POST_PutMetricStreamQuery,
    headers: ActionPutmetricstreamModel.POST_PutMetricStreamHeaders,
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
        '<p>Creates or updates a metric stream. Metric streams can automatically stream CloudWatch metrics to Amazon Web Services destinations, including Amazon S3, and to many third-party solutions.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Metric-Streams.html"> Using Metric Streams</a>.</p> <p>To create a metric stream, you must be signed in to an account that has the <code>iam:PassRole</code> permission and either the <code>CloudWatchFullAccess</code> policy or the <code>cloudwatch:PutMetricStream</code> permission.</p> <p>When you create or update a metric stream, you choose one of the following:</p> <ul> <li> <p>Stream metrics from all metric namespaces in the account.</p> </li> <li> <p>Stream metrics from all metric namespaces in the account, except for the namespaces that you list in <code>ExcludeFilters</code>.</p> </li> <li> <p>Stream metrics from only the metric namespaces that you list in <code>IncludeFilters</code>.</p> </li> </ul> <p>By default, a metric stream always sends the <code>MAX</code>, <code>MIN</code>, <code>SUM</code>, and <code>SAMPLECOUNT</code> statistics for each metric that is streamed. You can use the <code>StatisticsConfigurations</code> parameter to have the metric stream send additional statistics in the stream. Streaming additional statistics incurs additional costs. For more information, see <a href="https://aws.amazon.com/cloudwatch/pricing/">Amazon CloudWatch Pricing</a>. </p> <p>When you use <code>PutMetricStream</code> to create a new metric stream, the stream is created in the <code>running</code> state. If you use it to update an existing stream, the state of the stream is not changed.</p> <p>If you are using CloudWatch cross-account observability and you create a metric stream in a monitoring account, you can choose whether to include metrics from source accounts in the stream. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Unified-Cross-Account.html">CloudWatch cross-account observability</a>.</p>',
      operationId: 'POST_PutMetricStream',
    },
  })
