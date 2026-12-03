import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastCreatePredictorBacktestExportJobHandler } from '../routes'

export const xAmzTargetAmazonForecastCreatePredictorBacktestExportJobHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.CreatePredictorBacktestExportJob',
  postXAmzTargetAmazonForecastCreatePredictorBacktestExportJobHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
