import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastDescribeWhatIfForecastExportHandler } from '../routes'

export const xAmzTargetAmazonForecastDescribeWhatIfForecastExportHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.DescribeWhatIfForecastExport',
  postXAmzTargetAmazonForecastDescribeWhatIfForecastExportHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
