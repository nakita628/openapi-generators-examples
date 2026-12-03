import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127DeleteResourcePolicyHandler } from '../routes'

export const xAmzTargetComprehend20171127DeleteResourcePolicyHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.DeleteResourcePolicy',
  postXAmzTargetComprehend20171127DeleteResourcePolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
