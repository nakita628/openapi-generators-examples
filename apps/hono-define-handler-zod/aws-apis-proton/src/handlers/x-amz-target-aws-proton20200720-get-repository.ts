import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720GetRepositoryHandler } from '../routes'

export const xAmzTargetAwsProton20200720GetRepositoryHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.GetRepository',
  postXAmzTargetAwsProton20200720GetRepositoryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
