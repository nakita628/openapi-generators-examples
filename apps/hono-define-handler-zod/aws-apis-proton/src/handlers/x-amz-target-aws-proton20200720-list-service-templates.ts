import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720ListServiceTemplatesHandler } from '../routes'

export const xAmzTargetAwsProton20200720ListServiceTemplatesHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.ListServiceTemplates',
  postXAmzTargetAwsProton20200720ListServiceTemplatesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
