import { Hono } from 'hono'
import { postXAmzTargetEC2WindowsBarleyServiceDeleteLogPatternHandler } from '../routes'

export const xAmzTargetEc2WindowsBarleyServiceDeleteLogPatternHandler = new Hono().post(
  '/#X-Amz-Target=EC2WindowsBarleyService.DeleteLogPattern',
  postXAmzTargetEC2WindowsBarleyServiceDeleteLogPatternHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
