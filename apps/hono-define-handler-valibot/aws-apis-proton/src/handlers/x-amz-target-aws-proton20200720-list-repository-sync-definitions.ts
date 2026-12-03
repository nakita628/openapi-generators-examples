import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720ListRepositorySyncDefinitionsHandler } from '../routes'

export const xAmzTargetAwsProton20200720ListRepositorySyncDefinitionsHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.ListRepositorySyncDefinitions',
  postXAmzTargetAwsProton20200720ListRepositorySyncDefinitionsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
