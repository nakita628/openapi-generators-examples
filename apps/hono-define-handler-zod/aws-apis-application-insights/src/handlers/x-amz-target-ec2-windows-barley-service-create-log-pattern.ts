import { Hono } from 'hono'
import { postXAmzTargetEC2WindowsBarleyServiceCreateLogPatternHandler } from '../routes'

export const xAmzTargetEc2WindowsBarleyServiceCreateLogPatternHandler = new Hono().post(
  '/#X-Amz-Target=EC2WindowsBarleyService.CreateLogPattern',
  postXAmzTargetEC2WindowsBarleyServiceCreateLogPatternHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
