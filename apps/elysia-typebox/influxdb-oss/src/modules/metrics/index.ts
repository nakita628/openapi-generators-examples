import { Elysia, t } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { MetricsModel } from './model'

export const metrics = new Elysia()
  .model({ Error: ErrorSchema })
  .get('/metrics', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: MetricsModel.GetMetricsHeaders,
    response: { 200: t.Void(), default: 'Error' },
    detail: {
      tags: ['Metrics', 'System information endpoints'],
      summary: 'Retrieve workload performance metrics',
      description:
        'Returns metrics about the workload performance of an InfluxDB instance.\n\nUse this endpoint to get performance, resource, and usage metrics.\n\n#### Related guides\n\n- For the list of metrics categories, see [InfluxDB OSS metrics](https://docs.influxdata.com/influxdb/latest/reference/internals/metrics/).\n- Learn how to use InfluxDB to [scrape Prometheus metrics](https://docs.influxdata.com/influxdb/latest/write-data/developer-tools/scrape-prometheus-metrics/).\n- Learn how InfluxDB [parses the Prometheus exposition format](https://docs.influxdata.com/influxdb/latest/reference/prometheus-metrics/).\n',
      operationId: 'GetMetrics',
    },
  })
