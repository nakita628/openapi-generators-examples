import { Hono } from 'hono'
import { postXAmzTargetBaldrApiServiceUntagResourceHandler } from '../routes'

export const xAmzTargetBaldrApiServiceUntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=BaldrApiService.UntagResource',
  postXAmzTargetBaldrApiServiceUntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
