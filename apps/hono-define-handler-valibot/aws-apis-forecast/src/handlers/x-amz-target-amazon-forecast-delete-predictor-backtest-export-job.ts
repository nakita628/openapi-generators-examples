import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastDeletePredictorBacktestExportJobHandler } from '../routes'

export const xAmzTargetAmazonForecastDeletePredictorBacktestExportJobHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.DeletePredictorBacktestExportJob',
  postXAmzTargetAmazonForecastDeletePredictorBacktestExportJobHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
