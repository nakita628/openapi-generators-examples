import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastDescribeExplainabilityExportHandler } from '../routes'

export const xAmzTargetAmazonForecastDescribeExplainabilityExportHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.DescribeExplainabilityExport',
  postXAmzTargetAmazonForecastDescribeExplainabilityExportHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
