import { Hono } from 'hono'
import { postXAmzTargetBaldrApiServiceModifyClusterHandler } from '../routes'

export const xAmzTargetBaldrApiServiceModifyClusterHandler = new Hono().post(
  '/#X-Amz-Target=BaldrApiService.ModifyCluster',
  postXAmzTargetBaldrApiServiceModifyClusterHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
