import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastListPredictorBacktestExportJobsHandler } from '../routes'

export const xAmzTargetAmazonForecastListPredictorBacktestExportJobsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.ListPredictorBacktestExportJobs',
  postXAmzTargetAmazonForecastListPredictorBacktestExportJobsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
