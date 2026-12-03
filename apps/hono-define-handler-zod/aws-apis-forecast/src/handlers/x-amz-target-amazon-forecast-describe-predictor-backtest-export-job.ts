import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastDescribePredictorBacktestExportJobHandler } from '../routes'

export const xAmzTargetAmazonForecastDescribePredictorBacktestExportJobHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.DescribePredictorBacktestExportJob',
  postXAmzTargetAmazonForecastDescribePredictorBacktestExportJobHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
