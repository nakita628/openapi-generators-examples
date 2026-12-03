import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720DeleteRepositoryHandler } from '../routes'

export const xAmzTargetAwsProton20200720DeleteRepositoryHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.DeleteRepository',
  postXAmzTargetAwsProton20200720DeleteRepositoryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
