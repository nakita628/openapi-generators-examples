import { Hono } from 'hono'
import { postXAmzTargetPerformanceInsightsv20180227DescribeDimensionKeysHandler } from '../routes'

export const xAmzTargetPerformanceInsightsv20180227DescribeDimensionKeysHandler = new Hono().post(
  '/#X-Amz-Target=PerformanceInsightsv20180227.DescribeDimensionKeys',
  postXAmzTargetPerformanceInsightsv20180227DescribeDimensionKeysHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
