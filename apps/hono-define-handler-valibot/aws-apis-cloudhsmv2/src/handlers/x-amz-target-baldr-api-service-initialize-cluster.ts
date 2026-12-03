import { Hono } from 'hono'
import { postXAmzTargetBaldrApiServiceInitializeClusterHandler } from '../routes'

export const xAmzTargetBaldrApiServiceInitializeClusterHandler = new Hono().post(
  '/#X-Amz-Target=BaldrApiService.InitializeCluster',
  postXAmzTargetBaldrApiServiceInitializeClusterHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
