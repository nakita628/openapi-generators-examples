import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720GetComponentHandler } from '../routes'

export const xAmzTargetAwsProton20200720GetComponentHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.GetComponent',
  postXAmzTargetAwsProton20200720GetComponentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
