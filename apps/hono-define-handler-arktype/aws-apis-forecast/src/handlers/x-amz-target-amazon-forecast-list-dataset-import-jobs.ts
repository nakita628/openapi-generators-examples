import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastListDatasetImportJobsHandler } from '../routes'

export const xAmzTargetAmazonForecastListDatasetImportJobsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.ListDatasetImportJobs',
  postXAmzTargetAmazonForecastListDatasetImportJobsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
