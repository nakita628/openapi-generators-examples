import { Hono } from 'hono'
import { postXAmzTargetBaldrApiServiceTagResourceHandler } from '../routes'

export const xAmzTargetBaldrApiServiceTagResourceHandler = new Hono().post(
  '/#X-Amz-Target=BaldrApiService.TagResource',
  postXAmzTargetBaldrApiServiceTagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
