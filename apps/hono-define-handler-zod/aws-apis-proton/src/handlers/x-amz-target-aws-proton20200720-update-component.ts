import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720UpdateComponentHandler } from '../routes'

export const xAmzTargetAwsProton20200720UpdateComponentHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.UpdateComponent',
  postXAmzTargetAwsProton20200720UpdateComponentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
