import { Hono } from 'hono'
import { postXAmzTargetTrentServiceUntagResourceHandler } from '../routes'

export const xAmzTargetTrentServiceUntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.UntagResource',
  postXAmzTargetTrentServiceUntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
