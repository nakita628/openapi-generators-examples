import { Hono } from 'hono'
import { postXAmzTargetTrentServiceTagResourceHandler } from '../routes'

export const xAmzTargetTrentServiceTagResourceHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.TagResource',
  postXAmzTargetTrentServiceTagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
