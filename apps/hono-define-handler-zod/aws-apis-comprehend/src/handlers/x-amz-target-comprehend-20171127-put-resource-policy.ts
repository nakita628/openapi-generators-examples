import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127PutResourcePolicyHandler } from '../routes'

export const xAmzTargetComprehend20171127PutResourcePolicyHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.PutResourcePolicy',
  postXAmzTargetComprehend20171127PutResourcePolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
