import { Elysia, t } from 'elysia'
import {
  DimensionSchema,
  DimensionNameSchema,
  DimensionValueSchema,
} from '../../components/schemas'
import { ActionDescribeanomalydetectorsModel } from './model'

export const actionDescribeanomalydetectors = new Elysia()
  .model({
    Dimension: DimensionSchema,
    DimensionName: DimensionNameSchema,
    DimensionValue: DimensionValueSchema,
  })
  .get('/#Action=DescribeAnomalyDetectors', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeanomalydetectorsModel.GET_DescribeAnomalyDetectorsQuery,
    headers: ActionDescribeanomalydetectorsModel.GET_DescribeAnomalyDetectorsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        'Lists the anomaly detection models that you have created in your account. For single metric anomaly detectors, you can list all of the models in your account or filter the results to only the models that are related to a certain namespace, metric name, or metric dimension. For metric math anomaly detectors, you can list them by adding <code>METRIC_MATH</code> to the <code>AnomalyDetectorTypes</code> array. This will return all metric math anomaly detectors in your account.',
      operationId: 'GET_DescribeAnomalyDetectors',
    },
  })
  .post('/#Action=DescribeAnomalyDetectors', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeanomalydetectorsModel.POST_DescribeAnomalyDetectorsQuery,
    headers: ActionDescribeanomalydetectorsModel.POST_DescribeAnomalyDetectorsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        'Lists the anomaly detection models that you have created in your account. For single metric anomaly detectors, you can list all of the models in your account or filter the results to only the models that are related to a certain namespace, metric name, or metric dimension. For metric math anomaly detectors, you can list them by adding <code>METRIC_MATH</code> to the <code>AnomalyDetectorTypes</code> array. This will return all metric math anomaly detectors in your account.',
      operationId: 'POST_DescribeAnomalyDetectors',
    },
  })
