import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastResumeResourceHandler } from '../routes'

export const xAmzTargetAmazonForecastResumeResourceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.ResumeResource',
  postXAmzTargetAmazonForecastResumeResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
