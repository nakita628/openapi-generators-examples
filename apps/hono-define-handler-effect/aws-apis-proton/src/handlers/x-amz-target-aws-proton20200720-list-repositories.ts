import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720ListRepositoriesHandler } from '../routes'

export const xAmzTargetAwsProton20200720ListRepositoriesHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.ListRepositories',
  postXAmzTargetAwsProton20200720ListRepositoriesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
