import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastListDatasetGroupsHandler } from '../routes'

export const xAmzTargetAmazonForecastListDatasetGroupsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.ListDatasetGroups',
  postXAmzTargetAmazonForecastListDatasetGroupsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
