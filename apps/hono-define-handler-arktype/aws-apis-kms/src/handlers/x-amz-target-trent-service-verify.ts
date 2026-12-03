import { Hono } from 'hono'
import { postXAmzTargetTrentServiceVerifyHandler } from '../routes'

export const xAmzTargetTrentServiceVerifyHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.Verify',
  postXAmzTargetTrentServiceVerifyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
