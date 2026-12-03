import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastListMonitorEvaluationsHandler } from '../routes'

export const xAmzTargetAmazonForecastListMonitorEvaluationsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.ListMonitorEvaluations',
  postXAmzTargetAmazonForecastListMonitorEvaluationsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
