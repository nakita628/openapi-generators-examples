import { Hono } from 'hono'
import { postXAmzTargetAmazonML20141212DescribeBatchPredictionsHandler } from '../routes'

export const xAmzTargetAmazonMl20141212DescribeBatchPredictionsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonML_20141212.DescribeBatchPredictions',
  postXAmzTargetAmazonML20141212DescribeBatchPredictionsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
