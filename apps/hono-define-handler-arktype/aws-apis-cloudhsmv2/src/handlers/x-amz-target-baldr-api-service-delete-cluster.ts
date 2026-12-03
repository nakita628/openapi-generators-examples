import { Hono } from 'hono'
import { postXAmzTargetBaldrApiServiceDeleteClusterHandler } from '../routes'

export const xAmzTargetBaldrApiServiceDeleteClusterHandler = new Hono().post(
  '/#X-Amz-Target=BaldrApiService.DeleteCluster',
  postXAmzTargetBaldrApiServiceDeleteClusterHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
