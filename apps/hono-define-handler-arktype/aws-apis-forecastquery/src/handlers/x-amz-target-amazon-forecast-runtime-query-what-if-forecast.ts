import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastRuntimeQueryWhatIfForecastHandler } from '../routes'

export const xAmzTargetAmazonForecastRuntimeQueryWhatIfForecastHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecastRuntime.QueryWhatIfForecast',
  postXAmzTargetAmazonForecastRuntimeQueryWhatIfForecastHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
