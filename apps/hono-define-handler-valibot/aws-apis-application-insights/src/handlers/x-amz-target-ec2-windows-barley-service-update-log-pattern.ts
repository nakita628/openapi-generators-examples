import { Hono } from 'hono'
import { postXAmzTargetEC2WindowsBarleyServiceUpdateLogPatternHandler } from '../routes'

export const xAmzTargetEc2WindowsBarleyServiceUpdateLogPatternHandler = new Hono().post(
  '/#X-Amz-Target=EC2WindowsBarleyService.UpdateLogPattern',
  postXAmzTargetEC2WindowsBarleyServiceUpdateLogPatternHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
