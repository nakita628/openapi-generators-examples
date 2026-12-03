import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastListForecastExportJobsHandler } from '../routes'

export const xAmzTargetAmazonForecastListForecastExportJobsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.ListForecastExportJobs',
  postXAmzTargetAmazonForecastListForecastExportJobsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
