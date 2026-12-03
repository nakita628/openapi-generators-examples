import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720CreateRepositoryHandler } from '../routes'

export const xAmzTargetAwsProton20200720CreateRepositoryHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.CreateRepository',
  postXAmzTargetAwsProton20200720CreateRepositoryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
