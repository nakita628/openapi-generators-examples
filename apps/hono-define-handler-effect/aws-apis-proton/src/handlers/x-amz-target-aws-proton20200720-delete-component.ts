import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720DeleteComponentHandler } from '../routes'

export const xAmzTargetAwsProton20200720DeleteComponentHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.DeleteComponent',
  postXAmzTargetAwsProton20200720DeleteComponentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
