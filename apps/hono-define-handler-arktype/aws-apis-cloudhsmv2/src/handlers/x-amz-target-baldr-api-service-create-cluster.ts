import { Hono } from 'hono'
import { postXAmzTargetBaldrApiServiceCreateClusterHandler } from '../routes'

export const xAmzTargetBaldrApiServiceCreateClusterHandler = new Hono().post(
  '/#X-Amz-Target=BaldrApiService.CreateCluster',
  postXAmzTargetBaldrApiServiceCreateClusterHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
