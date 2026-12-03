import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastDescribeWhatIfForecastHandler } from '../routes'

export const xAmzTargetAmazonForecastDescribeWhatIfForecastHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.DescribeWhatIfForecast',
  postXAmzTargetAmazonForecastDescribeWhatIfForecastHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
