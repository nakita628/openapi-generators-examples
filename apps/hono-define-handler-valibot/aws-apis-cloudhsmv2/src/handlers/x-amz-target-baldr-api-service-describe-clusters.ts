import { Hono } from 'hono'
import { postXAmzTargetBaldrApiServiceDescribeClustersHandler } from '../routes'

export const xAmzTargetBaldrApiServiceDescribeClustersHandler = new Hono().post(
  '/#X-Amz-Target=BaldrApiService.DescribeClusters',
  postXAmzTargetBaldrApiServiceDescribeClustersHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
