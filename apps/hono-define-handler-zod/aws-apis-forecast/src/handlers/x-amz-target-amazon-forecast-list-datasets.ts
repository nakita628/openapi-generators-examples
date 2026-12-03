import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastListDatasetsHandler } from '../routes'

export const xAmzTargetAmazonForecastListDatasetsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.ListDatasets',
  postXAmzTargetAmazonForecastListDatasetsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
