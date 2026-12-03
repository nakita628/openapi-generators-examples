import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720ListEnvironmentTemplatesHandler } from '../routes'

export const xAmzTargetAwsProton20200720ListEnvironmentTemplatesHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.ListEnvironmentTemplates',
  postXAmzTargetAwsProton20200720ListEnvironmentTemplatesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
